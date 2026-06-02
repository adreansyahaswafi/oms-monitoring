import { ReportsTable } from "@/components/data-table";
import { PageHeader } from "@/components/page-header";
import { reports } from "@/lib/mock-data";

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Reports"
        description="Generate operational reports in PDF, Excel, and CSV formats."
        actions={
          <>
            <button className="ghost-button orders-action-button" type="button">Schedule Report</button>
            <button className="primary-button orders-action-button" type="button">Generate Report</button>
          </>
        }
      />

      <div className="reports-grid">
        <article className="summary-card xl:col-span-6">
          <h3>Daily Operational Report</h3>
          <p className="helper-text">Summarizes order volume, success rate, incident trend, and revenue snapshot.</p>
          <div className="report-actions">
            <button className="tag-button" type="button">PDF</button>
            <button className="tag-button" type="button">Excel</button>
          </div>
        </article>

        <article className="summary-card xl:col-span-6">
          <h3>Incident Report</h3>
          <p className="helper-text">Aggregates critical incidents, resolution time, and escalation effectiveness.</p>
          <div className="report-actions">
            <button className="tag-button" type="button">PDF</button>
            <button className="tag-button" type="button">CSV</button>
          </div>
        </article>
      </div>

      <article className="table-shell">
        <div className="table-head">
          <div>
            <h3>Recent Report Jobs</h3>
            <p className="table-meta">Latest generated reports from the dummy dataset.</p>
          </div>
        </div>
        <ReportsTable rows={reports} />
      </article>
    </>
  );
}
