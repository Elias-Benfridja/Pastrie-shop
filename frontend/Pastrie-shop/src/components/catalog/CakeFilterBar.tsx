export type PriceFilter = 'all' | 'under25' | '25to45' | 'over45';

interface CakeFilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  priceFilter: PriceFilter;
  onPriceFilterChange: (value: PriceFilter) => void;
}

const PRICE_OPTIONS: { value: PriceFilter; label: string }[] = [
  { value: 'all', label: 'All prices' },
  { value: 'under25', label: 'Under $25' },
  { value: '25to45', label: '$25 - $45' },
  { value: 'over45', label: '$45+' },
];

export function CakeFilterBar({
  search,
  onSearchChange,
  priceFilter,
  onPriceFilterChange,
}: CakeFilterBarProps) {
  return (
    <div className="mb-8 flex flex-col items-stretch gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
      <input
        type="text"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search cakes by name..."
        className="w-full rounded-xl border border-border bg-surface-muted px-4 py-2.5 text-sm text-espresso placeholder:text-espresso-muted/70 focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/20 sm:w-72"
      />
      <div className="flex flex-wrap gap-1 rounded-xl border border-border bg-surface-muted p-1">
        {PRICE_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onPriceFilterChange(option.value)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              priceFilter === option.value
                ? 'bg-caramel text-white'
                : 'text-espresso-muted hover:bg-surface'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
