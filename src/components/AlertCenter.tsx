import React, { useState, useMemo } from 'react';
import { DemoAlert } from '../types';
import { ShieldAlert, AlertTriangle, CheckCircle, Clock, ShieldX, User, Sparkles, Filter, ChevronRight, CornerDownRight, Check, X, ShieldCheck } from 'lucide-react';

interface AlertCenterProps {
  alerts: DemoAlert[];
  onUpdateAlertStatus: (alertId: string, newStatus: 'Active' | 'Resolved' | 'False Positive') => void;
  onSelectAlert?: (alert: DemoAlert) => void;
}

export default function AlertCenter({
  alerts,
  onUpdateAlertStatus
}: AlertCenterProps) {
  const [selectedAlertId, setSelectedAlertId] = useState<string>(alerts[0]?.id || '');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [severityFilter, setSeverityFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [assigneeName, setAssigneeName] = useState<string>('');
  const [assigneeInputOpen, setAssigneeInputOpen] = useState<boolean>(false);

  // Active Selected Alert object
  const selectedAlert = useMemo(() => {
    return alerts.find(a => a.id === selectedAlertId) || alerts[0];
  }, [alerts, selectedAlertId]);

  // Dynamic KPI Metric Calculations
  const metrics = useMemo(() => {
    const active = alerts.filter(a => a.status === 'Active').length;
    const high = alerts.filter(a => a.severity === 'High' && a.status === 'Active').length;
    const resolved = alerts.filter(a => a.status === 'Resolved').length;
    const falsePositives = alerts.filter(a => a.status === 'False Positive').length;
    const totalProcessed = alerts.length || 1;
    const falsePositiveRate = Math.round((falsePositives / totalProcessed) * 100);

    return {
      active,
      high,
      resolved,
      falsePositiveRate
    };
  }, [alerts]);

  // Filter chips list matching the exact instructions
  const filterChips = [
    { label: 'All Alerts', value: 'All' },
    { label: 'Restricted Area', value: 'Restricted Area Intrusion' },
    { label: 'Fall Detection', value: 'Fall Detection' },
    { label: 'Uniform & Badge', value: 'Uniform & Badge Compliance' },
    { label: 'Attendance', value: 'Time & Attendance Anomaly Detection' },
    { label: 'Door Left Open', value: 'Door Left Open' },
    { label: 'Crowd Gathering', value: 'Abnormal Crowd Gathering' }
  ];

  // Filter the alert list
  const filteredAlerts = useMemo(() => {
    return alerts.filter(a => {
      const matchCategory = categoryFilter === 'All' || a.type === categoryFilter;
      const matchSeverity = severityFilter === 'All' || a.severity === severityFilter;
      const matchStatus = statusFilter === 'All' || a.status === statusFilter;
      return matchCategory && matchSeverity && matchStatus;
    });
  }, [alerts, categoryFilter, severityFilter, statusFilter]);

  // Helper to render severity style
  const renderSeverityBadge = (severity: 'High' | 'Medium' | 'Low') => {
    switch (severity) {
      case 'High':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold bg-viz-alert-bg text-viz-coral font-mono border border-viz-red-border/15">
            High
          </span>
        );
      case 'Medium':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold bg-viz-high-bg text-viz-high font-mono border border-amber-200">
            Medium
          </span>
        );
      case 'Low':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold bg-viz-watch-bg text-viz-watch font-mono border border-sky-200">
            Low
          </span>
        );
    }
  };

  // Helper to render status style
  const renderStatusBadge = (status: 'Active' | 'Resolved' | 'False Positive') => {
    switch (status) {
      case 'Active':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-viz-coral bg-viz-alert-bg px-2 py-0.5 rounded-md border border-viz-red-border/20 font-sans">
            <span className="h-1.5 w-1.5 rounded-full bg-viz-coral animate-pulse"></span>
            Active
          </span>
        );
      case 'Resolved':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-viz-normal bg-viz-normal-bg px-2 py-0.5 rounded-md border border-viz-normal/10 font-sans">
            <CheckCircle size={10} className="text-viz-normal" />
            Resolved
          </span>
        );
      case 'False Positive':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-viz-muted bg-viz-sidebar px-2 py-0.5 rounded-md border border-viz-border-warm font-sans">
            <ShieldX size={10} className="text-viz-muted" />
            False Alarm
          </span>
        );
    }
  };

  // Render miniature SVG based on the selected alert type for the side preview card
  const renderMiniPreviewSvg = (type: string) => {
    return (
      <div className="w-full h-36 bg-[#18181B] rounded-lg relative overflow-hidden flex items-center justify-center border border-brand-border select-none">
        <svg viewBox="0 0 300 140" className="w-full h-full object-cover">
          <rect width="300" height="140" fill="#202022" />
          <path d="M 0 140 L 120 70 L 180 70 L 300 140 Z" fill="#29292D" />
          <path d="M 120 70 L 120 140" stroke="#3D3D43" strokeWidth="1" />
          <path d="M 180 70 L 180 140" stroke="#3D3D43" strokeWidth="1" />

          {/* Render target outlines based on alert type */}
          {type.includes('Intrusion') && (
            <>
              <polygon points="40,110 130,95 200,125 30,135" fill="#E8293A" fillOpacity="0.25" stroke="#E8293A" strokeWidth="1" />
              <rect x="90" y="55" width="25" height="60" fill="none" stroke="#E8293A" strokeWidth="1.5" />
              <rect x="90" y="45" width="40" height="10" fill="#E8293A" rx="1" />
              <text x="92" y="52" fill="#FFF" fontSize="6" fontWeight="bold" fontFamily="monospace">INTRUDER</text>
            </>
          )}

          {type.includes('Fall') && (
            <>
              <rect x="100" y="100" width="80" height="30" fill="none" stroke="#E8293A" strokeWidth="1.5" />
              <rect x="100" y="90" width="65" height="10" fill="#E8293A" rx="1" />
              <text x="102" y="97" fill="#FFF" fontSize="6" fontWeight="bold" fontFamily="monospace">FALL_SENS_94%</text>
              <line x1="105" y1="115" x2="175" y2="115" stroke="#FFF" strokeWidth="1" />
            </>
          )}

          {type.includes('Badge') && (
            <>
              <rect x="110" y="45" width="30" height="70" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
              <rect x="110" y="35" width="55" height="10" fill="#F59E0B" rx="1" />
              <text x="112" y="42" fill="#FFF" fontSize="6" fontWeight="bold" fontFamily="monospace">BADGE_MISSING</text>
              <circle cx="125" cy="65" r="4" fill="none" stroke="#E8293A" strokeWidth="1" />
            </>
          )}

          {type.includes('Attendance') && (
            <>
              <line x1="150" y1="0" x2="150" y2="140" stroke="#3D3D43" strokeWidth="1" />
              <text x="10" y="20" fill="#9CA3AF" fontSize="6" fontFamily="monospace">CAM_01_SWIPE</text>
              <text x="160" y="20" fill="#9CA3AF" fontSize="6" fontFamily="monospace">CAM_05_DESK</text>
              <rect x="40" y="40" width="70" height="50" fill="#111" rx="2" />
              <rect x="190" y="40" width="70" height="50" fill="#111" rx="2" />
              <rect x="15" y="110" width="270" height="20" fill="#E8293A" fillOpacity="0.9" rx="3" />
              <text x="25" y="122" fill="#FFF" fontSize="6" fontWeight="bold" fontFamily="sans-serif">⚠️ ATTENDANCE MISMATCH DETECTED (CONF: 89%)</text>
            </>
          )}

          {type.includes('Door') && (
            <>
              <path d="M 120 40 L 120 120 L 170 110 L 170 50 Z" fill="#1C1C1E" stroke="#3D3D43" />
              <path d="M 170 50 L 200 40 L 200 100 L 170 110 Z" fill="#B91C1C" fillOpacity="0.2" stroke="#E8293A" strokeWidth="1" />
              <rect x="135" y="20" width="130" height="15" fill="#E8293A" rx="2" />
              <text x="140" y="30" fill="#FFF" fontSize="6" fontWeight="bold" fontFamily="sans-serif">SECURE_DOOR_AJAR (00:48)</text>
            </>
          )}

          {type.includes('Crowd') && (
            <>
              <circle cx="110" cy="80" r="8" fill="#FFF" />
              <circle cx="130" cy="75" r="8" fill="#FFF" />
              <circle cx="150" cy="80" r="8" fill="#FFF" />
              <circle cx="170" cy="78" r="8" fill="#FFF" />
              <polygon points="90,60 190,60 190,105 90,105" fill="#E8293A" fillOpacity="0.2" stroke="#E8293A" strokeWidth="1" />
              <text x="95" y="52" fill="#EF4444" fontSize="6" fontWeight="bold" fontFamily="monospace">CROWD: 7 (LIMIT: 4)</text>
            </>
          )}
        </svg>

        {/* Camera feed overlay label */}
        <div className="absolute top-2 left-2 bg-black/70 px-1.5 py-0.5 rounded text-[8px] font-mono font-bold text-white uppercase tracking-wider">
          {selectedAlert?.camera || 'CAM-03'}
        </div>
        <div className="absolute bottom-2 right-2 bg-brand-red text-white px-1.5 py-0.5 rounded text-[8px] font-mono font-bold">
          HISTORIC SNAPSHOT
        </div>
      </div>
    );
  };

  const handleAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedAlert && assigneeName.trim()) {
      selectedAlert.assignedTo = assigneeName;
      setAssigneeName('');
      setAssigneeInputOpen(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Page Title Header */}
      <div>
        <h2 className="font-display font-bold text-2xl text-viz-heading tracking-tight">
          Alert Center
        </h2>
        <p className="text-sm text-viz-muted mt-1 font-medium">
          Monitor, validate, and manage AI-detected events.
        </p>
      </div>

      {/* Top Enterprise KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Active Alerts */}
        <div className="bg-viz-card border border-viz-border-warm rounded-2xl p-5 shadow-viz-card">
          <p className="text-xs font-semibold text-viz-muted uppercase tracking-wider font-mono">Active Alerts</p>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-2xl font-extrabold font-mono text-viz-coral">
              {metrics.active}
            </span>
            <span className="text-[10px] bg-viz-alert-bg text-viz-coral px-2 py-0.5 rounded-full font-bold uppercase font-mono border border-viz-red-border/10">
              Active Alert
            </span>
          </div>
        </div>

        {/* KPI 2: High Severity */}
        <div className="bg-viz-card border border-viz-border-warm rounded-2xl p-5 shadow-viz-card">
          <p className="text-xs font-semibold text-viz-muted uppercase tracking-wider font-mono">High Severity Incidents</p>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-2xl font-extrabold font-mono text-viz-heading">
              {metrics.high}
            </span>
            <span className="text-[10px] bg-viz-alert-bg text-viz-coral px-2 py-0.5 rounded-full font-bold uppercase font-mono border border-viz-red-border/10">
              Immediate Action
            </span>
          </div>
        </div>

        {/* KPI 3: Resolved Today */}
        <div className="bg-viz-card border border-viz-border-warm rounded-2xl p-5 shadow-viz-card">
          <p className="text-xs font-semibold text-viz-muted uppercase tracking-wider font-mono">Resolved Today</p>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-2xl font-extrabold font-mono text-viz-normal">
              {metrics.resolved}
            </span>
            <span className="text-[10px] bg-viz-normal-bg text-viz-normal px-2 py-0.5 rounded-full font-bold uppercase font-mono border border-viz-normal/10">
              Clear Rate
            </span>
          </div>
        </div>

        {/* KPI 4: False Positive Rate */}
        <div className="bg-viz-card border border-viz-border-warm rounded-2xl p-5 shadow-viz-card">
          <p className="text-xs font-semibold text-viz-muted uppercase tracking-wider font-mono">False Positive Rate</p>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-2xl font-extrabold font-mono text-viz-muted">
              {metrics.falsePositiveRate}%
            </span>
            <span className="text-[10px] bg-viz-sidebar text-viz-muted px-2 py-0.5 rounded-full font-bold uppercase font-mono border border-viz-border-warm">
              Calibration OK
            </span>
          </div>
        </div>
      </div>

      {/* Filter Row: Category Chips and Structured Dropdowns */}
      <div className="space-y-4 bg-viz-sidebar border border-viz-border-warm p-4 rounded-xl">
        
        {/* Category Chips Horizontal Scrolling */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
          <span className="text-xs font-bold text-viz-heading flex items-center gap-1.5 shrink-0">
            <Filter size={13} className="text-viz-coral" />
            Filter Incident:
          </span>
          {filterChips.map((chip) => (
            <button
              key={chip.value}
              onClick={() => setCategoryFilter(chip.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                categoryFilter === chip.value
                  ? 'bg-viz-red text-white font-bold shadow-sm'
                  : 'bg-viz-card border border-viz-border-warm text-viz-heading hover:bg-viz-sidebar'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Structured dropdown select boxes */}
        <div className="flex flex-wrap gap-4 pt-2 border-t border-viz-border-warm">
          
          {/* Dropdown: Severity */}
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-viz-muted">Severity:</label>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="bg-viz-card border border-viz-border-warm text-xs font-semibold text-viz-heading rounded-md px-2.5 py-1.5 focus:outline-none focus:border-viz-red-border focus:ring-1 focus:ring-viz-coral cursor-pointer shadow-2xs"
            >
              <option value="All">All Severities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Dropdown: Status */}
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-viz-muted">Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-viz-card border border-viz-border-warm text-xs font-semibold text-viz-heading rounded-md px-2.5 py-1.5 focus:outline-none focus:border-viz-red-border focus:ring-1 focus:ring-viz-coral cursor-pointer shadow-2xs"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Resolved">Resolved</option>
              <option value="False Positive">False Positive</option>
            </select>
          </div>

          {/* Reset Filters action */}
          {(categoryFilter !== 'All' || severityFilter !== 'All' || statusFilter !== 'All') && (
            <button
              onClick={() => {
                setCategoryFilter('All');
                setSeverityFilter('All');
                setStatusFilter('All');
              }}
              className="text-xs text-viz-coral hover:underline font-semibold ml-auto cursor-pointer"
            >
              Clear all filters
            </button>
          )}
        </div>
      </div>

      {/* Main Grid: Table on left, selected alert details on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Table section (8 columns in grid) */}
        <div className="lg:col-span-8 bg-viz-card border border-viz-border-warm rounded-2xl shadow-viz-card overflow-hidden">
          <div className="p-5 border-b border-viz-border-warm bg-viz-card flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-viz-heading">
              Incident Registry ({filteredAlerts.length} entries)
            </h3>
            <span className="text-xs text-viz-muted font-medium">
              Sorted by Timestamp (Newest first)
            </span>
          </div>

          {filteredAlerts.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-viz-sidebar border-b border-viz-border-warm text-xs font-semibold text-viz-muted tracking-wider uppercase font-mono">
                    <th className="py-3.5 px-4">Alert Type</th>
                    <th className="py-3.5 px-4">Location</th>
                    <th className="py-3.5 px-4">Camera</th>
                    <th className="py-3.5 px-4">Time Detected</th>
                    <th className="py-3.5 px-4 text-center">Severity</th>
                    <th className="py-3.5 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-viz-border-warm">
                  {filteredAlerts.map((a) => {
                    const isSelected = selectedAlertId === a.id;
                    return (
                      <tr
                        key={a.id}
                        id={`alert-row-${a.id}`}
                        onClick={() => setSelectedAlertId(a.id)}
                        className={`text-xs transition-colors duration-150 cursor-pointer ${
                          isSelected 
                            ? 'bg-viz-alert-bg font-semibold border-l-2 border-l-viz-coral' 
                            : 'hover:bg-viz-sidebar'
                        }`}
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-start gap-2.5">
                            <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                              a.status === 'Active' 
                                ? 'bg-viz-coral' 
                                : 'bg-viz-muted/40'
                            }`}></span>
                            <div>
                              <span className={`font-display text-viz-heading block font-semibold ${isSelected ? 'text-viz-coral' : ''}`}>
                                {a.type}
                              </span>
                              {a.assignedTo && (
                                <span className="text-[10px] text-viz-muted mt-0.5 flex items-center gap-1 font-medium">
                                  <User size={10} /> Assignee: {a.assignedTo}
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-viz-heading font-medium font-sans">
                          {a.location}
                        </td>
                        <td className="py-4 px-4 font-mono text-[11px] text-viz-muted">
                          {a.camera.split(' ')[0]}
                        </td>
                        <td className="py-4 px-4 font-mono text-[11px] text-viz-muted">
                          {a.time.split('·')[0]}
                        </td>
                        <td className="py-4 px-4 text-center">
                          {renderSeverityBadge(a.severity)}
                        </td>
                        <td className="py-4 px-4 text-right">
                          {renderStatusBadge(a.status)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center">
              <ShieldCheck className="mx-auto text-viz-muted/30 mb-3" size={36} />
              <p className="text-sm font-bold text-viz-heading">No incidents match the active filter criteria.</p>
              <p className="text-xs text-viz-muted mt-1">Try resetting the dropdown filters above to list all entries.</p>
            </div>
          )}
        </div>

        {/* Selected Alert Details side-panel inspector (4 columns in grid) */}
        <div className="lg:col-span-4 space-y-4">
          {selectedAlert ? (
            <div className="bg-viz-card border border-viz-border-warm rounded-2xl shadow-viz-card p-6 space-y-5 animate-fade-in">
              <div className="border-b border-viz-border-warm pb-4">
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-viz-muted">
                  Selected Incident ID: {selectedAlert.id}
                </span>
                <h3 className="font-display font-bold text-base text-viz-heading mt-1 tracking-tight">
                  {selectedAlert.type}
                </h3>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {renderSeverityBadge(selectedAlert.severity)}
                  {renderStatusBadge(selectedAlert.status)}
                </div>
              </div>

              {/* Graphic mini snapshot simulator */}
              {renderMiniPreviewSvg(selectedAlert.type)}

              {/* Param details list */}
              <div className="space-y-3 pt-2 text-xs">
                
                {/* Location */}
                <div className="flex justify-between py-1 border-b border-viz-border-warm">
                  <span className="text-viz-muted font-medium">Incident Location</span>
                  <span className="text-viz-heading font-bold">{selectedAlert.location}</span>
                </div>

                {/* Target object */}
                <div className="flex justify-between py-1 border-b border-viz-border-warm">
                  <span className="text-viz-muted font-medium">Detected Object</span>
                  <span className="text-viz-heading font-semibold">{selectedAlert.detectedObject}</span>
                </div>

                {/* Conf score */}
                <div className="flex justify-between py-1 border-b border-viz-border-warm">
                  <span className="text-viz-muted font-medium">AI Confidence</span>
                  <span className="text-viz-coral font-bold font-mono">{selectedAlert.confidence}%</span>
                </div>

                {/* Camera Source */}
                <div className="flex justify-between py-1 border-b border-viz-border-warm">
                  <span className="text-viz-muted font-medium">Camera Source</span>
                  <span className="text-viz-heading font-mono font-semibold">{selectedAlert.camera}</span>
                </div>

                {/* Timestamp */}
                <div className="flex justify-between py-1">
                  <span className="text-viz-muted font-medium">Incident Time</span>
                  <span className="text-viz-heading font-mono font-medium text-[11px]">{selectedAlert.time}</span>
                </div>

                {/* Assignee display */}
                {selectedAlert.assignedTo && (
                  <div className="flex justify-between py-1 border-t border-viz-border-warm pt-2 text-viz-heading">
                    <span className="text-viz-muted font-medium">Assigned Officer</span>
                    <span className="font-semibold flex items-center gap-1">
                      <User size={12} className="text-viz-muted" />
                      {selectedAlert.assignedTo}
                    </span>
                  </div>
                )}

                {/* Notes log */}
                {selectedAlert.notes && (
                  <div className="bg-viz-sidebar p-3 rounded-lg border border-viz-border-warm mt-2">
                    <span className="text-[10px] font-mono font-bold text-viz-muted uppercase tracking-wider block">Notes Log</span>
                    <p className="text-xs text-viz-heading mt-1 font-medium leading-relaxed italic">
                      "{selectedAlert.notes}"
                    </p>
                  </div>
                )}
              </div>

              {/* Incident action buttons */}
              <div className="pt-4 border-t border-viz-border-warm space-y-3">
                <div className="text-[10px] font-mono font-bold text-viz-muted uppercase tracking-wider mb-2">
                  Validation and Operations
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  {/* Action 1: Mark as Valid / Resolve */}
                  <button
                    id="btn-incident-resolve"
                    onClick={() => onUpdateAlertStatus(selectedAlert.id, 'Resolved')}
                    disabled={selectedAlert.status === 'Resolved'}
                    className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      selectedAlert.status === 'Resolved'
                        ? 'bg-viz-normal-bg text-viz-normal border border-viz-normal/10 cursor-not-allowed opacity-80'
                        : 'bg-viz-normal hover:bg-emerald-600 text-white shadow-2xs active:scale-98'
                    }`}
                  >
                    <Check size={14} />
                    Valid / Resolve
                  </button>

                  {/* Action 2: Mark as False Alarm */}
                  <button
                    id="btn-incident-false-positive"
                    onClick={() => onUpdateAlertStatus(selectedAlert.id, 'False Positive')}
                    disabled={selectedAlert.status === 'False Positive'}
                    className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      selectedAlert.status === 'False Positive'
                        ? 'bg-viz-sidebar text-viz-muted border border-viz-border-warm cursor-not-allowed opacity-80'
                        : 'bg-viz-card border border-viz-border-warm text-viz-heading hover:bg-viz-sidebar active:scale-98'
                    }`}
                  >
                    <X size={14} />
                    False Alarm
                  </button>
                </div>

                {/* Action 3: Assign Officer */}
                {assigneeInputOpen ? (
                  <form onSubmit={handleAssignSubmit} className="flex gap-2 pt-1">
                    <input
                      type="text"
                      placeholder="Officer Name (e.g. David L.)"
                      value={assigneeName}
                      onChange={(e) => setAssigneeName(e.target.value)}
                      className="flex-1 bg-viz-card border border-viz-border-warm text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-viz-red-border font-sans text-viz-heading"
                      autoFocus
                    />
                    <button
                      type="submit"
                      className="bg-viz-heading hover:bg-viz-heading/85 text-white px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setAssigneeInputOpen(false)}
                      className="border border-viz-border-warm text-viz-heading px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Cancel
                    </button>
                  </form>
                ) : (
                  <button
                    id="btn-incident-assign"
                    onClick={() => setAssigneeInputOpen(true)}
                    className="w-full py-2 rounded-lg border border-viz-border-warm hover:bg-viz-sidebar text-xs font-semibold text-viz-heading flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <User size={13} className="text-viz-muted" />
                    {selectedAlert.assignedTo ? 'Re-assign Safety Officer' : 'Assign Safety Officer'}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-viz-card border border-viz-border-warm rounded-2xl p-6 text-center text-viz-muted">
              Select an incident row to inspect logs.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
