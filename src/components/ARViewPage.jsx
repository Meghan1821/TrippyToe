import React, { useState, useEffect, useRef } from 'react';
import { X, RefreshCw, Smartphone, Info, ScanLine, Sparkles, Check, Play } from 'lucide-react';
import { sizedImage } from '../utils/image';

// Helper to make a 3D box model face array
function makeBox(centerX, centerY, centerZ, w, h, d, color) {
  const x1 = centerX - w / 2, x2 = centerX + w / 2;
  const y1 = centerY - h / 2, y2 = centerY + h / 2;
  const z1 = centerZ - d / 2, z2 = centerZ + d / 2;

  const vertices = [
    { x: x1, y: y1, z: z1 }, // 0
    { x: x2, y: y1, z: z1 }, // 1
    { x: x2, y: y2, z: z1 }, // 2
    { x: x1, y: y2, z: z1 }, // 3
    { x: x1, y: y1, z: z2 }, // 4
    { x: x2, y: y1, z: z2 }, // 5
    { x: x2, y: y2, z: z2 }, // 6
    { x: x1, y: y2, z: z2 }  // 7
  ];

  return [
    { indices: [0, 1, 2, 3], color, normal: { x: 0, y: 0, z: -1 } }, // Front
    { indices: [1, 5, 6, 2], color, normal: { x: 1, y: 0, z: 0 } },  // Right
    { indices: [5, 4, 7, 6], color, normal: { x: 0, y: 0, z: 1 } },  // Back
    { indices: [4, 0, 3, 7], color, normal: { x: -1, y: 0, z: 0 } }, // Left
    { indices: [3, 2, 6, 7], color, normal: { x: 0, y: 1, z: 0 } },  // Top
    { indices: [4, 5, 1, 0], color, normal: { x: 0, y: -1, z: 0 } }  // Bottom
  ].map(face => ({
    points: face.indices.map(i => vertices[i]),
    color: face.color,
    normal: face.normal
  }));
}

// Generate the 3D model geometry faces based on place category/id
function generate3DModel(placeId) {
  const steel = [92, 80, 68];
  const marble = [245, 243, 238];
  const gold = [212, 175, 55];
  const road = [47, 53, 59];
  const water = [0, 119, 182];
  const sand = [233, 196, 106];
  const trunk = [139, 90, 43];
  const leaves = [64, 145, 108];
  const defaultCol = [180, 180, 180];
  const redSandstone = [178, 83, 62];

  let faces = [];

  if (placeId === 'eiffel-tower') {
    // Eiffel Tower Construction
    faces = faces.concat(makeBox(0, -0.6, 0, 1.2, 0.1, 1.2, [130, 125, 115])); // Base Platform
    faces = faces.concat(makeBox(-0.35, -0.3, -0.35, 0.15, 0.5, 0.15, steel)); // 4 legs
    faces = faces.concat(makeBox(0.35, -0.3, -0.35, 0.15, 0.5, 0.15, steel));
    faces = faces.concat(makeBox(-0.35, -0.3, 0.35, 0.15, 0.5, 0.15, steel));
    faces = faces.concat(makeBox(0.35, -0.3, 0.35, 0.15, 0.5, 0.15, steel));
    faces = faces.concat(makeBox(0, -0.05, 0, 0.8, 0.08, 0.8, steel)); // Deck 1
    faces = faces.concat(makeBox(0, 0.3, 0, 0.45, 0.6, 0.45, steel)); // Mid tower
    faces = faces.concat(makeBox(0, 0.62, 0, 0.5, 0.06, 0.5, steel)); // Deck 2
    faces = faces.concat(makeBox(0, 1.1, 0, 0.15, 0.9, 0.15, steel)); // Spire
    faces = faces.concat(makeBox(0, 1.58, 0, 0.06, 0.06, 0.06, gold)); // Tip beacon
  } else if (placeId.includes('taj-mahal') || placeId.includes('monument')) {
    // Taj Mahal Construction
    faces = faces.concat(makeBox(0, -0.65, 0, 1.6, 0.08, 1.6, redSandstone)); // Red Sandstone platform
    faces = faces.concat(makeBox(0, -0.55, 0, 1.35, 0.12, 1.35, marble)); // Main White Plinth
    faces = faces.concat(makeBox(0, -0.15, 0, 0.95, 0.6, 0.95, marble)); // Center Mausoleum
    faces = faces.concat(makeBox(0, 0.22, 0, 0.5, 0.15, 0.5, [230, 225, 215])); // Dome collar
    faces = faces.concat(makeBox(0, 0.42, 0, 0.65, 0.3, 0.65, marble)); // Dome sphere representation
    faces = faces.concat(makeBox(0, 0.6, 0, 0.06, 0.15, 0.06, gold)); // Gold finial spire
    
    // 4 Corner Minarets
    faces = faces.concat(makeBox(-0.6, -0.15, -0.6, 0.08, 0.7, 0.08, marble));
    faces = faces.concat(makeBox(0.6, -0.15, -0.6, 0.08, 0.7, 0.08, marble));
    faces = faces.concat(makeBox(-0.6, -0.15, 0.6, 0.08, 0.7, 0.08, marble));
    faces = faces.concat(makeBox(0.6, -0.15, 0.6, 0.08, 0.7, 0.08, marble));
  } else if (placeId.includes('shibuya') || placeId.includes('times-square')) {
    // Shibuya / Times Square Crossing
    faces = faces.concat(makeBox(0, -0.6, 0, 2.0, 0.05, 2.0, road)); // Road
    faces = faces.concat(makeBox(0.3, -0.59, 0, 0.1, 0.01, 1.0, [255, 255, 255])); // Zebra crosswalk strips
    faces = faces.concat(makeBox(0, -0.59, 0, 0.1, 0.01, 1.0, [255, 255, 255]));
    faces = faces.concat(makeBox(-0.3, -0.59, 0, 0.1, 0.01, 1.0, [255, 255, 255]));
    faces = faces.concat(makeBox(-0.7, 0.1, -0.7, 0.3, 1.3, 0.3, [26, 54, 93])); // Building 1 (Blue Glass)
    faces = faces.concat(makeBox(0.7, 0.3, 0.7, 0.25, 1.7, 0.25, [45, 55, 72])); // Building 2 (Dark stone)
    faces = faces.concat(makeBox(-0.54, 0.2, -0.54, 0.02, 0.4, 0.2, [255, 46, 147])); // Glowing neon pink screen
    faces = faces.concat(makeBox(0.56, 0.4, 0.56, 0.2, 0.5, 0.02, [0, 246, 255])); // Glowing cyan screen
  } else if (placeId.includes('beach') || placeId.includes('waterfall') || placeId.includes('monkey-forest') || placeId.includes('rice') || placeId.includes('lake') || placeId.includes('park') || placeId.includes('nature') || placeId.includes('valley') || placeId.includes('goa')) {
    // Island beach structure
    faces = faces.concat(makeBox(0, -0.6, 0, 1.8, 0.08, 1.8, water)); // Ocean water box
    faces = faces.concat(makeBox(0, -0.55, 0, 1.1, 0.08, 1.1, sand)); // Sand island base
    faces = faces.concat(makeBox(-0.25, -0.15, -0.1, 0.08, 0.7, 0.08, trunk)); // Palm tree trunk
    faces = faces.concat(makeBox(-0.35, 0.22, -0.12, 0.3, 0.15, 0.3, leaves)); // Palm tree fronds
  } else {
    // Default stone column monument structure
    faces = faces.concat(makeBox(0, -0.6, 0, 1.2, 0.1, 1.2, [80, 80, 80])); // Base
    faces = faces.concat(makeBox(0, -0.5, 0, 1.0, 0.1, 1.0, marble)); // Floor
    faces = faces.concat(makeBox(0, 0.2, 0, 0.9, 0.1, 0.9, marble)); // Roof
    faces = faces.concat(makeBox(-0.35, -0.15, -0.35, 0.08, 0.6, 0.08, marble)); // 4 pillars
    faces = faces.concat(makeBox(0.35, -0.15, -0.35, 0.08, 0.6, 0.08, marble));
    faces = faces.concat(makeBox(-0.35, -0.15, 0.35, 0.08, 0.6, 0.08, marble));
    faces = faces.concat(makeBox(0.35, -0.15, 0.35, 0.08, 0.6, 0.08, marble));
  }

  return faces;
}

// 3D Point Rotation Helper: turn the model on its own upright axis first, then tilt the
// whole view, so it stays standing however far it has been turned
function rotatePoint(pt, rot) {
  // Rotate around Y (yaw)
  const radY = (rot.y * Math.PI) / 180;
  const cosY = Math.cos(radY), sinY = Math.sin(radY);
  const x = pt.x * cosY + pt.z * sinY;
  const z = -pt.x * sinY + pt.z * cosY;

  // Rotate around X (pitch); negative looks down from above
  const radX = (rot.x * Math.PI) / 180;
  const cosX = Math.cos(radX), sinX = Math.sin(radX);
  return { x, y: pt.y * cosX - z * sinX, z: pt.y * sinX + z * cosX };
}

// How the phone is held, from the direction gravity pulls across the screen. The raw
// beta/gamma angles jump around when a phone is upright, which is how AR is used.
//   pitch: 0 lying flat, 90 upright · lean: tipped to the left (-) or right (+)
function readTilt({ beta, gamma }) {
  const rad = Math.PI / 180;
  const b = beta * rad, g = gamma * rad;
  const x = Math.cos(b) * Math.sin(g), y = -Math.sin(b), z = -Math.cos(b) * Math.cos(g);
  const angle = (window.screen.orientation?.angle ?? window.orientation ?? 0) * rad;
  const right = x * Math.cos(angle) - y * Math.sin(angle);
  const up = x * Math.sin(angle) + y * Math.cos(angle);
  return {
    pitch: Math.atan2(-up, -z) / rad,
    lean: Math.asin(Math.max(-1, Math.min(1, right))) / rad
  };
}

// iPhones and iPads only report tilt after the user allows it from a tap. Chrome has the
// same function but may report tilt without asking, so also check that none has arrived.
const canAskForTilt = () =>
  typeof window.DeviceOrientationEvent?.requestPermission === 'function' &&
  window.matchMedia('(pointer: coarse)').matches;

const CAMERA_MESSAGES = {
  denied: 'Camera access is blocked, so the model is shown without it. To use the camera, allow it in your browser settings and try again.',
  unavailable: 'No camera could be opened, so the model is shown without it.',
  unsupported: 'This browser can’t open the camera here, so the model is shown without it.',
};

// `place` is the attraction to show, or null when the link points at one we don't know
export default function ARViewPage({ place, onExit }) {
  const placeId = place?.id;
  const [cameraError, setCameraError] = useState(null); // null or a CAMERA_MESSAGES key
  const [showCameraNotice, setShowCameraNotice] = useState(true);
  const [cameraAttempt, setCameraAttempt] = useState(0);
  const [trackingState, setTrackingState] = useState('scanning'); // scanning -> locked -> active
  const [scanProgress, setScanProgress] = useState(0);
  // Phones start with the details closed, leaving the screen to the model
  const [showInfo, setShowInfo] = useState(() => Math.min(window.innerWidth, window.innerHeight) >= 640);

  // 3D object transformation state
  const [rotation, setRotation] = useState({ x: -18, y: 35 });
  const [scale, setScale] = useState(1.1);

  // Device orientation / gyroscope state
  const [hasTilt, setHasTilt] = useState(false); // some phones never report tilt
  const [tiltAccess, setTiltAccess] = useState(() => canAskForTilt() ? 'ask' : 'granted'); // ask | granted | denied

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0, dist: 0 });
  const isMouseDownRef = useRef(false);
  const mouseStartRef = useRef({ x: 0, y: 0 });
  const animFrameIdRef = useRef(null);

  // Read by the render loop, which keeps running while these change many times a second
  const gyroRef = useRef(null);
  const viewRef = useRef({ rotation, scale });
  viewRef.current = { rotation, scale };

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onExit();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onExit]);

  // Start phone camera feed
  useEffect(() => {
    if (!placeId) return; // unknown place: don't ask for the camera
    let stream = null;
    let cancelled = false;

    async function startCamera() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraError('unsupported');
        return;
      }
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' }
        });
        if (cancelled) { // closed while the permission prompt was still open
          mediaStream.getTracks().forEach(track => track.stop());
          return;
        }
        stream = mediaStream;
        if (videoRef.current) videoRef.current.srcObject = mediaStream;
      } catch (err) {
        console.warn('Camera unavailable, showing the model without it.', err);
        if (!cancelled) setCameraError(err.name === 'NotAllowedError' ? 'denied' : 'unavailable');
      }
    }

    startCamera();

    return () => {
      cancelled = true;
      stream?.getTracks().forEach(track => track.stop());
    };
  }, [placeId, cameraAttempt]);

  const retryCamera = () => {
    setCameraError(null);
    setShowCameraNotice(true);
    setCameraAttempt(n => n + 1);
  };

  // Listen for phone device tilt (subtle gyroscope orientation mapping)
  useEffect(() => {
    const handleOrientation = (e) => {
      if (e.beta !== null && e.gamma !== null) {
        gyroRef.current = readTilt(e);
        setHasTilt(true);
      }
    };
    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [tiltAccess]); // listen again once access is granted

  const askForTilt = async () => {
    try {
      const answer = await window.DeviceOrientationEvent.requestPermission();
      setTiltAccess(answer === 'granted' ? 'granted' : 'denied');
    } catch {
      setTiltAccess('denied');
    }
  };

  // Scan progress simulator
  useEffect(() => {
    let interval;
    if (trackingState === 'scanning') {
      interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTrackingState('locked');
            setTimeout(() => {
              setTrackingState('active');
            }, 1000);
            return 100;
          }
          return prev + Math.floor(Math.random() * 20) + 10;
        });
      }, 300);
    }
    return () => clearInterval(interval);
  }, [trackingState]);

  const handleRecalibrate = () => {
    setTrackingState('scanning');
    setScanProgress(0);
  };

  // Pure Canvas 3D Render Loop
  useEffect(() => {
    if (trackingState !== 'active') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = 0, height = 0; // in CSS pixels
    const resize = () => {
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      // Draw at the screen's real resolution so edges stay sharp on phones
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Get 3D solid model polygon list
    const faces = generate3DModel(placeId);

    // Light direction (Top-Right-Front)
    const lightDir = { x: 0.5, y: 1.0, z: -0.7 };
    const mag = Math.hypot(lightDir.x, lightDir.y, lightDir.z);
    const lightNorm = { x: lightDir.x / mag, y: lightDir.y / mag, z: lightDir.z / mag };

    const tick = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, width, height);

      const { rotation, scale } = viewRef.current;
      const tilt = gyroRef.current;

      // Combine the user's drag rotation with the phone's tilt, centred on holding it at 45°
      const betaOffset = tilt ? (tilt.pitch - 45) * 0.25 : 0;
      const gammaOffset = tilt ? tilt.lean * 0.25 : 0;

      const currentRotation = {
        x: rotation.x + Math.max(-25, Math.min(25, betaOffset)),
        y: rotation.y + Math.max(-25, Math.min(25, gammaOffset))
      };

      // 1. Rotate normal vectors and calculate face depth (Z coordinates)
      const facesWithDepth = faces.map(face => {
        // Rotate and project points
        const rotatedPoints = face.points.map(pt => rotatePoint(pt, currentRotation));
        
        // Depth mapping using average Z coordinate of polygon vertices
        const avgZ = rotatedPoints.reduce((sum, pt) => sum + pt.z, 0) / rotatedPoints.length;
        
        // Rotate surface normal vector
        const rotatedNormal = rotatePoint(face.normal, currentRotation);

        return { face, rotatedPoints, avgZ, rotatedNormal };
      });

      // 2. Depth Sort (Painter's Algorithm) so back polygons are drawn first
      facesWithDepth.sort((a, b) => b.avgZ - a.avgZ);

      // 3. Render each shaded polygon face
      facesWithDepth.forEach(({ face, rotatedPoints, avgZ, rotatedNormal }) => {
        // Perspective projection parameters
        const dist = 2.8 + avgZ; // Distance from camera perspective plane
        if (dist <= 0.1) return; // Clip behind camera

        const fov = 420 * scale * Math.min(1, width / 390, height / 740); // Zoom, shrunk to fit small or sideways screens
        const screenPoints = rotatedPoints.map(pt => {
          const screenX = (pt.x * fov) / dist + width / 2;
          // Invert Y coordinate for 2D canvas origin structure
          const screenY = (pt.y * -fov) / dist + height * 0.53; // most of a model is above its centre, so sit it a little low
          return { x: screenX, y: screenY };
        });

        // Calculate diffuse Lambertian shading intensity
        const dot = rotatedNormal.x * lightNorm.x + rotatedNormal.y * lightNorm.y + rotatedNormal.z * lightNorm.z;
        // Map dot product [-1, 1] to intensity range [0.18, 1.0] for soft shadows
        const intensity = Math.max(0.18, Math.min(1.0, (dot + 1) / 2));

        // Color computation
        const r = Math.round(face.color[0] * intensity);
        const g = Math.round(face.color[1] * intensity);
        const b = Math.round(face.color[2] * intensity);

        // Draw solid face on transparent overlay canvas
        ctx.beginPath();
        ctx.moveTo(screenPoints[0].x, screenPoints[0].y);
        for (let i = 1; i < screenPoints.length; i++) {
          ctx.lineTo(screenPoints[i].x, screenPoints[i].y);
        }
        ctx.closePath();
        
        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        ctx.fill();

        // Overlay transparent thin border lines to make the solid structure geometry crisp
        ctx.strokeStyle = "rgba(255, 255, 255, 0.07)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });

      animFrameIdRef.current = requestAnimationFrame(tick);
    };

    animFrameIdRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animFrameIdRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [trackingState, placeId]);

  // Touch Swipe Rotation and Pinch Zoom Handlers
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      touchStartRef.current = { 
        x: e.touches[0].clientX, 
        y: e.touches[0].clientY,
        dist: 0
      };
    } else if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      touchStartRef.current = { x: 0, y: 0, dist };
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 1 && touchStartRef.current.dist === 0) {
      const deltaX = e.touches[0].clientX - touchStartRef.current.x;
      const deltaY = e.touches[0].clientY - touchStartRef.current.y;
      
      setRotation(prev => ({
        x: Math.max(-60, Math.min(60, prev.x - deltaY * 0.45)),
        y: prev.y + deltaX * 0.45
      }));
      
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        dist: 0
      };
    } else if (e.touches.length === 2 && touchStartRef.current.dist > 0) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const factor = dist / touchStartRef.current.dist;
      setScale(prev => Math.max(0.4, Math.min(2.5, prev * factor)));
      touchStartRef.current.dist = dist;
    }
  };

  // Click & Drag Handlers for Desktop fallback testing
  const handleMouseDown = (e) => {
    isMouseDownRef.current = true;
    mouseStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e) => {
    if (!isMouseDownRef.current) return;
    const deltaX = e.clientX - mouseStartRef.current.x;
    const deltaY = e.clientY - mouseStartRef.current.y;

    setRotation(prev => ({
      x: Math.max(-60, Math.min(60, prev.x - deltaY * 0.45)),
      y: prev.y + deltaX * 0.45
    }));

    mouseStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isMouseDownRef.current = false;
  };

  if (!place) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#0a0f1d] text-white p-6 text-center">
        <h2 className="text-xl text-white font-bold font-heading mb-4">Attraction Not Found</h2>
        <p className="text-sm text-slate-300 max-w-sm mb-6">This AR link doesn’t match any attraction we know. You can open AR from any trip plan.</p>
        <button onClick={onExit} className="btn-primary">Go to the trip planner</button>
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0 z-50 bg-black overflow-hidden flex flex-col justify-between text-white font-body select-none touch-none"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Live Camera View Feed */}
      {!cameraError ? (
        <video 
          ref={videoRef}
          autoPlay 
          playsInline
          muted
          className="absolute inset-0 h-full w-full object-cover z-0"
        />
      ) : (
        /* No camera: show the model over a dimmed photo of the place */
        <div className="absolute inset-0 z-0 bg-[#0b101c] flex items-center justify-center">
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <img 
            src={sizedImage(place.image, 900)}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-15 filter blur-xs"
          />
        </div>
      )}

      {/* AR View Screen Overlay HUD */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center">
        
        {/* Calibration Scan reticle */}
        {trackingState === 'scanning' && (
          <div className="relative w-60 h-60 border border-cyan-500/20 rounded-3xl flex items-center justify-center bg-cyan-500/5 shadow-2xl">
            <div className="absolute left-0 right-0 h-0.5 bg-cyan-400 animate-scan"></div>
            
            {/* Corners */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-400 rounded-tl-xl"></div>
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan-400 rounded-tr-xl"></div>
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-cyan-400 rounded-bl-xl"></div>
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cyan-400 rounded-br-xl"></div>

            <div className="text-center p-4">
              <ScanLine className="h-6 w-6 text-cyan-400 mx-auto mb-2 animate-bounce" />
              <span className="text-[11px] font-bold tracking-widest text-cyan-400 uppercase block">Calibrating Floor Mesh</span>
              <div className="text-xs text-slate-200 mt-1 font-semibold">{Math.min(scanProgress, 100)}%</div>
            </div>
          </div>
        )}

        {/* Lock confirmed notification */}
        {trackingState === 'locked' && (
          <div className="bg-cyan-500/90 text-black px-6 py-2.5 rounded-full font-bold font-heading text-xs flex items-center gap-2 animate-pulse shadow-2xl">
            <Check className="h-3.5 w-3.5 stroke-[3px]" /> SURFACE LOCKED. PLACING HOLOGRAM...
          </div>
        )}
      </div>

      {/* PURE CANVAS WebGL-FALLBACK 3D RENDER OVERLAY */}
      {trackingState === 'active' && (
        <div className="absolute inset-0 z-10 pointer-events-none w-full h-full">
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>
      )}

      {/* HEADER CONTROL BAR */}
      <div className="relative z-20 w-full p-4 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
        <button
          onClick={onExit}
          aria-label="Close AR view"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-black/60 border border-white/10 text-white hover:bg-slate-900 transition-colors pointer-events-auto"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center">
          <h2 className="text-xs text-white font-extrabold font-heading tracking-wide uppercase">{place.name}</h2>
          <span className="text-[11px] text-cyan-400 font-bold uppercase tracking-widest block">
            {trackingState === 'scanning' ? 'Calibrating Floor Mesh' : trackingState === 'locked' ? 'Placing Asset' : '3D Model View'}
          </span>
        </div>

        <button
          onClick={handleRecalibrate}
          aria-label="Restart AR scan"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-black/60 border border-white/10 text-white hover:bg-slate-900 transition-colors pointer-events-auto"
        >
          <RefreshCw className="h-5 w-5" />
        </button>
      </div>

      {cameraError && showCameraNotice && (
        <div role="status" className="relative z-20 mx-4 mb-auto max-w-md self-center rounded-xl border border-white/10 bg-slate-950/85 px-3 pt-3 pb-1 text-center text-xs leading-relaxed text-slate-200">
          {CAMERA_MESSAGES[cameraError]}
          <div className="flex justify-center gap-2 text-sm font-bold text-cyan-400">
            {cameraError !== 'unsupported' && (
              <button onClick={retryCamera} className="min-h-[44px] px-3 underline">Try again</button>
            )}
            <button onClick={() => setShowCameraNotice(false)} className="min-h-[44px] px-3 underline">Continue without camera</button>
          </div>
        </div>
      )}

      {/* BOTTOM INFO DRAWER */}
      <div className="relative z-20 w-full p-4 bg-gradient-to-t from-black/95 via-black/80 to-transparent border-t border-white/5 pointer-events-auto">
        <div className="max-w-md mx-auto">
          {showInfo && (
            <div
              className="max-h-[calc(100dvh-170px)] overflow-y-auto touch-pan-y bg-slate-950/85 backdrop-blur-md border border-white/5 p-4 rounded-xl mb-3.5 animate-slide-up"
              onTouchMove={(e) => e.stopPropagation()} // scrolling the text shouldn't turn the model
            >
              <div className="flex items-center justify-between mb-2">
                <span className="badge-ar font-bold text-[11px]">Solid 3D Model</span>
                <span className="text-[11px] text-slate-400">Scale factor: {scale.toFixed(1)}x</span>
              </div>
              <h3 className="text-sm font-extrabold text-white mb-1 font-heading">{place.name}</h3>
              <p className="text-sm text-slate-200 leading-relaxed mb-2.5 font-medium">
                {place.description}
              </p>
              <div className="text-xs text-slate-300 bg-slate-900/50 p-2.5 rounded border border-white/5 font-semibold">
                💡 <span className="font-bold text-orange-400">Interaction:</span> Drag to rotate the model and pinch to resize it.{hasTilt && ' Tilt your phone to shift the angle.'}
              </div>
            </div>
          )}

          {trackingState === 'active' && !showInfo && (
            <p className="mx-auto mb-3 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-4 py-1.5 text-xs font-semibold text-slate-200">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              Drag to rotate • Pinch to resize{hasTilt && ' • Tilt phone'}
            </p>
          )}

          {tiltAccess === 'denied' && !hasTilt && (
            <p role="status" className="mb-3 text-center text-xs text-slate-300">
              Tilt is off because motion access wasn’t allowed. Dragging still works.
            </p>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => setShowInfo(!showInfo)}
              className="flex-1 btn-secondary justify-center min-h-[44px] !px-3 whitespace-nowrap text-sm"
            >
              <Info className="h-4 w-4" /> {showInfo ? 'Hide Details' : 'Show Details'}
            </button>

            {trackingState === 'active' && tiltAccess === 'ask' && !hasTilt && (
              <button
                onClick={askForTilt}
                className="flex-1 btn-primary justify-center min-h-[44px] !px-3 whitespace-nowrap text-sm font-bold"
              >
                <Smartphone className="h-4 w-4" /> Turn on tilt
              </button>
            )}

            {trackingState !== 'active' && (
              <button
                onClick={() => setTrackingState('active')}
                className="flex-1 btn-primary justify-center min-h-[44px] !px-3 whitespace-nowrap text-sm font-bold"
              >
                <Play className="h-4 w-4 animate-pulse" /> Skip Calibration
              </button>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
