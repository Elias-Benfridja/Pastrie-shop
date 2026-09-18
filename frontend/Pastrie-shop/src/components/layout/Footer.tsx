import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface-muted">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-espresso-muted sm:flex-row">
        <span>Pastry Shop &mdash; freshly baked to order.</span>
        <Link to="/admin/login" className="hover:text-caramel">
          Admin
        </Link>
      </div>
    </footer>
  );
}
