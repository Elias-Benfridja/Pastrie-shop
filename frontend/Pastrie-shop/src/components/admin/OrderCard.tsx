import { useEffect, useState } from 'react';
import type { Order, OrderStatus } from '../../types';
import { ORDER_STATUSES } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { ordersApi } from '../../lib/orders';

interface OrderCardProps {
  order: Order; // from GET /orders - order-level fields only, no items yet
  onStatusChange: (status: OrderStatus) => void;
  onDelete: () => void;
}

export function OrderCard({ order, onStatusChange, onDelete }: OrderCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [detail, setDetail] = useState<Order | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // The list endpoint doesn't include items/cakes (that would mean joining
  // every order on every page load) - fetch the detail endpoint lazily,
  // only the first time a card is expanded.
  useEffect(() => {
    if (expanded && !detail) {
      setLoadingDetail(true);
      ordersApi
        .get(order.id)
        .then((res) => setDetail(res.order))
        .finally(() => setLoadingDetail(false));
    }
  }, [expanded, detail, order.id]);

  const items = detail?.order_items ?? [];
  const total = items.reduce((sum, item) => sum + item.price_at_order * item.quantity, 0);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full flex-col gap-2 p-4 text-left sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-3">
          <span className="font-display text-sm font-semibold text-caramel">#{order.id}</span>
          <div>
            <p className="text-sm font-semibold text-espresso">{order.customer_name}</p>
            <p className="text-xs text-espresso-muted">{order.customer_number}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <span className="text-espresso-muted">
            Pickup {new Date(order.pickup_date).toLocaleDateString()}
          </span>
          <StatusBadge status={order.status} />
        </div>
      </button>

      {expanded && (
        <div className="border-t border-border bg-surface-muted/60 p-4">
          {loadingDetail && <p className="text-sm text-espresso-muted">Loading items...</p>}

          {!loadingDetail && (
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-espresso-muted">
                  Items
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {items.map((item) => (
                    <li key={item.id} className="flex justify-between text-sm text-espresso">
                      <span>
                        {item.quantity}&times; {item.cakes?.name ?? `Cake #${item.cake_id}`}
                      </span>
                      <span>${(item.price_at_order * item.quantity).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex justify-between border-t border-border pt-2 text-sm font-semibold text-espresso">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                {order.notes && (
                  <p className="mt-3 rounded-xl bg-caramel-light p-3 text-sm text-caramel-dark">
                    {order.notes}
                  </p>
                )}
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-espresso-muted">
                    Update status
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {ORDER_STATUSES.map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => onStatusChange(status)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                          order.status === status
                            ? 'bg-caramel text-white'
                            : 'bg-surface text-espresso-muted hover:bg-caramel-light'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onDelete}
                  className="mt-4 self-start rounded-lg px-3 py-1.5 text-xs font-semibold text-error hover:bg-error-light"
                >
                  Delete order
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
