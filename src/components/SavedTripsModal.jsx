import React from 'react';
import { Heart, Trash2 } from 'lucide-react';
import { sizedImage } from '../utils/image';
import { formatRange } from '../utils/dates';
import { tierLabel } from '../utils/tiers';
import Modal from './Modal';

export default function SavedTripsModal({ trips, onOpen, onRemove, onClose }) {
  return (
    <Modal title="Saved trips" subtitle="Stored on this device" onClose={onClose}>
      {trips.length === 0 ? (
        <p className="py-6 text-muted">
          No saved trips yet. Build a plan and tap <Heart className="inline h-5 w-5 text-ember" aria-hidden="true" /> Save to keep it here.
        </p>
      ) : (
        <ul>
          {trips.map(trip => {
            const { url, name, image, params } = trip;
            return (
            <li key={url} className="flex items-center gap-2 border-b border-line last:border-0">
              <button
                onClick={() => onOpen(trip)}
                aria-label={`Open ${name}`}
                className="group flex min-w-0 flex-1 items-center gap-4 py-3 text-left"
              >
                <img src={sizedImage(image, 200)} alt="" loading="lazy" className="h-16 w-20 flex-none rounded-xl bg-sea-pale object-cover" />
                <span className="min-w-0">
                  <span className="block truncate text-lg font-bold group-hover:text-ember">{name}</span>
                  <span className="block text-[15px] leading-snug text-muted">
                    {params.start && <>{formatRange(params.start, params.days)}<br /></>}
                    {params.days} {params.days === 1 ? 'day' : 'days'} · {tierLabel(params.tier)}
                  </span>
                </span>
              </button>
              <button onClick={() => onRemove(url)} aria-label={`Remove ${name}`} className="btn-icon text-muted hover:bg-blush hover:text-ember">
                <Trash2 className="h-5 w-5" />
              </button>
            </li>
            );
          })}
        </ul>
      )}
    </Modal>
  );
}
