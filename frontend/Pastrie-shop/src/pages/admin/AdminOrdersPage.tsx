import { useEffect, useMemo, useState } from 'react';
import { AdminNav } from '../../components/admin/AdminNav';
import { OrderCard } from '../../components/admin/OrderCard';
import { DeleteConfirmModal } from '../../components/admin/DeleteConfirmModal';
import { ordersApi } from '../../lib/orders';
import { ORDER_STATUSES, type Order, type OrderStatus } from '../../types';

type StatusTab = 'all' | OrderStatus;

export function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<StatusTab>('all');
  const [deletingOrder, setDeletingOrder] = useState<Order | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadOrders = () => {
    setLoading(true);
    ordersApi
      .list()
      .then(setOrders)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load orders'))
      .finally(() => setLoading(false));
  };

  useEffect(loadOrders, []);

  const filteredOrders = useMemo(
    () => (tab === 'all' ? orders : orders.filter((o) => o.status === tab)),
    [orders, tab],
  );

  const handleStatusChange = async (order: Order, status: OrderStatus) => {
    const updated = await ordersApi.updateStatus(order.id, status);
    setOrders((prev) => prev.map((o) => (o.id === order.id ? updated : o)));
  };

  const handleDelete = async () => {
    if (!deletingOrder) return;
    setDeleting(true);
    try {
      await ordersApi.remove(deletingOrder.id);
      setDeletingOrder(null);
      loadOrders();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete order');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <AdminNav />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="font-display text-2xl font-semibold text-espresso">Orders</h1>

        <div className="mt-4 flex flex-wrap gap-1.5 rounded-xl border border-border bg-surface p-1">
          <button
            type="button"
            onClick={() => setTab('all')}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold ${
              tab === 'all' ? 'bg-caramel text-white' : 'text-espresso-muted hover:bg-surface-muted'
            }`}
          >
            All
          </button>
          {ORDER_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setTab(status)}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold capitalize ${
                tab === status
                  ? 'bg-caramel text-white'
                  : 'text-espresso-muted hover:bg-surface-muted'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          {loading && <p className="text-espresso-muted">Loading orders...</p>}
          {error && <p className="text-error">{error}</p>}
          {!loading && !error && filteredOrders.length === 0 && (
            <p className="text-espresso-muted">No orders in this category.</p>
          )}
          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onStatusChange={(status) => handleStatusChange(order, status)}
              onDelete={() => setDeletingOrder(order)}
            />
          ))}
        </div>
      </main>

      {deletingOrder && (
        <DeleteConfirmModal
          title="Delete order"
          message={`Remove order #${deletingOrder.id} for ${deletingOrder.customer_name}? This can't be undone.`}
          onCancel={() => setDeletingOrder(null)}
          onConfirm={handleDelete}
          confirming={deleting}
        />
      )}
    </div>
  );
}
