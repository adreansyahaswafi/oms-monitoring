export function MetricCard({ label, value, changeLabel, tone = "blue" }) {
  return (
    <article className="metric-card">
      <div className="metric-card__head">
        <span className="metric-card__label">{label}</span>
        <div className={`metric-icon ${tone}`}>●</div>
      </div>
      <strong>{value}</strong>
      <small>{changeLabel}</small>
    </article>
  );
}
