import { UseCase, DemoAlert } from './types';

export const USE_CASES: UseCase[] = [
  {
    id: 'restricted-area',
    name: 'Restricted Area / Alert Zone',
    category: 'Safety & Compliance',
    zone: 'Server Room',
    camera: 'CAM-03',
    status: 'Demo Ready',
    description: 'Real-time boundary monitoring of restricted server room zones to detect unauthorized access.',
    triggerDescription: 'This scenario simulates a person entering the Server Room restricted area to trigger an alert.',
    details: {
      location: 'Server Room (Restricted Area)',
      object: 'Person',
      confidence: '92%',
      severity: 'High',
      modules: ['Object Detection', 'Zone Logic', 'Tracking']
    },
    visualSetup: {
      cameraName: 'CAM-03 | Server Room Entrance | Detection Demo',
      resolution: '1920x1080',
      fps: 30,
      restrictedZoneCoords: [
        { x: 30, y: 40 },
        { x: 75, y: 40 },
        { x: 90, y: 85 },
        { x: 15, y: 85 }
      ],
      peopleCount: 1,
      doorState: 'closed',
      badgeStatus: 'Compliant',
      fallStatus: 'normal',
      crowdLevel: 'low'
    }
  },
  {
    id: 'uniform-badge',
    name: 'Uniform & Badge Detection',
    category: 'Safety & Compliance',
    zone: 'Main Entrance',
    camera: 'CAM-01',
    status: 'Demo Ready',
    description: 'Automated optical badge and credential verification at key access points to ensure physical compliance.',
    triggerDescription: 'This scenario simulates an employee entering the facility with no active identification badge visible.',
    details: {
      location: 'Main Entrance Reception',
      object: 'Person (Employee)',
      confidence: '96%',
      severity: 'Medium',
      modules: ['Object Detection', 'Credential Classification', 'OCR Compliance']
    },
    visualSetup: {
      cameraName: 'CAM-01 | Main Entrance Reception | Badge Check',
      resolution: '1920x1080',
      fps: 30,
      peopleCount: 1,
      badgeStatus: 'Missing',
      crowdLevel: 'low'
    }
  },
  {
    id: 'fall-detection',
    name: 'Fall Detection',
    category: 'Safety & Compliance',
    zone: 'Office Corridor',
    camera: 'CAM-04',
    status: 'Demo Ready',
    description: 'Postural and skeletal analytics to identify slips, trips, and physical falls for immediate workspace assistance.',
    triggerDescription: 'This scenario simulates a slip-and-fall event in the office corridor, triggering an emergency alert.',
    details: {
      location: 'Office Corridor (East Wing)',
      object: 'Person (Postural Fall)',
      confidence: '94%',
      severity: 'High',
      modules: ['Pose Estimation', 'Skeletal Analysis', 'Time-Series Fall Filter']
    },
    visualSetup: {
      cameraName: 'CAM-04 | East Office Corridor | Fall Analytics',
      resolution: '1920x1080',
      fps: 30,
      peopleCount: 1,
      fallStatus: 'falling',
      crowdLevel: 'low'
    }
  },
  {
    id: 'abnormal-crowd',
    name: 'Abnormal Crowd Gathering',
    category: 'Safety & Compliance',
    zone: 'Pantry / Reception',
    camera: 'CAM-02',
    status: 'Demo Ready',
    description: 'Algorithmic density estimation that triggers warnings when human counts exceed dynamic occupancy safety thresholds.',
    triggerDescription: 'This scenario simulates a dense gathering in the shared kitchen pantry causing exit blockages.',
    details: {
      location: 'Shared Kitchen Pantry',
      object: 'Crowd (6+ Persons)',
      confidence: '91%',
      severity: 'High',
      modules: ['Density Mapping', 'Head Detection', 'Spatial Occupancy Estimator']
    },
    visualSetup: {
      cameraName: 'CAM-02 | Shared Kitchen Pantry | Density Meter',
      resolution: '1920x1080',
      fps: 30,
      peopleCount: 7,
      crowdLevel: 'high'
    }
  },
  {
    id: 'ppe-badge-detection',
    name: 'PPE & Badge Detection',
    category: 'Safety & Compliance',
    zone: '',
    camera: '',
    status: 'Coming Soon',
    description: 'Verifies hard hats, high-visibility vests, safety goggles, and ID badges dynamically before granting entry to dangerous zones.',
    triggerDescription: '',
    details: { location: '', object: '', confidence: '', severity: 'Medium', modules: [] },
    visualSetup: { cameraName: '', resolution: '', fps: 0, peopleCount: 0 }
  },
  {
    id: 'time-attendance',
    name: 'Time & Attendance Anomaly',
    category: 'People & Operations',
    zone: 'Entrance + Work Area',
    camera: 'CAM-05',
    status: 'Demo Ready',
    description: 'Spatio-temporal comparison of physical entry points and desk activity to flag card-swipe sharing or spoofing.',
    triggerDescription: 'This scenario simulates an employee check-in with a secondary attendance verification mismatch.',
    details: {
      location: 'Desk Area B-4',
      object: 'Presence Discrepancy',
      confidence: '89%',
      severity: 'Medium',
      modules: ['Spatio-Temporal Tracking', 'Face Group Analysis', 'RFID-Camera Matcher']
    },
    visualSetup: {
      cameraName: 'CAM-05 | Shared Work Area B | Attendance Sync',
      resolution: '1920x1080',
      fps: 25,
      peopleCount: 2,
      crowdLevel: 'low'
    }
  },
  {
    id: 'door-left-open',
    name: 'Door Left Open Detection',
    category: 'People & Operations',
    zone: 'Meeting Room / Storage',
    camera: 'CAM-06',
    status: 'Demo Ready',
    description: 'Dynamic timer-based detection of unlatched doors in climate-sensitive or highly-secure storage rooms.',
    triggerDescription: 'This scenario simulates a door propped open for cleaning or transit beyond the 45-second limit.',
    details: {
      location: 'Secure Meeting Room 3B',
      object: 'Access Door (State: Unsecured)',
      confidence: '99%',
      severity: 'Low',
      modules: ['Door State Classification', 'Temporal Persistence Filter']
    },
    visualSetup: {
      cameraName: 'CAM-06 | Corridor Storage Door | Access Control',
      resolution: '1280x720',
      fps: 15,
      peopleCount: 0,
      doorState: 'open',
      crowdLevel: 'low'
    }
  },
  {
    id: 'behavior-detection',
    name: 'Behavior Detection (theft / cashier fraud)',
    category: 'People & Operations',
    zone: '',
    camera: '',
    status: 'Coming Soon',
    description: 'Identifies suspicious handling of merchandise, sweethearting at POS, or concealment behaviors in critical areas.',
    triggerDescription: '',
    details: { location: '', object: '', confidence: '', severity: 'Medium', modules: [] },
    visualSetup: { cameraName: '', resolution: '', fps: 0, peopleCount: 0 }
  },
  {
    id: 'people-object-counting',
    name: 'People & Object Counting',
    category: 'Insights & Optimization',
    zone: '',
    camera: '',
    status: 'Coming Soon',
    description: 'Real-time tally of personnel, visitors, assets, or vehicles entering and exiting defined portals.',
    triggerDescription: '',
    details: { location: '', object: '', confidence: '', severity: 'Low', modules: [] },
    visualSetup: { cameraName: '', resolution: '', fps: 0, peopleCount: 0 }
  },
  {
    id: 'heatmap-analysis',
    name: 'Heatmap Analysis',
    category: 'Insights & Optimization',
    zone: '',
    camera: '',
    status: 'Coming Soon',
    description: 'Aggregates movement pathways into spatial heatmaps to optimize seating, workspace layout, and energy use.',
    triggerDescription: '',
    details: { location: '', object: '', confidence: '', severity: 'Low', modules: [] },
    visualSetup: { cameraName: '', resolution: '', fps: 0, peopleCount: 0 }
  },
  {
    id: 'traffic-flow-analytics',
    name: 'Traffic Flow Analytics',
    category: 'Insights & Optimization',
    zone: '',
    camera: '',
    status: 'Coming Soon',
    description: 'Models trajectory lines and dwell times to analyze traffic density, corridor bottlenecks, and movement patterns.',
    triggerDescription: '',
    details: { location: '', object: '', confidence: '', severity: 'Low', modules: [] },
    visualSetup: { cameraName: '', resolution: '', fps: 0, peopleCount: 0 }
  },
  {
    id: 'shelf-monitoring',
    name: 'Shelf Monitoring',
    category: 'Insights & Optimization',
    zone: '',
    camera: '',
    status: 'Coming Soon',
    description: 'Detects out-of-stock items, misplaced inventory, or shelf-space utilization in real-time.',
    triggerDescription: '',
    details: { location: '', object: '', confidence: '', severity: 'Low', modules: [] },
    visualSetup: { cameraName: '', resolution: '', fps: 0, peopleCount: 0 }
  },
  {
    id: 'dashboard-alerts',
    name: 'Dashboard & Alerts',
    category: 'Insights & Optimization',
    zone: '',
    camera: '',
    status: 'Phase 2',
    description: 'Centralized telemetry dashboard offering unified visual statistics, custom alert thresholds, and email alerts.',
    triggerDescription: '',
    details: { location: '', object: '', confidence: '', severity: 'Low', modules: [] },
    visualSetup: { cameraName: '', resolution: '', fps: 0, peopleCount: 0 }
  },
  {
    id: 'product-defect-detection',
    name: 'Product Defect Detection',
    category: 'Quality Control',
    zone: '',
    camera: '',
    status: 'Phase 2',
    description: 'High-speed surface scanning to identify microscopic cracks, dimensions faults, or deformities in products.',
    triggerDescription: '',
    details: { location: '', object: '', confidence: '', severity: 'Medium', modules: [] },
    visualSetup: { cameraName: '', resolution: '', fps: 0, peopleCount: 0 }
  },
  {
    id: 'assembly-verification',
    name: 'Assembly Verification',
    category: 'Quality Control',
    zone: '',
    camera: '',
    status: 'Phase 2',
    description: 'Analyzes assembly stages sequentially to verify all required screws, components, and alignments are correct.',
    triggerDescription: '',
    details: { location: '', object: '', confidence: '', severity: 'Medium', modules: [] },
    visualSetup: { cameraName: '', resolution: '', fps: 0, peopleCount: 0 }
  },
  {
    id: 'production-line-monitoring',
    name: 'Production Line Monitoring',
    category: 'Quality Control',
    zone: '',
    camera: '',
    status: 'Phase 2',
    description: 'Aggregates multi-camera analytics across conveyor networks to identify structural blockages, speed variances, or idle equipment.',
    triggerDescription: '',
    details: { location: '', object: '', confidence: '', severity: 'Medium', modules: [] },
    visualSetup: { cameraName: '', resolution: '', fps: 0, peopleCount: 0 }
  }
];

export const INITIAL_ALERTS: DemoAlert[] = [
  {
    id: 'alert-1',
    useCaseId: 'restricted-area',
    type: 'Restricted Area / Alert Zone',
    severity: 'High',
    location: 'Server Room (Restricted Area)',
    time: '10:39:43 AM · 22 Jun 2026',
    rawTime: new Date('2026-06-22T10:39:43'),
    detectedObject: 'Person',
    confidence: 92,
    camera: 'CAM-03 Office Corridor',
    status: 'Active'
  },
  {
    id: 'alert-2',
    useCaseId: 'fall-detection',
    type: 'Fall Detection',
    severity: 'High',
    location: 'Reception Area Lobby',
    time: '10:14:20 AM · 22 Jun 2026',
    rawTime: new Date('2026-06-22T10:14:20'),
    detectedObject: 'Person (Postural Fall)',
    confidence: 94,
    camera: 'CAM-04 Reception Camera 02',
    status: 'Active'
  },
  {
    id: 'alert-3',
    useCaseId: 'uniform-badge',
    type: 'Uniform & Badge Detection',
    severity: 'Medium',
    location: 'Main Entrance Reception',
    time: '09:48:11 AM · 22 Jun 2026',
    rawTime: new Date('2026-06-22T09:48:11'),
    detectedObject: 'Contractor Badge Missing',
    confidence: 96,
    camera: 'CAM-01 Entrance Camera 01',
    status: 'Active'
  },
  {
    id: 'alert-4',
    useCaseId: 'time-attendance',
    type: 'Time & Attendance Anomaly',
    severity: 'Medium',
    location: 'Shared Workspace Area C',
    time: '08:15:30 AM · 22 Jun 2026',
    rawTime: new Date('2026-06-22T08:15:30'),
    detectedObject: 'RFID-Camera Swipe Mismatch',
    confidence: 89,
    camera: 'CAM-05 Workspace Camera 03',
    status: 'Active'
  },
  {
    id: 'alert-5',
    useCaseId: 'door-left-open',
    type: 'Door Left Open Detection',
    severity: 'Low',
    location: 'Pantry Supply Closet',
    time: '07:59:15 AM · 22 Jun 2026',
    rawTime: new Date('2026-06-22T07:59:15'),
    detectedObject: 'Pantry Fire Door 01',
    confidence: 99,
    camera: 'CAM-06 Pantry Camera 01',
    status: 'Active'
  },
  {
    id: 'alert-6',
    useCaseId: 'abnormal-crowd',
    type: 'Abnormal Crowd Gathering',
    severity: 'High',
    location: 'Main Entry Lobby Vestibule',
    time: '07:34:02 AM · 22 Jun 2026',
    rawTime: new Date('2026-06-22T07:34:02'),
    detectedObject: 'Crowd (7 Persons)',
    confidence: 91,
    camera: 'CAM-02 Entrance Camera 02',
    status: 'Active'
  },
  {
    id: 'alert-7',
    useCaseId: 'restricted-area',
    type: 'Restricted Area / Alert Zone',
    severity: 'High',
    location: 'Server Room (Restricted Area)',
    time: '06:12:45 AM · 22 Jun 2026',
    rawTime: new Date('2026-06-22T06:12:45'),
    detectedObject: 'Person',
    confidence: 95,
    camera: 'CAM-03 Office Corridor',
    status: 'Resolved',
    notes: 'In-house IT technician performing scheduled midnight diagnostic check.',
    assignedTo: 'Marcus K.'
  },
  {
    id: 'alert-8',
    useCaseId: 'door-left-open',
    type: 'Door Left Open Detection',
    severity: 'Low',
    location: 'Pantry Supply Closet',
    time: '05:04:10 AM · 22 Jun 2026',
    rawTime: new Date('2026-06-22T05:04:10'),
    detectedObject: 'Storage Room Door Left Open',
    confidence: 98,
    camera: 'CAM-06 Pantry Camera 01',
    status: 'False Positive',
    notes: 'Janitorial cleaning crew was actively transferring bins with supervisor badge checked.',
    assignedTo: 'Clara S.'
  }
];
