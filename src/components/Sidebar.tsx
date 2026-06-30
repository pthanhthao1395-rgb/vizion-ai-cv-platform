import React from 'react';
import { LayoutGrid, Radio, Bell, HelpCircle, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import { SidebarPage } from '../types';

interface SidebarProps {
  currentPage: SidebarPage;
  onPageChange: (page: SidebarPage) => void;
  activeAlertCount: number;
  onHelpClick: () => void;
}

export default function Sidebar({ currentPage, onPageChange, activeAlertCount, onHelpClick }: SidebarProps) {
  return (
    <aside id="app-sidebar" className="w-[240px] bg-viz-sidebar border-r border-viz-border-warm flex flex-col justify-between p-6 h-screen shrink-0 sticky top-0 font-sans text-viz-body">
      {/* Top Section */}
      <div className="space-y-8">
        {/* Brand Logo Container */}
        <div 
          id="sidebar-brand-logo"
          className="cursor-pointer select-none" 
          onClick={() => onPageChange('library')}
        >
          <img 
            src="/assets/logo/logo-full.svg" 
            alt="Vizion Logo" 
            className="w-[145px] h-auto block"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {/* Use Case Library */}
          <button
            id="nav-use-case-library"
            onClick={() => onPageChange('library')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              currentPage === 'library'
                ? 'bg-viz-alert-bg text-viz-coral'
                : 'text-viz-muted hover:bg-viz-divider hover:text-viz-heading'
            }`}
          >
            <LayoutGrid size={18} className={currentPage === 'library' ? 'text-viz-coral' : 'text-viz-muted'} />
            <span className="font-display">Use Case Library</span>
          </button>

          {/* Live detection */}
          <button
            id="nav-live-detection"
            onClick={() => onPageChange('live')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              currentPage === 'live'
                ? 'bg-viz-alert-bg text-viz-coral'
                : 'text-viz-muted hover:bg-viz-divider hover:text-viz-heading'
            }`}
          >
            <div className="flex items-center gap-3">
              <Radio size={18} className={currentPage === 'live' ? 'text-viz-coral' : 'text-viz-muted'} />
              <span className="font-display">Live detection</span>
            </div>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-viz-coral opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-viz-coral"></span>
            </span>
          </button>

          {/* Alert Center */}
          <button
            id="nav-alert-center"
            onClick={() => onPageChange('alerts')}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              currentPage === 'alerts'
                ? 'bg-viz-alert-bg text-viz-coral'
                : 'text-viz-muted hover:bg-viz-divider hover:text-viz-heading'
            }`}
          >
            <div className="flex items-center gap-3">
              <Bell size={18} className={currentPage === 'alerts' ? 'text-viz-coral' : 'text-viz-muted'} />
              <span className="font-display">Alert Center</span>
            </div>
            {activeAlertCount > 0 && (
              <span className="bg-viz-coral text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {activeAlertCount}
              </span>
            )}
          </button>
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="space-y-6">
        {/* Support Link */}
        <div 
          onClick={onHelpClick}
          className="text-xs text-viz-muted flex items-center justify-between cursor-pointer group"
        >
          <span>Need help?</span>
          <span className="group-hover:text-viz-coral transition-colors flex items-center gap-0.5">
            Contact our team &rarr;
          </span>
        </div>
      </div>
    </aside>
  );
}
