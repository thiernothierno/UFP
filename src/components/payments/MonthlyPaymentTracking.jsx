import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import "./payment.css";

const formatCurrency = (amount) =>
  Number(amount || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

const MonthlyPaymentTracking = ({
  monthlyValues,
  setMonthlyValues,
  readOnly = false,
  isLoading = false,
  savingCell = null,
  onSavePayment,
}) => {
  // state variable to hold specific user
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
    {
      key: "Y_fee",
      label: t.member_payments.all_payments.months_and_total.y_fee,
    },
  ];
  const [currentMonth] = useState(() => months[new Date().getMonth()].key);

  // function that handle individual cell without affect others.
  const handleMonthlyFee = (id, month, value) => {
    if (readOnly) return;

    setMonthlyValues((prevRows) =>
      prevRows.map((row) => (row.id === id ? { ...row, [month]: value } : row)),
    );
  };

  // function that calculate the total amount paid by each member
  const calculateTotal = (row) => {
    return months.reduce((total, month) => {
      return total + (Number(row[month.key]) || 0);
    }, 0);
  };

  // Grand total for all members per month
  const grandTotal = monthlyValues.reduce((sum, row) => {
    return sum + calculateTotal(row);
  }, 0);

  // Function that filter user by id or first name
  const filteredRows = monthlyValues.filter(
    (row) =>
      String(row.member_number ?? row.id)
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      row.First_Name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div>
      <h2>{t.member_payments.all_payments.title}</h2>
      {/* Input search bar */}
      <input
        type="text"
        placeholder={t.member_payments.search.placeholder}
        className="search-bar-payment"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {isLoading ? (
        <p role="status">Loading payment records...</p>
      ) : (
        <div className="payment-table-wrapper table-scroll-wrapper">
          <table className="payment-table">
            <thead>
              <tr>
                <th>{t.member_payments.id}</th>
                <th>{t.member_payments.first_name}</th>
                <th>{t.member_payments.last_name}</th>
                {months.map(({ key, label }) => (
                  <th
                    className={
                      key === currentMonth
                        ? "current-month-column"
                        : undefined
                    }
                    key={key}
                  >
                    {label}
                  </th>
                ))}
                <th>{t.member_payments.all_payments.months_and_total.total}</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.id}>
                  <td>{row.member_number ?? row.id}</td>
                  <td>{row.First_Name}</td>
                  <td>{row.Last_Name}</td>

                  {months.map(({ key, label }) => (
                    <td
                      className={readOnly ? "payment-cell" : undefined}
                      key={key}
                    >
                      {readOnly ? (
                        row[key] === "" || row[key] == null ? (
                          "-"
                        ) : (
                          formatCurrency(row[key])
                        )
                      ) : (
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="0.00"
                          value={row[key]}
                          className="custom-input"
                          disabled={savingCell !== null}
                          onChange={(e) =>
                            handleMonthlyFee(row.id, key, e.target.value)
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
                              onSavePayment?.({
                                memberId: row.member_id,
                                month: key,
                                value: event.currentTarget.value,
                              });
                            }
                          }}
                          aria-label={`${label} payment for ${row.First_Name} ${row.Last_Name}`}
                        />
                      )}
                    </td>
                  ))}
                  <td>
                    <strong>{formatCurrency(calculateTotal(row))}</strong>
                  </td>
                </tr>
              ))}
              <tr className="payment-total-row">
                <td colSpan="3">
                  {t.member_payments.all_payments.months_and_total.grand_total}
                </td>

                {months.map(({ key }) => (
                  <td key={key}>
                    {formatCurrency(
                      monthlyValues.reduce(
                        (sum, row) => sum + (Number(row[key]) || 0),
                        0,
                      ),
                    )}
                  </td>
                ))}

                <td>
                  <strong>{formatCurrency(grandTotal)}</strong>
                </td>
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
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MonthlyPaymentTracking;
