import { PageHeader } from "@/components/page-header";
import { orderDetail } from "@/lib/mock-data";

export default function OrderDetailPage() {
  return (
    <>
      <PageHeader
        title={`Order Detail - ${orderDetail.orderId}`}
        description="General information, timeline tracking, and activity log."
      />

      <div className="detail-grid">
        <article className="summary-card">
          <h3>Customer Information</h3>
          <strong>{orderDetail.customer.name}</strong>
          <p className="helper-text">Customer ID: {orderDetail.customer.customerId}</p>
          <p className="helper-text">{orderDetail.customer.email}</p>
        </article>

        <article className="summary-card">
          <h3>Product Information</h3>
          <strong>{orderDetail.product.name}</strong>
          <p className="helper-text">Category: {orderDetail.product.category}</p>
          <p className="helper-text">Value: {orderDetail.product.amount}</p>
        </article>

        <article className="summary-card">
          <h3>Payment Information</h3>
          <strong>{orderDetail.payment.method}</strong>
          <p className="helper-text">Status: {orderDetail.payment.status}</p>
          <p className="helper-text">Reference: {orderDetail.payment.reference}</p>
        </article>
      </div>

      <div className="detail-grid">
        <article className="panel">
          <div className="section-heading">
            <div>
              <h2>Timeline Tracking</h2>
              <p>Operational steps for this order lifecycle.</p>
            </div>
          </div>
          <div className="timeline">
            {orderDetail.timeline.map((item) => (
              <div key={item.title} className="timeline-item">
                <div className="timeline-marker" />
                <div className="timeline-copy">
                  <strong>{item.title}</strong>
                  <p className="helper-text">{item.note}</p>
                  <small>{item.time}</small>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="section-heading">
            <div>
              <h2>Activity Log</h2>
              <p>Recent operational actions for this order.</p>
            </div>
          </div>
          <div className="timeline">
            {orderDetail.activityLog.map((item) => (
              <div key={`${item.actor}-${item.time}`} className="activity-item">
                <div className="timeline-marker" />
                <div className="activity-copy">
                  <strong>{item.actor}</strong>
                  <p className="helper-text">{item.action}</p>
                  <small>{item.time}</small>
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </>
  );
}
