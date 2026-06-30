export type SidebarPage = 'library' | 'live' | 'alerts';

export type UseCaseCategory = 'Safety & Compliance' | 'People & Operations' | 'Insights & Optimization' | 'Quality Control';

export interface UseCase {
  id: string;
  name: string;
  category: UseCaseCategory;
  zone: string;
  camera: string;
  status: 'Demo Ready' | 'Coming Soon' | 'Phase 2' | 'Expansion';
  description: string;
  triggerDescription: string;
  details: {
    location: string;
    object: string;
    confidence: string;
    severity: 'High' | 'Medium' | 'Low';
    modules: string[];
  };
  // Graphic/Visual simulation elements
  visualSetup: {
    cameraName: string;
    resolution: string;
    fps: number;
    restrictedZoneCoords?: { x: number; y: number }[];
    peopleCount: number;
    doorState?: 'closed' | 'open' | 'alarm';
    badgeStatus?: 'Compliant' | 'Missing';
    fallStatus?: 'normal' | 'falling' | 'alert';
    crowdLevel?: 'low' | 'medium' | 'high';
  };
}

export interface DemoAlert {
  id: string;
  useCaseId: string;
  type: string;
  severity: 'High' | 'Medium' | 'Low';
  location: string;
  time: string;
  rawTime: Date;
  detectedObject: string;
  confidence: number;
  camera: string;
  status: 'Active' | 'Resolved' | 'False Positive';
  notes?: string;
  assignedTo?: string;
}

export interface ScenarioState {
  useCaseId: string;
  isRunning: boolean;
  progress: number; // 0 to 100
  replayMode: boolean;
  isAnalyzing?: boolean;
}
