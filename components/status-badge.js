function normalize(value = "") {
  return value.toLowerCase().replace(/\s+/g, "-");
}

export function StatusBadge({ value }) {
  const tone =
    value === "Completed"
      ? "status-success"
      : value === "Pending"
        ? "status-pending"
        : value === "Failed"
          ? "status-failed"
          : "status-cancelled";

  return <span className={`status-badge ${tone}`}>{value}</span>;
}

export function SlaBadge({ value }) {
  const tone =
    value === "OK"
      ? "sla-ok"
      : value === "At Risk"
        ? "sla-watch"
        : value === "Breached"
          ? "sla-breach"
          : "status-cancelled";

  return <span className={`sla-badge ${tone}`}>{value}</span>;
}

export function SeverityBadge({ value }) {
  return (
    <span className={`severity-badge severity-${normalize(value)}`}>
      {value}
    </span>
  );
}

export function ReportBadge({ value }) {
  return (
    <span className={`report-chip report-${normalize(value)}`}>
      {value}
    </span>
  );
}
