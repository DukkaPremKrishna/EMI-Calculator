function SummaryCard({ label, value, highlight = false }) {
  return (
    <div className={`summary-card ${highlight ? 'highlight' : ''}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default SummaryCard;