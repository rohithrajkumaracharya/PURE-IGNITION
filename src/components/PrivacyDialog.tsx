import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { TranslationBundle } from '../data/translations';

interface PrivacyDialogProps {
  open: boolean;
  t: TranslationBundle;
  onClose: () => void;
}

export function PrivacyDialog({ open, t, onClose }: PrivacyDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="privacy-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-sm border border-[rgba(245,242,235,0.16)] bg-[#141417] p-6 sm:p-7 text-[#F5F2EB]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[rgba(245,242,235,0.1)] pb-4">
        <h2 id="privacy-dialog-title" className="font-display text-xl font-bold">
          {t.privacyDialog.title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.privacyDialog.close}
          className="inline-flex items-center justify-center rounded-sm border border-[rgba(245,242,235,0.16)] p-2 text-[#F5F2EB] hover:border-[#F5F2EB] min-h-[40px] min-w-[40px]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#D6D1C7]">
        {t.privacyDialog.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onClose}
          className="rounded-sm bg-[#F5F2EB] px-5 py-2.5 text-sm font-semibold text-[#0B0B0D] hover:bg-white min-h-[42px]"
        >
          {t.privacyDialog.close}
        </button>
      </div>
    </dialog>
  );
}
