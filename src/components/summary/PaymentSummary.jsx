import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import "./summary.css";

const paymentMonths = [
  "Jan",
  "Fev",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
  "Y_fee",
];

const infractionMonths = [
  "Jan",
  "Fev",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const categories = ["MSG", "Late", "Absence"];
const MONTHLY_PAYMENT_AMOUNT = 30;
const ANNUAL_FEE_AMOUNT = 50;
const LATE_ANNUAL_FEE_AMOUNT = 100;

const currency = (amount) =>
  amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

const PaymentSummary = ({ paymentRows, infractionRows, year }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [today, setToday] = useState(() => new Date());
  const { t } = useLanguage();

  useEffect(() => {
    const nextDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + 1,
    );
    const timerId = window.setTimeout(
      () => setToday(new Date()),
      nextDay.getTime() - today.getTime(),
    );

    return () => window.clearTimeout(timerId);
  }, [today]);

  // Calculate total payment for each member
  const calculatePaymentTotal = (row) => {
    return paymentMonths.reduce(
      (total, month) => total + (Number(row[month]) || 0),
      0,
    );
  };

  // Calculate infraction total for each member
  const calculateInfractionTotal = (row) => {
    return infractionMonths.reduce((total, month) => {
      return (
        total +
        categories.reduce(
          (monthTotal, category) =>
            monthTotal + (Number(row[`${month}_${category}`]) || 0),
          0,
        )
      );
    }, 0);
  };

  // Calculate monthly past due.
  const getMonthsPastDue = () => {
    if (year < today.getFullYear()) return infractionMonths.length;
    if (year > today.getFullYear()) return 0;

    return infractionMonths.filter(
      (_, monthIndex) => today >= new Date(year, monthIndex + 1, 1),
    ).length;
  };

  const monthsPastDue = getMonthsPastDue();

  // Calculate missing payment
  const calculateMissingPayment = (row) =>
    paymentMonths
      .slice(0, monthsPastDue)
      .reduce(
        (total, month) =>
          total +
          (row[month] == null || row[month] === ""
            ? MONTHLY_PAYMENT_AMOUNT
            : 0),
        0,
      );

  // Calculate unpaid annual fee
  const calculateUnpaidAnnualFee = (row) => {
    const isEligible = row.annualFeeEligible === true;
    const isUnpaid = row.Y_fee == null || row.Y_fee === "";

    if (!isEligible || !isUnpaid || year > today.getFullYear()) return 0;

    return today >= new Date(year, 11, 1)
      ? LATE_ANNUAL_FEE_AMOUNT
      : ANNUAL_FEE_AMOUNT;
  };

  // Match members and calculate their combined totals
  const summaryRows = paymentRows.map((paymentRow) => {
    const infractionRow = infractionRows.find(
      (row) => row.id === paymentRow.id,
    );

    const paymentTotal = calculatePaymentTotal(paymentRow);
    const missingPayment = calculateMissingPayment(paymentRow);
    const unpaidAnnualFee = calculateUnpaidAnnualFee(paymentRow);

    const infractionTotal = infractionRow
      ? calculateInfractionTotal(infractionRow)
      : 0;
    return {
      ...paymentRow,
      paymentTotal,
      missingPayment,
      unpaidAnnualFee,
      infractionTotal,
      combinedTotal: missingPayment + unpaidAnnualFee + infractionTotal,
    };
  });

  // Filter result by id or first name
  const filteredRows = summaryRows.filter(
    (row) =>
      String(row.member_number ?? row.id)
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase()) ||
      row.First_Name.toLowerCase().includes(searchTerm.trim().toLowerCase()),
  );

  // Calculate grand totals
  const grandPaidTotal = filteredRows.reduce(
    (total, row) => total + row.paymentTotal,
    0,
  );

  const grandMissingPaymentTotal = filteredRows.reduce(
    (total, row) => total + row.missingPayment,
    0,
  );

  const grandUnpaidAnnualFeeTotal = filteredRows.reduce(
    (total, row) => total + row.unpaidAnnualFee,
    0,
  );

  const grandInfractionTotal = filteredRows.reduce(
    (total, row) => total + row.infractionTotal,
    0,
  );

  const grandCombinedTotal =
    grandMissingPaymentTotal + grandUnpaidAnnualFeeTotal + grandInfractionTotal;

  return (
    <div>
      <h2>{t.member_payments.all_summary.title}</h2>
      <input
        type="text"
        placeholder={t.member_payments.search.placeholder}
        value={searchTerm}
        className="search-bar-summary"
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="table-scroll-wrapper">
        <table border="1" cellPadding="8" className="summary-table">
          <thead>
            <tr>
              <th>{t.member_payments.id}</th>
              <th>{t.member_payments.first_name}</th>
              <th>{t.member_payments.last_name}</th>
              <th>{t.member_payments.all_summary.total_paid}</th>
              <th>{t.member_payments.all_summary.total_missing_payment}</th>
              <th>{t.member_payments.all_summary.unpaid_annuel_fee}</th>
              <th>{t.member_payments.all_summary.total_infraction}</th>
              <th>{t.member_payments.all_summary.total_own}</th>
            </tr>
          </thead>

          <tbody>
            {filteredRows.map((row) => (
              <tr key={row.id}>
                <td>{row.member_number ?? row.id}</td>
                <td>{row.First_Name}</td>
                <td>{row.Last_Name}</td>

                <td>{currency(row.paymentTotal)}</td>

                <td>{currency(row.missingPayment)}</td>

                <td>{currency(row.unpaidAnnualFee)}</td>

                <td>{currency(row.infractionTotal)}</td>

                <td>
                  <strong>{currency(row.combinedTotal)}</strong>
                </td>
              </tr>
            ))}
          </tbody>

          <tfoot>
            <tr>
              <th colSpan="3">
                {" "}
                {t.member_payments.all_payments.months_and_total.grand_total}
              </th>

              <th>{currency(grandPaidTotal)}</th>

              <th>{currency(grandMissingPaymentTotal)}</th>

              <th>{currency(grandUnpaidAnnualFeeTotal)}</th>

              <th>{currency(grandInfractionTotal)}</th>

              <th>{currency(grandCombinedTotal)}</th>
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
    </div>
  );
};

export default PaymentSummary;
