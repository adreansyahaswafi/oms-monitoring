import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";

export default function MonitoringLayout({ children }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="content-shell">
        <Topbar />
        <section className="page-content page-content--padded">{children}</section>
      </main>
    </div>
  );
}
