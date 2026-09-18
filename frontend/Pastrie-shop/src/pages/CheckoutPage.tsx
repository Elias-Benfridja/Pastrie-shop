import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ordersApi } from '../lib/orders';
import type { Order } from '../types';

export function CheckoutPage() {
  const { lines, subtotal, clear } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [customerNumber, setCustomerNumber] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!customerName.trim() || !customerNumber.trim() || !pickupDate) {
      setError('Name, phone number, and pickup date are required.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await ordersApi.create({
        customer_name: customerName.trim(),
        customer_number: customerNumber.trim(),
        pickup_date: pickupDate,
        notes: notes.trim() || undefined,
        items: lines.map((line) => ({ cake_id: line.cake.id, quantity: line.quantity })),
      });
      setPlacedOrder(result.order);
      clear();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not place your order.');
    } finally {
      setSubmitting(false);
    }
  };

  if (placedOrder) {
    return (
      <main className="mx-auto flex max-w-lg flex-col items-center px-6 py-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sage-light text-3xl">
          ✓
        </div>
        <h1 className="mt-4 font-display text-2xl font-semibold text-espresso">
          Order received &mdash; #{placedOrder.id}
        </h1>
        <p className="mt-2 text-espresso-muted">
          Thanks, {placedOrder.customer_name}! We&rsquo;ll have your order ready for pickup on{' '}
          {new Date(placedOrder.pickup_date).toLocaleDateString()}.
        </p>
        <Link
          to="/"
          className="mt-6 rounded-2xl bg-caramel px-6 py-3 text-sm font-semibold text-white hover:bg-caramel-dark"
        >
          Back to menu
        </Link>
      </main>
    );
  }

  if (lines.length === 0) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="font-display text-3xl font-semibold text-espresso">Checkout</h1>

      <div className="mt-6 rounded-2xl border border-border bg-surface p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-espresso-muted">
          Order summary
        </h2>
        <ul className="mt-3 space-y-2">
          {lines.map((line) => (
            <li key={line.cake.id} className="flex justify-between text-sm text-espresso">
              <span>
                {line.quantity}&times; {line.cake.name}
              </span>
              <span>${(Number(line.cake.price) * line.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t border-border pt-3 font-semibold text-espresso">
          <span>Total</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-sm font-semibold text-espresso">Full name</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/20"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-espresso">Phone number</label>
          <input
            type="tel"
            value={customerNumber}
            onChange={(e) => setCustomerNumber(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/20"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-espresso">Pickup date</label>
          <input
            type="date"
            value={pickupDate}
            onChange={(e) => setPickupDate(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/20"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-espresso">
            Notes <span className="font-normal text-espresso-muted">(optional)</span>
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="e.g. extra sprinkles, allergy notes"
            className="w-full resize-none rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/20"
          />
        </div>

        {error && <p className="text-sm text-error">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-2xl bg-caramel py-3.5 text-sm font-semibold text-white transition-colors hover:bg-caramel-dark disabled:opacity-60"
        >
          {submitting ? 'Placing order...' : `Place order — $${subtotal.toFixed(2)}`}
        </button>
      </form>
    </main>
  );
}
