import { PageHeader } from "@/components/page-header";
import { notifications } from "@/lib/mock-data";

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Configuration overview for notifications, monitoring preferences, and audit readiness."
      />

      <div className="detail-grid">
        <article className="panel xl:col-span-6">
          <div className="section-heading">
            <div>
              <h2>Notification Center</h2>
              <p>Alert routing based on critical and warning triggers.</p>
            </div>
          </div>
          <div className="settings-card-grid pt-2">
            {notifications.map((item) => (
              <div key={item.title} className="list-card">
                <strong>{item.title}</strong>
                <p className="helper-text">{item.channel} · {item.level}</p>
                <p className="helper-text">{item.note}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="panel xl:col-span-6">
          <div className="section-heading">
            <div>
              <h2>Audit Log Scope</h2>
              <p>Tracked actions aligned with the PRD non-functional requirements.</p>
            </div>
          </div>
          <div className="settings-card-grid pt-2">
            <div className="list-card"><strong>Login Activity</strong><p className="helper-text">Track successful and failed authentication attempts.</p></div>
            <div className="list-card"><strong>Configuration Changes</strong><p className="helper-text">Capture alert threshold, RBAC, and dashboard settings updates.</p></div>
            <div className="list-card"><strong>User Actions</strong><p className="helper-text">Record search, export, incident escalation, and report generation actions.</p></div>
            <div className="list-card"><strong>Incident Resolution</strong><p className="helper-text">Store ownership, response timestamps, and final remediation notes.</p></div>
          </div>
        </article>
      </div>
    </>
  );
}
