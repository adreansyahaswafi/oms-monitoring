import { MetricCard } from "@/components/metric-card";
import { PageHeader } from "@/components/page-header";
import { TrendBarChart, TrendLineChart } from "@/components/dashboard-charts";
import { breachTrend, slaSummary, slaTrend } from "@/lib/mock-data";

export default function SlaMonitorPage() {
  return (
    <>
      <PageHeader
        title="SLA Monitor"
        description="Track OMS processing SLA, fulfillment SLA, and service achievement."
      />

      <div className="kpi-grid">
        {slaSummary.map((item) => (
          <MetricCard
            key={item.label}
            label={item.label}
            value={item.value}
            changeLabel={item.note}
            tone={item.label === "SLA Breach" ? "red" : "green"}
          />
        ))}
      </div>

      <div className="chart-grid">
        <article className="panel chart-card xl:col-span-7">
          <div className="section-heading">
            <div>
              <h2>SLA Achievement Trend</h2>
              <p>Daily achievement across the last 7 days.</p>
            </div>
          </div>
          <TrendLineChart
            data={slaTrend}
            lines={[{ key: "value", name: "SLA Achievement", color: "#20b26c" }]}
            valueSuffix="%"
          />
        </article>

        <article className="panel chart-card xl:col-span-5">
          <div className="section-heading">
            <div>
              <h2>SLA Breach Trend</h2>
              <p>Number of incidents that breached target SLA.</p>
            </div>
          </div>
          <TrendBarChart data={breachTrend} color="#ef5a5a" name="Breach Count" />
        </article>
      </div>
    </>
  );
}
