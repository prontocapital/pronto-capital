import { AdminSidebar } from "@/app/admin/admin-sidebar";
import { listEnquiries, type EnquiryRecord } from "@/lib/enquiries";

export const dynamic = "force-dynamic";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Kampala"
});

const amountFormatter = new Intl.NumberFormat("en-UG", {
  style: "currency",
  currency: "UGX",
  maximumFractionDigits: 0
});

function formatDate(value: string) {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : dateFormatter.format(parsed);
}

function formatAmount(value: number | null) {
  return value ? amountFormatter.format(value) : "—";
}

export default async function AdminEnquiriesPage() {
  let enquiries: EnquiryRecord[] = [];
  let loadFailed = false;

  try {
    enquiries = await listEnquiries();
  } catch {
    loadFailed = true;
  }

  const workspaceLinks = [
    { href: "/admin", label: "Calculator dashboard", number: "01" },
    { href: "/admin/enquiries", label: "Enquiries", number: "02", active: true }
  ];
  const governanceLinks = [
    { href: "/", label: "View public site", number: "03" }
  ];

  return (
    <main id="main-content" className="admin-dashboard-shell">
      <AdminSidebar workspaceLinks={workspaceLinks} governanceLinks={governanceLinks} />

      <section className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-heading">
            <p className="admin-breadcrumb">Admin / Enquiries</p>
            <div className="admin-mobile-title-row">
              <h1>Enquiries</h1>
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
          <section className="admin-hero">
            <div>
              <span className="trust-label">Lead inbox</span>
              <h2>Enquiries submitted from the public site.</h2>
              <p className="muted">
                Every enquiry sent through the calculator, product pages or contact form appears
                here. Follow up from the contact details below, then mark the lead in your own
                pipeline.
              </p>
            </div>
          </section>

          {loadFailed ? (
            <div className="flash flash-error">
              Enquiries could not be loaded. Check the database connection and run the migration.
            </div>
          ) : null}

          <section className="admin-section-card">
            <div className="admin-section-head">
              <span className="trust-label">Recent enquiries</span>
              <h2>{enquiries.length} total</h2>
              <p>The most recent submissions appear first.</p>
            </div>

            {enquiries.length === 0 && !loadFailed ? (
              <p className="muted">No enquiries have been submitted yet.</p>
            ) : null}

            {enquiries.length > 0 ? (
              <div className="admin-table-scroll">
                <table className="enquiry-table">
                  <thead>
                    <tr>
                      <th scope="col">Received</th>
                      <th scope="col">Contact</th>
                      <th scope="col">Product</th>
                      <th scope="col">Target amount</th>
                      <th scope="col">Message</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map((enquiry) => (
                      <tr key={enquiry.id}>
                        <td>{formatDate(enquiry.createdAt)}</td>
                        <td>
                          <strong>{enquiry.name}</strong>
                          <small>
                            <a href={`mailto:${enquiry.email}`}>{enquiry.email}</a>
                          </small>
                          {enquiry.phone ? (
                            <small>
                              <a href={`tel:${enquiry.phone.replace(/\s+/g, "")}`}>
                                {enquiry.phone}
                              </a>
                            </small>
                          ) : null}
                        </td>
                        <td>
                          {enquiry.loanType ?? "—"}
                          {enquiry.repaymentPeriod ? (
                            <small>{enquiry.repaymentPeriod}</small>
                          ) : null}
                        </td>
                        <td>{formatAmount(enquiry.targetAmount)}</td>
                        <td>
                          {enquiry.message ? enquiry.message : "—"}
                          {enquiry.pageContext ? <small>From: {enquiry.pageContext}</small> : null}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </section>
        </div>
      </section>
    </main>
  );
}
