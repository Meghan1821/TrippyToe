import React, { useEffect } from 'react';
import { X } from 'lucide-react';

/** Shared pop-up shell: backdrop, title and close button. Escape or a click outside closes it. */
export default function Modal({ title, subtitle, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-sea-dark/70 p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="flex max-h-full w-full max-w-md flex-col overflow-y-auto rounded-[22px] bg-white p-6 shadow-ticket animate-slide-up sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="title-aside">{title}</h2>
            {subtitle && <p className="mt-1 text-muted">{subtitle}</p>}
          </div>
          <button onClick={onClose} aria-label="Close" className="btn-icon -mr-2 -mt-1 text-muted hover:bg-sea-pale/50 hover:text-ink">
            <X className="h-6 w-6" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
