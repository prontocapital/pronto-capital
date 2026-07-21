"use client";

import { useEffect, useRef, useState } from "react";
import type { ChargeFrequency } from "@/lib/charges";

type Props = {
  frequencies: readonly ChargeFrequency[];
};

function formatFrequency(value: ChargeFrequency) {
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
}

export function NewChargeModal({ frequencies }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function closeDialog() {
    setIsOpen(false);
    setFormKey((key) => key + 1);
  }

  return (
    <>
      <button className="button admin-new-charge-button" type="button" onClick={() => setIsOpen(true)}>
        New charge
      </button>

      <dialog
        ref={dialogRef}
        className="admin-charge-modal"
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClose={() => setIsOpen(false)}
      >
        <div className="admin-charge-modal-panel">
          <div className="admin-charge-modal-head">
            <div>
              <span className="trust-label">New charge</span>
              <h3>Add recurring cost</h3>
            </div>
            <button
              aria-label="Close new charge dialog"
              className="admin-modal-close"
              type="button"
              onClick={closeDialog}
            >
              x
            </button>
          </div>

          <div className="admin-charge-modal-fields" key={formKey}>
            <input disabled={!isOpen} name="chargeId" type="hidden" value={0} />
            <label className="admin-field">
              <span>Cost name</span>
              <input
                disabled={!isOpen}
                name="chargeName"
                type="text"
                placeholder="Tracking cost"
                required={isOpen}
              />
            </label>
            <label className="admin-field">
              <span>Amount</span>
              <input
                defaultValue={0}
                disabled={!isOpen}
                min={0}
                name="chargeAmount"
                required={isOpen}
                step={1000}
                type="number"
              />
            </label>
            <label className="admin-field">
              <span>Frequency</span>
              <select defaultValue="monthly" disabled={!isOpen} name="chargeFrequency">
                {frequencies.map((frequency) => (
                  <option key={frequency} value={frequency}>
                    {formatFrequency(frequency)}
                  </option>
                ))}
              </select>
            </label>
            <label className="admin-charge-toggle">
              <input
                defaultChecked
                disabled={!isOpen}
                name="chargeActive"
                type="checkbox"
                value={0}
              />
              <span>Active</span>
            </label>
          </div>

          <div className="admin-charge-modal-actions">
            <button className="button-ghost" type="button" onClick={closeDialog}>
              Cancel
            </button>
            <button className="button" type="submit">
              Save charge
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
