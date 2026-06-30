import React, { useEffect, useState } from 'react';
import { Play, Pause, Camera, Maximize2, ShieldAlert, Map, RefreshCw, Crosshair, HelpCircle, AlertCircle, Sparkles, Activity, Cpu } from 'lucide-react';
import { UseCase, ScenarioState } from '../types';

interface CameraFeedProps {
  selectedUseCase: UseCase;
  scenario: ScenarioState;
  onTogglePlay: () => void;
  onCaptureSnapshot: () => void;
  onResetScenario: () => void;
}

export default function CameraFeed({
  selectedUseCase,
  scenario,
  onTogglePlay,
  onCaptureSnapshot,
  onResetScenario
}: CameraFeedProps) {
  const [timestamp, setTimestamp] = useState<string>('2026-06-29 10:39:43');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [animationStep, setAnimationStep] = useState<number>(0);

  // Update live timestamp (simulated synchronized with real time or default demo date)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      const dateStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
      const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
      setTimestamp(`${dateStr} ${timeStr}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Frame animation timer to simulate movement or change in the camera feeds
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setAnimationStep((prev) => (prev + 1) % 100);
    }, 400);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Handle local toggles
  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
    onTogglePlay();
  };

  // Coordinates of dots on the mini-map for different zones
  const getMinimapDotPosition = (id: string) => {
    switch (id) {
      case 'restricted-area': return { top: '35%', left: '72%' };
      case 'fall-detection': return { top: '48%', left: '42%' };
      case 'uniform-badge': return { top: '78%', left: '18%' };
      case 'time-attendance': return { top: '55%', left: '55%' };
      case 'door-left-open': return { top: '28%', left: '50%' };
      case 'abnormal-crowd': return { top: '65%', left: '30%' };
      default: return { top: '50%', left: '50%' };
    }
  };

  const dotPos = getMinimapDotPosition(selectedUseCase.id);

  // Determine active dynamic visual values based on use case id
  const isRunning = scenario.isRunning;

  return (
    <div className="bg-[#000] border border-viz-border-warm rounded-2xl overflow-hidden flex flex-col h-full relative">
      
      {/* Header Overlay Panel inside Video feed */}
      <div className="bg-black/65 backdrop-blur-md text-white px-5 py-3.5 flex items-center justify-between border-b border-white/10 z-10 shrink-0">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-[#E8293A] animate-pulse"></div>
          <span className="text-xs font-mono font-semibold tracking-wider text-white">
            {selectedUseCase.visualSetup.cameraName || `CAM-03 | ${selectedUseCase.zone}`}
          </span>
          <span className="text-[10px] bg-white/15 text-white/80 px-1.5 py-0.5 rounded uppercase tracking-wider font-mono border border-white/10">
            {selectedUseCase.visualSetup.resolution} @ {selectedUseCase.visualSetup.fps}fps
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs text-gray-300 font-semibold select-none">
          <Activity size={12} className="text-[#E8293A] animate-pulse" />
          <span>{timestamp}</span>
        </div>
      </div>

      {/* Main Camera Feed Viewport */}
      <div className="relative flex-1 bg-[#101010] min-h-[380px] flex items-center justify-center overflow-hidden group select-none">
        
        {/* SVG Simulated Modern Office Corridor */}
        <svg 
          viewBox="0 0 800 450" 
          className="w-full h-full object-cover transition-all duration-300"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background and floor */}
          <rect width="800" height="450" fill="#202022" />
          {/* Floor perspective lines */}
          <path d="M 0 450 L 320 220 L 480 220 L 800 450 Z" fill="#29292D" />
          <path d="M 400 220 L 400 450" stroke="#3D3D43" strokeWidth="1.5" strokeDasharray="5,5" />
          <path d="M 200 450 L 360 220" stroke="#3D3D43" strokeWidth="1" />
          <path d="M 600 450 L 440 220" stroke="#3D3D43" strokeWidth="1" />
          
          {/* Left Wall Corridor Perspective */}
          <path d="M 0 0 L 320 220 L 320 450 L 0 450 Z" fill="#18181A" />
          {/* Right Wall Perspective */}
          <path d="M 800 0 L 480 220 L 480 450 L 800 450 Z" fill="#1E1E21" />
          {/* Far Wall */}
          <rect x="320" y="80" width="160" height="140" fill="#131315" />
          
          {/* Ceiling Perspective */}
          <path d="M 0 0 L 320 220 L 480 220 L 800 0 Z" fill="#1B1B1D" />
          
          {/* Modern Ceiling Light Fixtures */}
          <line x1="100" y1="50" x2="280" y2="180" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" className="opacity-80" />
          <line x1="700" y1="50" x2="520" y2="180" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" className="opacity-80" />
          
          {/* Glass partitions on the Right Wall (Meeting rooms) */}
          <path d="M 520 200 L 520 380 L 680 420 L 680 140 Z" fill="#2A303C" fillOpacity="0.15" stroke="#3F4E60" strokeWidth="1.5" />
          {/* Highlight reflections */}
          <line x1="560" y1="180" x2="620" y2="380" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="30,120" className="opacity-20" />
          <line x1="600" y1="160" x2="660" y2="350" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="20,100" className="opacity-20" />

          {/* Left Server Room Door (Restricted Entry) */}
          <path d="M 120 180 L 120 420 L 220 350 L 220 210 Z" fill="#141416" stroke="#4A4A52" strokeWidth="2" />
          {/* Server status blinking nodes on left door side panel */}
          <rect x="90" y="220" width="15" height="40" fill="#2D2D33" rx="2" />
          <circle cx="97" cy="230" r="2.5" fill={animationStep % 2 === 0 ? '#22C55E' : '#14532D'} />
          <circle cx="97" cy="240" r="2.5" fill={animationStep % 3 === 0 ? '#F59E0B' : '#78350F'} />
          <circle cx="97" cy="250" r="2.5" fill={animationStep % 2 !== 0 ? '#EF4444' : '#7F1D1D'} />

          {/* Use Case Specific Visual Layer Renderers */}
          {selectedUseCase.id === 'restricted-area' && (
            <>
              {/* RESTRICTED ZONE RED POLYGON AREA */}
              <polygon 
                points="110,320 260,300 360,390 120,440" 
                fill="#E8293A" 
                fillOpacity={isRunning ? "0.35" : "0.15"} 
                stroke="#E8293A" 
                strokeWidth="2" 
                strokeDasharray={isRunning ? "none" : "4,4"} 
              />
              
              {/* Restricted Area Text Marker near floor */}
              <text x="140" y="420" fill="#FFF5F5" fontSize="10" fontWeight="bold" fontFamily="monospace">
                [ZONE_A: SERVER_RESTRICTED]
              </text>

              {/* PERSON walking into restricted zone */}
              <g className="transition-all duration-300" transform={isRunning ? "translate(40, -10)" : "translate(-30, 20)"}>
                {/* Simulated shadow */}
                <ellipse cx="200" cy="380" rx="25" ry="8" fill="#000000" fillOpacity="0.4" />
                {/* Person shape silhouette */}
                <path d="M 190 380 L 210 380 L 205 280 L 195 280 Z" fill="#D1D5DB" /> {/* Legs */}
                <path d="M 185 280 C 185 240, 215 240, 215 280 L 210 330 L 190 330 Z" fill="#374151" /> {/* Torso / Jacket */}
                <circle cx="200" cy="225" r="12" fill="#E5E7EB" /> {/* Head */}
                {/* Scanning Target Crosshair if running */}
                {isRunning ? (
                  <>
                    {/* RED DETECTED INTRUSION BOUNDING BOX */}
                    <rect x="170" y="200" width="60" height="190" fill="none" stroke="#E8293A" strokeWidth="2" />
                    {/* Labels with glassmorphism tag on camera view */}
                    <path d="M 170 200 L 240 170" stroke="#E8293A" strokeWidth="1.5" strokeDasharray="3,3" />
                    
                    {/* Bounding box UI label text */}
                    <rect x="170" y="178" width="115" height="22" fill="#E8293A" rx="3" />
                    <text x="176" y="193" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">
                      INTRUDER 92%
                    </text>
                    
                    {/* Skeleton posture node overlays */}
                    <circle cx="200" cy="225" r="3" fill="#FFF" stroke="#E8293A" strokeWidth="1" />
                    <line x1="200" y1="237" x2="200" y2="280" stroke="#E8293A" strokeWidth="1.5" />
                    <line x1="200" y1="245" x2="180" y2="280" stroke="#E8293A" strokeWidth="1.5" />
                    <line x1="200" y1="245" x2="220" y2="280" stroke="#E8293A" strokeWidth="1.5" />
                  </>
                ) : (
                  <>
                    {/* GREEN STANDBY BOUNDING BOX (Outside Zone) */}
                    <rect x="170" y="200" width="60" height="190" fill="none" stroke="#22C55E" strokeWidth="1.5" />
                    <rect x="170" y="180" width="80" height="20" fill="#22C55E" rx="3" />
                    <text x="176" y="194" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">
                      PERSON 98%
                    </text>
                  </>
                )}
              </g>
            </>
          )}

          {selectedUseCase.id === 'fall-detection' && (
            <>
              {/* Corridor floor space */}
              <g className="transition-all duration-300">
                {/* Person Fall Event */}
                {isRunning ? (
                  <>
                    {/* Simulated person collapsed on floor */}
                    <ellipse cx="380" cy="360" rx="55" ry="15" fill="#000000" fillOpacity="0.4" />
                    
                    {/* Horizontal silhouette body */}
                    <path d="M 320 360 C 320 345, 430 340, 440 365 C 440 375, 330 380, 320 360 Z" fill="#4B5563" />
                    <circle cx="445" cy="355" r="11" fill="#F3F4F6" />
                    
                    {/* Red fall detection warning bounding box */}
                    <rect x="300" y="325" width="165" height="60" fill="none" stroke="#E8293A" strokeWidth="2.5" />
                    
                    {/* Alert label and lines */}
                    <rect x="300" y="300" width="130" height="22" fill="#E8293A" rx="3" />
                    <text x="306" y="315" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">
                      FALL DETECTED 94%
                    </text>
                    
                    {/* Posture analysis vector line overlays */}
                    <circle cx="445" cy="355" r="3" fill="#FFF" stroke="#E8293A" strokeWidth="1" />
                    <line x1="445" y1="355" x2="380" y2="365" stroke="#E8293A" strokeWidth="1.5" />
                    <line x1="380" y1="365" x2="330" y2="360" stroke="#E8293A" strokeWidth="1.5" />
                    <circle cx="380" cy="365" r="3" fill="#FFF" stroke="#E8293A" strokeWidth="1" />
                    <circle cx="330" cy="360" r="3" fill="#FFF" stroke="#E8293A" strokeWidth="1" />
                    
                    {/* Flashing Hazard Icon */}
                    <g transform="translate(435, 270)" className="animate-bounce">
                      <circle cx="12" cy="12" r="14" fill="#E8293A" fillOpacity="0.2" />
                      <circle cx="12" cy="12" r="10" fill="#E8293A" />
                      <text x="9" y="16" fill="#FFF" fontSize="12" fontWeight="bold" fontFamily="monospace">!</text>
                    </g>
                  </>
                ) : (
                  <>
                    {/* Normal walking person */}
                    <ellipse cx="380" cy="370" rx="20" ry="6" fill="#000000" fillOpacity="0.4" />
                    <path d="M 370 370 L 390 370 L 385 270 L 375 270 Z" fill="#D1D5DB" />
                    <path d="M 365 270 C 365 230, 395 230, 395 270 L 390 320 L 370 320 Z" fill="#1F2937" />
                    <circle cx="380" cy="215" r="11" fill="#E5E7EB" />
                    
                    {/* Green bounding box */}
                    <rect x="355" y="195" width="50" height="185" fill="none" stroke="#22C55E" strokeWidth="1.5" />
                    <rect x="355" y="175" width="80" height="20" fill="#22C55E" rx="3" />
                    <text x="361" y="189" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">
                      PERSON 99%
                    </text>
                  </>
                )}
              </g>
            </>
          )}

          {selectedUseCase.id === 'uniform-badge' && (
            <>
              {/* Badge compliance detection */}
              <g transform="translate(40, 20)">
                <ellipse cx="360" cy="350" rx="24" ry="7" fill="#000000" fillOpacity="0.4" />
                <path d="M 350 350 L 370 350 L 365 240 L 355 240 Z" fill="#3B82F6" /> {/* Blue uniform pants */}
                <path d="M 345 240 C 345 200, 375 200, 375 240 L 370 300 L 350 300 Z" fill="#1E3A8A" /> {/* Blue security uniform shirt */}
                <circle cx="360" cy="185" r="11" fill="#F3F4F6" />
                
                {isRunning ? (
                  <>
                    {/* Red warning boundary for Missing Badge */}
                    <rect x="330" y="165" width="60" height="195" fill="none" stroke="#F59E0B" strokeWidth="2" />
                    
                    {/* Zoomed label on Chest */}
                    <circle cx="360" cy="225" r="6" fill="none" stroke="#E8293A" strokeWidth="2" className="animate-ping" />
                    <rect x="360" y="222" width="8" height="8" fill="none" stroke="#E8293A" strokeWidth="1.5" />
                    
                    <path d="M 368 225 L 410 215" stroke="#E8293A" strokeWidth="1" strokeDasharray="3,3" />
                    
                    <rect x="410" y="200" width="115" height="32" fill="#E8293A" rx="4" />
                    <text x="416" y="213" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="sans-serif">BADGE MISSING</text>
                    <text x="416" y="225" fill="#FFC5C5" fontSize="8" fontFamily="monospace">CONFIDENCE: 96%</text>

                    {/* Overall classification tag */}
                    <rect x="330" y="142" width="110" height="20" fill="#F59E0B" rx="3" />
                    <text x="336" y="156" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace">
                      UNIFORM: PASS
                    </text>
                  </>
                ) : (
                  <>
                    {/* Standby state - shows badge OK */}
                    <rect x="330" y="165" width="60" height="195" fill="none" stroke="#22C55E" strokeWidth="1.5" />
                    
                    {/* Chest badge indicator green */}
                    <rect x="357" y="222" width="6" height="8" fill="#10B981" />
                    <rect x="330" y="142" width="110" height="20" fill="#22C55E" rx="3" />
                    <text x="336" y="156" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace">
                      BADGE: ACTIVE
                    </text>
                  </>
                )}
              </g>
            </>
          )}

          {selectedUseCase.id === 'time-attendance' && (
            <>
              {/* Dual screen split-frame graphic */}
              <line x1="400" y1="0" x2="400" y2="450" stroke="#E5E7EB" strokeWidth="3" />
              
              {/* Left Panel: Door Access Badge Swipe */}
              <rect x="10" y="30" width="380" height="390" fill="#151515" fillOpacity="0.4" rx="8" />
              <text x="25" y="55" fill="#9CA3AF" fontSize="10" fontWeight="bold" fontFamily="monospace">FRAME A: ENTRY READER 01</text>
              
              <ellipse cx="200" cy="350" rx="30" ry="8" fill="#000000" fillOpacity="0.6" />
              <path d="M 185 350 L 215 350 L 210 220 L 190 220 Z" fill="#6B7280" />
              <circle cx="200" cy="195" r="12" fill="#E5E7EB" />
              
              {/* Card reader visual */}
              <rect x="250" y="210" width="20" height="40" fill="#111" rx="2" />
              <circle cx="260" cy="220" r="4" fill="#22C55E" />
              
              {/* Scan box tag */}
              <rect x="140" y="110" width="120" height="35" fill="#1F2937" stroke="#22C55E" strokeWidth="1.5" rx="4" />
              <text x="146" y="125" fill="#22C55E" fontSize="9" fontWeight="bold" fontFamily="monospace">CARD: EM-9423</text>
              <text x="146" y="138" fill="#FFF" fontSize="8" fontFamily="monospace">HARRISON, J. (08:15:30)</text>

              {/* Right Panel: Work Station Camera */}
              <rect x="410" y="30" width="380" height="390" fill="#151515" fillOpacity="0.4" rx="8" />
              <text x="425" y="55" fill="#9CA3AF" fontSize="10" fontWeight="bold" fontFamily="monospace">FRAME B: DESK CAM_B4</text>
              
              {/* Alternate person sitting at workstation */}
              <rect x="480" y="280" width="180" height="120" fill="#374151" rx="6" /> {/* desk */}
              <rect x="540" y="240" width="60" height="40" fill="#1F2937" /> {/* monitor */}
              
              <g transform="translate(10, -10)">
                <circle cx="570" cy="210" r="14" fill="#E5E7EB" />
                <path d="M 545 280 C 545 240, 595 240, 595 280 Z" fill="#9CA3AF" />
              </g>

              {/* Attendance warning box overlay if running */}
              {isRunning ? (
                <>
                  {/* Attendance Anomaly Red Alert */}
                  <rect x="425" y="100" width="350" height="110" fill="#111827" stroke="#E8293A" strokeWidth="2.5" rx="6" />
                  <text x="440" y="125" fill="#E8293A" fontSize="12" fontWeight="bold" fontFamily="sans-serif">⚠️ ATTENDANCE ANOMALY DETECTED</text>
                  <text x="440" y="148" fill="#FFF" fontSize="10" fontFamily="sans-serif">Verified presence: Unknown Vendor (Unmatched Face)</text>
                  <text x="440" y="166" fill="#9CA3AF" fontSize="9" fontFamily="monospace">RFID: HARRISON, J. | Dynamic Match Confidence: 34%</text>
                  <text x="440" y="184" fill="#FFC5C5" fontSize="9" fontWeight="bold" fontFamily="monospace">ALERT ISSUED TO COMPLIANCE OFFICERS</text>
                  
                  {/* Red target box on the person */}
                  <rect x="520" y="160" width="100" height="140" fill="none" stroke="#E8293A" strokeWidth="2" />
                </>
              ) : (
                <>
                  <rect x="425" y="110" width="320" height="30" fill="#111827" stroke="#22C55E" strokeWidth="1" rx="4" />
                  <text x="435" y="128" fill="#22C55E" fontSize="9" fontWeight="bold" fontFamily="monospace">SPATIO-TEMPORAL MONITORING ACTIVE</text>
                </>
              )}
            </>
          )}

          {selectedUseCase.id === 'door-left-open' && (
            <>
              {/* Back Office Storage Door */}
              <path d="M 330 140 L 330 380 L 470 340 L 470 180 Z" fill="#1C1C1E" stroke="#3D3D43" strokeWidth="2" />
              
              {/* Door swing vector depending on state */}
              {isRunning ? (
                <>
                  {/* Door Left propped open wide with red warning zone */}
                  <path d="M 470 180 L 530 150 L 530 310 L 470 340 Z" fill="#B91C1C" fillOpacity="0.2" stroke="#E8293A" strokeWidth="2.5" />
                  
                  {/* Door Stopper Wedge visual */}
                  <path d="M 500 325 L 525 320 L 515 310 Z" fill="#FFA3A3" />

                  {/* Warning timer clock face overlay */}
                  <g transform="translate(320, 80)">
                    <rect x="0" y="0" width="160" height="42" fill="#E8293A" rx="6" />
                    <text x="12" y="18" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="sans-serif">DOOR AJAR SECURE_3B</text>
                    <text x="12" y="32" fill="#FFF5F5" fontSize="9" fontFamily="monospace">DURATION: 00:48 (LIMIT: 45s)</text>
                  </g>
                  
                  {/* Blinking Warning strobe light on door frame */}
                  <circle cx="330" cy="120" r="8" fill="#E8293A" className="animate-ping" />
                  <circle cx="330" cy="120" r="5" fill="#E8293A" />
                </>
              ) : (
                <>
                  {/* Door closed securely or just opened recently */}
                  <path d="M 470 180 L 475 180 L 475 340 L 470 340 Z" fill="#10B981" />
                  <g transform="translate(340, 80)">
                    <rect x="0" y="0" width="120" height="28" fill="#10B981" rx="4" />
                    <text x="10" y="18" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace">DOOR STATE: SECURE</text>
                  </g>
                </>
              )}
            </>
          )}

          {selectedUseCase.id === 'abnormal-crowd' && (
            <>
              {/* Abnormal Crowd Gathering visual: 7 people clustered in pantry */}
              {/* Pantry counter bar */}
              <rect x="250" y="280" width="300" height="100" fill="#374151" rx="4" />
              <rect x="300" y="240" width="50" height="40" fill="#101010" /> {/* Coffee machine */}
              
              {/* Group of 7 distinct human markers */}
              <g className="transition-all duration-300">
                {/* Person 1 */}
                <circle cx="270" cy="230" r="11" fill="#E5E7EB" />
                <path d="M 255 280 C 255 250, 285 250, 285 280 Z" fill="#4B5563" />
                
                {/* Person 2 */}
                <circle cx="310" cy="225" r="11" fill="#D1D5DB" />
                <path d="M 295 280 C 295 245, 325 245, 325 280 Z" fill="#1F2937" />

                {/* Person 3 */}
                <circle cx="350" cy="235" r="11" fill="#F3F4F6" />
                <path d="M 335 280 C 335 255, 365 255, 365 280 Z" fill="#374151" />

                {/* Person 4 */}
                <circle cx="390" cy="220" r="11" fill="#E5E7EB" />
                <path d="M 375 280 C 375 240, 405 240, 405 280 Z" fill="#4B5563" />

                {/* Person 5 */}
                <circle cx="430" cy="230" r="11" fill="#9CA3AF" />
                <path d="M 415 280 C 415 250, 445 250, 445 280 Z" fill="#1F2937" />

                {/* Person 6 */}
                <circle cx="470" cy="225" r="11" fill="#E5E7EB" />
                <path d="M 455 280 C 455 245, 485 245, 485 280 Z" fill="#374151" />

                {/* Person 7 */}
                <circle cx="510" cy="235" r="11" fill="#F3F4F6" />
                <path d="M 495 280 C 495 255, 525 255, 525 280 Z" fill="#4B5563" />

                {isRunning ? (
                  <>
                    {/* High density warning polygon encompassing the people */}
                    <polygon 
                      points="230,210 540,210 540,290 230,290" 
                      fill="#E8293A" 
                      fillOpacity="0.25" 
                      stroke="#E8293A" 
                      strokeWidth="2.5" 
                      strokeDasharray="4,4" 
                    />
                    
                    {/* Density Meter HUD Tag */}
                    <rect x="250" y="140" width="300" height="35" fill="#E8293A" rx="4" />
                    <text x="262" y="156" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="sans-serif">CROWD THRESHOLD EXCEEDED (OCCUPANCY: 7)</text>
                    <text x="262" y="168" fill="#FFC5C5" fontSize="9" fontFamily="monospace">MAX LIMIT: 4 PERSONS | CONFIDENCE: 91%</text>

                    {/* Target boxes around cluster groups */}
                    <rect x="240" y="195" width="290" height="95" fill="none" stroke="#E8293A" strokeWidth="1.5" />
                  </>
                ) : (
                  <>
                    {/* Normal headcounts */}
                    <rect x="250" y="140" width="200" height="24" fill="#22C55E" rx="4" />
                    <text x="260" y="156" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace">DENSITY MONITOR: 7 PERSONS</text>
                  </>
                )}
              </g>
            </>
          )}

          {/* Left Vertical Side Tool Icons overlay */}
          <g transform="translate(15, 100)" className="cursor-pointer">
            {/* Dark semi-transparent box */}
            <rect width="36" height="150" fill="#000000" fillOpacity="0.75" rx="6" />
            
            {/* Tool 1: Focus */}
            <g transform="translate(10, 15)">
              <circle cx="8" cy="8" r="6" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
              <circle cx="8" cy="8" r="2" fill="#E8293A" />
            </g>
            
            {/* Tool 2: Grid */}
            <g transform="translate(10, 50)" className="opacity-70">
              <rect x="2" y="2" width="5" height="5" stroke="#FFF" strokeWidth="1" fill="none" />
              <rect x="9" y="2" width="5" height="5" stroke="#FFF" strokeWidth="1" fill="none" />
              <rect x="2" y="9" width="5" height="5" stroke="#FFF" strokeWidth="1" fill="none" />
              <rect x="9" y="9" width="5" height="5" stroke="#FFF" strokeWidth="1" fill="none" />
            </g>

            {/* Tool 3: Target crosshair */}
            <g transform="translate(10, 85)" className="opacity-70">
              <circle cx="8" cy="8" r="5" stroke="#FFF" strokeWidth="1.5" fill="none" />
              <line x1="8" y1="0" x2="8" y2="16" stroke="#FFF" strokeWidth="1" />
              <line x1="0" y1="8" x2="16" y2="8" stroke="#FFF" strokeWidth="1" />
            </g>

            {/* Tool 4: Settings/sliders */}
            <g transform="translate(10, 120)" className="opacity-70">
              <line x1="2" y1="4" x2="14" y2="4" stroke="#FFF" strokeWidth="1.5" />
              <line x1="2" y1="12" x2="14" y2="12" stroke="#FFF" strokeWidth="1.5" />
              <circle cx="6" cy="4" r="2" fill="#FFF" />
              <circle cx="11" cy="12" r="2" fill="#FFF" />
            </g>
          </g>

          {/* Bottom-Right Mini Floor Plan Inset Map */}
          <g transform="translate(640, 290)">
            {/* Map Frame Card */}
            <rect width="145" height="115" fill="#1C1C1E" fillOpacity="0.9" stroke="#3A3A3C" strokeWidth="1.5" rx="6" />
            
            {/* Title */}
            <text x="10" y="20" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="sans-serif">2F - OFFICE PLAN</text>
            
            {/* Floor Map vector design */}
            <rect x="10" y="32" width="125" height="70" fill="none" stroke="#55555C" strokeWidth="1.5" />
            {/* Interior room divisions */}
            <line x1="45" y1="32" x2="45" y2="102" stroke="#44444C" strokeWidth="1" />
            <line x1="90" y1="32" x2="90" y2="102" stroke="#44444C" strokeWidth="1" />
            <line x1="45" y1="65" x2="90" y2="65" stroke="#44444C" strokeWidth="1" />
            <line x1="10" y1="65" x2="45" y2="65" stroke="#44444C" strokeWidth="1" />
            
            {/* Mini Text descriptions on Floor map */}
            <text x="14" y="45" fill="#8E8E93" fontSize="7" fontFamily="sans-serif">Corridor</text>
            <text x="50" y="45" fill="#8E8E93" fontSize="7" fontFamily="sans-serif">Pantry</text>
            <text x="96" y="45" fill="#8E8E93" fontSize="7" fontFamily="sans-serif">Server</text>
            <text x="50" y="80" fill="#8E8E93" fontSize="7" fontFamily="sans-serif">Reception</text>

            {/* Dynamic red radar pulsing indicator */}
            <g transform={`translate(${selectedUseCase.id === 'restricted-area' ? '112, 50' : selectedUseCase.id === 'fall-detection' ? '28, 50' : selectedUseCase.id === 'uniform-badge' ? '68, 85' : selectedUseCase.id === 'time-attendance' ? '68, 50' : selectedUseCase.id === 'door-left-open' ? '112, 85' : '68, 85'})`}>
              <circle cx="0" cy="0" r="10" fill="#E8293A" fillOpacity="0.4" className="animate-ping" />
              <circle cx="0" cy="0" r="4.5" fill="#E8293A" />
            </g>
          </g>
        </svg>

        {/* Dynamic Warning flash border on running scenario */}
        {isRunning && (
          <div className="absolute inset-0 pointer-events-none border-2 border-[#E8293A] animate-pulse z-10"></div>
        )}

        {/* Dynamic scanning overlay when analyzing */}
        {scenario.isAnalyzing && (
          <>
            <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#E8293A] to-transparent shadow-lg shadow-[#E8293A]/80 z-20 animate-scan pointer-events-none"></div>
            <div className="absolute inset-0 bg-black/40 backdrop-blur-3xs z-10 pointer-events-none flex flex-col items-center justify-center text-center p-4">
              <div className="w-12 h-12 rounded-full bg-black/75 border border-[#E8293A]/30 flex items-center justify-center relative mb-2.5 animate-pulse">
                <Cpu size={20} className="text-[#E8293A] animate-spin" />
              </div>
              <p className="text-white font-display font-extrabold text-xs tracking-wide">
                ANALYZING CORRIDOR SCENARIO...
              </p>
              <p className="text-[10px] text-gray-300 font-mono mt-1">
                Executing Loaded AI Modules: {selectedUseCase.details.modules.join(' → ')}
              </p>
            </div>
          </>
        )}

        {/* Live Indicator tag top-left */}
        <div className="absolute top-18 left-5 flex items-center gap-1.5 px-2 py-1 rounded bg-black/40 backdrop-blur-md text-white font-mono text-[10px] font-bold border border-white/25 z-10">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E8293A] animate-ping"></span>
          CAMERA FEED
        </div>
      </div>

      {/* Camera Footer Controls Panel */}
      <div className="bg-viz-sidebar border-t border-viz-border-warm px-5 py-3 flex items-center justify-between shrink-0 select-none text-viz-body">
        <div className="flex items-center gap-3">
          <button
            onClick={handlePlayToggle}
            className="p-1.5 hover:bg-viz-card rounded-lg text-viz-heading transition-colors border border-transparent hover:border-viz-border-warm cursor-pointer"
            title={isPlaying ? "Pause Feed" : "Play Feed"}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} className="fill-current" />}
          </button>
          
          <span className="text-[11px] font-mono bg-viz-card text-viz-muted border border-viz-border-warm px-2 py-0.5 rounded font-bold">
            1x SPEED
          </span>
          
          <button
            onClick={onCaptureSnapshot}
            className="p-1.5 hover:bg-viz-card rounded-lg text-viz-heading transition-colors flex items-center gap-1 text-[11px] font-medium border border-transparent hover:border-viz-border-warm cursor-pointer"
            title="Capture Frame"
          >
            <Camera size={15} />
            <span>Snapshot</span>
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium text-viz-muted">
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-viz-normal animate-pulse"></span>
            AI Engine: Online
          </span>
          <button
            onClick={onResetScenario}
            className="text-viz-muted hover:text-viz-coral text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RefreshCw size={13} />
            Reset State
          </button>
        </div>
      </div>
    </div>
  );
}
