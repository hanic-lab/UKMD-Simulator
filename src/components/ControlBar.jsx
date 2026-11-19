import React from 'react';

export default function ControlBar({
  simMinutes,
  isRunning,
  onToggleRun,
  speed,
  onChangeSpeed,
  onReset,
  scale,
  onZoomStep,
}) {
  // Startzeit 08:00 Uhr + simMinutes
  const totalMins = 8 * 60 + Math.floor(simMinutes);
  const hours = String(Math.floor(totalMins / 60) % 24).padStart(2, '0');
  const mins = String(totalMins % 60).padStart(2, '0');

  const btnStyle = (active = false) => ({
    padding: '6px 12px',
    borderRadius: 6,
    border: '1px solid #475569',
    background: active ? '#38bdf8' : '#0f172a',
    color: active ? '#0f172a' : '#f8fafc',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontSize: 13,
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 16,
        left: 16,
        right: 16,
        zIndex: 20,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 12,
        background: 'rgba(30, 41, 59, 0.95)',
        padding: '10px 16px',
        borderRadius: 10,
        border: '1px solid #334155',
        backdropFilter: 'blur(6px)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <span style={{ fontWeight: 700, color: '#38bdf8', fontSize: 15 }}>
          UKMD ZNA-Simulator
        </span>
        <span
          style={{
            background: '#0f172a',
            padding: '5px 10px',
            borderRadius: 6,
            fontFamily: 'monospace',
            fontSize: 15,
            border: '1px solid #334155',
          }}
        >
          🕒 {hours}:{mins} Uhr (T+{Math.floor(simMinutes)} min)
        </span>
      </div>

      {/* Zeitsteuerung */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={onToggleRun} style={btnStyle(isRunning)}>
          {isRunning ? '⏸ Pause' : '▶ Start'}
        </button>
        {[1, 5, 20].map((s) => (
          <button key={s} onClick={() => onChangeSpeed(s)} style={btnStyle(speed === s)}>
            {s}x
          </button>
        ))}
        <button onClick={onReset} style={btnStyle(false)} title="Simulation zurücksetzen">
          ↺ Reset
        </button>
      </div>

      {/* Zoom-Steuerung */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 13, color: '#94a3b8' }}>
          Zoom: <strong>{Math.round(scale * 100)}%</strong>
        </span>
        <button onClick={() => onZoomStep(-0.25)} style={btnStyle(false)}>−</button>
        <button onClick={() => onZoomStep(0.25)} style={btnStyle(false)}>+</button>
      </div>
    </div>
  );
}
