import { updateLoanSettings } from "@/app/admin/actions";
import { AdminLogoutButton } from "@/app/admin/logout-button";
import { MINIMUM_LOAN_AMOUNT } from "@/lib/loan-amounts";
import { getLoanSettings } from "@/lib/loan-settings";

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
    | "monthlyAdministrationFee"
    | "trackingFeeMonthly"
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
    label: string;
    value: string;
    rows?: number;
  }>;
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
    name: "monthlyAdministrationFee",
    label: "Monthly administration fee",
    helper: "Recurring account handling fee included in repayments.",
    step: "1000",
    min: 0
  },
  {
    name: "trackingFeeMonthly",
    label: "Tracking fee per month",
    helper: "Monthly monitoring charge where tracking applies.",
    step: "1000",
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

const copySections: CopySection[] = [
  {
    id: "home-copy",
    navLabel: "Home page",
    eyebrow: "Home",
    title: "Homepage copy",
    description: "Core first-screen and section copy used to explain Pronto Capital to visitors.",
    fields: [
      {
        label: "Hero eyebrow",
        value: "Money for moments that matter"
      },
      {
        label: "Hero headline",
        value: "When pressure rises, Pronto helps you take the next step.",
        rows: 2
      },
      {
        label: "Hero body",
        value:
          "A loan is rarely just about money. It is about keeping a child in school, restocking a shop, repairing a home, moving with reliable transport, or settling an urgent need before it grows heavier. Pronto Capital helps Ugandan borrowers see a clearer path from worry to action.",
        rows: 5
      },
      {
        label: "About section headline",
        value: "Short-term lending for people carrying real responsibilities.",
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
        label: "Section eyebrow",
        value: "Find your fit"
      },
      {
        label: "Section headline",
        value: "The right loan for the need in front of you.",
        rows: 2
      },
      {
        label: "Section body",
        value:
          "School fees. Business stock. A reliable car. A home project. An urgent personal need. Choose the product that matches your moment and see how Pronto can help.",
        rows: 4
      }
    ]
  },
  {
    id: "calculator-copy",
    navLabel: "Calculator",
    eyebrow: "Calculator",
    title: "Calculator page copy",
    description: "Copy wrapped around the public calculator and estimate experience.",
    fields: [
      {
        label: "Section headline",
        value: "Know your direction before you apply.",
        rows: 2
      },
      {
        label: "Section body",
        value:
          "Choose a product, enter the amount you need, and see an indicative view of your likely cash received, upfront charges, and monthly repayment. Fewer surprises. More confidence.",
        rows: 4
      },
      {
        label: "Calculator helper copy",
        value:
          "This is a friendly estimate to help you plan. Final figures are confirmed after review, valuation, and documentation.",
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
        label: "Hero headline",
        value: "Make your next step simple and informed.",
        rows: 2
      },
      {
        label: "Hero body",
        value:
          "Whether you are enquiring about an urgent need, school fees, business funding, or a personal facility, the strongest place to begin is with a clear estimate and a short, practical enquiry.",
        rows: 4
      },
      {
        label: "Contact email",
        value: "info@prontocapital.ug"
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
        label: "Page headline",
        value: "The website terms that guide enquiries, information, and use of this site.",
        rows: 2
      },
      {
        label: "Intro copy",
        value:
          "These terms explain how Pronto Capital presents information online, how indicative estimates work, and how website visitors should use the site before any lending decision is made.",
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
        label: "Page headline",
        value: "How personal data is collected, used, shared, and protected.",
        rows: 2
      },
      {
        label: "Intro copy",
        value:
          "This Privacy Policy explains how Pronto Capital handles personal information obtained through the website, calculators, forms, customer-support channels, and any linked application journey.",
        rows: 4
      }
    ]
  }
];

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

export default async function AdminPage({ searchParams }: Props) {
  const [settings, params] = await Promise.all([getLoanSettings(), searchParams]);
  const effectiveMinimum = Math.max(settings.minimumAmount, MINIMUM_LOAN_AMOUNT);
  const fieldValues = {
    ...settings,
    minimumAmount: effectiveMinimum
  };
  const updatedAt = new Date(settings.updatedAt);

  return (
    <main className="admin-dashboard-shell">
      <aside className="admin-sidebar" aria-label="Admin navigation">
        <a className="brand-lockup brand-link admin-sidebar-brand" href="/admin">
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark-loop brand-mark-loop-blue" />
            <span className="brand-mark-loop brand-mark-loop-green" />
          </span>
          <span className="brand-wordmark">
            <strong>PRONTO</strong>
            <span>CAPITAL</span>
          </span>
        </a>

        <nav className="admin-nav">
          <span className="admin-nav-label">Workspace</span>
          <a className="admin-nav-item is-active" href="#overview">
            <span aria-hidden="true">01</span>
            Dashboard
          </a>
          <a className="admin-nav-item" href="#calculator-settings">
            <span aria-hidden="true">02</span>
            Calculator settings
          </a>
          {copySections.slice(0, 4).map((section, index) => (
            <a key={section.id} className="admin-nav-item" href={`#${section.id}`}>
              <span aria-hidden="true">{String(index + 3).padStart(2, "0")}</span>
              {section.navLabel}
            </a>
          ))}

          <span className="admin-nav-label">Governance</span>
          {copySections.slice(4).map((section, index) => (
            <a key={section.id} className="admin-nav-item" href={`#${section.id}`}>
              <span aria-hidden="true">{String(index + 7).padStart(2, "0")}</span>
              {section.navLabel}
            </a>
          ))}
        </nav>

        <div className="admin-sidebar-profile">
          <div className="admin-avatar" aria-hidden="true">
            PC
          </div>
          <div>
            <strong>Pronto Admin</strong>
            <span>Calculator manager</span>
          </div>
          <AdminLogoutButton />
        </div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-breadcrumb">Admin / Calculator settings</p>
            <h1>Dashboard</h1>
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
          {params.status === "error" ? (
            <div className="flash flash-error">
              Check the inputs. Minimum amount must be at least {formatCurrency(MINIMUM_LOAN_AMOUNT)}.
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
            <div className="admin-update-card">
              <span className="trust-label">Last updated</span>
              <strong>{updatedAt.toLocaleDateString()}</strong>
              <span>{updatedAt.toLocaleTimeString()}</span>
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
          </section>

          <section className="admin-copy-workspace" aria-labelledby="copy-workspace-title">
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
          </section>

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
                title="Recurring and handling fees"
                description="Charges that support account handling, monitoring, and custody workflows."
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
          <label key={field.label} className="admin-field admin-copy-field">
            <span>{field.label}</span>
            <textarea defaultValue={field.value} rows={field.rows ?? 2} />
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
