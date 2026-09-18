import { useState, type FormEvent } from 'react';
import type { Cake } from '../../types';
import type { CakeInput } from '../../lib/cakes';
import { getImageUrl } from '../../lib/api';

interface CakeFormModalProps {
  cake: Cake | null; // null = creating a new cake
  onClose: () => void;
  onSubmit: (data: CakeInput) => Promise<void>;
}

export function CakeFormModal({ cake, onClose, onSubmit }: CakeFormModalProps) {
  const [name, setName] = useState(cake?.name ?? '');
  const [price, setPrice] = useState(cake ? cake.price : '');
  const [description, setDescription] = useState(cake?.description ?? '');
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(getImageUrl(cake?.image));
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setImage(file);
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const parsedPrice = parseFloat(price);

    if (!name.trim() || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setError('Name and a price greater than $0 are required.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      await onSubmit({ name: name.trim(), price: parsedPrice, description: description.trim(), image });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/40 p-4">
      <div className="w-full max-w-md rounded-3xl border border-border bg-surface p-6">
        <h2 className="font-display text-lg font-semibold text-espresso">
          {cake ? 'Edit cake' : 'New cake'}
        </h2>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-semibold text-espresso">Cake name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/20"
              placeholder="e.g. Pistachio Chiffon"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-espresso">Price (USD)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/20"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-espresso">
              Description <span className="font-normal text-espresso-muted">(optional)</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full resize-none rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/20"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-espresso">
              Photo <span className="font-normal text-espresso-muted">(optional)</span>
            </label>
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Cake preview"
                className="mb-2 h-32 w-32 rounded-xl object-cover"
              />
            )}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              className="w-full rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-caramel file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-white"
            />
          </div>

          {error && <p className="text-sm text-error">{error}</p>}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-espresso-muted hover:bg-surface-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-caramel px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-caramel-dark disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save cake'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}