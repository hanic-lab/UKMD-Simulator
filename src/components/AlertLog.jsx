import React from 'react';

export default function AlertLog({ alerts, onSelectPatient }) {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 16,
        left: 16,
        width: 370,
        maxHeight: 220,
        overflowY: 'auto',
        zIndex: 20,
        background: 'rgba(30, 41, 59, 0.95)',
        border: '1px solid #334155',
        borderRadius: 10,
        padding: 12,
      }}
    >
      <div style={{ fontSize: 13, fontWeight: 'bold', marginBottom: 8, color: '#cbd5e1' }}>
        🚨 Aktive klinische Warnungen & Sensor-Status ({alerts.length})
      </div>

      {alerts.length === 0 ? (
        <div style={{ fontSize: 12, color: '#64748b' }}>Keine aktiven NEWS2-Alarme.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {alerts.map((a) => {
            const bg =
              a.type === 'critical'
                ? 'rgba(239, 68, 68, 0.2)'
                : a.type === 'warning'
                ? 'rgba(245, 158, 11, 0.2)'
                : 'rgba(56, 189, 248, 0.15)';
            const border =
              a.type === 'critical' ? '#ef4444' : a.type === 'warning' ? '#f59e0b' : '#38bdf8';

            return (
              <div
                key={a.id}
                onClick={() => onSelectPatient(a.patientId)}
                style={{
                  background: bg,
                  borderLeft: `4px solid ${border}`,
                  padding: '6px 10px',
                  borderRadius: 6,
                  cursor: 'pointer',
                  fontSize: 12,
                }}
              >
                <div style={{ fontWeight: 'bold', color: '#f8fafc' }}>
                  {a.patientName} ({a.roomName})
                </div>
                <div style={{ color: '#cbd5e1', marginTop: 2 }}>{a.message}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
