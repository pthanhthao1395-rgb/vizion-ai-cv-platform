import React from 'react';
import { ShieldCheck, UserCheck, BarChart3, AlertTriangle, Lock, CheckCircle2, ChevronRight, Eye, ShieldAlert, BadgeCheck, Users, HelpCircle, DoorOpen, HardHat } from 'lucide-react';
import { UseCase, UseCaseCategory } from '../types';

interface UseCaseLibraryProps {
  useCases: UseCase[];
  selectedUseCaseId: string;
  onSelectUseCase: (useCaseId: string) => void;
  selectedCategory: UseCaseCategory;
  onSelectCategory: (category: UseCaseCategory) => void;
}

export default function UseCaseLibrary({
  useCases,
  selectedUseCaseId,
  onSelectUseCase,
  selectedCategory,
  onSelectCategory
}: UseCaseLibraryProps) {
  
  const categories: UseCaseCategory[] = [
    'Safety & Compliance',
    'People & Operations',
    'Insights & Optimization',
    'Quality Control'
  ];

  // Filter use cases depending on the selected category
  const filteredUseCases = useCases.filter(uc => uc.category === selectedCategory);

  // Helper to map icons to use cases
  const getUseCaseIcon = (id: string, colorClass: string) => {
    switch (id) {
      case 'restricted-area':
        return <ShieldAlert className={colorClass} size={18} />;
      case 'fall-detection':
        return <AlertTriangle className={colorClass} size={18} />;
      case 'uniform-badge':
        return <BadgeCheck className={colorClass} size={18} />;
      case 'time-attendance':
        return <UserCheck className={colorClass} size={18} />;
      case 'door-left-open':
        return <DoorOpen className={colorClass} size={18} />;
      case 'abnormal-crowd':
        return <Users className={colorClass} size={18} />;
      case 'p2-heatmap':
        return <BarChart3 className={colorClass} size={18} />;
      case 'p2-queue':
        return <Users className={colorClass} size={18} />;
      case 'p2-defect':
        return <HelpCircle className={colorClass} size={18} />;
      case 'p2-collision':
        return <HardHat className={colorClass} size={18} />;
      default:
        return <ShieldCheck className={colorClass} size={18} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Category Tabs */}
      <div className="border-b border-viz-border-warm">
        <nav className="flex space-x-8" aria-label="Tabs">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`pb-3 flex items-center gap-2 font-display text-sm font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer border-b-2 ${
                  isSelected
                    ? 'border-viz-coral text-viz-coral'
                    : 'border-transparent text-viz-muted hover:text-viz-heading'
                }`}
              >
                {isSelected && (
                  <div className="w-2 h-2 rounded-full bg-viz-coral"></div>
                )}
                {cat}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Horizontal Carousel */}
      <div className="relative">
        {selectedCategory === 'Quality Control' && (
          <div className="mb-4 p-3 bg-amber-50/70 border border-amber-200/50 rounded-xl flex items-center gap-2 text-xs text-amber-800 font-medium animate-fade-in">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
            <span><strong>Status:</strong> Phase 2 — entire group deferred</span>
          </div>
        )}
        <div className="flex gap-4 overflow-x-auto pb-4 pt-1 px-1 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
          {filteredUseCases.map((uc) => {
            const isSelected = selectedUseCaseId === uc.id;
            const isDemoReady = uc.status === 'Demo Ready';

            if (!isDemoReady) {
              return (
                <div
                  key={uc.id}
                  className="min-w-[200px] bg-viz-card border border-viz-border-warm rounded-xl p-4 opacity-60 flex flex-col justify-between grayscale select-none"
                >
                  <div className="w-8 h-8 bg-viz-divider text-viz-muted rounded-lg flex items-center justify-center mb-3">
                    {getUseCaseIcon(uc.id, 'text-viz-muted')}
                  </div>
                  <div>
                    <p className="text-xs font-bold mb-1 text-viz-heading">{uc.name}</p>
                    <p className="text-[10px] text-viz-muted mb-2">{uc.zone || '—'}</p>
                    <span className={`px-2 py-0.5 text-[9px] font-bold rounded uppercase tracking-wider ${
                      uc.status === 'Phase 2' ? 'bg-amber-100 text-amber-700 border border-amber-200/10' : 'bg-neutral-100 text-neutral-500 border border-neutral-200/10'
                    }`}>
                      {uc.status}
                    </span>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={uc.id}
                id={`use-case-card-${uc.id}`}
                onClick={() => onSelectUseCase(uc.id)}
                className={`min-w-[200px] bg-viz-card rounded-xl p-4 relative transition-shadow cursor-pointer ${
                  isSelected
                    ? 'border-2 border-viz-red-border shadow-viz-card'
                    : 'border border-viz-border-warm hover:shadow-viz-strong'
                }`}
              >
                {/* Checkmark in top right */}
                {isSelected && (
                  <div className="absolute top-2 right-2 text-viz-coral">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}

                {/* Icon wrapper */}
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${
                  isSelected ? 'bg-viz-alert-bg text-viz-coral' : 'bg-viz-sidebar text-viz-muted'
                }`}>
                  {getUseCaseIcon(uc.id, isSelected ? 'text-viz-coral' : 'text-viz-muted')}
                </div>

                <p className="text-xs font-bold mb-1 text-viz-heading">{uc.name}</p>
                <p className="text-[10px] text-viz-muted mb-2">Zone: {uc.zone}</p>
                <span className="px-2 py-0.5 bg-viz-normal-bg text-viz-normal text-[9px] font-bold rounded uppercase tracking-wider border border-viz-normal/10">
                  Demo Ready
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
