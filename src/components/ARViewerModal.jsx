import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import Modal from './Modal';

export default function ARViewerModal({ place, arUrl, onClose, onLaunchAR }) {
  return (
    <Modal title="View in AR" subtitle={place.name} onClose={onClose}>
      <div className="flex flex-col items-center rounded-2xl bg-blush p-6 text-center">
        <div className="rounded-xl bg-white p-2">
          <QRCodeSVG value={arUrl} size={196} level="M" includeMargin fgColor="#0d2f42" />
        </div>
        <p className="mt-4 max-w-[30ch]">Point your phone’s camera at the code, open the link and allow the camera.</p>
      </div>
      <button onClick={() => onLaunchAR(place.id)} className="btn-secondary mt-5 w-full justify-center">
        Open on this device instead
      </button>
    </Modal>
  );
}
