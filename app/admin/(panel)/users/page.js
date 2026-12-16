import Flash from '@/components/admin/Flash';
import ConfirmButton from '@/components/admin/ConfirmButton';
import SubmitButton from '@/components/admin/SubmitButton';
import { addUser, deleteUser, updateUser } from '@/app/actions/admin';
import { requireAdmin } from '@/lib/auth';
import { many } from '@/lib/db';
import { formatDate } from '@/lib/data';

export const metadata = { title: 'Users' };

export default async function Users({ searchParams }) {
  const me = await requireAdmin({ superadmin: true });
  const sp = await searchParams;
  const users = await many('SELECT id, email, role, is_active, must_change_password, created_at FROM admin_users ORDER BY role DESC, email');
  return (
    <>
      <h1 className="h4 mb-4">Users</h1>
      <Flash sp={sp} />
      <div className="panel">
        <h2 className="panel-title"><i className="bi bi-person-plus text-success" />Add a user</h2>
        <form action={addUser} className="row g-3 align-items-end">
          <div className="col-md-4"><label className="form-label" htmlFor="email">Email</label><input id="email" name="email" type="email" className="form-control" required autoComplete="off" /></div>
          <div className="col-md-3"><label className="form-label" htmlFor="password">Temporary password</label><input id="password" name="password" type="text" minLength={8} className="form-control" required autoComplete="new-password" /></div>
          <div className="col-md-2">
            <label className="form-label" htmlFor="role">Role</label>
            <select id="role" name="role" className="form-select" defaultValue="admin">
              <option value="admin">Staff</option>
              <option value="superadmin">Main admin</option>
            </select>
          </div>
          <div className="col-md-3"><SubmitButton className="btn btn-primary w-100">Add user</SubmitButton></div>
          <div className="col-12">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="must_change" name="must_change" defaultChecked />
              <label className="form-check-label small" htmlFor="must_change">Ask them to choose their own password when they first sign in</label>
            </div>
            <div className="form-text">Staff can manage news, the gallery, messages, applications and subscribers. Main admins can also edit the website text and pictures and manage users.</div>
          </div>
        </form>
      </div>
      <div className="panel">
        <h2 className="panel-title"><i className="bi bi-people" />All users ({users.length})</h2>
        <div className="table-responsive">
          <table className="table align-middle">
            <thead><tr><th>Email</th><th>Role</th><th>Status</th><th>Set a new password</th><th className="text-end">Actions</th></tr></thead>
            <tbody>
              {users.map((u) => {
                const self = u.id === me.id;
                return (
                  <tr key={u.id}>
                    <td>
                      {u.email}{self && <span className="badge bg-info-subtle text-info-emphasis ms-1">You</span>}
                      <div className="small text-muted">Added {formatDate(u.created_at)}</div>
                    </td>
                    <td>
                      <form action={updateUser} className="d-flex gap-1">
                        <input type="hidden" name="id" value={u.id} />
                        <input type="hidden" name="op" value="role" />
                        <select name="role" defaultValue={u.role} className="form-select form-select-sm" disabled={self} aria-label="Role">
                          <option value="admin">Staff</option>
                          <option value="superadmin">Main admin</option>
                        </select>
                        {!self && <button className="btn btn-sm btn-outline-primary" title="Save role"><i className="bi bi-check" /></button>}
                      </form>
                    </td>
                    <td>
                      {u.is_active ? <span className="badge bg-success">Active</span> : <span className="badge bg-secondary">Suspended</span>}
                      {u.must_change_password && <div className="small text-muted">Must change password</div>}
                    </td>
                    <td>
                      <form action={updateUser} className="d-flex gap-1">
                        <input type="hidden" name="id" value={u.id} />
                        <input type="hidden" name="op" value="password" />
                        <input name="password" type="text" minLength={8} required className="form-control form-control-sm" placeholder="New password" autoComplete="new-password" aria-label={`New password for ${u.email}`} />
                        <button className="btn btn-sm btn-outline-primary" title="Set password"><i className="bi bi-key" /></button>
                      </form>
                    </td>
                    <td className="text-end text-nowrap">
                      {!self && (
                        <>
                          <form action={updateUser} className="d-inline">
                            <input type="hidden" name="id" value={u.id} />
                            <input type="hidden" name="op" value="toggle" />
                            <button className="btn btn-sm btn-outline-secondary me-1" title={u.is_active ? 'Suspend' : 'Reactivate'}><i className={`bi ${u.is_active ? 'bi-pause' : 'bi-play'}`} /></button>
                          </form>
                          <form action={deleteUser} className="d-inline">
                            <input type="hidden" name="id" value={u.id} />
                            <ConfirmButton message={`Delete ${u.email}?`} title="Delete"><i className="bi bi-trash" /></ConfirmButton>
                          </form>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
