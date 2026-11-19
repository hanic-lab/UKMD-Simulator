import React from 'react';

export default function PatientDetailPanel({ patient, onClose }) {
  if (!patient) return null;

  const { vitals, news2 } = patient;
  const badgeColor =
    news2.alertLevel === 'critical'
      ? '#ef4444'
      : news2.alertLevel === 'warning'
      ? '#f59e0b'
      : '#22c55e';

  return (
    <div
      style={{
        position: 'absolute',
        top: 78,
        right: 16,
        width: 320,
        zIndex: 20,
        background: 'rgba(30, 41, 59, 0.97)',
        border: '1px solid #475569',
        borderRadius: 10,
        padding: 18,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
        <div>
          <h3 style={{ fontSize: 16, marginBottom: 4 }}>{patient.name}</h3>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>
            {patient.id} • {patient.roomName}
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#94a3b8',
            fontSize: 18,
            cursor: 'pointer',
          }}
        >
          ✕
        </button>
      </div>

      <div
        style={{
          marginTop: 12,
          padding: '8px 10px',
          borderRadius: 6,
          background: '#0f172a',
          borderLeft: `4px solid ${badgeColor}`,
          fontSize: 12,
        }}
      >
        <strong>NEWS2-Gesamtscore: {news2.totalScore}</strong>
        <div style={{ color: '#cbd5e1', marginTop: 2 }}>{news2.alertLabel}</div>
      </div>

      {news2.missingParams.length > 0 && (
        <div
          style={{
            marginTop: 10,
            padding: '8px 10px',
            borderRadius: 6,
            background: 'rgba(56, 189, 248, 0.15)',
            border: '1px dashed #38bdf8',
            fontSize: 12,
            color: '#bae6fd',
          }}
        >
          ⚠️ <strong>Datenlücke:</strong> Kein Signal für {news2.missingParams.join(', ')} (Score ggf. unterschätzt).
        </div>
      )}

      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
        <Row label="Herzfrequenz" value={vitals.hf != null ? `${vitals.hf} /min` : 'KEIN SIGNAL'} pts={news2.breakdown.hf} />
        <Row label="SpO₂" value={vitals.spo2 != null ? `${vitals.spo2} %` : 'KEIN SIGNAL'} pts={news2.breakdown.spo2} />
        <Row label="O₂-Gabe" value={vitals.onOxygen ? 'Ja (O₂)' : 'Raumluft'} pts={news2.breakdown.o2} />
        <Row label="RR systolisch" value={vitals.rrSys != null ? `${vitals.rrSys} mmHg` : 'KEIN SIGNAL'} pts={news2.breakdown.rrSys} />
        <Row label="Atemfrequenz" value={vitals.af != null ? `${vitals.af} /min` : 'KEIN SIGNAL'} pts={news2.breakdown.af} />
        <Row label="Temperatur" value={vitals.temp != null ? `${vitals.temp} °C` : 'KEIN SIGNAL'} pts={news2.breakdown.temp} />
        <Row label="Bewusstsein (ACVPU)" value={vitals.consciousness} pts={news2.breakdown.consciousness} />
      </div>
    </div>
  );
}

function Row({ label, value, pts }) {
  const isMissing = value === 'KEIN SIGNAL';
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '4px 0',
        borderBottom: '1px solid #334155',
      }}
    >
      <span style={{ color: '#94a3b8' }}>{label}</span>
      <span>
        <strong style={{ color: isMissing ? '#38bdf8' : '#f8fafc' }}>{value}</strong>
        {pts != null && (
          <span style={{ marginLeft: 6, fontSize: 11, color: pts >= 2 ? '#f87171' : '#64748b' }}>
            (+{pts})
          </span>
        )}
      </span>
    </div>
  );
}
