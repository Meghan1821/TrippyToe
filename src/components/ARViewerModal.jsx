import React, { useState } from 'react';
import { X, Smartphone, Scan, ExternalLink } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function ARViewerModal({ place, onClose, onLaunchAR }) {
  if (!place) return null;

  const [tunnelUrl, setTunnelUrl] = useState(() => {
    const saved = localStorage.getItem('trippytoe_tunnel_url');
    if (saved) return saved;
    const origin = window.location.origin;
    if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
      const lan = typeof __LAN_IP__ !== 'undefined' ? __LAN_IP__ : 'localhost';
      return origin.replace('localhost', lan).replace('127.0.0.1', lan);
    }
    return origin;
  });

  const handleTunnelChange = (e) => {
    const val = e.target.value;
    setTunnelUrl(val);
    localStorage.setItem('trippytoe_tunnel_url', val);
  };

  const arUrl = `${tunnelUrl.replace(/\/$/, '')}/ar/${place.id}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="relative max-w-md w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 text-center animate-slide-up">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-all"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 border border-cyan-200 mb-3">
            <Scan className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-extrabold font-heading text-[#1a1a2e]">AR Hologram Viewer</h3>
          <p className="text-xs text-slate-500 mt-1">Scan QR to project in 3D on your mobile camera</p>
        </div>

        {/* Place card */}
        <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl text-left mb-6">
          <img
            src={place.image}
            alt={place.name}
            className="h-12 w-16 rounded-lg object-cover border border-slate-200 flex-shrink-0"
          />
          <div className="min-w-0">
            <h4 className="font-extrabold text-sm text-[#1a1a2e] font-heading leading-snug">{place.name}</h4>
            <span className="text-[10px] text-cyan-600 font-semibold">{place.arModel || '3D Virtual Hologram'}</span>
          </div>
        </div>

        {/* QR Code */}
        <div className="inline-block p-4 bg-white rounded-2xl mb-6 shadow-md border-2 border-cyan-200">
          <QRCodeSVG value={arUrl} size={180} level="H" includeMargin={true} />
        </div>

        {/* Tunnel URL input */}
        <div className="mb-5 text-left bg-slate-50 p-4 rounded-xl border border-slate-200">
          <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1.5">
            <ExternalLink className="h-3.5 w-3.5 text-orange-500" /> Mobile Tunnel URL (ngrok)
          </label>
          <input
            type="text"
            value={tunnelUrl}
            onChange={handleTunnelChange}
            placeholder="https://xxx.ngrok-free.app"
            className="w-full bg-white border border-slate-300 rounded-lg py-2.5 px-3 text-xs text-[#1a1a2e] placeholder-slate-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all font-medium"
          />
          <span className="text-[9px] text-slate-400 block mt-1.5 leading-relaxed">
            💡 Scanning from mobile? Paste your public HTTPS ngrok URL so the QR redirects correctly.
          </span>
        </div>

        {/* Guide note */}
        <div className="flex items-start gap-3 text-left p-3.5 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs mb-6">
          <Smartphone className="h-5 w-5 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block mb-0.5">Quick scan guide:</span>
            Point your mobile camera at the QR code. Tap the link popup, grant camera permissions, and the AR overlay will launch.
          </div>
        </div>

        {/* Launch on device */}
        <div className="border-t border-slate-100 pt-4">
          <button
            onClick={() => onLaunchAR(place.id)}
            className="w-full btn-primary justify-center text-sm py-3 font-bold rounded-xl"
          >
            Launch AR on this device <ExternalLink className="h-4 w-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
