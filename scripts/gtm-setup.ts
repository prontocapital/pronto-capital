import dotenv from "dotenv";
import path from "node:path";
import { execFileSync } from "node:child_process";

dotenv.config({ path: path.join(process.cwd(), ".env") });
dotenv.config({ path: path.join(process.cwd(), ".env.local"), override: true });

/**
 * Creates the Pronto Capital data layer variables, custom event triggers and
 * GA4 Event tags in a GTM draft workspace. It never publishes a version.
 *
 * Dry run:  npm run analytics:gtm
 * Apply:    npm run analytics:gtm -- --apply
 *
 * The access token must have tagmanager.readonly and
 * tagmanager.edit.containers scopes. See
 * prontocapital-analytics-gtm-setup.txt for the re-authentication command.
 */

const API_BASE = "https://tagmanager.googleapis.com/tagmanager/v2";
const CONTAINER_PUBLIC_ID = process.env.GTM_CONTAINER_ID?.trim() || "GTM-MNB5TM5F";
const GA4_MEASUREMENT_ID = process.env.GA4_MEASUREMENT_ID?.trim() || "G-SR1LYVVRT7";
const CONFIG_TAG_NAME = process.env.GTM_CONFIG_TAG_NAME?.trim();
const EVENT_NAME_VARIABLE = process.env.GTM_EVENT_NAME_VARIABLE?.trim() || "{{Event}}";
const APPLY = process.argv.includes("--apply");
const CREATE_TAGS = process.argv.includes("--with-tags");

const EVENT_PARAMS = [
  "product_id",
  "product_name",
  "placement",
  "form",
  "page_path",
  "device_class"
] as const;

// page_view is handled by the existing GA4 tag's enhanced measurement. Adding
// a custom tag for it would duplicate page views on history changes.
const CUSTOM_EVENTS = [
  "view_product",
  "calculator_start",
  "calculator_complete",
  "click_apply",
  "click_whatsapp",
  "form_start",
  "form_submit",
  "lead_success"
] as const;

type Param = {
  type: string;
  key?: string;
  value?: string;
  list?: Param[];
  map?: Param[];
};

type GtmAccount = {
  accountId: string;
  name?: string;
};

type GtmContainer = {
  accountId: string;
  containerId: string;
  publicId?: string;
  name?: string;
};

type GtmWorkspace = {
  workspaceId: string;
  name?: string;
  path?: string;
};

type GtmVariable = {
  variableId?: string;
  name: string;
  type?: string;
};

type GtmTrigger = {
  triggerId?: string;
  name: string;
  type?: string;
};

type GtmTag = {
  tagId?: string;
  name: string;
  type?: string;
  parameter?: Param[];
};

function getAccessToken() {
  if (process.env.GOOGLE_ACCESS_TOKEN?.trim()) {
    return process.env.GOOGLE_ACCESS_TOKEN.trim();
  }

  const commands: Array<[string, string[]]> = [
    ["gcloud", ["auth", "application-default", "print-access-token"]],
    ["gcloud", ["auth", "print-access-token"]]
  ];

  for (const [command, args] of commands) {
    try {
      const token = execFileSync(command, args, {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"]
      }).trim();
      if (token) return token;
    } catch {
      // Try the next credential source.
    }
  }

  throw new Error(
    "No Google access token found. Run the re-authentication command in " +
      "prontocapital-analytics-gtm-setup.txt or set GOOGLE_ACCESS_TOKEN."
  );
}

const accessToken = getAccessToken();

async function api<T>(resourcePath: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}/${resourcePath.replace(/^\/+/, "")}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {})
    }
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`${resourcePath}: ${response.status} ${detail}`);
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

async function listAll<T>(resourcePath: string, key: string): Promise<T[]> {
  const items: T[] = [];
  let pageToken = "";

  do {
    const separator = resourcePath.includes("?") ? "&" : "?";
    const url = pageToken
      ? `${resourcePath}${separator}pageToken=${encodeURIComponent(pageToken)}`
      : resourcePath;
    const response = await api<Record<string, unknown>>(url);
    const pageItems = response[key];
    if (Array.isArray(pageItems)) items.push(...(pageItems as T[]));
    pageToken = typeof response.nextPageToken === "string" ? response.nextPageToken : "";
  } while (pageToken);

  return items;
}

function variableName(param: string) {
  return `DLV - ${param}`;
}

function triggerName(event: string) {
  return `Custom Event - ${event}`;
}

function tagName(event: string) {
  return `GA4 Event - ${event}`;
}

function tagReferencesGa4(tag: GtmTag) {
  if (!["gaaConfig", "googletag"].includes(tag.type ?? "")) return false;
  return Boolean(
    tag.parameter?.some(
      (param) => typeof param.value === "string" && param.value.includes(GA4_MEASUREMENT_ID)
    )
  );
}

async function main() {
  console.log(`GTM container: ${CONTAINER_PUBLIC_ID}`);
  console.log(`GA4 ID:        ${GA4_MEASUREMENT_ID}`);
  console.log(`Mode:          ${APPLY ? "APPLY (draft only)" : "DRY RUN"}`);

  const accounts = await listAll<GtmAccount>("/accounts", "account");
  let containerPath = "";

  for (const account of accounts) {
    const containers = await listAll<GtmContainer>(
      `/accounts/${account.accountId}/containers`,
      "container"
    );
    const container = containers.find((item) => item.publicId === CONTAINER_PUBLIC_ID);
    if (container) {
      containerPath = `accounts/${account.accountId}/containers/${container.containerId}`;
      break;
    }
  }

  if (!containerPath) {
    throw new Error(`Could not find GTM container ${CONTAINER_PUBLIC_ID}.`);
  }

  const workspaces = await listAll<GtmWorkspace>(`${containerPath}/workspaces`, "workspace");
  const workspace =
    workspaces.find((item) => item.name === "Default Workspace") ?? workspaces[0];
  if (!workspace) throw new Error("No GTM workspace found.");

  const parent = workspace.path ?? `${containerPath}/workspaces/${workspace.workspaceId}`;
  const [existingVariables, existingTriggers, existingTags] = await Promise.all([
    listAll<GtmVariable>(`${parent}/variables`, "variable"),
    listAll<GtmTrigger>(`${parent}/triggers`, "trigger"),
    listAll<GtmTag>(`${parent}/tags`, "tag")
  ]);

  const configTag =
    (CONFIG_TAG_NAME ? existingTags.find((tag) => tag.name === CONFIG_TAG_NAME) : undefined) ??
    existingTags.find(tagReferencesGa4);
  const configTagName = CONFIG_TAG_NAME ?? configTag?.name ?? "Google Analytics: GA4 Configuration";

  if (!configTag && !CONFIG_TAG_NAME) {
    console.warn(
      "Warning: could not identify the existing GA4/Google Tag. Set " +
        "GTM_CONFIG_TAG_NAME to its exact name before applying."
    );
  }

  const variablesToCreate = EVENT_PARAMS.filter(
    (param) => !existingVariables.some((item) => item.name === variableName(param))
  );

  const triggersToCreate = CUSTOM_EVENTS.filter(
    (event) => !existingTriggers.some((item) => item.name === triggerName(event))
  );

  const tagsToCreate = CUSTOM_EVENTS.filter(
    (event) => !existingTags.some((item) => item.name === tagName(event))
  );

  console.log(`Workspace:     ${workspace.name ?? workspace.workspaceId}`);
  console.log(`Config tag:    ${configTagName}`);
  console.log(`Variables:     ${variablesToCreate.length} to create`);
  console.log(`Triggers:      ${triggersToCreate.length} to create`);
  console.log(`Event tags:    ${tagsToCreate.length} to create${CREATE_TAGS ? "" : " (skipped; pass --with-tags)"}`);

  if (!APPLY) {
    console.log("\nVariables to create:");
    for (const param of EVENT_PARAMS) console.log(`  - ${variableName(param)} -> ${param}`);
    console.log("\nTriggers to create:");
    for (const event of CUSTOM_EVENTS) console.log(`  - ${triggerName(event)} -> ${event}`);
    console.log("\nTags to create:");
    for (const event of CUSTOM_EVENTS) console.log(`  - ${tagName(event)}`);
    console.log(
      "\nDry run only. No changes made. Re-run with --apply after re-authenticating with the required scopes."
    );
    console.log("Use --apply --with-tags to also create GA4 Event tags (review tag type in GTM after).");
    return;
  }

  for (const param of variablesToCreate) {
    await api(`${parent}/variables`, {
      method: "POST",
      body: JSON.stringify({
        name: variableName(param),
        type: "v",
        parameter: [
          { type: "integer", key: "dataLayerVersion", value: "2" },
          { type: "boolean", key: "setDefaultValue", value: "false" },
          { type: "template", key: "name", value: param }
        ],
        notes: "Pronto Capital analytics payload. No form content or PII."
      })
    });
    console.log(`Created variable ${variableName(param)}`);
  }

  const triggerIds = new Map<string, string>();
  for (const trigger of existingTriggers) {
    if (CUSTOM_EVENTS.some((event) => triggerName(event) === trigger.name) && trigger.triggerId) {
      triggerIds.set(trigger.name, trigger.triggerId);
    }
  }

  for (const event of triggersToCreate) {
    const created = await api<GtmTrigger>(`${parent}/triggers`, {
      method: "POST",
      body: JSON.stringify({
        name: triggerName(event),
        type: "customEvent",
        customEventFilter: [
          {
            type: "equals",
            parameter: [
              { type: "template", key: "arg0", value: "{{_event}}" },
              { type: "template", key: "arg1", value: event }
            ]
          }
        ],
        notes: "Pronto Capital consented analytics event."
      })
    });
    if (created.triggerId) triggerIds.set(created.name, created.triggerId);
    console.log(`Created trigger ${created.name}`);
  }

  if (!CREATE_TAGS) {
    console.log(
      "\nSkipped GA4 Event tag creation. Re-run with --apply --with-tags to create them, " +
        "or create them manually in GTM using prontocapital-analytics-gtm-setup.txt."
    );
  } else {
  for (const event of tagsToCreate) {
    const firingTriggerId = triggerIds.get(triggerName(event));
    if (!firingTriggerId) {
      console.warn(`Skipping ${tagName(event)}: trigger ID unavailable.`);
      continue;
    }

    await api(`${parent}/tags`, {
      method: "POST",
      body: JSON.stringify({
        name: tagName(event),
        type: "gaaEvent",
        tagFiringOption: "oncePerEvent",
        firingTriggerId: [firingTriggerId],
        parameter: [
          {
            type: "tagReference",
            key: "configReferenceVariableName",
            value: configTagName
          },
          { type: "template", key: "eventName", value: "{{Event}}" },
          {
            type: "list",
            key: "eventParameters",
            list: EVENT_PARAMS.map((param) => ({
              type: "map",
              map: [
                { type: "template", key: "parameter", value: param },
                { type: "template", key: "result", value: `{{${variableName(param)}}}` }
              ]
            }))
          }
        ],
        notes:
          "Pronto Capital consented analytics event. No form values or PII are forwarded."
      })
    });
    console.log(`Created tag ${tagName(event)}`);
  }
  }

  console.log(
    "\nDraft changes are ready. Review in GTM Preview, then publish manually. " +
      "This script does not create or publish a container version."
  );
}

main()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
