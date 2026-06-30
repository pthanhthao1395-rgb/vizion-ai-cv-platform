import React, { useState, useMemo } from 'react';
import { SidebarPage, UseCaseCategory, UseCase, DemoAlert, ScenarioState } from './types';
import { USE_CASES, INITIAL_ALERTS } from './mockData';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import UseCaseLibrary from './components/UseCaseLibrary';
import CameraFeed from './components/CameraFeed';
import AlertPanel from './components/AlertPanel';
import LiveDetection from './components/LiveDetection';
import AlertCenter from './components/AlertCenter';
import { Sparkles, Check, CheckCircle2, X, Phone, Mail, Building, Globe, Send, ShieldAlert, BadgeAlert } from 'lucide-react';

export default function App() {
  // Navigation & Category states
  const [currentPage, setCurrentPage] = useState<SidebarPage>('library');
  const [selectedCategory, setSelectedCategory] = useState<UseCaseCategory>('Safety & Compliance');
  
  // Use case states (default to Restricted Area Intrusion)
  const [selectedUseCaseId, setSelectedUseCaseId] = useState<string>('restricted-area');

  // Master alert database state
  const [alerts, setAlerts] = useState<DemoAlert[]>(INITIAL_ALERTS);

  // Scenario Simulator state
  const [scenario, setScenario] = useState<ScenarioState>({
    useCaseId: 'restricted-area',
    isRunning: false,
    progress: 0,
    replayMode: false,
    isAnalyzing: false
  });

  // Client feedback states
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'alert' | 'info' } | null>(null);
  const [demoModalOpen, setDemoModalOpen] = useState<boolean>(false);
  const [demoFormSubmitted, setDemoFormSubmitted] = useState<boolean>(false);

  // Input states for request demo form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });

  // Retrieve selected use case object
  const selectedUseCase = useMemo(() => {
    return USE_CASES.find(uc => uc.id === selectedUseCaseId) || USE_CASES[0];
  }, [selectedUseCaseId]);

  // Active (unresolved) alert count for badge indicator
  const activeAlertCount = useMemo(() => {
    return alerts.filter(a => a.status === 'Active').length;
  }, [alerts]);

  // Trigger brief floating notification message
  const triggerToast = (text: string, type: 'success' | 'alert' | 'info' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Select a new usecase card
  const handleSelectUseCase = (useCaseId: string) => {
    setSelectedUseCaseId(useCaseId);
    // Auto-update category tab if user switches use cases via dropdowns or alerts
    const ucObj = USE_CASES.find(u => u.id === useCaseId);
    if (ucObj) {
      setSelectedCategory(ucObj.category);
    }
    // Reset scenario if running on usecase shift
    setScenario({
      useCaseId,
      isRunning: false,
      progress: 0,
      replayMode: false
    });
  };

  // Run/trigger Scenario Simulation
  const handleRunScenario = () => {
    if (scenario.isRunning) {
      // Toggle off
      setScenario(prev => ({ ...prev, isRunning: false, isAnalyzing: false, progress: 0 }));
      triggerToast('Camera simulation returned to standby mode.', 'info');
      return;
    }

    // Set simulator active
    setScenario({
      useCaseId: selectedUseCaseId,
      isRunning: true,
      progress: 10,
      replayMode: false,
      isAnalyzing: true
    });

    triggerToast(`AI pipeline analyzing corridor...`, 'info');

    // Simulate AI pipeline detection latency and progress
    const interval = setInterval(() => {
      setScenario(prev => {
        if (!prev.isAnalyzing) {
          clearInterval(interval);
          return prev;
        }
        if (prev.progress >= 90) {
          clearInterval(interval);
          return { ...prev, progress: 100, isAnalyzing: false };
        }
        return { ...prev, progress: prev.progress + 20 };
      });
    }, 300);

    // Simulate AI pipeline detection latency and append live warning incident registry
    setTimeout(() => {
      clearInterval(interval);
      setScenario(prev => ({ ...prev, progress: 100, isAnalyzing: false }));

      // Check if alert already logged for this run to avoid duplicates
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())} ${now.getHours() >= 12 ? 'PM' : 'AM'}`;
      
      const newAlert: DemoAlert = {
        id: `alert-live-${Date.now()}`,
        useCaseId: selectedUseCase.id,
        type: selectedUseCase.name,
        severity: selectedUseCase.details.severity,
        location: selectedUseCase.details.location,
        time: `${timeStr} · Just Now`,
        rawTime: now,
        detectedObject: selectedUseCase.details.object,
        confidence: parseInt(selectedUseCase.details.confidence) || 92,
        camera: `${selectedUseCase.camera} Uploaded Media Preview`,
        status: 'Active'
      };

      // Prepend to alerts list
      setAlerts(prev => [newAlert, ...prev]);
      triggerToast(`🚨 Alert: ${selectedUseCase.name} in ${selectedUseCase.zone}!`, 'alert');
    }, 1500);
  };

  // Reset simulation state
  const handleResetScenario = () => {
    setScenario({
      useCaseId: selectedUseCaseId,
      isRunning: false,
      progress: 0,
      replayMode: false,
      isAnalyzing: false
    });
    triggerToast('All camera detection states reset to baseline standard monitoring.', 'success');
  };

  // Event Replay trigger
  const handleViewReplay = () => {
    triggerToast('Streaming dynamic incident buffer history...', 'info');
    setScenario(prev => ({ ...prev, isRunning: true }));
  };

  // Quick Action review alert
  const handleReviewAlert = () => {
    setCurrentPage('alerts');
    triggerToast('Navigated to incident response inspector.', 'success');
  };

  // Snapshot Capture Frame
  const handleCaptureSnapshot = () => {
    const canvasName = selectedUseCase.camera;
    triggerToast(`Snapshot saved: ${canvasName}_FRAME_INDEX.png to security registry.`, 'success');
  };

  // Update Status of alerts (Valid, False positive, resolved)
  const handleUpdateAlertStatus = (alertId: string, newStatus: 'Active' | 'Resolved' | 'False Positive') => {
    setAlerts(prev => prev.map(a => {
      if (a.id === alertId) {
        let noteStr = '';
        if (newStatus === 'Resolved') noteStr = 'Manually validated and flagged resolved by dashboard analyst.';
        if (newStatus === 'False Positive') noteStr = 'Classified as false alarm. Baseline models queued for calibration.';
        return { 
          ...a, 
          status: newStatus,
          notes: noteStr
        };
      }
      return a;
    }));

    triggerToast(`Incident status updated to [${newStatus}]`, 'success');
  };

  // Save custom demo alert from On-site Analysis Demo page
  const handleSaveDemoAlert = (alert: DemoAlert) => {
    if (alerts.some(a => a.id === alert.id)) {
      triggerToast('Alert already registered in system logs.', 'info');
      return;
    }
    setAlerts(prev => [alert, ...prev]);
    triggerToast(`Alert saved to registry: ${alert.type}!`, 'success');
  };

  // Handle Demo Modal submission
  const handleDemoFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoFormSubmitted(true);
    triggerToast('Demo requested successfully. Vizion Sales team notified.', 'success');
    setTimeout(() => {
      setDemoModalOpen(false);
      setDemoFormSubmitted(false);
      setFormData({ name: '', email: '', company: '', phone: '', message: '' });
    }, 2500);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-viz-bg font-sans text-viz-body">
      
      {/* LEFT STATIC SIDEBAR */}
      <Sidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        activeAlertCount={activeAlertCount}
        onHelpClick={() => setDemoModalOpen(true)}
      />

      {/* RIGHT WORKSPACE PANELS */}
      <div className="flex-1 flex flex-col overflow-y-auto h-screen relative bg-viz-canvas">
        
        {/* HEADER BAR */}
        <Header onRequestDemo={() => setDemoModalOpen(true)} />

        {/* FLOATING ACTION TOAST NOTIFICATIONS */}
        {toastMessage && (
          <div className={`fixed top-5 right-5 z-50 flex items-center gap-2.5 px-4.5 py-3.5 rounded-xl shadow-viz-strong border text-xs font-semibold animate-bounce duration-300 ${
            toastMessage.type === 'alert'
              ? 'bg-viz-red text-white border-viz-red-border'
              : toastMessage.type === 'info'
                ? 'bg-viz-heading text-white border-viz-heading'
                : 'bg-viz-normal text-white border-viz-normal'
          }`}>
            {toastMessage.type === 'alert' ? <BadgeAlert size={16} /> : <Sparkles size={16} />}
            <span>{toastMessage.text}</span>
          </div>
        )}

        {/* MASTER ROUTE CHANGER */}
        <main className="p-8 flex-1 max-w-7xl w-full mx-auto space-y-6">
          
          {currentPage === 'library' && (
            <div className="space-y-6 animate-fade-in">
              {/* Introduction Banner card */}
              <div className="bg-viz-card border border-viz-border-warm rounded-2xl p-6 shadow-viz-card relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 max-w-2xl">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-viz-alert-bg text-viz-coral border border-viz-red-border/10">
                    STEP 0: EXPLORE USE CASES
                  </span>
                  <h2 className="font-display font-bold text-xl text-viz-heading tracking-tight">
                    Explore Vizion Use Case Categories
                  </h2>
                  <p className="text-xs text-viz-body leading-relaxed font-medium">
                    Select any tab category below to discover ready deployment packages. Click on the cards to load active camera simulations, configure spatial rules, and inspect incoming operational notifications.
                  </p>
                </div>
                
                {/* Visual metric representation */}
                <div className="flex items-center gap-6 shrink-0 bg-viz-bg border border-viz-border-warm p-3.5 rounded-xl">
                  <div className="text-center">
                    <span className="block text-xl font-extrabold font-mono text-viz-coral">6</span>
                    <span className="text-[9px] font-bold text-viz-muted uppercase tracking-wider">Demo Ready</span>
                  </div>
                  <div className="h-8 w-px bg-viz-border-warm"></div>
                  <div className="text-center">
                    <span className="block text-xl font-extrabold font-mono text-viz-muted">4+</span>
                    <span className="text-[9px] font-bold text-viz-muted uppercase tracking-wider">Expansion</span>
                  </div>
                </div>
              </div>

              {/* Category tabs and Use Case carousel component */}
              <UseCaseLibrary
                useCases={USE_CASES}
                selectedUseCaseId={selectedUseCaseId}
                onSelectUseCase={handleSelectUseCase}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />

              {/* Main Side-by-Side Live Demo Workspace */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                
                {/* Left col: Camera View (taking 68% or 8 spans) */}
                <div className="lg:col-span-8">
                  <CameraFeed
                    selectedUseCase={selectedUseCase}
                    scenario={scenario}
                    onTogglePlay={() => {}}
                    onCaptureSnapshot={handleCaptureSnapshot}
                    onResetScenario={handleResetScenario}
                  />
                </div>

                {/* Right col: Selected use case alert panel (taking 32% or 4 spans) */}
                <div className="lg:col-span-4">
                  <AlertPanel
                    selectedUseCase={selectedUseCase}
                    scenario={scenario}
                    onViewReplay={handleViewReplay}
                    onReviewAlert={handleReviewAlert}
                    onRunScenario={handleRunScenario}
                    onResetScenario={handleResetScenario}
                  />
                </div>
              </div>
            </div>
          )}

          {currentPage === 'live' && (
            <LiveDetection
              useCases={USE_CASES}
              selectedUseCase={selectedUseCase}
              scenario={scenario}
              alerts={alerts}
              onSelectUseCase={handleSelectUseCase}
              onTogglePlay={() => {}}
              onCaptureSnapshot={handleCaptureSnapshot}
              onResetScenario={handleResetScenario}
              onRunScenario={handleRunScenario}
              onViewReplay={handleViewReplay}
              onReviewAlert={handleReviewAlert}
              onSelectAlert={(alert) => handleSelectUseCase(alert.useCaseId)}
              onSaveDemoAlert={handleSaveDemoAlert}
            />
          )}

          {currentPage === 'alerts' && (
            <AlertCenter
              alerts={alerts}
              onUpdateAlertStatus={handleUpdateAlertStatus}
            />
          )}

        </main>
      </div>

      {/* REQUEST DEMO CUSTOM MODAL DIALOG */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white border border-[#E5E7EB] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden relative">
            
            {/* Modal Header bar */}
            <div className="bg-[#1E1E1E] text-white p-6 relative">
              <button 
                onClick={() => setDemoModalOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X size={18} />
              </button>
              
              <span className="inline-flex items-center px-2.5 py-0.5 rounded text-[10px] bg-[#E8293A] text-white uppercase tracking-wider font-mono font-bold">
                Sales Inquiry
              </span>
              <h3 className="font-display font-bold text-xl text-white mt-2">
                Schedule a Corporate Demonstration
              </h3>
              <p className="text-xs text-gray-300 mt-1 leading-relaxed font-medium">
                Connect with our computer vision experts to map Vizion AI’s custom triggers to your enterprise security and physical cameras setup.
              </p>
            </div>

            {/* Modal Form content */}
            {demoFormSubmitted ? (
              <div className="p-10 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mb-2">
                  <CheckCircle2 size={28} />
                </div>
                <h4 className="font-display font-bold text-base text-[#1E1E1E]">Request Registered Successfully</h4>
                <p className="text-xs text-[#6B7280] max-w-sm mx-auto leading-relaxed font-medium">
                  Thank you for your interest! A Vizion Integration Engineer will review your profile and reach out within 1 business day.
                </p>
                <div className="pt-2 font-mono text-[10px] text-[#6B7280] font-medium">
                  SESSION_ID: VZ_REF_{Math.floor(Math.random() * 900000 + 100000)}
                </div>
              </div>
            ) : (
              <form onSubmit={handleDemoFormSubmit} className="p-6 space-y-4">
                
                {/* Two Column details */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g. Sarah Connor"
                      className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg text-xs p-2.5 focus:outline-none focus:border-[#E8293A] font-sans font-semibold text-[#1E1E1E]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">Corporate Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="e.g. sarah@cyberdyne.com"
                      className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg text-xs p-2.5 focus:outline-none focus:border-[#E8293A] font-sans font-semibold text-[#1E1E1E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">Company Name</label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                      placeholder="e.g. Cyberdyne Systems"
                      className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg text-xs p-2.5 focus:outline-none focus:border-[#E8293A] font-sans font-semibold text-[#1E1E1E]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="e.g. +1 (555) 019-2834"
                      className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg text-xs p-2.5 focus:outline-none focus:border-[#E8293A] font-sans font-semibold text-[#1E1E1E]"
                    />
                  </div>
                </div>

                {/* Text Message */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">How can we help your business?</label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Describe your active camera count and specific physical environments..."
                    className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg text-xs p-2.5 focus:outline-none focus:border-[#E8293A] resize-none font-sans font-semibold text-[#1E1E1E]"
                  ></textarea>
                </div>

                {/* Submitting button */}
                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setDemoModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-[#1E1E1E] hover:bg-[#F9FAFB] rounded-lg border border-[#E5E7EB] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#E8293A] hover:bg-[#D32030] text-white text-xs font-bold rounded-lg shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send size={13} />
                    Submit Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
