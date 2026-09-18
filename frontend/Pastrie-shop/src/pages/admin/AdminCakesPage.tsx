import { useEffect, useState } from 'react';
import { AdminNav } from '../../components/admin/AdminNav';
import { CakeFormModal } from '../../components/admin/CakeFormModal';
import { DeleteConfirmModal } from '../../components/admin/DeleteConfirmModal';
import { CakeTableRow } from '../../components/admin/CakeTableRow';
import { cakesApi, type CakeInput } from '../../lib/cakes';
import type { Cake } from '../../types';

export function AdminCakesPage() {
  const [cakes, setCakes] = useState<Cake[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editingCake, setEditingCake] = useState<Cake | null | 'new'>(null);
  const [deletingCake, setDeletingCake] = useState<Cake | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadCakes = () => {
    setLoading(true);
    cakesApi
      .list()
      .then(setCakes)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load cakes'))
      .finally(() => setLoading(false));
  };

  useEffect(loadCakes, []);

  const handleSave = async (data: CakeInput) => {
    if (editingCake === 'new') {
      await cakesApi.create(data);
    } else if (editingCake) {
      await cakesApi.update(editingCake.id, data);
    }
    setEditingCake(null);
    loadCakes();
  };

  const handleDelete = async () => {
    if (!deletingCake) return;
    setDeleting(true);
    try {
      await cakesApi.remove(deletingCake.id);
      setDeletingCake(null);
      loadCakes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete cake');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <AdminNav />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="font-display text-2xl font-semibold text-espresso">Manage cakes</h1>
          <button
            type="button"
            onClick={() => setEditingCake('new')}
            className="rounded-xl bg-caramel px-4 py-2.5 text-sm font-semibold text-white hover:bg-caramel-dark"
          >
           Add new cake
          </button>
        </div>

        {loading && <p className="text-espresso-muted">Loading cakes...</p>}
        {error && <p className="text-error">{error}</p>}

        {!loading && !error && (
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-muted text-xs uppercase tracking-wide text-espresso-muted">
                <tr>
                  <th className="px-4 py-3">Cake</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {cakes.map((cake) => (
                  <CakeTableRow
                    key={cake.id}
                    cake={cake}
                    onEdit={() => setEditingCake(cake)}
                    onDelete={() => setDeletingCake(cake)}
                  />
                ))}
                {cakes.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-4 py-8 text-center text-espresso-muted">
                      No cakes yet — add your first one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {editingCake && (
        <CakeFormModal
          cake={editingCake === 'new' ? null : editingCake}
          onClose={() => setEditingCake(null)}
          onSubmit={handleSave}
        />
      )}

      {deletingCake && (
        <DeleteConfirmModal
          title="Delete cake"
          message={`Remove "${deletingCake.name}" from the menu? This can't be undone.`}
          onCancel={() => setDeletingCake(null)}
          onConfirm={handleDelete}
          confirming={deleting}
        />
      )}
    </div>
  );
}
