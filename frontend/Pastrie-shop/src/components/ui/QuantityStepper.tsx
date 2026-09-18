interface QuantityStepperProps {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
}

export function QuantityStepper({ quantity, onChange, min = 1 }: QuantityStepperProps) {
  return (
    <div className="flex items-center gap-1 rounded-xl border border-border bg-surface-muted p-1">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        className="flex h-7 w-7 items-center justify-center rounded-lg text-espresso transition-colors hover:bg-surface"
        aria-label="Decrease quantity"
      >
        &minus;
      </button>
      <span className="w-6 text-center text-sm font-bold text-espresso">{quantity}</span>
      <button
        type="button"
        onClick={() => onChange(quantity + 1)}
        className="flex h-7 w-7 items-center justify-center rounded-lg text-espresso transition-colors hover:bg-surface"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
