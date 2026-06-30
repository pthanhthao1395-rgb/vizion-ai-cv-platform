import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, Eye, ArrowRight, Clock, MapPin, Radio, Sparkles, Cpu, Info, RefreshCw } from 'lucide-react';
import { UseCase, ScenarioState } from '../types';

interface AlertPanelProps {
  selectedUseCase: UseCase;
  scenario: ScenarioState;
  onViewReplay: () => void;
  onReviewAlert: () => void;
  onRunScenario: () => void;
  onResetScenario: () => void;
}

export default function AlertPanel({
  selectedUseCase,
  scenario,
  onViewReplay,
  onReviewAlert,
  onRunScenario,
  onResetScenario
}: AlertPanelProps) {
  const [replayActive, setReplayActive] = useState(false);
  const isRunning = scenario.isRunning;
  const isAnalyzing = scenario.isAnalyzing;

  // Render severity badge styles
  const getSeverityBadge = (severity: 'High' | 'Medium' | 'Low') => {
    switch (severity) {
      case 'High':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-viz-alert-bg text-viz-coral border border-viz-red-border/20 uppercase tracking-wider font-mono">
            <ShieldAlert size={12} />
            High Severity
          </span>
        );
      case 'Medium':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-viz-high-bg text-viz-high border border-amber-200 uppercase tracking-wider font-mono">
            <AlertTriangle size={12} />
            Medium Severity
          </span>
        );
      case 'Low':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-viz-watch-bg text-viz-watch border border-sky-200 uppercase tracking-wider font-mono">
            <Clock size={12} />
            Low Severity
          </span>
        );
    }
  };

  const dt = selectedUseCase.details;

  // Determine header elements based on the scenario state
  let panelTitle = "Scenario Ready";
  let badgeText = "Standby";
  let badgeClass = "bg-neutral-100 text-viz-muted border-viz-border-warm";

  if (isAnalyzing) {
    panelTitle = "Analyzing scenario…";
    badgeText = "Analyzing";
    badgeClass = "bg-amber-50 text-amber-600 border-amber-200 animate-pulse";
  } else if (isRunning) {
    panelTitle = "Alert";
    badgeText = "Active";
    badgeClass = "bg-viz-alert-bg text-viz-coral border-viz-red-border/30";
  }

  return (
    <div className={`bg-viz-card border rounded-2xl shadow-viz-card p-6 flex flex-col justify-between min-h-[500px] transition-all duration-300 ${
      isRunning && !isAnalyzing
        ? 'border-viz-red-border ring-1 ring-viz-coral shadow-viz-strong'
        : isAnalyzing
          ? 'border-amber-400 ring-1 ring-amber-400/50 shadow-md'
          : 'border-viz-border-warm'
    }`}>
      {/* Top Content Area */}
      <div className="space-y-5">
        
        {/* Panel Header */}
        <div className="flex items-center justify-between border-b border-viz-border-warm pb-4">
          <h2 className="font-display font-bold text-viz-heading text-sm tracking-tight flex items-center gap-2">
            {panelTitle}
            {isRunning && !isAnalyzing && (
              <span className="h-2 w-2 rounded-full bg-viz-coral animate-ping"></span>
            )}
            {isAnalyzing && (
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
            )}
          </h2>
          <span className={`text-[10px] font-mono tracking-wider uppercase font-bold px-2.5 py-1 rounded-full border ${badgeClass}`}>
            {badgeText}
          </span>
        </div>

        {isAnalyzing ? (
          /* STATE 2: ANALYZING STATE */
          <div className="py-12 px-4 text-center space-y-4 animate-fade-in bg-amber-50/10 border border-amber-500/10 rounded-xl">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-50 text-amber-500 relative">
              <Cpu size={22} className="text-amber-500 animate-spin" />
              <span className="absolute inset-0 rounded-full border-2 border-amber-500 border-t-transparent animate-spin"></span>
            </div>
            <div>
              <p className="text-xs font-bold text-amber-700 font-display">Executing computer vision pipeline...</p>
              <p className="text-[11px] text-viz-muted mt-1 leading-relaxed font-medium">
                Loading {dt.modules.length} AI model modules to analyze camera feed.
              </p>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-neutral-100 border border-neutral-200 h-2 rounded-full overflow-hidden relative shadow-inner">
              <div 
                className="bg-amber-500 h-full rounded-full transition-all duration-300 ease-out"
                style={{ width: `${scenario.progress}%` }}
              />
            </div>
            <span className="text-[10px] font-mono font-bold text-amber-600 block">
              {scenario.progress}% Analyzed
            </span>
          </div>
        ) : (
          /* STATE 1 (STANDBY) & STATE 3 (ACTIVE ALERT) CONTENT LAYOUT */
          <div className="space-y-5 animate-fade-in">
            
            {/* Alert / Scenario Name & Zone summary card */}
            <div className={`p-4 rounded-xl border transition-all duration-300 ${
              isRunning && !isAnalyzing
                ? 'bg-viz-alert-bg border-viz-red-border/20 shadow-2xs' 
                : 'bg-viz-sidebar border-viz-border-warm'
            }`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className={`font-display font-bold text-sm tracking-tight leading-snug ${
                    isRunning && !isAnalyzing ? 'text-viz-red text-base' : 'text-viz-heading'
                  }`}>
                    {selectedUseCase.name}
                  </h3>
                  <p className="text-xs text-viz-muted mt-1 font-medium">
                    {selectedUseCase.zone}
                  </p>
                </div>
              </div>
              
              {/* Severity is only shown in ACTIVE alert mode */}
              {isRunning && !isAnalyzing && (
                <div className="mt-4 animate-fade-in">
                  {getSeverityBadge(dt.severity)}
                </div>
              )}
            </div>

            {/* Helper text shown ONLY in Standby mode */}
            {!isRunning && !isAnalyzing && (
              <div className="bg-neutral-50 border border-neutral-200 p-4 rounded-xl flex gap-3 items-start text-xs text-viz-muted leading-relaxed font-medium shadow-2xs">
                <Info size={16} className="text-viz-coral shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-viz-heading block mb-0.5">Ready to Test</span>
                  Click <strong className="text-viz-coral font-bold">Run Scenario</strong> below to generate a live demo alert.
                </div>
              </div>
            )}

            {/* Technical & Operational Parameters */}
            <div className="space-y-3.5 pt-1">
              
              {/* Location/Zone */}
              <div className="flex items-center justify-between text-xs pb-2.5 border-b border-viz-border-warm">
                <span className="text-viz-body flex items-center gap-1.5 font-medium">
                  <MapPin size={14} className="text-viz-caption" />
                  Location
                </span>
                <span className="text-viz-heading font-semibold">
                  {dt.location}
                </span>
              </div>

              {/* Alert details shown ONLY in ACTIVE state */}
              {isRunning && !isAnalyzing && (
                <>
                  {/* Time Detected */}
                  <div className="flex items-center justify-between text-xs pb-2.5 border-b border-viz-border-warm animate-fade-in">
                    <span className="text-viz-body flex items-center gap-1.5 font-medium">
                      <Clock size={14} className="text-viz-caption" />
                      Time Detected
                    </span>
                    <span className="text-viz-heading font-mono font-medium text-[11px]">
                      Just Now · Live
                    </span>
                  </div>

                  {/* Detected Object */}
                  <div className="flex items-center justify-between text-xs pb-2.5 border-b border-viz-border-warm animate-fade-in">
                    <span className="text-viz-body flex items-center gap-1.5 font-medium">
                      <Eye size={14} className="text-viz-caption" />
                      Detected Object
                    </span>
                    <span className="text-viz-heading font-semibold">
                      {dt.object}
                    </span>
                  </div>

                  {/* Confidence */}
                  <div className="flex items-center justify-between text-xs pb-2.5 border-b border-viz-border-warm animate-fade-in">
                    <span className="text-viz-body flex items-center gap-1.5 font-medium">
                      <Sparkles size={14} className="text-viz-caption" />
                      Confidence
                    </span>
                    <span className="text-viz-coral font-mono font-bold text-[11px] bg-viz-alert-bg px-2 py-0.5 rounded border border-viz-red-border/15">
                      {dt.confidence}
                    </span>
                  </div>
                </>
              )}

              {/* Camera Source */}
              <div className="flex items-center justify-between text-xs pb-1">
                <span className="text-viz-body flex items-center gap-1.5 font-medium">
                  <Radio size={14} className="text-viz-caption" />
                  Camera Source
                </span>
                <span className="text-viz-heading font-mono text-[11px] font-semibold">
                  {selectedUseCase.camera}
                </span>
              </div>
            </div>

            {/* AI Modules checklists are shown ONLY in ACTIVE state */}
            {isRunning && !isAnalyzing && (
              <div className="bg-viz-sidebar border border-viz-border-warm p-4 rounded-xl space-y-2.5 animate-fade-in">
                <div className="text-[10px] font-mono uppercase font-bold text-viz-muted tracking-wider flex items-center gap-1.5">
                  <Cpu size={12} className="text-viz-coral" />
                  AI Pipeline Modules
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {dt.modules.length > 0 ? (
                    dt.modules.map((m, idx) => (
                      <span 
                        key={idx} 
                        className="bg-viz-card border border-viz-border-warm px-2.5 py-1 rounded-md text-[10px] font-semibold text-viz-heading shadow-2xs"
                      >
                        {m}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-viz-muted italic">No modules loaded</span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* FOOTER ACTIONS AREA */}
      <div className="pt-6 border-t border-viz-border-warm">
        
        {/* STANDBY MODE: Show Run Scenario Button */}
        {!isRunning && !isAnalyzing && (
          <button
            onClick={onRunScenario}
            className="w-full py-3 rounded-xl bg-viz-red hover:bg-viz-coral text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition-all duration-150 cursor-pointer active:scale-98"
          >
            Run Scenario
          </button>
        )}

        {/* ACTIVE ALERT MODE: Show Action buttons and Reset button */}
        {isRunning && !isAnalyzing && (
          <div className="space-y-3 animate-fade-in">
            
            {/* View Event Replay Button */}
            <button
              id="btn-event-replay"
              onClick={() => {
                setReplayActive(true);
                onViewReplay();
                setTimeout(() => setReplayActive(false), 2000);
              }}
              className={`w-full py-2.5 rounded-lg border border-viz-border-warm text-xs font-semibold text-viz-heading bg-viz-card hover:bg-viz-sidebar flex items-center justify-center gap-2 transition-colors cursor-pointer active:scale-98 ${
                replayActive ? 'bg-viz-alert-bg text-viz-coral font-bold border-viz-red-border/30' : ''
              }`}
            >
              <Clock size={14} className={replayActive ? 'text-viz-coral animate-spin' : 'text-viz-muted'} />
              {replayActive ? 'Loading Event Replay...' : 'View Event Replay'}
            </button>

            {/* Review Alert Button */}
            <button
              id="btn-review-alert"
              onClick={onReviewAlert}
              className="w-full py-2.5 rounded-lg bg-viz-red hover:bg-viz-coral text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer active:scale-98 group"
            >
              Review Alert
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-150" />
            </button>

            {/* Reset State Button */}
            <button
              onClick={onResetScenario}
              className="w-full py-2.5 rounded-lg border border-neutral-200 text-xs font-semibold text-viz-muted hover:text-viz-heading hover:bg-neutral-50 flex items-center justify-center gap-1.5 transition-colors cursor-pointer active:scale-98"
            >
              <RefreshCw size={13} className="text-viz-caption" />
              Reset State
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
