import { IncidentsTable } from "@/components/data-table";
import { SummaryDonutChart } from "@/components/dashboard-charts";
import { MetricCard } from "@/components/metric-card";
import { PageHeader } from "@/components/page-header";
import { incidentMetrics, incidents, incidentSeverity } from "@/lib/mock-data";

export default function IncidentsPage() {
  return (
    <>
      <PageHeader
        title="Incidents"
        description="Monitor and manage operational incidents affecting OMS performance."
        actions={<button className="primary-button" type="button">Create Incident</button>}
      />

      <div className="kpi-grid">
        {incidentMetrics.map((item, index) => (
          <MetricCard
            key={item.label}
            label={item.label}
            value={item.value}
            changeLabel={item.note}
            tone={index < 2 ? "red" : "green"}
          />
        ))}
      </div>

      <div className="chart-grid">
        <article className="table-shell xl:col-span-8">
          <div className="table-head">
            <div>
              <h3>Incident List</h3>
              <p className="table-meta">Current and recent operational incidents.</p>
            </div>
          </div>
          <IncidentsTable rows={incidents} />
        </article>

        <article className="panel chart-card xl:col-span-4">
          <div className="section-heading">
            <div>
              <h2>Incidents by Severity</h2>
              <p>Distribution of issue criticality.</p>
            </div>
          </div>
          <SummaryDonutChart
            data={incidentSeverity}
            centerLabel="Total Incidents"
            centerValue="15"
          />
        </article>
      </div>
    </>
  );
}
