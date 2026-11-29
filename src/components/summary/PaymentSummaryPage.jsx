import PaymentSummary from "./PaymentSummary";

const PaymentSummaryPage = ({ paymentRows, infractionRows, year }) => {
  return (
    <PaymentSummary
      paymentRows={paymentRows}
      infractionRows={infractionRows}
      year={year}
    />
  );
};

export default PaymentSummaryPage;
