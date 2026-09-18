import { useState } from 'react';
import type { Cake } from '../../types';
import { useCart } from '../../context/CartContext';
import { getImageUrl } from '../../lib/api';

export function CakeCard({ cake }: { cake: Cake }) {
  const { addCake } = useCart();
  const imageUrl = getImageUrl(cake.image);
  const [showFull, setShowFull] = useState(false);

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-lg">
      {imageUrl ? (
        <button
          type="button"
          onClick={() => setShowFull(true)}
          className="aspect-square w-full cursor-zoom-in overflow-hidden"
          aria-label={`View full image of ${cake.name}`}
        >
          <img src={imageUrl} alt={cake.name} className="h-full w-full object-cover" />
        </button>
      ) : (
        <div className="flex aspect-square items-center justify-center bg-surface-muted text-5xl">
          🍰
        </div>
      )}
      <div className="flex flex-1 flex-col justify-between gap-3 p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-espresso">{cake.name}</h3>
            <span className="whitespace-nowrap font-display text-lg font-semibold text-caramel">
              ${Number(cake.price).toFixed(2)}
            </span>
          </div>
          {cake.description && (
            <p className="mt-1 line-clamp-2 text-sm text-espresso-muted">{cake.description}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => addCake(cake)}
          className="w-full rounded-xl bg-caramel py-2.5 text-sm font-semibold text-white transition-colors hover:bg-caramel-dark"
        >
          Add to order
        </button>
      </div>

      {showFull && imageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/80 p-4"
          onClick={() => setShowFull(false)}
        >
          <button
            type="button"
            onClick={() => setShowFull(false)}
            className="absolute right-4 top-4 rounded-full bg-surface/90 px-3 py-1.5 text-sm font-semibold text-espresso hover:bg-surface"
            aria-label="Close"
          >
            ✕
          </button>
          <img
            src={imageUrl}
            alt={cake.name}
            className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}