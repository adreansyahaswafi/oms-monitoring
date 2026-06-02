import { TrendLineChart } from "@/components/dashboard-charts";
import { MetricCard } from "@/components/metric-card";
import { PageHeader } from "@/components/page-header";
import { analyticsCards, ordersTrend, topInsights } from "@/lib/mock-data";

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader
        title="Analytics"
        description="Operational analytics, trend analysis, and peak order insights."
      />

      <div className="kpi-grid">
        {analyticsCards.map((item) => (
          <MetricCard
            key={item.label}
            label={item.label}
            value={item.value}
            changeLabel={item.note}
            tone="blue"
          />
        ))}
      </div>

      <div className="chart-grid">
        <article className="panel chart-card xl:col-span-7">
          <div className="section-heading">
            <div>
              <h2>Volume & Success Trend</h2>
              <p>Track volume trend, revenue trend proxy, and failure signals.</p>
            </div>
          </div>
          <TrendLineChart
            data={ordersTrend}
            lines={[
              { key: "total", name: "Order Volume", color: "#246bff" },
              { key: "success", name: "Successful Orders", color: "#20b26c" }
            ]}
          />
        </article>

        <article className="panel xl:col-span-5">
          <div className="section-heading pt-2">
            <div>
              <h2>Top Insights</h2>
              <p>Highlights supporting faster operational decisions.</p>
            </div>
          </div>
          <div className="insight-list pt-2">
            {topInsights.map((item) => (
              <div key={item.title} className="list-card">
                <strong>{item.title}</strong>
                <p className="helper-text">{item.detail}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </>
  );
}
