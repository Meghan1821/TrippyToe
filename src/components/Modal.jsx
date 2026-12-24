import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

const LEAVE_MS = 180;

/**
 * Shared pop-up shell: backdrop, title and close button. Escape or a click outside closes it.
 * Children can be a function, which gets a `close` that plays the closing animation.
 */
export default function Modal({ title, subtitle, onClose, children }) {
  const [leaving, setLeaving] = useState(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const close = useCallback(() => setLeaving(true), []);

  useEffect(() => {
    if (!leaving) return undefined;
    const timer = setTimeout(() => onCloseRef.current(), LEAVE_MS);
    return () => clearTimeout(timer);
  }, [leaving]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-sea-dark/70 p-4 ${leaving ? 'animate-fade-out' : 'animate-fade-in'}`}
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`flex max-h-full w-full max-w-md flex-col overflow-y-auto rounded-[22px] bg-white p-6 shadow-ticket sm:p-8 ${leaving ? 'animate-card-out' : 'animate-card-in'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="title-aside">{title}</h2>
            {subtitle && <p className="mt-1 text-muted">{subtitle}</p>}
          </div>
          <button onClick={close} aria-label="Close" className="btn-icon -mr-2 -mt-1 text-muted hover:bg-sea-pale/50 hover:text-ink">
            <X className="h-6 w-6" />
          </button>
        </div>
        {typeof children === 'function' ? children(close) : children}
      </div>
    </div>
  );
}
