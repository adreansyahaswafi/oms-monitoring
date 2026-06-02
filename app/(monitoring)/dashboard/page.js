import { OrdersTable } from "@/components/data-table";
import {
  SummaryDonutChart,
  TrendLineChart
} from "@/components/dashboard-charts";
import { MetricCard } from "@/components/metric-card";
import { PageHeader } from "@/components/page-header";
import {
  dashboardSummary,
  ordersTrend,
  recentOrders,
  statusDistribution,
  systemHealth
} from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard Overview"
        description="Real-time overview of your OMS operations."
        actions={
          <>
            <button className="tag-button" type="button">May 20, 2026 - May 26, 2026</button>
            <button className="ghost-button" type="button">Customize</button>
          </>
        }
      />

      <div className="kpi-grid">
        {dashboardSummary.map((item) => (
          <MetricCard key={item.label} {...item} />
        ))}
      </div>

      <div className="chart-grid">
        <article className="panel chart-card xl:col-span-5">
          <div className="section-heading">
            <div>
              <h2>Orders Trend</h2>
              <p>Daily order volume and successful orders.</p>
            </div>
            <button className="tag-button" type="button">Last 7 Days</button>
          </div>
          <TrendLineChart
            data={ordersTrend}
            lines={[
              { key: "total", name: "Total Orders", color: "#246bff" },
              { key: "success", name: "Successful Orders", color: "#20b26c" }
            ]}
          />
        </article>

        <article className="panel chart-card xl:col-span-4">
          <div className="section-heading">
            <div>
              <h2>Order Status Distribution</h2>
              <p>Breakdown across current lifecycle states.</p>
            </div>
            <button className="tag-button" type="button">Last 7 Days</button>
          </div>
          <SummaryDonutChart
            data={statusDistribution}
            centerLabel="Total Orders"
            centerValue="15,234"
          />
        </article>

        <article className="panel xl:col-span-3">
          <div className="section-heading">
            <div>
              <h2>Operational Health</h2>
              <p>Live service status across OMS infrastructure.</p>
            </div>
          </div>
          <div className="health-grid">
            {systemHealth.map((item) => (
              <div key={item.label} className="health-item">
                <div className="health-item__head">
                  <div>
                    <span className="metric-card__label">{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                  <span className="health-pill">Healthy</span>
                </div>
                <p className="helper-text">{item.note}</p>
              </div>
            ))}
          </div>
        </article>
      </div>

      <article className="table-shell">
        <div className="table-head">
          <div>
            <h3>Recent Orders</h3>
            <p className="table-meta">Latest operational orders requiring visibility.</p>
          </div>
          <button className="text-button" type="button">View All Orders</button>
        </div>
        <OrdersTable rows={recentOrders} />
      </article>
    </>
  );
}
