import { useEffect, useMemo, useState } from 'react';
import { cakesApi } from '../lib/cakes';
import type { Cake } from '../types';
import { CakeCard } from '../components/catalog/CakeCard';
import { CakeFilterBar, type PriceFilter } from '../components/catalog/CakeFilterBar';
import { CartSidebar } from '../components/cart/CartSidebar';

export function CatalogPage() {
  const [cakes, setCakes] = useState<Cake[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');

  useEffect(() => {
    cakesApi
      .list()
      .then(setCakes)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load cakes'))
      .finally(() => setLoading(false));
  }, []);

  const filteredCakes = useMemo(() => {
    return cakes.filter((cake) => {
      const matchesSearch = cake.name.toLowerCase().includes(search.trim().toLowerCase());
      const price = Number(cake.price);
      const matchesPrice =
        priceFilter === 'all' ||
        (priceFilter === 'under25' && price < 25) ||
        (priceFilter === '25to45' && price >= 25 && price <= 45) ||
        (priceFilter === 'over45' && price > 45);
      return matchesSearch && matchesPrice;
    });
  }, [cakes, search, priceFilter]);

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-8 text-center">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-espresso">
          Handcrafted cakes &amp; pastries
        </h1>
        <p className="mt-2 text-espresso-muted">Baked fresh, ready for pickup.</p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        <div className="flex-1">
          <CakeFilterBar
            search={search}
            onSearchChange={setSearch}
            priceFilter={priceFilter}
            onPriceFilterChange={setPriceFilter}
          />

          {loading && <p className="text-espresso-muted">Loading cakes...</p>}
          {error && <p className="text-error">{error}</p>}

          {!loading && !error && filteredCakes.length === 0 && (
            <p className="text-espresso-muted">No cakes match your search.</p>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredCakes.map((cake) => (
              <CakeCard key={cake.id} cake={cake} />
            ))}
          </div>
        </div>

        <CartSidebar />
      </div>
    </main>
  );
}
