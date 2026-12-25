import React from 'react';
import { Navigation } from 'lucide-react';

/** Opens a route in Google Maps. Without children it is a round icon button for photo cards. */
export default function DirectionsLink({ url, to, className = '', children }) {
  const look = children ? 'btn-secondary' : 'btn-icon bg-white text-sea shadow-lg hover:bg-ember hover:text-white';
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Directions to ${to} in Google Maps`}
      title={`Directions to ${to}`}
      className={`${look} print:hidden ${className}`}
    >
      <Navigation className="h-5 w-5" aria-hidden="true" />{children}
    </a>
  );
}
