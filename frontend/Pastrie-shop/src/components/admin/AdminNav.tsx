import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function AdminNav() {
  const { pathname } = useLocation();
  const { admin, logout } = useAuth();

  const linkClass = (path: string) =>
    `rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
      pathname === path ? 'bg-caramel text-white' : 'text-espresso-muted hover:bg-surface-muted'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <Link to="/" className="font-display text-lg font-semibold text-espresso">
            Pastry Shop <span className="text-espresso-muted">Admin</span>
          </Link>
          <nav className="flex items-center gap-2">
            <Link to="/admin/cakes" className={linkClass('/admin/cakes')}>
              Manage cakes
            </Link>
            <Link to="/admin/orders" className={linkClass('/admin/orders')}>
              Orders
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4 text-sm text-espresso-muted">
          {admin && <span>Signed in as {admin.username}</span>}
          <button
            type="button"
            onClick={logout}
            className="rounded-xl border border-border px-3 py-1.5 font-semibold text-espresso hover:bg-surface-muted"
          >
            Log out
          </button>
        </div>
      </div>
    </header>
  );
}
