import React from 'react';

interface HeaderProps {
  onRequestDemo: () => void;
}

export default function Header({ onRequestDemo }: HeaderProps) {
  return (
    <header className="h-[72px] px-8 border-b border-viz-border-warm flex items-center justify-between shrink-0 bg-viz-card">
      <div className="space-y-1">
        <h1 className="text-lg font-bold leading-tight text-viz-heading" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Vizion AI Computer Vision Platform
        </h1>
        <p className="text-xs text-viz-muted font-medium">
          Demo-ready AI CV use cases mapped to our office environment.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="px-3 py-1.5 bg-viz-sidebar text-viz-muted text-xs font-semibold rounded-md border border-viz-border-warm flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-viz-coral opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-viz-coral"></span>
          </span>
          Office Demo Environment
        </div>
        <button
          onClick={onRequestDemo}
          className="px-5 py-2 bg-viz-red text-white text-sm font-semibold rounded-lg hover:bg-viz-coral transition-colors shadow-sm cursor-pointer"
        >
          Request Demo
        </button>
      </div>
    </header>
  );
}
