export const MOCK_SITES = [
  { id: 'site_a', name: 'Site A – Mumbai' },
  { id: 'site_b', name: 'Site B – Pune' },
];

export const MOCK_ZONES = [
  { id: 'z1', name: 'Entry Gate', risk: 'low' },
  { id: 'z2', name: 'Zone A (Foundation)', risk: 'high' },
  { id: 'z3', name: 'Zone B (Scaffolding)', risk: 'high' },
  { id: 'z4', name: 'Zone C (Electrical)', risk: 'medium' },
  { id: 'z5', name: 'Rooftop', risk: 'high' },
  { id: 'z6', name: 'Parking', risk: 'low' },
];

export const MOCK_WORKERS = Array.from({ length: 15 }, (_, i) => {
  const roles = ['Mason', 'Electrician', 'Crane Operator', 'Supervisor', 'Laborer'];
  const complianceScore = Math.floor(Math.random() * 40) + 60; // 60 to 100
  return {
    id: `W${String(i + 1).padStart(3, '0')}`,
    name: `Worker ${i + 1}`,
    role: roles[i % roles.length],
    complianceScore,
    todayViolations: Math.floor(Math.random() * 5),
    lastSeenZone: MOCK_ZONES[Math.floor(Math.random() * MOCK_ZONES.length)].name,
  };
});

export const VIOLATION_TYPES = [
  'No Helmet',
  'No Reflective Vest',
  'Restricted Zone Entry',
  'No Harness (Height Work)',
  'Improper Lifting',
  'Running in Zone',
];

export const MOCK_VIOLATIONS = Array.from({ length: 50 }, (_, i) => {
  const severity = Math.random() > 0.7 ? 'High' : Math.random() > 0.3 ? 'Medium' : 'Low';
  const status = Math.random() > 0.5 ? 'Reviewed' : 'Pending';
  return {
    id: `V${String(i + 1).padStart(4, '0')}`,
    timestamp: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)).toISOString(),
    workerId: MOCK_WORKERS[Math.floor(Math.random() * MOCK_WORKERS.length)].id,
    zone: MOCK_ZONES[Math.floor(Math.random() * MOCK_ZONES.length)].name,
    type: VIOLATION_TYPES[Math.floor(Math.random() * VIOLATION_TYPES.length)],
    severity,
    camera: `Camera ${Math.floor(Math.random() * 6) + 1}`,
    status,
  };
}).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

export const MOCK_CAMERAS = MOCK_ZONES.map((zone, i) => ({
  id: `cam_${i + 1}`,
  name: `Camera ${i + 1}`,
  zone: zone.name,
  activeViolations: Math.floor(Math.random() * 3),
  status: Math.random() > 0.2 ? 'normal' : 'violation',
}));
