interface DeleteConfirmModalProps {
  title: string;
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
  confirming?: boolean;
}

export function DeleteConfirmModal({
  title,
  message,
  onCancel,
  onConfirm,
  confirming = false,
}: DeleteConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/40 p-4">
      <div className="w-full max-w-md rounded-3xl border border-border bg-surface p-6">
        <h3 className="font-display text-lg font-semibold text-espresso">{title}</h3>
        <p className="mt-2 text-sm text-espresso-muted">{message}</p>
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl px-4 py-2.5 text-sm font-semibold text-espresso-muted hover:bg-surface-muted"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={confirming}
            className="rounded-xl bg-error px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:opacity-90 disabled:opacity-60"
          >
            {confirming ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
