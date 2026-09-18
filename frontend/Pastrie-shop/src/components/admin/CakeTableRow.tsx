import type { Cake } from '../../types';
import { getImageUrl } from '../../lib/api';

interface CakeTableRowProps {
  cake: Cake;
  onEdit: () => void;
  onDelete: () => void;
}

export function CakeTableRow({ cake, onEdit, onDelete }: CakeTableRowProps) {
  return (
    <tr className="border-b border-border last:border-b-0 hover:bg-surface-muted/60">
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-3">
          {getImageUrl(cake.image) ? (
            <img
              src={getImageUrl(cake.image)!}
              alt={cake.name}
              className="h-12 w-12 rounded-lg object-cover"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-surface-muted text-xs text-espresso-muted">
              No photo
            </div>
          )}
          <div>
            <p className="font-semibold text-espresso">{cake.name}</p>
            {cake.description && (
              <p className="mt-0.5 line-clamp-1 text-xs text-espresso-muted">{cake.description}</p>
            )}
          </div>
        </div>
      </td>
      <td className="px-4 py-3.5 font-semibold text-caramel">
        ${Number(cake.price).toFixed(2)}
      </td>
      <td className="px-4 py-3.5 text-right">
        <button
          type="button"
          onClick={onEdit}
          className="rounded-lg px-2.5 py-1.5 text-sm font-semibold text-espresso-muted hover:bg-surface hover:text-caramel"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="ml-1 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-espresso-muted hover:bg-error-light hover:text-error"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}