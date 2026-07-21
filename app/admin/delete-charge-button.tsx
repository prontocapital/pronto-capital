"use client";

type Props = {
  chargeId: number;
  chargeName: string;
};

export function DeleteChargeButton({ chargeId, chargeName }: Props) {
  return (
    <button
      className="admin-charge-delete-button"
      name="chargeDelete"
      type="submit"
      value={chargeId}
      onClick={(event) => {
        const confirmed = window.confirm(`Delete "${chargeName}"? This change will be saved now.`);

        if (!confirmed) {
          event.preventDefault();
        }
      }}
    >
      Delete
    </button>
  );
}
