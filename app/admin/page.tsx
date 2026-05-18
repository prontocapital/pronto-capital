import { logoutAdmin, updateLoanSettings } from "@/app/admin/actions";
import { getLoanSettings } from "@/lib/loan-settings";

type Props = {
  searchParams: Promise<{
    status?: string;
  }>;
};

export default async function AdminPage({ searchParams }: Props) {
  const [settings, params] = await Promise.all([getLoanSettings(), searchParams]);

  return (
    <main className="admin-shell">
      <div className="admin-card">
        <div className="status-row">
          <div>
            <p className="eyebrow">Pricing controls</p>
            <h1>Indicative calculator settings</h1>
            <p className="muted">
              Update the client-facing indicative pricing and fee assumptions used on the public
              website calculator.
            </p>
          </div>
          <form action={logoutAdmin}>
            <button className="button-ghost" type="submit">
              Log out
            </button>
          </form>
        </div>

        {params.status === "success" ? (
          <div className="flash flash-success">Loan settings saved.</div>
        ) : null}
        {params.status === "error" ? (
          <div className="flash flash-error">Check the inputs and try again.</div>
        ) : null}

        <form action={updateLoanSettings}>
          <div className="form-grid">
            <label className="field">
              Monthly interest rate (%)
              <input
                name="monthlyInterestRate"
                type="number"
                step="0.01"
                defaultValue={settings.monthlyInterestRate}
                required
              />
            </label>

            <label className="field">
              Processing fee (%)
              <input
                name="processingFeeRate"
                type="number"
                step="0.01"
                defaultValue={settings.processingFeeRate}
                required
              />
            </label>

            <label className="field">
              Legal fee (% of gross loan)
              <input
                name="legalFeeRate"
                type="number"
                step="0.01"
                defaultValue={settings.legalFeeRate}
                required
              />
            </label>

            <label className="field">
              Insurance fee (% of gross loan)
              <input
                name="insuranceFeeRate"
                type="number"
                step="0.01"
                defaultValue={settings.insuranceFeeRate}
                required
              />
            </label>

            <label className="field">
              Monthly administration fee
              <input
                name="monthlyAdministrationFee"
                type="number"
                step="1000"
                defaultValue={settings.monthlyAdministrationFee}
                required
              />
            </label>

            <label className="field">
              Tracking fee per month
              <input
                name="trackingFeeMonthly"
                type="number"
                step="1000"
                defaultValue={settings.trackingFeeMonthly}
                required
              />
            </label>

            <label className="field">
              Parking fee per day
              <input
                name="parkingFeePerDay"
                type="number"
                step="1000"
                defaultValue={settings.parkingFeePerDay}
                required
              />
            </label>

            <label className="field">
              Security registration fee
              <input
                name="securityRegistrationFee"
                type="number"
                step="1000"
                defaultValue={settings.securityRegistrationFee}
                required
              />
            </label>

            <label className="field">
              Stamp duty fee
              <input
                name="stampDutyFee"
                type="number"
                step="1000"
                defaultValue={settings.stampDutyFee}
                required
              />
            </label>

            <label className="field">
              De-caveating charge
              <input
                name="decaveatingFee"
                type="number"
                step="1000"
                defaultValue={settings.decaveatingFee}
                required
              />
            </label>

            <label className="field">
              Minimum loan amount
              <input
                name="minimumAmount"
                type="number"
                step="100"
                defaultValue={settings.minimumAmount}
                required
              />
            </label>

            <label className="field">
              Maximum loan amount
              <input
                name="maximumAmount"
                type="number"
                step="100"
                defaultValue={settings.maximumAmount}
                required
              />
            </label>

            <label className="field">
              Default term (months)
              <input
                name="defaultTermMonths"
                type="number"
                step="1"
                defaultValue={settings.defaultTermMonths}
                required
              />
            </label>
          </div>

          <div className="status-row">
            <p className="muted">Last updated: {new Date(settings.updatedAt).toLocaleString()}</p>
            <button className="button" type="submit">
              Save settings
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
