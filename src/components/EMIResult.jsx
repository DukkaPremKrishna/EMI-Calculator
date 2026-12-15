import SummaryCard from './SummaryCard.jsx';

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

function EMIResult({ result, principal }) {
  if (!result) {
    return (
      <section className="result-panel empty-result" aria-live="polite">
        <span className="result-kicker">YOUR ESTIMATED EMI</span>
        <div>
          <h2>Check your loan details</h2>
          <p>Enter valid values in all three fields to see your EMI estimate.</p>
        </div>
      </section>
    );
  }

  const principalShare = (principal / result.totalPayment) * 100;

  return (
    <section className="result-panel" aria-live="polite" aria-label="EMI results">
      <span className="result-kicker">YOUR ESTIMATED EMI</span>
      <p className="emi-value">
        {formatCurrency(result.emi)}
        <span>/month</span>
      </p>

      <div className="summary-list">
        <SummaryCard label="Principal amount" value={formatCurrency(principal)} />
        <SummaryCard label="Total interest" value={formatCurrency(result.totalInterest)} />
        <SummaryCard
          label="Total payment"
          value={formatCurrency(result.totalPayment)}
          highlight
        />
      </div>

      <div className="breakdown" aria-label="Principal and interest breakdown">
        <div className="principal-bar" style={{ width: `${principalShare}%` }} />
        <div className="interest-bar" />
      </div>
      <div className="legend">
        <span><i className="dot principal-dot" /> Principal</span>
        <span><i className="dot interest-dot" /> Interest</span>
      </div>
    </section>
  );
}

export default EMIResult;