import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function AdminLoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/admin/cakes" replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(username, password);
      navigate('/admin/cakes');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-3xl border border-border bg-surface p-8"
      >
        <h1 className="font-display text-2xl font-semibold text-espresso">Admin sign in</h1>
        <p className="mt-1 text-sm text-espresso-muted">Manage cakes and orders.</p>

        <div className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-semibold text-espresso">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/20"
              autoFocus
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-espresso">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/20"
            />
          </div>
        </div>

        {error && <p className="mt-4 text-sm text-error">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="mt-6 w-full rounded-xl bg-caramel py-2.5 text-sm font-semibold text-white transition-colors hover:bg-caramel-dark disabled:opacity-60"
        >
          {submitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </main>
  );
}
