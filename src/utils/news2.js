export function calculateNEWS2(vitals) {
  const missingParams = [];
  const breakdown = {};

  // 1. Atemfrequenz (AF /min)
  if (vitals.af == null) {
    missingParams.push('Atemfrequenz');
    breakdown.af = null;
  } else if (vitals.af <= 8) breakdown.af = 3;
  else if (vitals.af <= 11) breakdown.af = 1;
  else if (vitals.af <= 20) breakdown.af = 0;
  else if (vitals.af <= 24) breakdown.af = 2;
  else breakdown.af = 3;

  // 2. SpO2 Skala 1 (%)
  if (vitals.spo2 == null) {
    missingParams.push('SpO₂');
    breakdown.spo2 = null;
  } else if (vitals.spo2 <= 91) breakdown.spo2 = 3;
  else if (vitals.spo2 <= 93) breakdown.spo2 = 2;
  else if (vitals.spo2 <= 95) breakdown.spo2 = 1;
  else breakdown.spo2 = 0;

  // 3. Sauerstoffgabe (Air = 0, O2 = 2)
  breakdown.o2 = vitals.onOxygen ? 2 : 0;

  // 4. Systolischer Blutdruck (RR sys, mmHg)
  if (vitals.rrSys == null) {
    missingParams.push('RR syst.');
    breakdown.rrSys = null;
  } else if (vitals.rrSys <= 90) breakdown.rrSys = 3;
  else if (vitals.rrSys <= 100) breakdown.rrSys = 2;
  else if (vitals.rrSys <= 110) breakdown.rrSys = 1;
  else if (vitals.rrSys <= 219) breakdown.rrSys = 0;
  else breakdown.rrSys = 3;

  // 5. Herzfrequenz (HF /min)
  if (vitals.hf == null) {
    missingParams.push('Herzfrequenz');
    breakdown.hf = null;
  } else if (vitals.hf <= 40) breakdown.hf = 3;
  else if (vitals.hf <= 50) breakdown.hf = 1;
  else if (vitals.hf <= 90) breakdown.hf = 0;
  else if (vitals.hf <= 110) breakdown.hf = 1;
  else if (vitals.hf <= 130) breakdown.hf = 2;
  else breakdown.hf = 3;

  // 6. Bewusstsein (ACVPU: 'A' = 0, sonst 3)
  if (!vitals.consciousness) {
    missingParams.push('Bewusstsein');
    breakdown.consciousness = null;
  } else {
    breakdown.consciousness = vitals.consciousness === 'A' ? 0 : 3;
  }

  // 7. Körpertemperatur (°C)
  if (vitals.temp == null) {
    missingParams.push('Temperatur');
    breakdown.temp = null;
  } else if (vitals.temp <= 35.0) breakdown.temp = 3;
  else if (vitals.temp <= 36.0) breakdown.temp = 1;
  else if (vitals.temp <= 38.0) breakdown.temp = 0;
  else if (vitals.temp <= 39.0) breakdown.temp = 1;
  else breakdown.temp = 2;

  const validScores = Object.values(breakdown).filter((v) => typeof v === 'number');
  const totalScore = validScores.reduce((sum, val) => sum + val, 0);
  const maxSingleScore = validScores.length > 0 ? Math.max(...validScores) : 0;

  // Klinische Risikoeinstufung nach NEWS2-Standard
  let alertLevel = 'normal'; // 'normal' | 'warning' | 'critical'
  let alertLabel = 'Stabil (Niedriges Risiko)';

  if (totalScore >= 7) {
    alertLevel = 'critical';
    alertLabel = 'KRITISCH (NEWS2 ≥ 7 – Sofortige Notfallintervention)';
  } else if (totalScore >= 5) {
    alertLevel = 'warning';
    alertLabel = 'WARNUNG (NEWS2 5–6 – Dringende ärztliche Prüfung)';
  } else if (maxSingleScore === 3) {
    alertLevel = 'warning';
    alertLabel = 'WARNUNG (Einzelparameter = 3)';
  }

  return {
    totalScore,
    maxSingleScore,
    alertLevel,
    alertLabel,
    missingParams,
    breakdown,
  };
}
