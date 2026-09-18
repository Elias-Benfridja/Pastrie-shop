import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { QuantityStepper } from '../ui/QuantityStepper';

export function CartSidebar() {
  const { lines, setQuantity, removeCake, subtotal } = useCart();

  return (
    <aside className="w-full rounded-3xl border border-border bg-surface p-6 lg:sticky lg:top-28 lg:w-80">
      <h2 className="font-display text-lg font-semibold text-espresso">Your order</h2>

      {lines.length === 0 ? (
        <p className="mt-4 text-sm text-espresso-muted">
          Add a cake from the menu to start your order.
        </p>
      ) : (
        <>
          <div className="mt-4 max-h-80 divide-y divide-border overflow-y-auto">
            {lines.map((line) => (
              <div key={line.cake.id} className="flex items-center gap-3 py-3.5">
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-semibold text-espresso">{line.cake.name}</p>
                  <p className="text-xs text-espresso-muted">
                    ${Number(line.cake.price).toFixed(2)} each
                  </p>
                  <div className="mt-1.5">
                    <QuantityStepper
                      quantity={line.quantity}
                      onChange={(q) => setQuantity(line.cake.id, q)}
                    />
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-sm font-bold text-espresso">
                    ${(Number(line.cake.price) * line.quantity).toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeCake(line.cake.id)}
                    className="text-xs text-espresso-muted hover:text-error"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-baseline justify-between border-t border-border pt-4">
            <span className="font-display text-base font-semibold text-espresso">Total</span>
            <span className="font-display text-xl font-semibold text-caramel">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          <Link
            to="/checkout"
            className="mt-4 block w-full rounded-2xl bg-caramel py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-caramel-dark"
          >
            Proceed to checkout
          </Link>
        </>
      )}
    </aside>
  );
}
