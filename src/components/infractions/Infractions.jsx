import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import "./infractions.css";

const formatCurrency = (amount) =>
  Number(amount || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

const Infractions = ({
  rows,
  setRows,
  readOnly = false,
  isLoading = false,
  savingCell = null,
  onSaveInfraction,
}) => {
  // Search state
  const [searchTerm, setSearchTerm] = useState("");
  const { t } = useLanguage();
  const months = [
    { key: "Jan", label: t.member_payments.all_payments.months_and_total.jan },
    { key: "Fev", label: t.member_payments.all_payments.months_and_total.fev },
    { key: "Mar", label: t.member_payments.all_payments.months_and_total.mar },
    { key: "Apr", label: t.member_payments.all_payments.months_and_total.apr },
    { key: "May", label: t.member_payments.all_payments.months_and_total.may },
    { key: "Jun", label: t.member_payments.all_payments.months_and_total.jun },
    { key: "Jul", label: t.member_payments.all_payments.months_and_total.jul },
    { key: "Aug", label: t.member_payments.all_payments.months_and_total.aug },
    { key: "Sep", label: t.member_payments.all_payments.months_and_total.sep },
    { key: "Oct", label: t.member_payments.all_payments.months_and_total.oct },
    { key: "Nov", label: t.member_payments.all_payments.months_and_total.nov },
    { key: "Dec", label: t.member_payments.all_payments.months_and_total.dec },
  ];
  const categories = [
    {
      key: "MSG",
      label: t.member_payments.all_infractions.infraction_detail.messenger,
    },
    {
      key: "Late",
      label: t.member_payments.all_infractions.infraction_detail.late,
    },
    {
      key: "Absence",
      label: t.member_payments.all_infractions.infraction_detail.absence,
    },
  ];
  const [currentMonth] = useState(() => months[new Date().getMonth()].key);

  // Update an individual infraction
  const handleChange = (id, monthKey, categoryKey, value) => {
    if (readOnly) return;

    const field = `${monthKey}_${categoryKey}`;

    setRows((prevRows) =>
      prevRows.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
  };

  // Calculate annual total for each member
  const calculateTotal = (row) => {
    return months.reduce((total, month) => {
      return (
        total +
        categories.reduce((monthTotal, category) => {
          return (
            monthTotal +
            (Number(row[`${month.key}_${category.key}`]) || 0)
          );
        }, 0)
      );
    }, 0);
  };

  // Calculate monthly totals across all members
  const calculateMonthlyTotal = (monthKey, categoryKey) => {
    return rows.reduce((total, row) => {
      return total + (Number(row[`${monthKey}_${categoryKey}`]) || 0);
    }, 0);
  };

  // Calculate grand total
  const grandTotal = rows.reduce(
    (total, row) => total + calculateTotal(row),
    0,
  );

  // Search by ID or First Name
  const filteredRows = rows.filter(
    (row) =>
      String(row.member_number ?? row.id)
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase()) ||
      row.First_Name.toLowerCase().includes(searchTerm.trim().toLowerCase()),
  );

  return (
    <div>
      <h2>{t.member_payments.all_infractions.title}</h2>
      {/* <p>Infraction amounts are recorded in USD.</p> */}

      {/* Search */}
      <input
        type="text"
        className="search-bar-infraction"
        placeholder={t.member_payments.search.placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {isLoading ? (
        <p role="status">Loading infraction records...</p>
      ) : (
        <>
          {savingCell !== null && (
            <p role="status">Saving infraction amount...</p>
          )}
          <div className="table-scroll-wrapper">
            <table
              className="infraction-table"
              border="1"
              cellPadding="8"
              style={{ borderCollapse: "collapse" }}
            >
              {/* TABLE HEADER */}
              <thead>
                <tr>
                  <th rowSpan="2">{t.member_payments.id}</th>
                  <th rowSpan="2">{t.member_payments.first_name}</th>
                  <th rowSpan="2">{t.member_payments.last_name}</th>

                  {months.map(({ key, label }) => (
                    <th
                      className={
                        key === currentMonth
                          ? "current-month-column"
                          : undefined
                      }
                      key={key}
                      colSpan="3"
                    >
                      {label}
                    </th>
                  ))}

                  <th rowSpan="2">
                    {t.member_payments.all_payments.months_and_total.total}
                  </th>
                </tr>

                <tr>
                  {months.map((month) =>
                    categories.map((category) => (
                      <th key={`${month.key}_${category.key}`}>
                        {category.label}
                      </th>
                    )),
                  )}
                </tr>
              </thead>

              {/* TABLE BODY */}
              <tbody>
                {filteredRows.map((row) => (
                  <tr key={row.id}>
                    <td>{row.member_number ?? row.id}</td>
                    <td>{row.First_Name}</td>
                    <td>{row.Last_Name}</td>

                    {months.map((month) =>
                      categories.map((category) => {
                        const field = `${month.key}_${category.key}`;

                        return (
                          <td
                            className={readOnly ? "payment-cell" : undefined}
                            key={field}
                          >
                            {readOnly ? (
                              row[field] === "" || row[field] == null ? (
                                "-"
                              ) : (
                                formatCurrency(row[field])
                              )
                            ) : (
                              <input
                                type="number"
                                className="custom-input"
                                min="0"
                                step="0.01"
                                placeholder="0.00"
                                value={row[field]}
                                style={{ width: "88px" }}
                                disabled={savingCell !== null}
                                onChange={(e) =>
                                  handleChange(
                                    row.id,
                                    month.key,
                                    category.key,
                                    e.target.value,
                                  )
                                }
                                onFocus={(event) => {
                                  event.currentTarget.dataset.originalValue =
                                    event.currentTarget.value;
                                }}
                                onBlur={(event) => {
                                  if (
                                    event.currentTarget.value !==
                                    event.currentTarget.dataset.originalValue
                                  ) {
                                    onSaveInfraction?.({
                                      memberId: row.member_id,
                                      field,
                                      value: event.currentTarget.value,
                                    });
                                  }
                                }}
                                aria-label={`${month.label} ${category.label} dollar amount for ${row.First_Name} ${row.Last_Name}`}
                              />
                            )}
                          </td>
                        );
                      }),
                    )}

                    {/* MEMBER TOTAL */}
                    <td>
                      <strong>{formatCurrency(calculateTotal(row))}</strong>
                    </td>
                  </tr>
                ))}

                {filteredRows.length === 0 && (
                  <tr>
                    <td colSpan="41">No members found.</td>
                  </tr>
                )}
              </tbody>

              {/* TABLE FOOTER */}
              <tfoot>
                <tr>
                  <th colSpan="3">
                    {
                      t.member_payments.all_payments.months_and_total
                        .grand_total
                    }
                  </th>

                  {months.map((month) =>
                    categories.map((category) => (
                      <th key={`${month.key}_${category.key}`}>
                        {formatCurrency(
                          calculateMonthlyTotal(month.key, category.key),
                        )}
                      </th>
                    )),
                  )}

                  <th>{formatCurrency(grandTotal)}</th>
                </tr>
                {filteredRows.length === 0 && (
                  <tr>
                    <td colSpan="16">
                      {" "}
                      {
                        t.member_payments.all_payments.months_and_total
                          .no_member_found
                      }
                    </td>
                  </tr>
                )}
              </tfoot>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default Infractions;
