import type { OrderStatus } from '../../types';

const STYLES: Record<OrderStatus, string> = {
  pending: 'bg-caramel-light text-caramel-dark',
  confirmed: 'bg-surface-muted text-espresso-muted',
  ready: 'bg-sage-light text-sage-dark',
  delivered: 'bg-sage text-white',
};

export function StatusBadge({ status }: { status: OrderStatus | null }) {
  const value = status ?? 'pending';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize tracking-wide ${STYLES[value]}`}
    >
      {value}
    </span>
  );
}
