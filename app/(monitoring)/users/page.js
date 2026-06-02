import { PageHeader } from "@/components/page-header";
import { users } from "@/lib/mock-data";

export default function UsersPage() {
  return (
    <>
      <PageHeader
        title="Users & Roles"
        description="Role-based access overview for administrators, operations, support, and management."
      />

      <article className="table-shell">
        <div className="table-head">
          <div>
            <h3>Access Matrix</h3>
            <p className="table-meta">Dummy data representing RBAC scopes from the PRD.</p>
          </div>
        </div>
        <div className="table-wrapper users-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Access</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.name}>
                  <td>{user.name}</td>
                  <td>{user.role}</td>
                  <td>{user.access}</td>
                  <td>{user.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </>
  );
}
