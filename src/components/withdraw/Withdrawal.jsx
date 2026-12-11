import React, { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

import "./withdrawal.css";

const formatCurrency = (amount, language) =>
  Number(amount || 0).toLocaleString(language === "fr" ? "fr-FR" : "en-US", {
    style: "currency",
    currency: "USD",
  });

const formatDate = (date, language) => {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat(
    language === "fr" ? "fr-FR" : "en-US",
  ).format(new Date(year, month - 1, day));
};

const Withdrawal = ({
  records,
  onEdit,
  onDelete,
  canEdit,
  canDelete,
  canAdd,
  isDeleting,
  isLoading,
  loadError,
}) => {
  const { t, language } = useLanguage();
  const [selectedYear, setSelectedYear] = useState("all");
  const years = [...new Set(records.map((record) => record.date.slice(0, 4)))]
    .filter(Boolean)
    .sort((firstYear, secondYear) => secondYear.localeCompare(firstYear));
  // Keep the table total in sync with the selected year.
  const activeYear =
    selectedYear !== "all" && !years.includes(selectedYear)
      ? "all"
      : selectedYear;
  const filteredRecords =
    activeYear === "all"
      ? records
      : records.filter((record) => record.date.startsWith(`${activeYear}-`));
  const totalAmount = filteredRecords.reduce(
    (total, record) => total + Number(record.amount),
    0,
  );

  return (
    <section
      className="withdraw-records"
      aria-labelledby="withdraw-records-title"
    >
      <div className="withdraw-records-header">
        <h2 id="withdraw-records-title">
          {t.withdrawal.submitted_withdrawal.title}
        </h2>
        <div className="withdraw-year-filter">
          <label htmlFor="withdraw-year">
            {t.withdrawal.submitted_withdrawal.year}
          </label>
          <select
            id="withdraw-year"
            value={activeYear}
            onChange={(event) => setSelectedYear(event.target.value)}
          >
            <option value="all">
              {t.withdrawal.submitted_withdrawal.all_years}
            </option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        className="withdraw-summary"
        aria-label={t.withdrawal.accessibility.totals}
      >
        <div>
          <span>{t.withdrawal.submitted_withdrawal.total_withdrawal}</span>
          <strong>{filteredRecords.length}</strong>
        </div>
        <div>
          <span>{t.withdrawal.submitted_withdrawal.total_amount}</span>
          <strong>{formatCurrency(totalAmount, language)}</strong>
        </div>
      </div>

      {isLoading ? null : loadError ? null : records.length === 0 ? (
        <div className="withdraw-empty">
          <strong>
            {t.withdrawal.submitted_withdrawal.no_withdrawal_submitted}
          </strong>
          <p>
            {canAdd
              ? t.withdrawal.submitted_withdrawal
                  .use_above_form_to_add_withdrawal
              : t.withdrawal.submitted_withdrawal.displaying_withdrawal}
          </p>
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="withdraw-empty">
          <strong>
            {t.withdrawal.submitted_withdrawal.no_withdrawals_found}
          </strong>
          <p>
            {t.withdrawal.submitted_withdrawal.no_withdrawals_found_description}
          </p>
        </div>
      ) : (
        <div
          className={`withdraw-records-grid${canEdit || canDelete ? "" : " withdraw-records-grid--view-only"}`}
          role="table"
          aria-label={t.withdrawal.accessibility.records}
        >
          <div className="withdraw-record-heading" role="row">
            <span role="columnheader">{t.withdrawal.date}</span>
            <span role="columnheader">{t.withdrawal.receiver}</span>
            <span role="columnheader">{t.withdrawal.reason}</span>
            <span role="columnheader">{t.withdrawal.amount}</span>
            {(canEdit || canDelete) && (
              <span role="columnheader">
                {t.withdrawal.submitted_withdrawal.actions}
              </span>
            )}
          </div>
          {filteredRecords.map((record) => (
            <div className="withdraw-record-row" role="row" key={record.id}>
              <span role="cell" data-label={t.withdrawal.date}>
                {formatDate(record.date, language)}
              </span>
              <span role="cell" data-label={t.withdrawal.receiver}>
                {record.receiver}
              </span>
              <span role="cell" data-label={t.withdrawal.reason}>
                {record.reason}
              </span>
              <span role="cell" data-label={t.withdrawal.amount}>
                {formatCurrency(record.amount, language)}
              </span>
              {(canEdit || canDelete) && (
                <div
                  role="cell"
                  data-label={t.withdrawal.submitted_withdrawal.actions}
                  className="withdraw-record-actions"
                >
                  {canEdit && (
                    <button
                      className="withdraw-edit-button"
                      type="button"
                      onClick={() => onEdit(record)}
                      aria-label={t.withdrawal.accessibility.edit_for.replace(
                        "{receiver}",
                        record.receiver,
                      )}
                      title={
                        t.withdrawal.submitted_withdrawal.edit_withdrawal
                      }
                      disabled={isDeleting}
                    >
                      {t.withdrawal.submitted_withdrawal.edit}
                    </button>
                  )}
                  {canDelete && (
                    <button
                      className="withdraw-delete-button"
                      type="button"
                      onClick={() => {
                        if (
                          window.confirm(
                            t.withdrawal.submitted_withdrawal.delete_confirmation.replace(
                              "{receiver}",
                              record.receiver,
                            ),
                          )
                        ) {
                          onDelete(record.id);
                        }
                      }}
                      aria-label={t.withdrawal.accessibility.delete_for.replace(
                        "{receiver}",
                        record.receiver,
                      )}
                      title={
                        t.withdrawal.submitted_withdrawal.delete_withdrawal
                      }
                      disabled={isDeleting}
                    >
                      {isDeleting
                        ? t.withdrawal.status.deleting
                        : t.withdrawal.submitted_withdrawal.delete}
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Withdrawal;
