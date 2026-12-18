import dotenv from "dotenv";
import path from "node:path";
import { execFileSync } from "node:child_process";

dotenv.config({ path: path.join(process.cwd(), ".env") });
dotenv.config({ path: path.join(process.cwd(), ".env.local"), override: true });

/**
 * Marks lead_success as a GA4 key event on the property whose web data stream
 * uses GA4_MEASUREMENT_ID. It is idempotent.
 *
 * Dry run:  npm run analytics:ga4
 * Apply:    npm run analytics:ga4 -- --apply
 *
 * The access token must have analytics.readonly and analytics.edit scopes.
 * See prontocapital-analytics-gtm-setup.txt for the re-authentication command.
 */

const API_BASE = "https://analyticsadmin.googleapis.com";
const MEASUREMENT_ID = process.env.GA4_MEASUREMENT_ID?.trim() || "G-SR1LYVVRT7";
const PROPERTY_ID = process.env.GA4_PROPERTY_ID?.trim();
const EVENT_NAME = "lead_success";
const APPLY = process.argv.includes("--apply");

type Property = {
  name: string;
  displayName?: string;
};

type DataStream = {
  name?: string;
  webStreamData?: {
    measurementId?: string;
    defaultUri?: string;
  };
};

type KeyEvent = {
  name?: string;
  eventName?: string;
  countingMethod?: string;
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

async function findProperty() {
  if (PROPERTY_ID) return `properties/${PROPERTY_ID}`;

  const accounts = await listAll<{ name: string }>("/v1alpha/accounts", "accounts");
  for (const account of accounts) {
    const filter = `parent:${account.name}`;
    const properties = await listAll<Property>(
      `/v1alpha/properties?filter=${encodeURIComponent(filter)}`,
      "properties"
    );

    for (const property of properties) {
      const streams = await listAll<DataStream>(`/v1alpha/${property.name}/dataStreams`, "dataStreams");
      const match = streams.some(
        (stream) => stream.webStreamData?.measurementId === MEASUREMENT_ID
      );
      if (match) return property.name;
    }
  }

  throw new Error(
    `Could not find a GA4 property with web stream ${MEASUREMENT_ID}. ` +
      "Set GA4_PROPERTY_ID if the account list is unavailable."
  );
}

async function main() {
  console.log(`GA4 measurement ID: ${MEASUREMENT_ID}`);
  console.log(`Key event:          ${EVENT_NAME}`);
  console.log(`Mode:               ${APPLY ? "APPLY" : "DRY RUN"}`);

  const property = await findProperty();
  console.log(`Property:           ${property}`);

  const keyEvents = await listAll<KeyEvent>(`/v1alpha/${property}/keyEvents`, "keyEvents");
  const existing = keyEvents.find((item) => item.eventName === EVENT_NAME);

  if (existing) {
    console.log(`Already marked as a key event: ${existing.name ?? EVENT_NAME}`);
    return;
  }

  if (!APPLY) {
    console.log(
      `\nDry run only. Would create key event ${EVENT_NAME} with counting method ONCE_PER_EVENT.`
    );
    console.log("Re-run with --apply after re-authenticating with the required scopes.");
    return;
  }

  const created = await api<KeyEvent>(`/v1alpha/${property}/keyEvents`, {
    method: "POST",
    body: JSON.stringify({
      eventName: EVENT_NAME,
      countingMethod: "ONCE_PER_EVENT"
    })
  });

  console.log(`Created key event: ${created.name ?? EVENT_NAME}`);
}

main()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
