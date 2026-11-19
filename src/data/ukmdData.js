// 1. DIE 6 FUNKTIONSBEREICHE (STATIONEN)
export const STATIONS = [
  {
    id: 'ST-ANM',
    name: '1. Anmeldung & Triage',
    x: 40,
    y: 85,
    width: 240,
    height: 220,
    color: '#38bdf8',
  },
  {
    id: 'ST-SR',
    name: '2. Schockräume (2 Plätze)',
    x: 310,
    y: 85,
    width: 410,
    height: 220,
    color: '#ef4444',
  },
  {
    id: 'ST-RAD',
    name: '3. ZNA-Radiologie',
    x: 750,
    y: 85,
    width: 260,
    height: 220,
    color: '#a855f7',
  },
  {
    id: 'ST-WZ',
    name: '4. Wartezimmer (10 Plätze)',
    x: 1040,
    y: 85,
    width: 420,
    height: 780,
    color: '#6366f1',
  },
  {
    id: 'ST-UZ',
    name: '5. Untersuchungszimmer (UZ 1–7)',
    x: 40,
    y: 335,
    width: 970,
    height: 310,
    color: '#f59e0b',
  },
  {
    id: 'ST-WV',
    name: '6. Wundversorgung (WV 1–4)',
    x: 40,
    y: 675,
    width: 970,
    height: 190,
    color: '#10b981',
  },
];

// 2. ALLE 25 PLÄTZE & RÄUME (15 Behandlungsräume + 10 Wartezimmer-Plätze)
export const ROOMS = [
  // Anmeldung (1)
  { id: 'ANM-1', name: 'Anmeldung / Triage', stationId: 'ST-ANM', x: 60, y: 130, width: 200, height: 150 },

  // Schockräume (2)
  { id: 'SR-1', name: 'Schockraum 1', stationId: 'ST-SR', x: 330, y: 130, width: 175, height: 150 },
  { id: 'SR-2', name: 'Schockraum 2', stationId: 'ST-SR', x: 520, y: 130, width: 175, height: 150 },

  // Radiologie (1)
  { id: 'RAD-1', name: 'Radiologie (CT / Rö)', stationId: 'ST-RAD', x: 770, y: 130, width: 220, height: 150 },

  // Wartezimmer Plätze 1–10 (2 Spalten à 5 Plätze)
  { id: 'WZ-1', name: 'Warteplatz 1', stationId: 'ST-WZ', x: 1060, y: 130, width: 180, height: 125 },
  { id: 'WZ-2', name: 'Warteplatz 2', stationId: 'ST-WZ', x: 1260, y: 130, width: 180, height: 125 },
  { id: 'WZ-3', name: 'Warteplatz 3', stationId: 'ST-WZ', x: 1060, y: 270, width: 180, height: 125 },
  { id: 'WZ-4', name: 'Warteplatz 4', stationId: 'ST-WZ', x: 1260, y: 270, width: 180, height: 125 },
  { id: 'WZ-5', name: 'Warteplatz 5', stationId: 'ST-WZ', x: 1060, y: 410, width: 180, height: 125 },
  { id: 'WZ-6', name: 'Warteplatz 6', stationId: 'ST-WZ', x: 1260, y: 410, width: 180, height: 125 },
  { id: 'WZ-7', name: 'Warteplatz 7', stationId: 'ST-WZ', x: 1060, y: 550, width: 180, height: 125 },
  { id: 'WZ-8', name: 'Warteplatz 8', stationId: 'ST-WZ', x: 1260, y: 550, width: 180, height: 125 },
  { id: 'WZ-9', name: 'Warteplatz 9', stationId: 'ST-WZ', x: 1060, y: 690, width: 180, height: 125 },
  { id: 'WZ-10', name: 'Warteplatz 10', stationId: 'ST-WZ', x: 1260, y: 690, width: 180, height: 125 },

  // Untersuchungszimmer 1–7
  { id: 'UZ-1', name: 'Untersuchung 1', stationId: 'ST-UZ', x: 60, y: 380, width: 215, height: 115 },
  { id: 'UZ-2', name: 'Untersuchung 2', stationId: 'ST-UZ', x: 295, y: 380, width: 215, height: 115 },
  { id: 'UZ-3', name: 'Untersuchung 3', stationId: 'ST-UZ', x: 530, y: 380, width: 215, height: 115 },
  { id: 'UZ-4', name: 'Untersuchung 4', stationId: 'ST-UZ', x: 765, y: 380, width: 215, height: 115 },
  { id: 'UZ-5', name: 'Untersuchung 5', stationId: 'ST-UZ', x: 60, y: 510, width: 215, height: 115 },
  { id: 'UZ-6', name: 'Untersuchung 6', stationId: 'ST-UZ', x: 295, y: 510, width: 215, height: 115 },
  { id: 'UZ-7', name: 'Untersuchung 7', stationId: 'ST-UZ', x: 530, y: 510, width: 215, height: 115 },

  // Wundversorgung 1–4
  { id: 'WV-1', name: 'Wundversorgung 1', stationId: 'ST-WV', x: 60, y: 715, width: 215, height: 125 },
  { id: 'WV-2', name: 'Wundversorgung 2', stationId: 'ST-WV', x: 295, y: 715, width: 215, height: 125 },
  { id: 'WV-3', name: 'Wundversorgung 3', stationId: 'ST-WV', x: 530, y: 715, width: 215, height: 125 },
  { id: 'WV-4', name: 'Wundversorgung 4', stationId: 'ST-WV', x: 765, y: 715, width: 215, height: 125 },
];

// 3. PATIENTEN INKL. WARTEZIMMER-BELEGUNG
export const INITIAL_PATIENTS = [
  {
    id: 'P-101',
    name: 'M. Weber (68m)',
    roomId: 'SR-1',
    mtsColor: '#ef4444', // Rot
    status: 'V.a. Sepsis / Ateminsuffizienz',
    baseVitals: { af: 27, spo2: 89, onOxygen: true, rrSys: 88, hf: 134, consciousness: 'V', temp: 39.2 },
  },
  {
    id: 'P-102',
    name: 'E. Hartmann (54w)',
    roomId: 'SR-2',
    mtsColor: '#f97316', // Orange
    status: 'Akutes Koronarsyndrom – Monitoring',
    baseVitals: { af: 18, spo2: 96, onOxygen: false, rrSys: 125, hf: 88, consciousness: 'A', temp: 36.8 },
    deteriorateAtMinute: 12,
    deterioratedVitals: { af: 25, spo2: 91, onOxygen: true, rrSys: 94, hf: 126, consciousness: 'A', temp: 36.7 },
  },
  {
    id: 'P-103',
    name: 'K. Neumann (41w)',
    roomId: 'RAD-1',
    mtsColor: '#eab308', // Gelb
    status: 'Schädel-CT läuft (Sturz)',
    baseVitals: { af: 17, spo2: 97, onOxygen: false, rrSys: 118, hf: 84, consciousness: 'A', temp: 36.6 },
  },
  {
    id: 'P-104',
    name: 'J. Krüger (61m)',
    roomId: 'ANM-1',
    mtsColor: '#eab308',
    status: 'MTS-Ersteinschätzung läuft',
    baseVitals: { af: 19, spo2: 95, onOxygen: false, rrSys: 138, hf: 92, consciousness: 'A', temp: 37.4 },
  },
  {
    id: 'P-105',
    name: 'L. Bergmann (72m)',
    roomId: 'UZ-1',
    mtsColor: '#eab308',
    status: 'Synkope – Telemetrie aktiv',
    baseVitals: { af: 16, spo2: 95, onOxygen: false, rrSys: 112, hf: 78, consciousness: 'A', temp: 36.6 },
    sensorDropoutWindow: [8, 22],
  },
  {
    id: 'P-106',
    name: 'A. Vogel (49w)',
    roomId: 'UZ-2',
    mtsColor: '#eab308',
    status: 'Unkl. Abdomen – Labor abgenommen',
    baseVitals: { af: 20, spo2: 96, onOxygen: false, rrSys: 114, hf: 102, consciousness: 'A', temp: 38.4 },
  },
  {
    id: 'P-107',
    name: 'H. Schäfer (79m)',
    roomId: 'UZ-4',
    mtsColor: '#f97316',
    status: 'COPD-Exazerbation – O₂-Therapie',
    baseVitals: { af: 23, spo2: 92, onOxygen: true, rrSys: 132, hf: 98, consciousness: 'A', temp: 37.5 },
  },
  {
    id: 'P-108',
    name: 'S. Hoffmann (35w)',
    roomId: 'UZ-6',
    mtsColor: '#3b82f6', // Blau
    status: 'Arztbrief / Entlassung vorbereitet',
    baseVitals: { af: 15, spo2: 98, onOxygen: false, rrSys: 118, hf: 68, consciousness: 'A', temp: 36.9 },
  },
  {
    id: 'P-109',
    name: 'T. Richter (29m)',
    roomId: 'WV-1',
    mtsColor: '#22c55e', // Grün
    status: 'Platzwunde Stirn – Nahtversorgung',
    baseVitals: { af: 14, spo2: 99, onOxygen: false, rrSys: 122, hf: 74, consciousness: 'A', temp: 36.7 },
  },
  {
    id: 'P-110',
    name: 'M. Lindner (22w)',
    roomId: 'WV-3',
    mtsColor: '#22c55e',
    status: 'Schnittverletzung Hand – Verband',
    baseVitals: { af: 15, spo2: 99, onOxygen: false, rrSys: 116, hf: 76, consciousness: 'A', temp: 36.6 },
  },
  // 4 Patienten im Wartezimmer (6 Plätze noch frei)
  {
    id: 'P-111',
    name: 'B. Lehmann (31m)',
    roomId: 'WZ-1',
    mtsColor: '#22c55e', // Grün
    status: 'Wartet auf UZ (Rückenschmerzen)',
    baseVitals: { af: 15, spo2: 98, onOxygen: false, rrSys: 126, hf: 76, consciousness: 'A', temp: 36.8 },
  },
  {
    id: 'P-112',
    name: 'C. Franke (58w)',
    roomId: 'WZ-2',
    mtsColor: '#eab308', // Gelb
    status: 'Wartet auf Laborergebnis',
    baseVitals: { af: 18, spo2: 96, onOxygen: false, rrSys: 134, hf: 86, consciousness: 'A', temp: 37.6 },
  },
  {
    id: 'P-113',
    name: 'D. Zimmermann (19m)',
    roomId: 'WZ-3',
    mtsColor: '#22c55e', // Grün
    status: 'Wartet auf WV (Schnitt Finger)',
    baseVitals: { af: 14, spo2: 99, onOxygen: false, rrSys: 118, hf: 70, consciousness: 'A', temp: 36.5 },
  },
  {
    id: 'P-114',
    name: 'R. König (66w)',
    roomId: 'WZ-4',
    mtsColor: '#3b82f6', // Blau
    status: 'Wartet auf Rezept / Abklärung',
    baseVitals: { af: 16, spo2: 97, onOxygen: false, rrSys: 128, hf: 74, consciousness: 'A', temp: 36.7 },
  },
];

// Berechnet Vitalwerte zum Zeitpunkt simMinutes
export function getSimulatedVitals(patient, simMinutes) {
  let current = { ...patient.baseVitals };

  if (patient.deteriorateAtMinute != null && simMinutes >= patient.deteriorateAtMinute) {
    current = { ...patient.deterioratedVitals };
  }

  const jitter = Math.round(Math.sin(simMinutes * 0.7 + patient.id.charCodeAt(4)) * 2);
  if (current.hf != null) current.hf = Math.max(35, current.hf + jitter);
  if (current.rrSys != null) current.rrSys = Math.max(70, current.rrSys + jitter);

  if (
    patient.sensorDropoutWindow &&
    simMinutes >= patient.sensorDropoutWindow[0] &&
    simMinutes <= patient.sensorDropoutWindow[1]
  ) {
    current.spo2 = null;
    current.hf = null;
  }

  return current;
}
