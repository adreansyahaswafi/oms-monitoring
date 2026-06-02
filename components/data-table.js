import { SeverityBadge, ReportBadge, SlaBadge, StatusBadge } from "@/components/status-badge";

export function OrdersTable({ rows }) {
  return (
    <div className="table-wrapper orders-table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Channel</th>
            <th>Status</th>
            <th>SLA</th>
            <th>Processing Time</th>
            <th>Created At</th>
            <th>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.orderId}>
              <td>{row.orderId}</td>
              <td>{row.customer}</td>
              <td>{row.channel}</td>
              <td><StatusBadge value={row.status} /></td>
              <td><SlaBadge value={row.sla} /></td>
              <td>{row.processingTime}</td>
              <td>{row.createdAt}</td>
              <td>{row.updatedAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function IncidentsTable({ rows }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Incident ID</th>
            <th>Type</th>
            <th>Severity</th>
            <th>Status</th>
            <th>Updated At</th>
            <th>Assignee</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.type}</td>
              <td><SeverityBadge value={row.severity} /></td>
              <td><ReportBadge value={row.status} /></td>
              <td>{row.updatedAt}</td>
              <td>{row.assignee}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ReportsTable({ rows }) {
  return (
    <div className="table-wrapper reports-table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Report</th>
            <th>Format</th>
            <th>Generated At</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.title}>
              <td>{row.title}</td>
              <td>{row.format}</td>
              <td>{row.generatedAt}</td>
              <td><ReportBadge value={row.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
