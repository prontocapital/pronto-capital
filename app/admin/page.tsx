import { updateCharges, updateLoanSettings, updateSiteCopy } from "@/app/admin/actions";
import { AdminSidebar } from "@/app/admin/admin-sidebar";
import { DeleteChargeButton } from "@/app/admin/delete-charge-button";
import { NewChargeModal } from "@/app/admin/new-charge-modal";
import { CHARGE_FREQUENCIES, getCharges, type Charge, type ChargeFrequency } from "@/lib/charges";
import { MINIMUM_LOAN_AMOUNT } from "@/lib/loan-amounts";
import { getLoanSettings } from "@/lib/loan-settings";
import { getSiteCopy, type SiteCopy } from "@/lib/site-copy";

type Props = {
  searchParams: Promise<{
    status?: string;
  }>;
};

type SettingField = {
  name:
    | "monthlyInterestRate"
    | "processingFeeRate"
    | "legalFeeRate"
    | "insuranceFeeRate"
    | "administrationFeeRate"
    | "monitoringFeeRate"
    | "parkingFeePerDay"
    | "securityRegistrationFee"
    | "stampDutyFee"
    | "decaveatingFee"
    | "minimumAmount"
    | "maximumAmount"
    | "defaultTermMonths";
  label: string;
  helper: string;
  step: string;
  min?: number;
};

type CopySection = {
  id: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  fields: Array<{
    name: keyof SiteCopy;
    label: string;
    value: string;
    rows?: number;
  }>;
};

type CopySectionDefinition = Omit<CopySection, "fields"> & {
  fields: Array<Omit<CopySection["fields"][number], "value">>;
};

const pricingFields: SettingField[] = [
  {
    name: "monthlyInterestRate",
    label: "Monthly interest rate",
    helper: "Percentage charged each month on the gross loan amount.",
    step: "0.01",
    min: 0
  },
  {
    name: "processingFeeRate",
    label: "Processing fee",
    helper: "Percentage deducted upfront for application review.",
    step: "0.01",
    min: 0
  },
  {
    name: "legalFeeRate",
    label: "Legal fee",
    helper: "Percentage of the gross loan reserved for documentation.",
    step: "0.01",
    min: 0
  },
  {
    name: "insuranceFeeRate",
    label: "Insurance fee",
    helper: "Percentage connected to cover for the facility or asset.",
    step: "0.01",
    min: 0
  }
];

const operationalFields: SettingField[] = [
  {
    name: "administrationFeeRate",
    label: "Administration fee",
    helper: "Monthly recurring percentage of the gross amount applied.",
    step: "0.01",
    min: 0
  },
  {
    name: "monitoringFeeRate",
    label: "Monitoring fee",
    helper: "Monthly recurring percentage of the gross amount applied for tracking or monitoring.",
    step: "0.01",
    min: 0
  },
  {
    name: "parkingFeePerDay",
    label: "Parking fee per day",
    helper: "Daily custody charge used where parking is required.",
    step: "1000",
    min: 0
  }
];

const upfrontFields: SettingField[] = [
  {
    name: "securityRegistrationFee",
    label: "Security registration fee",
    helper: "Fixed charge used when registering loan security.",
    step: "1000",
    min: 0
  },
  {
    name: "stampDutyFee",
    label: "Stamp duty fee",
    helper: "Fixed stamp duty assumption shown in calculator estimates.",
    step: "1000",
    min: 0
  },
  {
    name: "decaveatingFee",
    label: "De-caveating charge",
    helper: "Fixed charge retained for releasing the security process.",
    step: "1000",
    min: 0
  }
];

const limitFields: SettingField[] = [
  {
    name: "minimumAmount",
    label: "Minimum loan amount",
    helper: "Lowest amount a customer can select in the calculator.",
    step: "100",
    min: MINIMUM_LOAN_AMOUNT
  },
  {
    name: "maximumAmount",
    label: "Maximum loan amount",
    helper: "Highest calculator amount before product-level caps apply.",
    step: "100",
    min: MINIMUM_LOAN_AMOUNT
  },
  {
    name: "defaultTermMonths",
    label: "Default term",
    helper: "Repayment period selected when the calculator first loads.",
    step: "1",
    min: 1
  }
];

function getCopySections(copy: SiteCopy): CopySection[] {
  const sections: CopySectionDefinition[] = [
  {
    id: "home-copy",
    navLabel: "Home page",
    eyebrow: "Home",
    title: "Homepage copy",
    description: "Core first-screen and section copy used to explain Pronto Capital to visitors.",
    fields: [
      {
        name: "homeHeroEyebrow",
        label: "Hero eyebrow"
      },
      {
        name: "homeHeroHeadline",
        label: "Hero headline",
        rows: 2
      },
      {
        name: "homeHeroBody",
        label: "Hero body",
        rows: 5
      },
      {
        name: "homeAboutHeadline",
        label: "About section headline",
        rows: 2
      }
    ]
  },
  {
    id: "products-copy",
    navLabel: "Products",
    eyebrow: "Products",
    title: "Product section copy",
    description: "Copy that introduces loan products before customers compare their options.",
    fields: [
      {
        name: "productsEyebrow",
        label: "Section eyebrow"
      },
      {
        name: "productsHeadline",
        label: "Section headline",
        rows: 2
      },
      {
        name: "productsBody",
        label: "Section body",
        rows: 4
      }
    ]
  },
  {
    id: "calculator-copy",
    navLabel: "Loan Calculator",
    eyebrow: "Loan Calculator",
    title: "Loan calculator page copy",
    description: "Copy wrapped around the public calculator and estimate experience.",
    fields: [
      {
        name: "calculatorHeadline",
        label: "Section headline",
        rows: 2
      },
      {
        name: "calculatorBody",
        label: "Section body",
        rows: 4
      },
      {
        name: "calculatorHelperCopy",
        label: "Loan calculator helper copy",
        rows: 3
      }
    ]
  },
  {
    id: "contact-copy",
    navLabel: "Contact",
    eyebrow: "Contact",
    title: "Contact page copy",
    description: "Copy customers see when they are ready to send an enquiry.",
    fields: [
      {
        name: "contactHeroHeadline",
        label: "Hero headline",
        rows: 2
      },
      {
        name: "contactHeroBody",
        label: "Hero body",
        rows: 4
      },
      {
        name: "contactEmail",
        label: "Contact email"
      }
    ]
  },
  {
    id: "terms-copy",
    navLabel: "Terms",
    eyebrow: "Governance",
    title: "Terms page copy",
    description: "Top-level legal page copy for website terms and customer expectations.",
    fields: [
      {
        name: "termsHeadline",
        label: "Page headline",
        rows: 2
      },
      {
        name: "termsIntro",
        label: "Intro copy",
        rows: 4
      }
    ]
  },
  {
    id: "privacy-copy",
    navLabel: "Privacy",
    eyebrow: "Governance",
    title: "Privacy page copy",
    description: "Top-level privacy copy for customer data and digital enquiries.",
    fields: [
      {
        name: "privacyHeadline",
        label: "Page headline",
        rows: 2
      },
      {
        name: "privacyIntro",
        label: "Intro copy",
        rows: 4
      }
    ]
  }
  ];

  return sections.map((section) => ({
    ...section,
    fields: section.fields.map((field) => ({
      ...field,
      value: copy[field.name]
    }))
  }));
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-UG", {
    style: "currency",
    currency: "UGX",
    maximumFractionDigits: 0
  }).format(value);
}

function formatPercent(value: number) {
  return `${new Intl.NumberFormat("en-UG", {
    maximumFractionDigits: 2
  }).format(value)}%`;
}

function formatFrequency(value: ChargeFrequency) {
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
}

export default async function AdminPage({ searchParams }: Props) {
  const [settings, siteCopy, charges, params] = await Promise.all([
    getLoanSettings(),
    getSiteCopy(),
    getCharges(),
    searchParams
  ]);
  const copySections = getCopySections(siteCopy);
  const effectiveMinimum = Math.max(settings.minimumAmount, MINIMUM_LOAN_AMOUNT);
  const fieldValues = {
    ...settings,
    minimumAmount: effectiveMinimum
  };
  const workspaceLinks = [
    { href: "#overview", label: "Dashboard", number: "01", active: true },
    { href: "#calculator-settings", label: "Calculator settings", number: "02" },
    { href: "#charges", label: "Charges", number: "03" },
    ...copySections.slice(0, 4).map((section, index) => ({
      href: `#${section.id}`,
      label: section.navLabel,
      number: String(index + 4).padStart(2, "0")
    }))
  ];
  const governanceLinks = copySections.slice(4).map((section, index) => ({
    href: `#${section.id}`,
    label: section.navLabel,
    number: String(index + 8).padStart(2, "0")
  }));
  const activeCharges = charges.filter((charge) => charge.active);

  return (
    <main id="main-content" className="admin-dashboard-shell">
      <AdminSidebar workspaceLinks={workspaceLinks} governanceLinks={governanceLinks} />

      <section className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-heading">
            <p className="admin-breadcrumb">Admin / Calculator settings</p>
            <div className="admin-mobile-title-row">
              <h1>Dashboard</h1>
              <a
                className="admin-secondary-link admin-mobile-site-link"
                href="/"
                target="_blank"
                rel="noreferrer"
              >
                View site
              </a>
            </div>
          </div>
          <div className="admin-topbar-actions">
            <a className="admin-secondary-link" href="/" target="_blank" rel="noreferrer">
              View site
            </a>
            <div className="admin-topbar-avatar" aria-hidden="true">
              PC
            </div>
          </div>
        </header>

        <div className="admin-content">
          {params.status === "success" ? (
            <div className="flash flash-success">Loan settings saved.</div>
          ) : null}
          {params.status === "copy-success" ? (
            <div className="flash flash-success">Website copy saved.</div>
          ) : null}
          {params.status === "charges-success" ? (
            <div className="flash flash-success">Charges saved.</div>
          ) : null}
          {params.status === "error" ? (
            <div className="flash flash-error">
              Check the inputs. Minimum amount must be at least {formatCurrency(MINIMUM_LOAN_AMOUNT)}.
            </div>
          ) : null}
          {params.status === "copy-error" ? (
            <div className="flash flash-error">Check the copy fields. None can be left blank.</div>
          ) : null}
          {params.status === "charges-error" ? (
            <div className="flash flash-error">
              Check the charge rows. Each saved charge needs a name, amount, and frequency.
            </div>
          ) : null}

          <section className="admin-hero" id="overview">
            <div>
              <span className="trust-label">Public calculator</span>
              <h2>Keep customer estimates current, clear, and review-ready.</h2>
              <p className="muted">
                These settings drive the indicative repayment view customers see before they submit
                an enquiry. Grouped controls make it easier to review pricing, operational fees, and
                calculator limits before saving.
              </p>
            </div>
          </section>

          <section className="admin-metric-grid" aria-label="Current calculator summary">
            <div className="admin-metric-card">
              <span>Monthly interest</span>
              <strong>{formatPercent(settings.monthlyInterestRate)}</strong>
            </div>
            <div className="admin-metric-card">
              <span>Minimum amount</span>
              <strong>{formatCurrency(effectiveMinimum)}</strong>
            </div>
            <div className="admin-metric-card">
              <span>Maximum amount</span>
              <strong>{formatCurrency(settings.maximumAmount)}</strong>
            </div>
            <div className="admin-metric-card">
              <span>Default term</span>
              <strong>{settings.defaultTermMonths} months</strong>
            </div>
            <div className="admin-metric-card">
              <span>Active charges</span>
              <strong>{activeCharges.length}</strong>
            </div>
          </section>

          <form className="admin-settings-form" action={updateCharges} id="charges">
            <section className="admin-section-card">
              <div className="admin-section-head">
                <span className="trust-label">Charges</span>
                <h2>Additional recurring costs</h2>
                <p>
                  Add costs such as tracking and choose whether they repeat daily, weekly, or
                  monthly during the selected loan term.
                </p>
              </div>

              {charges.length > 0 ? (
                <>
                  <div className="admin-charge-toolbar">
                    <NewChargeModal frequencies={CHARGE_FREQUENCIES} />
                  </div>

                  <div className="admin-charge-list">
                    <div className="admin-charge-list-head" aria-hidden="true">
                      <span>Edit charge</span>
                      <span>Amount</span>
                      <span>Frequency</span>
                      <span>Status</span>
                      <span>Action</span>
                    </div>
                    {charges.map((charge) => (
                      <ChargeEditorRow key={charge.id} charge={charge} />
                    ))}
                  </div>
                </>
              ) : (
                <div className="admin-charge-empty">
                  <NewChargeModal frequencies={CHARGE_FREQUENCIES} />
                </div>
              )}
            </section>

            <div className="admin-save-bar">
              <div>
                <strong>Review charges before saving</strong>
                <span>Active charges are included in the public calculator estimate.</span>
              </div>
              <button className="button" type="submit">
                Save charges
              </button>
            </div>
          </form>

          <form
            className="admin-copy-workspace"
            action={updateSiteCopy}
            aria-labelledby="copy-workspace-title"
          >
            <div className="admin-workspace-head">
              <div>
                <span className="trust-label">Website copy</span>
                <h2 id="copy-workspace-title">Page copy ready for editing</h2>
              </div>
              <p>
                Sidebar links open these dashboard panels so admins stay inside the workspace while
                preparing page updates.
              </p>
            </div>
            <div className="admin-copy-grid">
              {copySections.map((section) => (
                <CopyEditorSection key={section.id} section={section} />
              ))}
            </div>

            <div className="admin-save-bar">
              <div>
                <strong>Review copy before saving</strong>
                <span>Changes update the public pages after the save completes.</span>
              </div>
              <button className="button" type="submit">
                Save website copy
              </button>
            </div>
          </form>

          <form className="admin-settings-form" action={updateLoanSettings} id="calculator-settings">
            <div className="admin-settings-grid">
              <SettingsSection
                eyebrow="Pricing"
                title="Percentage assumptions"
                description="Rates that scale with the requested loan amount."
                fields={pricingFields}
                values={fieldValues}
              />
              <SettingsSection
                eyebrow="Operations"
                title="Operational fee rates"
                description="Handling and monitoring rates that scale with the requested loan amount."
                fields={operationalFields}
                values={fieldValues}
              />
              <SettingsSection
                eyebrow="Upfront costs"
                title="Fixed transaction charges"
                description="One-time charges included in indicative upfront cost estimates."
                fields={upfrontFields}
                values={fieldValues}
              />
              <SettingsSection
                eyebrow="Calculator limits"
                title="Customer-facing bounds"
                description="Selection limits and default repayment term for the public calculator."
                fields={limitFields}
                values={fieldValues}
              />
            </div>

            <div className="admin-save-bar">
              <div>
                <strong>Review before saving</strong>
                <span>Changes update the assumptions used by the public calculator.</span>
              </div>
              <button className="button" type="submit">
                Save settings
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

function CopyEditorSection({ section }: { section: CopySection }) {
  return (
    <section className="admin-section-card admin-copy-card" id={section.id}>
      <div className="admin-section-head">
        <span className="trust-label">{section.eyebrow}</span>
        <h2>{section.title}</h2>
        <p>{section.description}</p>
      </div>

      <div className="admin-field-grid">
        {section.fields.map((field) => (
          <label key={field.name} className="admin-field admin-copy-field">
            <span>{field.label}</span>
            <textarea name={field.name} defaultValue={field.value} rows={field.rows ?? 2} required />
          </label>
        ))}
      </div>
    </section>
  );
}

function SettingsSection({
  eyebrow,
  title,
  description,
  fields,
  values
}: {
  eyebrow: string;
  title: string;
  description: string;
  fields: SettingField[];
  values: Record<SettingField["name"], number | string>;
}) {
  return (
    <section className="admin-section-card">
      <div className="admin-section-head">
        <span className="trust-label">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <div className="admin-field-grid">
        {fields.map((field) => (
          <label key={field.name} className="admin-field">
            <span>{field.label}</span>
            <input
              name={field.name}
              type="number"
              step={field.step}
              min={field.min}
              defaultValue={values[field.name]}
              required
            />
            <small>{field.helper}</small>
          </label>
        ))}
      </div>
    </section>
  );
}

function ChargeEditorRow({ charge }: { charge: Charge }) {
  return (
    <div className="admin-charge-row">
      <input type="hidden" name="chargeId" value={charge.id} />
      <label className="admin-field">
        <span>Cost name</span>
        <input
          name="chargeName"
          type="text"
          defaultValue={charge.name}
          placeholder="Tracking cost"
        />
      </label>
      <label className="admin-field">
        <span>Amount</span>
        <input
          name="chargeAmount"
          type="number"
          min={0}
          step={1000}
          defaultValue={charge.amount}
        />
      </label>
      <label className="admin-field">
        <span>Frequency</span>
        <select name="chargeFrequency" defaultValue={charge.frequency}>
          {CHARGE_FREQUENCIES.map((frequency) => (
            <option key={frequency} value={frequency}>
              {formatFrequency(frequency)}
            </option>
          ))}
        </select>
      </label>
      <label className="admin-charge-toggle">
        <input
          name="chargeActive"
          type="checkbox"
          value={charge.id}
          defaultChecked={charge.active}
        />
        <span>Active</span>
      </label>
      <DeleteChargeButton chargeId={charge.id} chargeName={charge.name} />
    </div>
  );
}
