import React, { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import "./withdrawal.css";

const fields = [
  { name: "date", type: "date" },
  { name: "receiver", type: "text" },
  { name: "reason", type: "text" },
  { name: "amount", type: "number" },
];

const emptyValues = {
  date: "",
  receiver: "",
  reason: "",
  amount: "",
};

const WithdrawalForm = ({
  onSubmit,
  onUpdate,
  editingRecord,
  onCancelEdit,
  isSaving = false,
  saveError = "",
}) => {
  const [isAdding, setIsAdding] = useState(true);
  const [values, setValues] = useState({ ...emptyValues });
  const [errors, setErrors] = useState({});
  const isFormVisible = isAdding || Boolean(editingRecord);

  const { t } = useLanguage();

  useEffect(() => {
    if (editingRecord) {
      setIsAdding(true);
      setValues({
        date: editingRecord.date,
        receiver: editingRecord.receiver,
        reason: editingRecord.reason,
        amount: String(editingRecord.amount),
      });
      setErrors({});
    } else {
      setIsAdding(true);
      setValues({ ...emptyValues });
      setErrors({});
    }
  }, [editingRecord]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
  }

  // Validate explicitly so each field can show a helpful inline message.
  function validateValues() {
    const nextErrors = {};
    const amount = Number(values.amount);

    if (!values.date) {
      nextErrors.date = t.withdrawal.validation.date;
    }
    if (!values.receiver.trim()) {
      nextErrors.receiver = t.withdrawal.validation.receiver;
    }
    if (!values.reason.trim()) {
      nextErrors.reason = t.withdrawal.validation.reason;
    }
    if (!values.amount.trim()) {
      nextErrors.amount = t.withdrawal.validation.amount;
    } else if (!Number.isFinite(amount) || amount <= 0) {
      nextErrors.amount = t.withdrawal.validation.amount_must_be_positive;
    }

    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateValues();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const submittedRecord = {
      date: values.date,
      receiver: values.receiver.trim(),
      reason: values.reason.trim(),
      amount: Number(values.amount),
    };

    if (editingRecord) {
      onUpdate(editingRecord.id, submittedRecord);
      setIsAdding(true);
    } else {
      onSubmit(submittedRecord);
    }

    setValues({ ...emptyValues });
    setErrors({});
  }

  function handleCancelEdit() {
    setIsAdding(true);
    setValues({ ...emptyValues });
    setErrors({});
    onCancelEdit();
  }

  return (
    <section className="withdraw">
      <header className="withdraw-header">
        <h1>{t.withdrawal.title}</h1>
        <p>{t.withdrawal.description}</p>
      </header>
      <form noValidate onSubmit={handleSubmit}>
        {isFormVisible && (
          <div className="withdraw-table">
            {fields.map(({ name, type }) => {
              const errorId = `withdraw-${name}-error`;

              return (
                <div className="withdraw-field" key={name}>
                  <label htmlFor={`withdraw-${name}`}>
                    {t.withdrawal[name]}
                  </label>
                  {name === "amount" ? (
                    <div className="withdraw-amount-input">
                      <span aria-hidden="true">$</span>
                      <input
                        id={`withdraw-${name}`}
                        name={name}
                        type={type}
                        value={values[name]}
                        onChange={handleChange}
                        min="0.01"
                        step="0.01"
                        disabled={isSaving}
                        aria-invalid={Boolean(errors[name])}
                        aria-describedby={errors[name] ? errorId : undefined}
                      />
                    </div>
                  ) : (
                    <input
                      id={`withdraw-${name}`}
                      name={name}
                      type={type}
                      value={values[name]}
                      onChange={handleChange}
                      disabled={isSaving}
                      aria-invalid={Boolean(errors[name])}
                      aria-describedby={errors[name] ? errorId : undefined}
                    />
                  )}
                  {errors[name] && (
                    <span className="withdraw-error" id={errorId}>
                      {errors[name]}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {saveError && (
          <p role="alert" className="withdraw-save-error">
            {t.withdrawal.status.save_error_prefix} {saveError}
          </p>
        )}

        <div className="withdraw-actions">
          {isFormVisible && (
            <button type="submit" disabled={isSaving}>
              {isSaving
                ? t.withdrawal.status.saving
                : editingRecord
                  ? t.withdrawal.submitted_withdrawal.save_changes
                  : t.withdrawal.add_withdrawal}
            </button>
          )}
          {editingRecord ? (
            <button
              className="withdraw-secondary-button"
              type="button"
              onClick={handleCancelEdit}
              disabled={isSaving}
            >
              {t.withdrawal.submitted_withdrawal.cancel}
            </button>
          ) : null}
        </div>
      </form>
    </section>
  );
};

export default WithdrawalForm;
