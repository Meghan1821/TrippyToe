import React, { useEffect, useRef, useState } from 'react';
import { Box, Camera, CameraOff, Info, X } from 'lucide-react';
import '@google/model-viewer';
import { findArModel } from '../data/arModels';

// Unpack models with our own copy of the decoder instead of one from Google's server.
// <model-viewer> reads this global when it is first created.
self.ModelViewerElement = { dracoDecoderLocation: '/draco/' };

const CAMERA_MESSAGES = {
  denied: 'Camera access is blocked. Allow it in your browser settings, then try again.',
  unavailable: 'No camera could be opened on this device.',
  unsupported: 'This browser can’t open the camera here.',
};

function Unavailable({ place, onExit }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white p-6 text-center text-ink">
      <h2 className="font-display text-[34px] leading-tight">{place ? place.name : 'Place not found'}</h2>
      <p className="mb-6 mt-3 max-w-sm text-muted">
        {place
          ? 'There is no AR model for this place yet. AR is available for the most famous landmarks.'
          : 'This AR link doesn’t match any place we know. You can open AR from any trip plan.'}
      </p>
      <button onClick={onExit} className="btn-primary">Go to the trip planner</button>
    </div>
  );
}

// `place` is the attraction to show, or null when the link points at one we don't know
export default function ARViewPage({ place, onExit }) {
  const model = place && findArModel(place.id);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onExit();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onExit]);

  if (!model) return <Unavailable place={place} onExit={onExit} />;
  return <ModelView place={place} model={model} onExit={onExit} />;
}

function ModelView({ place, model, onExit }) {
  const viewerRef = useRef(null);
  const videoRef = useRef(null);
  const [status, setStatus] = useState('loading'); // loading | ready | failed
  const [progress, setProgress] = useState(0);
  const [canPlace, setCanPlace] = useState(false); // the phone can stand the model on a real surface
  const [message, setMessage] = useState(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    const viewer = viewerRef.current;
    let timer;
    const onLoad = () => {
      setStatus('ready');
      setCanPlace(viewer.canActivateAR);
      // Some browsers answer "is AR supported?" a moment later
      timer = setTimeout(() => setCanPlace(viewer.canActivateAR), 1500);
    };
    const onProgress = (e) => setProgress(e.detail.totalProgress);
    const onError = (e) => {
      if (e.detail?.type === 'loadfailure') setStatus('failed');
    };
    const onArStatus = (e) => {
      if (e.detail.status !== 'failed') return;
      setMessage('Your phone couldn’t start AR. You can still show the model on your camera.');
      setCanPlace(false);
    };
    viewer.addEventListener('load', onLoad);
    viewer.addEventListener('progress', onProgress);
    viewer.addEventListener('error', onError);
    viewer.addEventListener('ar-status', onArStatus);
    return () => {
      clearTimeout(timer);
      viewer.removeEventListener('load', onLoad);
      viewer.removeEventListener('progress', onProgress);
      viewer.removeEventListener('error', onError);
      viewer.removeEventListener('ar-status', onArStatus);
    };
  }, []);

  // Camera picture behind the model, for devices that can't place it on a surface
  useEffect(() => {
    if (!cameraOn) return;
    let stream = null;
    let cancelled = false;
    const fail = (reason) => {
      setCameraOn(false);
      setMessage(CAMERA_MESSAGES[reason]);
    };

    (async () => {
      if (!navigator.mediaDevices?.getUserMedia) return fail('unsupported');
      try {
        const opened = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (cancelled) { // closed while the permission prompt was still open
          opened.getTracks().forEach(track => track.stop());
          return;
        }
        stream = opened;
        if (videoRef.current) videoRef.current.srcObject = opened;
      } catch (err) {
        console.warn('Camera unavailable.', err);
        if (!cancelled) fail(err.name === 'NotAllowedError' ? 'denied' : 'unavailable');
      }
    })();

    return () => {
      cancelled = true;
      stream?.getTracks().forEach(track => track.stop());
    };
  }, [cameraOn]);

  const roundButton = 'pointer-events-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white text-ink shadow-lg';

  return (
    <div className="fixed inset-0 z-50 select-none overflow-hidden bg-gradient-to-b from-sea-pale to-white text-ink">
      {cameraOn && (
        <video ref={videoRef} autoPlay playsInline muted className="absolute inset-0 h-full w-full object-cover" />
      )}

      <model-viewer
        ref={viewerRef}
        src={`/models/${model.file}`}
        alt={`3D model of ${place.name}`}
        ar=""
        ar-modes="webxr scene-viewer quick-look"
        ar-placement="floor"
        ar-usdz-max-texture-size="1024"
        camera-controls=""
        touch-action="none"
        camera-orbit="25deg 78deg 105%"
        environment-image="neutral"
        tone-mapping="neutral"
        shadow-intensity="1"
        interaction-prompt="none"
        style={{ position: 'absolute', inset: '72px 0 124px', width: '100%', height: 'auto', backgroundColor: 'transparent' }}
      >
        {/* Empty slots switch off the built-in button and bar; ours are below */}
        <span slot="ar-button" />
        <span slot="progress-bar" />
      </model-viewer>

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
        <button onClick={onExit} aria-label="Close AR view" className={roundButton}><X className="h-5 w-5" /></button>
        <h2 className="min-h-[48px] rounded-3xl bg-white px-5 py-3 text-center font-bold leading-6 shadow-lg">{place.name}</h2>
        <button
          onClick={() => setShowInfo(!showInfo)}
          aria-label="About this place"
          aria-expanded={showInfo}
          className={roundButton}
        ><Info className="h-5 w-5" /></button>
      </div>

      {status !== 'ready' && (
        <div role="status" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center font-bold">
          {status === 'loading' ? (
            <>
              Loading the 3D model…
              <div className="h-2 w-48 overflow-hidden rounded-full bg-white">
                <div className="h-full bg-ember transition-all" style={{ width: `${Math.round(progress * 100)}%` }} />
              </div>
            </>
          ) : (
            <>
              The 3D model couldn’t load. Check your connection and try again.
              <button onClick={() => window.location.reload()} className="btn-primary pointer-events-auto">Reload</button>
            </>
          )}
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-4 text-center">
        {showInfo && (
          <div className="pointer-events-auto max-h-[calc(100dvh-190px)] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 text-left shadow-ticket">
            <p className="leading-relaxed">{place.description}</p>
            <p className="mt-3 text-[15px] text-muted">
              3D model: <a className="underline" href={model.url} target="_blank" rel="noreferrer">{model.title}</a> by {model.author},
              from Sketchfab, <a className="underline" href={model.licence.url} target="_blank" rel="noreferrer">{model.licence.name}</a>.
              Adapted for phones.
            </p>
          </div>
        )}

        {message && (
          <div role="status" className="pointer-events-auto flex w-full max-w-md items-center gap-2 rounded-2xl bg-white py-1 pl-4 pr-1 text-left text-[15px] shadow-lg">
            <span className="flex-1 py-2">{message}</span>
            <button onClick={() => setMessage(null)} aria-label="Dismiss message" className="flex h-11 w-11 items-center justify-center"><X className="h-4 w-4" /></button>
          </div>
        )}

        {status === 'ready' && (
          <>
            {!showInfo && !message && (
              <p className="rounded-full bg-white/90 px-4 py-1.5 text-[15px]">Drag to turn, pinch to zoom</p>
            )}
            {canPlace ? (
              <button
                onClick={() => viewerRef.current.activateAR()}
                className="btn-primary pointer-events-auto min-h-[52px] justify-center"
              ><Box className="h-5 w-5" /> Place it in front of you</button>
            ) : (
              <button
                onClick={() => { setMessage(null); setCameraOn(!cameraOn); }}
                className="btn-primary pointer-events-auto min-h-[52px] justify-center"
              >
                {cameraOn ? <><CameraOff className="h-5 w-5" /> Turn camera off</> : <><Camera className="h-5 w-5" /> Show it on my camera</>}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
