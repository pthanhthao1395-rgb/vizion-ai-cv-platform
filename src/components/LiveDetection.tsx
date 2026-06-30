import React, { useState, useEffect, useRef } from 'react';
import { 
  UploadCloud, 
  Check, 
  X, 
  ShieldAlert, 
  BadgeAlert, 
  AlertTriangle, 
  Play, 
  RefreshCw, 
  Eye, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  FileVideo, 
  FileImage, 
  Cpu, 
  HelpCircle, 
  Activity, 
  Clock, 
  MapPin, 
  ChevronRight 
} from 'lucide-react';
import { UseCase, DemoAlert, ScenarioState } from '../types';

interface LiveDetectionProps {
  useCases: UseCase[];
  selectedUseCase: UseCase;
  scenario: ScenarioState;
  alerts: DemoAlert[];
  onSelectUseCase: (useCaseId: string) => void;
  onTogglePlay: () => void;
  onCaptureSnapshot: () => void;
  onResetScenario: () => void;
  onRunScenario: () => void;
  onViewReplay: () => void;
  onReviewAlert: () => void;
  onSelectAlert: (alert: DemoAlert) => void;
  onSaveDemoAlert: (alert: DemoAlert) => void;
}

export default function LiveDetection({
  useCases,
  selectedUseCase,
  scenario,
  alerts,
  onSelectUseCase,
  onTogglePlay,
  onCaptureSnapshot,
  onResetScenario,
  onRunScenario,
  onViewReplay,
  onReviewAlert,
  onSelectAlert,
  onSaveDemoAlert
}: LiveDetectionProps) {
  
  // Local media states
  const [uploadedMedia, setUploadedMedia] = useState<string | null>(null);
  const [uploadedMediaType, setUploadedMediaType] = useState<'image' | 'video' | 'sample' | null>(null);
  const [uploadedMediaName, setUploadedMediaName] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  
  // AI analysis simulation states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [analysisLogs, setAnalysisLogs] = useState<string[]>([]);
  const [threshold, setThreshold] = useState<number>(0.85);
  
  // Bounding box placement (interactive clicking to target on uploaded images)
  const [bboxPosition, setBboxPosition] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [isDraggingBbox, setIsDraggingBbox] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const logsEndRef = useRef<HTMLDivElement>(null);

  // Sync use case change to reset analyzed state so they must re-run Analyze Media
  useEffect(() => {
    setHasAnalyzed(false);
    setIsAnalyzing(false);
    setAnalysisProgress(0);
  }, [selectedUseCase.id]);

  // Scroll logs container to bottom when new logs append
  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [analysisLogs]);

  // Drag and Drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const processFile = (file: File) => {
    const fileType = file.type;
    const isImage = fileType.startsWith('image/');
    const isVideo = fileType.startsWith('video/');

    if (!isImage && !isVideo) {
      alert('Unsupported file type. Please upload a high-resolution image or video.');
      return;
    }

    const url = URL.createObjectURL(file);
    setUploadedMedia(url);
    setUploadedMediaType(isImage ? 'image' : 'video');
    setUploadedMediaName(file.name);
    setHasAnalyzed(false);
    setIsAnalyzing(false);
    setAnalysisProgress(0);
    // Set a random start position for bbox depending on file, or default to center
    setBboxPosition({ x: 45 + Math.random() * 10, y: 40 + Math.random() * 15 });
  };

  // Triggering the custom sample scenario option
  const handleUseSampleScenario = () => {
    setUploadedMedia(null);
    setUploadedMediaType('sample');
    setUploadedMediaName('Sample Corridor Scene');
    setHasAnalyzed(false);
    setIsAnalyzing(false);
    setAnalysisProgress(0);
  };

  // Main interactive CTA handler
  const handleAnalyzeMedia = () => {
    if (isAnalyzing) return;
    
    setIsAnalyzing(true);
    setHasAnalyzed(false);
    setAnalysisProgress(0);
    setAnalysisLogs([]);

    const logMessages = [
      'Initializing TensorFlow Graph models...',
      'Allocating WebGL GPU frame buffers...',
      'Decoding incoming frame buffers (1920x1080)...',
      'Executing convolutional feature extractors...',
      `Loading pre-trained pipeline: [${selectedUseCase.details.modules.join(' → ')}]`,
      'Evaluating bounding box thresholds and class scores...',
      'Computing spatial zone coordinate violations...',
      'AI Analysis completed successfully. Locking detection frame targets.'
    ];

    let currentStep = 0;
    const logInterval = setInterval(() => {
      if (currentStep < logMessages.length) {
        setAnalysisLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${logMessages[currentStep]}`]);
        currentStep++;
      }
    }, 250);

    const progressInterval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(logInterval);
          setIsAnalyzing(false);
          setHasAnalyzed(true);
          setStep(2);
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  // View Event Replay (re-runs analysis sequence)
  const handleViewEventReplayLocal = () => {
    handleAnalyzeMedia();
  };

  // Save as Demo Alert (registers local detection into parent logs database)
  const handleSaveAsDemoAlertLocal = () => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())} ${now.getHours() >= 12 ? 'PM' : 'AM'}`;

    const alertToSave: DemoAlert = {
      id: `demo-${selectedUseCase.id}-${Date.now()}`,
      useCaseId: selectedUseCase.id,
      type: selectedUseCase.name,
      severity: selectedUseCase.details.severity,
      location: selectedUseCase.details.location,
      time: `${timeStr} · Just Now (On-site Demo)`,
      rawTime: now,
      detectedObject: selectedUseCase.details.object,
      confidence: Math.round(threshold * 100),
      camera: `${selectedUseCase.camera} Uploaded Media Preview`,
      status: 'Active'
    };

    onSaveDemoAlert(alertToSave);
  };

  // Click on preview container to place bounding box precisely (incredibly powerful interactive touch!)
  const handlePreviewClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (uploadedMediaType === 'sample' || isAnalyzing) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Constraint bounds inside image
    const clampedX = Math.max(10, Math.min(x, 90));
    const clampedY = Math.max(15, Math.min(y, 85));
    
    setBboxPosition({ x: clampedX, y: clampedY });
  };

  // Render severity badge style
  const getSeverityBadge = (severity: 'High' | 'Medium' | 'Low') => {
    switch (severity) {
      case 'High':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold bg-viz-alert-bg text-viz-coral border border-viz-red-border/15">
            High Severity
          </span>
        );
      case 'Medium':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold bg-viz-high-bg text-viz-high border border-amber-200">
            Medium Severity
          </span>
        );
      case 'Low':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold bg-viz-watch-bg text-viz-watch border border-sky-100">
            Low Severity
          </span>
        );
    }
  };

  // Custom sample rendering depending on use case (recreates core SVGs in sample display)
  const renderSampleScene = () => {
    const isRunning = hasAnalyzed;
    const animationStep = Math.floor(analysisProgress / 10);

    return (
      <svg 
        viewBox="0 0 800 450" 
        className="w-full h-full object-cover rounded-xl"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background & Perspective Corridor */}
        <rect width="800" height="450" fill="#18181A" />
        <path d="M 0 450 L 320 220 L 480 220 L 800 450 Z" fill="#222225" />
        <path d="M 400 220 L 400 450" stroke="#333339" strokeWidth="1.5" strokeDasharray="5,5" />
        <path d="M 200 450 L 360 220" stroke="#333339" strokeWidth="1" />
        <path d="M 600 450 L 440 220" stroke="#333339" strokeWidth="1" />
        
        {/* Left Perspective Wall */}
        <path d="M 0 0 L 320 220 L 320 450 L 0 450 Z" fill="#0F0F11" />
        {/* Right Perspective Wall */}
        <path d="M 800 0 L 480 220 L 480 450 L 800 450 Z" fill="#141416" />
        {/* Far Wall */}
        <rect x="320" y="80" width="160" height="140" fill="#0A0A0B" />
        
        {/* Ceiling Lights */}
        <line x1="100" y1="50" x2="280" y2="180" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" className="opacity-70" />
        <line x1="700" y1="50" x2="520" y2="180" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" className="opacity-70" />

        {/* Bounding box / Zone markers overlays for specific use cases */}
        {selectedUseCase.id === 'restricted-area' && (
          <>
            {/* Red Restricted Boundary */}
            <polygon 
              points="110,320 260,300 360,390 120,440" 
              fill="#E8293A" 
              fillOpacity={isRunning ? "0.3" : "0.1"} 
              stroke="#E8293A" 
              strokeWidth="2" 
              strokeDasharray={isRunning ? "none" : "4,4"} 
            />
            <text x="140" y="420" fill="#FFF5F5" fontSize="10" fontWeight="bold" fontFamily="monospace" className="opacity-70">
              [ZONE_A: SERVER_RESTRICTED]
            </text>

            {/* Intruder Object */}
            <g transform={isRunning ? "translate(40, -10)" : "translate(-30, 20)"}>
              <ellipse cx="200" cy="380" rx="25" ry="8" fill="#000000" fillOpacity="0.4" />
              <path d="M 190 380 L 210 380 L 205 280 L 195 280 Z" fill="#9CA3AF" />
              <path d="M 185 280 C 185 240, 215 240, 215 280 L 210 330 L 190 330 Z" fill="#374151" />
              <circle cx="200" cy="225" r="12" fill="#D1D5DB" />
              
              {isRunning && (
                <>
                  <rect x="170" y="200" width="60" height="190" fill="none" stroke="#E8293A" strokeWidth="2" />
                  <rect x="170" y="178" width="115" height="22" fill="#E8293A" rx="3" />
                  <text x="176" y="193" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">
                    INTRUDER {Math.round(threshold * 100)}%
                  </text>
                  <circle cx="200" cy="225" r="3" fill="#FFF" stroke="#E8293A" strokeWidth="1" />
                  <line x1="200" y1="237" x2="200" y2="280" stroke="#E8293A" strokeWidth="1.5" />
                </>
              )}
            </g>
          </>
        )}

        {selectedUseCase.id === 'fall-detection' && (
          <>
            {isRunning ? (
              <>
                <ellipse cx="380" cy="360" rx="55" ry="15" fill="#000000" fillOpacity="0.4" />
                <path d="M 320 360 C 320 345, 430 340, 440 365 C 440 375, 330 380, 320 360 Z" fill="#4B5563" />
                <circle cx="445" cy="355" r="11" fill="#F3F4F6" />
                
                <rect x="300" y="325" width="165" height="60" fill="none" stroke="#E8293A" strokeWidth="2.5" />
                <rect x="300" y="300" width="135" height="22" fill="#E8293A" rx="3" />
                <text x="306" y="315" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">
                  FALL DETECTED {Math.round(threshold * 100)}%
                </text>
              </>
            ) : (
              <>
                <ellipse cx="380" cy="370" rx="20" ry="6" fill="#000000" fillOpacity="0.4" />
                <path d="M 370 370 L 390 370 L 385 270 L 375 270 Z" fill="#D1D5DB" />
                <path d="M 365 270 C 365 230, 395 230, 395 270 L 390 320 L 370 320 Z" fill="#1F2937" />
                <circle cx="380" cy="215" r="11" fill="#E5E7EB" />
              </>
            )}
          </>
        )}

        {selectedUseCase.id === 'uniform-badge' && (
          <g transform="translate(40, 20)">
            <ellipse cx="360" cy="350" rx="24" ry="7" fill="#000000" fillOpacity="0.4" />
            <path d="M 350 350 L 370 350 L 365 240 L 355 240 Z" fill="#3B82F6" />
            <path d="M 345 240 C 345 200, 375 200, 375 240 L 370 300 L 350 300 Z" fill="#1E3A8A" />
            <circle cx="360" cy="185" r="11" fill="#F3F4F6" />
            
            {isRunning ? (
              <>
                <rect x="330" y="165" width="60" height="195" fill="none" stroke="#F59E0B" strokeWidth="2" />
                <rect x="410" y="200" width="125" height="32" fill="#E8293A" rx="4" />
                <text x="416" y="213" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="sans-serif">BADGE MISSING</text>
                <text x="416" y="225" fill="#FFC5C5" fontSize="8" fontFamily="monospace">CONFIDENCE: {Math.round(threshold * 100)}%</text>
              </>
            ) : (
              <rect x="330" y="165" width="60" height="195" fill="none" stroke="#22C55E" strokeWidth="1.5" />
            )}
          </g>
        )}

        {selectedUseCase.id === 'time-attendance' && (
          <g transform="translate(10, 10)">
            {/* Person 1 at desk */}
            <rect x="420" y="240" width="80" height="100" fill="#2E2E33" rx="4" />
            <circle cx="460" cy="200" r="15" fill="#D1D5DB" />
            
            {isRunning && (
              <>
                <rect x="400" y="170" width="120" height="180" fill="none" stroke="#F59E0B" strokeWidth="2" />
                <rect x="400" y="145" width="120" height="22" fill="#F59E0B" rx="3" />
                <text x="405" y="160" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace">PRESENCE DISCREPANCY</text>
              </>
            )}
          </g>
        )}

        {selectedUseCase.id === 'door-left-open' && (
          <g transform="translate(100, 20)">
            {/* Storage Door frame */}
            <path d="M 220 120 L 220 360 L 320 290 L 320 150 Z" fill={isRunning ? "#1F1F23" : "#0A0A0B"} stroke="#444" strokeWidth="2" />
            {isRunning && (
              <>
                <rect x="180" y="90" width="180" height="290" fill="none" stroke="#EF4444" strokeWidth="2" strokeDasharray="4,4" />
                <rect x="180" y="65" width="150" height="22" fill="#E8293A" rx="3" />
                <text x="186" y="80" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">DOOR UNSECURED</text>
              </>
            )}
          </g>
        )}

        {selectedUseCase.id === 'abnormal-crowd' && (
          <g transform="translate(0, 30)">
            {/* Group of person silhouettes */}
            <circle cx="340" cy="220" r="12" fill="#4B5563" />
            <circle cx="370" cy="210" r="12" fill="#4B5563" />
            <circle cx="400" cy="225" r="12" fill="#4B5563" />
            <circle cx="430" cy="215" r="12" fill="#4B5563" />
            <circle cx="460" cy="230" r="12" fill="#4B5563" />

            {isRunning && (
              <>
                <rect x="310" y="180" width="180" height="190" fill="none" stroke="#E8293A" strokeWidth="2.5" />
                <rect x="310" y="155" width="145" height="22" fill="#E8293A" rx="3" />
                <text x="316" y="170" fill="#FFFFFF" fontSize="10" fontWeight="bold" fontFamily="monospace">CROWD: {Math.round(threshold * 100)}%</text>
              </>
            )}
          </g>
        )}

        {/* Watermark overlay stating this is a demo snapshot */}
        <rect x="20" y="395" width="220" height="35" fill="black/70" rx="6" />
        <text x="30" y="416" fill="#888" fontSize="9" fontFamily="monospace">DEMO STAGE FRAME SOURCE: SAMPLE SCENARIO</text>
      </svg>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in text-viz-body">
      
      {/* Top Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-100 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-viz-alert-bg text-viz-coral uppercase tracking-wider font-mono border border-viz-red-border/10 shadow-2xs">
              {step === 1 ? "Step 1 of 2: Upload & Configure" : "Step 2 of 2: Detection Result"}
            </span>
          </div>
          <h2 className="font-display font-bold text-2xl text-viz-heading tracking-tight">
            {step === 1 ? "Live Detection" : "Detection Result"}
          </h2>
          <p className="text-sm text-viz-muted mt-1 font-medium">
            {step === 1 
              ? "Upload client media or use a sample scenario for on-site AI analysis."
              : "Review AI analysis results, detection overlays, and alert details."}
          </p>
        </div>

        {step === 2 && (
          <button
            onClick={() => setStep(1)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-100 hover:bg-neutral-200 border border-neutral-250 text-xs font-bold text-viz-heading rounded-xl transition-all cursor-pointer shadow-sm hover:shadow-md shrink-0 self-start md:self-center"
          >
            ← Back to Upload
          </button>
        )}
      </div>

      {/* STEP 1 — UPLOAD & CONFIGURE */}
      {step === 1 && (
        <div className="space-y-6 animate-fade-in">
          {/* UPLOAD & ANALYZE MEDIA CARD */}
          <div className="bg-white border border-viz-border-warm rounded-2xl p-6 shadow-viz-card space-y-6 relative overflow-hidden">
            
            {/* Interactive processing overlay state when analyzing */}
            {isAnalyzing && (
              <div className="absolute inset-0 bg-white/95 backdrop-blur-xs z-30 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-viz-alert-bg border border-viz-red-border/20 flex items-center justify-center relative mb-4">
                  <Sparkles size={28} className="text-viz-coral animate-spin" />
                  <span className="absolute inset-0 rounded-full border-2 border-viz-coral border-t-transparent animate-spin"></span>
                </div>
                <h4 className="font-display font-extrabold text-base text-viz-heading">
                  Analyzing Media...
                </h4>
                <p className="text-xs text-viz-muted mt-1 max-w-xs font-medium">
                  Executing computer vision pipeline with {selectedUseCase.details.modules.length} AI modules.
                </p>
                <div className="w-64 bg-neutral-100 border border-neutral-200 h-2.5 rounded-full overflow-hidden mt-5 relative shadow-inner">
                  <div 
                    className="bg-viz-coral h-full rounded-full transition-all duration-100 ease-out"
                    style={{ width: `${analysisProgress}%` }}
                  />
                </div>
                <span className="text-[10px] font-mono font-bold text-viz-coral mt-2">
                  {analysisProgress}% Complete
                </span>
              </div>
            )}

            <div>
              <h3 className="font-display font-bold text-base text-viz-heading">Upload and Analyze Media</h3>
              <p className="text-xs text-viz-muted mt-1 font-medium">
                Upload a client snapshot or video to demonstrate Vizion AI detection on-site.
              </p>
            </div>

            {/* Media zone or blank drag/drop */}
            {!(uploadedMedia || uploadedMediaType === 'sample') ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-3 transition-all duration-300 select-none cursor-pointer group ${
                  isDragOver 
                    ? 'border-viz-coral bg-viz-alert-bg/20' 
                    : 'border-neutral-200 bg-neutral-50/50 hover:bg-neutral-50'
                }`}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-neutral-100 text-neutral-400 group-hover:scale-105 transition-transform">
                  <UploadCloud size={24} className="text-viz-coral" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-bold text-viz-heading">Drop image or video here</p>
                  <p className="text-[10px] text-viz-muted mt-1 font-medium">Supports JPG, PNG, MP4, MOV</p>
                </div>
              </div>
            ) : (
              <div className="border border-neutral-200 rounded-xl bg-neutral-950 overflow-hidden relative flex items-center justify-center min-h-[300px] max-h-[380px] w-full group shadow-inner">
                {uploadedMediaType === 'image' && uploadedMedia && (
                  <img 
                    src={uploadedMedia} 
                    alt="Uploaded Media Preview" 
                    className="w-full h-full max-h-[380px] object-contain"
                  />
                )}

                {uploadedMediaType === 'video' && uploadedMedia && (
                  <video 
                    src={uploadedMedia} 
                    controls={false}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full max-h-[380px] object-contain"
                  />
                )}

                {uploadedMediaType === 'sample' && (
                  <div className="w-full h-full max-h-[380px] flex items-center justify-center bg-[#18181A]">
                    {renderSampleScene()}
                  </div>
                )}

                {/* Floating Actions Overlay */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5 z-10 opacity-90 group-hover:opacity-100 transition-opacity">
                  {/* Expand Preview */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsExpanded(true);
                    }}
                    className="bg-black/80 hover:bg-black backdrop-blur-md border border-white/20 text-white px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer shadow-md"
                    title="Expand Preview"
                  >
                    <Eye size={12} className="text-viz-coral" />
                    <span>Expand</span>
                  </button>

                  {/* Replace Media */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="bg-black/80 hover:bg-black backdrop-blur-md border border-white/20 text-white px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer shadow-md"
                    title="Replace Media"
                  >
                    <RefreshCw size={12} className="text-viz-coral" />
                    <span>Replace</span>
                  </button>

                  {/* Remove Media */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setUploadedMedia(null);
                      setUploadedMediaType(null);
                      setUploadedMediaName(null);
                      setHasAnalyzed(false);
                    }}
                    className="bg-black/80 hover:bg-rose-600 backdrop-blur-md border border-white/20 text-white px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer shadow-md"
                    title="Remove Media"
                  >
                    <X size={12} className="text-rose-400" />
                    <span>Remove</span>
                  </button>
                </div>

                {/* Floating File Info Chip (bottom left) */}
                <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md text-white/95 border border-white/10 px-3 py-1.5 rounded-lg text-[10px] font-mono tracking-wider flex items-center gap-1.5 shadow-md pointer-events-none">
                  {uploadedMediaType === 'video' ? (
                    <FileVideo size={13} className="text-viz-coral" />
                  ) : uploadedMediaType === 'image' ? (
                    <FileImage size={13} className="text-viz-coral" />
                  ) : (
                    <Cpu size={13} className="text-viz-coral" />
                  )}
                  <span className="truncate max-w-[180px] font-bold">{uploadedMediaName}</span>
                </div>
              </div>
            )}

            {/* Action Buttons & Small Uploaded File Chip */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-viz-coral hover:bg-rose-600 text-white px-5 py-2.5 rounded-lg text-xs font-bold cursor-pointer transition-all shadow-md active:scale-98 flex items-center gap-2"
                >
                  <UploadCloud size={14} />
                  Upload Media
                </button>
                <button
                  onClick={handleUseSampleScenario}
                  className="bg-neutral-100 hover:bg-neutral-200 text-viz-heading border border-neutral-200 px-5 py-2.5 rounded-lg text-xs font-bold cursor-pointer transition-all flex items-center gap-2"
                >
                  <RefreshCw size={14} className="text-viz-caption" />
                  Use Sample Scenario
                </button>
                <input 
                  ref={fileInputRef}
                  type="file" 
                  accept="image/*,video/*" 
                  className="hidden" 
                  onChange={handleFileChange}
                />
              </div>

              {/* Compact uploaded file chip */}
              {uploadedMediaName && (
                <div className="inline-flex items-center gap-2 bg-neutral-50 border border-neutral-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-viz-heading self-start sm:self-auto shadow-2xs">
                  {uploadedMediaType === 'video' ? (
                    <FileVideo size={14} className="text-viz-coral shrink-0" />
                  ) : uploadedMediaType === 'image' ? (
                    <FileImage size={14} className="text-viz-coral shrink-0" />
                  ) : (
                    <RefreshCw size={14} className="text-viz-coral shrink-0" />
                  )}
                  <span className="truncate max-w-[150px]">{uploadedMediaName}</span>
                  <button
                    onClick={() => {
                      setUploadedMedia(null);
                      setUploadedMediaType(null);
                      setUploadedMediaName(null);
                      setHasAnalyzed(false);
                    }}
                    className="p-0.5 hover:bg-neutral-200 rounded-full transition-colors ml-1"
                    title="Clear selected media"
                  >
                    <X size={12} className="text-viz-muted hover:text-viz-heading" />
                  </button>
                </div>
              )}
            </div>

            {/* Scenario Info Tip */}
            <p className="text-[11px] text-viz-muted mt-2 leading-relaxed font-medium">
              <strong>Scenario Info:</strong> {selectedUseCase.triggerDescription}
            </p>

            {/* Configuration settings directly below the upload card */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-5 border-t border-neutral-100">
              {/* Use Case Selector */}
              <div className="md:col-span-7">
                <label className="block text-[10px] font-bold font-mono text-viz-muted uppercase tracking-wider mb-2">
                  Select AI Use Case
                </label>
                <div className="relative">
                  <select
                    value={selectedUseCase.id}
                    onChange={(e) => onSelectUseCase(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-200 text-xs font-bold text-viz-heading rounded-xl px-4.5 py-3 focus:outline-none focus:border-viz-coral focus:ring-1 focus:ring-viz-coral cursor-pointer shadow-2xs appearance-none font-sans"
                  >
                    {useCases.map((uc) => (
                      <option key={uc.id} value={uc.id}>
                        {uc.name} ({uc.zone})
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-viz-muted">
                    <ChevronRight size={16} className="rotate-90" />
                  </div>
                </div>
              </div>

              {/* Confidence Threshold slider */}
              <div className="md:col-span-5">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] font-bold font-mono text-viz-muted uppercase tracking-wider">
                    Detection Threshold
                  </label>
                  <span className="text-xs font-mono font-extrabold text-viz-coral bg-viz-alert-bg px-1.5 py-0.5 rounded border border-viz-red-border/10">
                    {(threshold * 100).toFixed(0)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.50"
                  max="0.99"
                  step="0.01"
                  value={threshold}
                  onChange={(e) => setThreshold(parseFloat(e.target.value))}
                  className="w-full accent-viz-coral cursor-pointer h-1.5 bg-neutral-100 rounded-lg appearance-none border border-neutral-200"
                />
                <p className="text-[10px] text-viz-muted mt-2 font-medium">
                  Calibrate minimum model confidence for warning triggers.
                </p>
              </div>
            </div>

            {/* Primary CTA: "Analyze Media" (appears only after file or sample scenario is selected) */}
            {(uploadedMedia || uploadedMediaType === 'sample') && (
              <div className="pt-4 border-t border-neutral-100 flex justify-end">
                <button
                  onClick={handleAnalyzeMedia}
                  disabled={isAnalyzing}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-extrabold text-white transition-all shadow-md active:scale-98 cursor-pointer ${
                    isAnalyzing
                      ? 'bg-viz-heading/80 cursor-not-allowed'
                      : 'bg-viz-coral hover:bg-rose-600 hover:shadow-lg'
                  }`}
                >
                  <Sparkles size={14} className={isAnalyzing ? 'animate-spin' : ''} />
                  {isAnalyzing ? 'Analyzing Media...' : 'Analyze Media'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STEP 2 — DETECTION RESULT */}
      {step === 2 && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Column: Uploaded Media Preview with AI overlays */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white border border-viz-border-warm rounded-2xl shadow-viz-card p-4 space-y-4">
                
                {/* Header Area within the Media frame */}
                <div className="flex items-center justify-between border-b border-viz-border-warm pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-viz-coral opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-viz-coral"></span>
                    </span>
                    <span className="font-mono text-[10px] font-bold text-viz-heading uppercase tracking-wider">
                      Viewport Feed: Live AI Analytics Frame
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[9px] text-viz-caption bg-neutral-100 border border-neutral-150 px-2 py-0.5 rounded font-bold">
                      1080P · {uploadedMediaType === 'video' ? 'V-Stream' : 'Static Snapshot'}
                    </span>
                  </div>
                </div>

                {/* The Main Media Viewport Box */}
                <div 
                  onClick={handlePreviewClick}
                  className="relative min-h-[380px] w-full bg-[#101012] border border-neutral-200 rounded-xl overflow-hidden flex flex-col items-center justify-center transition-all duration-300 select-none cursor-crosshair group shadow-inner"
                >
                  <div className="w-full h-full relative flex items-center justify-center">
                    
                    {/* Rendering standard custom uploaded IMAGE */}
                    {uploadedMediaType === 'image' && uploadedMedia && (
                      <img 
                        src={uploadedMedia} 
                        alt="Uploaded Frame Preview" 
                        className="w-full h-full max-h-[460px] object-contain"
                      />
                    )}

                    {/* Rendering standard custom uploaded VIDEO */}
                    {uploadedMediaType === 'video' && uploadedMedia && (
                      <video 
                        src={uploadedMedia} 
                        controls 
                        loop 
                        muted 
                        className="w-full h-full max-h-[460px] object-contain"
                      />
                    )}

                    {/* Rendering high-fidelity simulated corridor SVG scene */}
                    {uploadedMediaType === 'sample' && renderSampleScene()}

                    {/* HIGH-TECH AI OVERLAYS IN ACTIVE LOCK STATE */}
                    {hasAnalyzed && !isAnalyzing && uploadedMediaType !== 'sample' && (
                      <div 
                        className="absolute p-0.5 pointer-events-none transition-all duration-300"
                        style={{
                          top: `${bboxPosition.y - 20}%`,
                          left: `${bboxPosition.x - 12}%`,
                          width: '24%',
                          height: '42%',
                        }}
                      >
                        {/* Bounding box boundary indicator */}
                        <div className="w-full h-full border-2 border-viz-coral animate-pulse relative">
                          {/* Red visual scanner corner widgets */}
                          <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-viz-coral -mt-0.5 -ml-0.5"></div>
                          <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-viz-coral -mt-0.5 -mr-0.5"></div>
                          <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-viz-coral -mb-0.5 -ml-0.5"></div>
                          <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-viz-coral -mb-0.5 -mr-0.5"></div>
                          
                          {/* Detection glass label badge */}
                          <div className="absolute bottom-full left-0 mb-1.5 bg-viz-coral text-white font-mono text-[10px] font-bold px-2 py-1 rounded shadow-md whitespace-nowrap flex items-center gap-1">
                            <Cpu size={10} className="animate-spin" />
                            <span>{selectedUseCase.details.object.toUpperCase()} LOCKED | {Math.round(threshold * 100)}%</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Click instructions tip overlay (visible on custom images) */}
                    {uploadedMediaType !== 'sample' && !isAnalyzing && (
                      <div className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-xs text-white/80 border border-white/10 px-2.5 py-1.5 rounded-lg text-[9px] font-mono leading-none pointer-events-none">
                        📌 Tip: Click anywhere inside the frame to adjust the AI Detection overlay target.
                      </div>
                    )}

                    {/* HIGH-TECH LASER WAVE SCANNING EFFECT OVER PREVIEW during analysis phase */}
                    {isAnalyzing && (
                      <>
                        {/* Scanning vertical slider line */}
                        <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-viz-coral to-transparent shadow-lg shadow-viz-coral/80 z-20 animate-scan pointer-events-none"></div>
                        <div className="absolute inset-0 bg-viz-coral/5 backdrop-blur-2xs z-10 pointer-events-none animate-pulse"></div>
                      </>
                    )}

                  </div>
                </div>

                {/* Live rolling scrolling tech logs console container (under preview) */}
                {(isAnalyzing || analysisLogs.length > 0) && (
                  <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 font-mono text-[10px] text-zinc-300 space-y-1.5 h-36 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent">
                    <div className="text-zinc-500 border-b border-neutral-800 pb-1 flex justify-between items-center">
                      <span>AI PIPELINE CONSOLE CONTEXT LOGS</span>
                      {isAnalyzing && <span className="text-viz-coral animate-pulse font-bold">ANALYZING {analysisProgress}%</span>}
                    </div>
                    {analysisLogs.map((log, index) => (
                      <div key={index} className="flex gap-2">
                        <span className="text-viz-coral font-bold shrink-0">&gt;</span>
                        <span className="leading-relaxed whitespace-pre-wrap">{log}</span>
                      </div>
                    ))}
                    <div ref={logsEndRef} />
                  </div>
                )}

              </div>
            </div>

            {/* Right Column: AI Detection Result / Alert panel */}
            <div className="lg:col-span-4 space-y-6">
              <div className={`bg-white border rounded-2xl shadow-viz-card p-6 flex flex-col justify-between transition-all duration-300 ${
                hasAnalyzed 
                  ? 'border-viz-red-border ring-1 ring-viz-coral shadow-viz-strong' 
                  : 'border-viz-border-warm'
              }`}>
                
                {/* Panel Title & Core Badge */}
                <div>
                  <div className="flex items-center justify-between border-b border-viz-border-warm pb-4.5 mb-5">
                    <h3 className="font-display font-bold text-viz-heading text-sm flex items-center gap-2">
                      AI Detection Result
                      {hasAnalyzed && (
                        <span className="h-1.5 w-1.5 rounded-full bg-viz-coral animate-ping"></span>
                      )}
                    </h3>
                    <span className={`text-[10px] font-mono tracking-wider uppercase font-bold px-2.5 py-1 rounded-full border ${
                      hasAnalyzed 
                        ? 'bg-viz-alert-bg text-viz-coral border-viz-red-border/20' 
                        : 'bg-neutral-100 text-viz-muted border-viz-border-warm'
                    }`}>
                      {hasAnalyzed ? 'Alert' : 'Ready'}
                    </span>
                  </div>

                  {/* Detection details when hasAnalyzed is active */}
                  {hasAnalyzed ? (
                    <div className="space-y-5 animate-fade-in">
                      
                      {/* Alert summary block */}
                      <div className="p-4 rounded-xl border bg-viz-alert-bg border-viz-red-border/15">
                        <h4 className="font-display font-bold text-sm text-viz-red leading-snug">
                          {selectedUseCase.name}
                        </h4>
                        <p className="text-xs text-viz-muted mt-1 font-semibold flex items-center gap-1 flex items-center gap-1.5">
                          <MapPin size={11} className="text-viz-caption" />
                          {selectedUseCase.zone}
                        </p>
                        <div className="mt-3.5">
                          {getSeverityBadge(selectedUseCase.details.severity)}
                        </div>
                      </div>

                      {/* Table of active AI analytics parameters */}
                      <div className="space-y-3.5 text-xs">
                        
                        {/* Location */}
                        <div className="flex items-center justify-between pb-2 border-b border-viz-border-warm">
                          <span className="text-viz-muted font-medium flex items-center gap-1.5">
                            <MapPin size={13} className="text-viz-caption" />
                            Target Location
                          </span>
                          <span className="text-viz-heading font-semibold">
                            {selectedUseCase.details.location}
                          </span>
                        </div>

                        {/* Detected object */}
                        <div className="flex items-center justify-between pb-2 border-b border-viz-border-warm">
                          <span className="text-viz-muted font-medium flex items-center gap-1.5">
                            <Eye size={13} className="text-viz-caption" />
                            Detected Object
                          </span>
                          <span className="text-viz-heading font-bold">
                            {selectedUseCase.details.object}
                          </span>
                        </div>

                        {/* AI Confidence */}
                        <div className="flex items-center justify-between pb-2 border-b border-viz-border-warm">
                          <span className="text-viz-muted font-medium flex items-center gap-1.5">
                            <Sparkles size={13} className="text-viz-caption" />
                            Pipeline Confidence
                          </span>
                          <span className="text-viz-coral font-mono font-bold text-[11px] bg-viz-alert-bg px-2 py-0.5 rounded border border-viz-red-border/15">
                            {(threshold * 100).toFixed(0)}%
                          </span>
                        </div>

                        {/* Active computer vision model modules */}
                        <div className="space-y-1.5 pt-1.5">
                          <span className="text-viz-muted font-medium block">
                            Loaded Pipeline Modules:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedUseCase.details.modules.map((m, i) => (
                              <span 
                                key={i} 
                                className="bg-neutral-150 text-viz-heading px-2 py-1 rounded text-[10px] font-mono border border-viz-border-warm"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>

                      </div>

                    </div>
                  ) : (
                    
                    // STANDBY placeholder
                    <div className="py-14 px-6 text-center text-viz-muted space-y-4">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-neutral-100 text-viz-caption border border-viz-border-warm">
                        <Activity size={22} className="text-viz-caption/50" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-viz-heading">Standby Pipeline Ready</p>
                        <p className="text-[11px] text-viz-muted mt-1 leading-relaxed font-medium">
                          Select an AI use case, upload files, and hit "Analyze Media" to view on-site pipeline detections.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Form actions: Event Replay, Review, Save */}
                {hasAnalyzed && (
                  <div className="pt-6 border-t border-viz-border-warm space-y-2.5 mt-8">
                    
                    {/* View Event Replay */}
                    <button
                      onClick={handleViewEventReplayLocal}
                      className="w-full py-2.5 bg-neutral-100 border border-neutral-200 hover:bg-neutral-200 text-xs font-bold text-viz-heading rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <RefreshCw size={13} className="text-viz-caption" />
                      View Event Replay
                    </button>

                    {/* Review Detection */}
                    <button
                      onClick={onReviewAlert}
                      className="w-full py-2.5 bg-neutral-100 border border-neutral-200 hover:bg-neutral-200 text-xs font-bold text-viz-heading rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Eye size={13} className="text-viz-caption" />
                      Review Detection
                    </button>

                    {/* Save as Demo Alert */}
                    <button
                      onClick={handleSaveAsDemoAlertLocal}
                      className="w-full py-2.5 bg-viz-heading hover:bg-black/90 text-xs font-bold text-white rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-2xs"
                    >
                      <CheckCircle2 size={13} />
                      Save as Demo Alert
                    </button>

                  </div>
                )}

              </div>
            </div>

          </div>
        </div>
      )}

      {/* Lightbox / Expanded Preview Modal */}
      {isExpanded && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in"
          onClick={() => setIsExpanded(false)}
        >
          <div 
            className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden p-3 shadow-2xl flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-neutral-800">
              <div className="flex items-center gap-2">
                <Layers size={16} className="text-viz-coral" />
                <h4 className="font-display font-bold text-sm text-white">
                  Expanded Media Preview
                </h4>
                <span className="text-[10px] font-mono bg-neutral-800 text-neutral-400 px-2 py-0.5 rounded">
                  {uploadedMediaName}
                </span>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="p-1.5 hover:bg-neutral-850 rounded-full text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Media Body */}
            <div className="relative min-h-[300px] max-h-[70vh] flex items-center justify-center bg-black/50 rounded-xl overflow-hidden">
              {uploadedMediaType === 'image' && uploadedMedia && (
                <img 
                  src={uploadedMedia} 
                  alt="Expanded Preview" 
                  className="max-w-full max-h-[70vh] object-contain"
                />
              )}

              {uploadedMediaType === 'video' && uploadedMedia && (
                <video 
                  src={uploadedMedia} 
                  controls 
                  autoPlay
                  loop
                  muted
                  className="max-w-full max-h-[70vh] object-contain"
                />
              )}

              {uploadedMediaType === 'sample' && (
                <div className="w-full max-w-3xl flex items-center justify-center p-4 bg-neutral-950 rounded-xl">
                  {renderSampleScene()}
                </div>
              )}
            </div>

            {/* Modal Footer / Hint */}
            <div className="text-center pb-2">
              <p className="text-[10px] text-neutral-500 font-mono">
                Click outside or press Close to exit full preview mode.
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
