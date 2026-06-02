import { OrdersTable } from "@/components/data-table";
import { PageHeader } from "@/components/page-header";
import { allOrders } from "@/lib/mock-data";

export default function OrdersPage() {
  return (
    <>
      <PageHeader
        title="Orders"
        description="Monitor and search all orders in near real time."
        actions={
          <>
            <button className="ghost-button orders-action-button" type="button">Refresh</button>
            <button className="primary-button orders-action-button" type="button">Export</button>
          </>
        }
      />

      <section className="filter-bar">
        <div className="filters-grid">
          <input className="filter-input" placeholder="Search Order ID or Customer ID" />
          <select className="filter-select" defaultValue="all">
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
          <select className="filter-select" defaultValue="all">
            <option value="all">All Channels</option>
            <option value="web">Web</option>
            <option value="app">Mobile App</option>
            <option value="marketplace">Marketplace</option>
          </select>
          <button className="tag-button" type="button">May 20, 2026 - May 26, 2026</button>
        </div>
      </section>

      <article className="table-shell">
        <div className="table-head">
          <div>
            <h3>Order Monitoring Table</h3>
            <p className="table-meta">Showing 8 orders from dummy monitoring dataset.</p>
          </div>
        </div>
        <OrdersTable rows={allOrders} />
      </article>
    </>
  );
}
