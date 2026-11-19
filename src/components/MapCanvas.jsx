import React from 'react';
import { Stage, Layer, Rect, Text, Circle, Group } from 'react-konva';

export default function MapCanvas({ stations, rooms, patients, scale, onWheelZoom, onSelectPatient }) {
  return (
    <Stage
      width={window.innerWidth}
      height={window.innerHeight}
      scaleX={scale}
      scaleY={scale}
      draggable
      onWheel={onWheelZoom}
    >
      <Layer>
        {/* EBENE 1: Funktionsbereiche / Stationen (immer sichtbar) */}
        {stations.map((st) => {
          const stRooms = rooms.filter((r) => r.stationId === st.id);
          const stPatients = patients.filter((p) => stRooms.some((r) => r.id === p.roomId));
          const critCount = stPatients.filter((p) => p.news2.alertLevel === 'critical').length;

          return (
            <Group key={st.id} x={st.x} y={st.y}>
              <Rect
                width={st.width}
                height={st.height}
                fill="#131c31"
                stroke={st.color}
                strokeWidth={2}
                cornerRadius={12}
              />
              <Text
                x={14}
                y={12}
                text={`${st.name}  (${stPatients.length}/${stRooms.length} belegt${critCount > 0 ? ` • ${critCount} Kritisch` : ''})`}
                fill={st.color}
                fontSize={12.5}
                fontStyle="bold"
              />
            </Group>
          );
        })}

        {/* EBENE 2–4: Alle 15 Einzelräume (ab Zoom 0.65) */}
        {scale >= 0.65 &&
          rooms.map((room) => {
            const p = patients.find((pat) => pat.roomId === room.id);

            // Fall A: Freier Raum
            if (!p) {
              return (
                <Group key={room.id} x={room.x} y={room.y}>
                  <Rect
                    width={room.width}
                    height={room.height}
                    fill="#0f172a"
                    stroke="#334155"
                    strokeWidth={1.5}
                    cornerRadius={8}
                  />
                  <Text x={10} y={8} text={room.name} fill="#64748b" fontSize={11} fontStyle="bold" />
                  <Text x={10} y={room.height / 2 - 4} text="Frei / Aufnahmebereit" fill="#475569" fontSize={11} />
                </Group>
              );
            }

            // Fall B: Belegter Raum
            const hasMissing = p.news2.missingParams.length > 0;
            const strokeColor =
              p.news2.alertLevel === 'critical'
                ? '#ef4444'
                : p.news2.alertLevel === 'warning'
                ? '#f59e0b'
                : hasMissing
                ? '#38bdf8'
                : '#475569';

            return (
              <Group
                key={room.id}
                x={room.x}
                y={room.y}
                onClick={() => onSelectPatient(p.id)}
                onTap={() => onSelectPatient(p.id)}
              >
                <Rect
                  width={room.width}
                  height={room.height}
                  fill="#1e293b"
                  stroke={strokeColor}
                  strokeWidth={p.news2.alertLevel !== 'normal' ? 3 : 1.5}
                  dash={hasMissing ? [6, 4] : undefined}
                  cornerRadius={8}
                />

                {/* Raumname */}
                <Text x={10} y={8} text={room.name} fill="#94a3b8" fontSize={11} />

                {/* Triage-Punkt & Patienten-ID (ab Ebene 2) */}
                <Circle x={20} y={35} radius={9} fill={p.mtsColor} />
                <Text x={36} y={29} text={p.id} fill="#f8fafc" fontSize={12.5} fontStyle="bold" />

                {/* NEWS2-Badge oben rechts */}
                <Rect
                  x={room.width - 58}
                  y={22}
                  width={48}
                  height={19}
                  fill={
                    p.news2.alertLevel === 'critical'
                      ? '#ef4444'
                      : p.news2.alertLevel === 'warning'
                      ? '#f59e0b'
                      : '#334155'
                  }
                  cornerRadius={4}
                />
                <Text
                  x={room.width - 53}
                  y={26}
                  text={`N2:${p.news2.totalScore}${hasMissing ? '?' : ''}`}
                  fill="#ffffff"
                  fontSize={10.5}
                  fontStyle="bold"
                />

                {/* EBENE 3: Behandlungsstatus (Zoom 1.0 bis 1.3) */}
                {scale >= 1.0 && scale < 1.3 && (
                  <Text
                    x={10}
                    y={55}
                    width={room.width - 20}
                    text={p.status}
                    fill="#cbd5e1"
                    fontSize={11}
                  />
                )}

                {/* EBENE 4: Live-Vitalwerte direkt im Zimmer (ab Zoom 1.3) */}
                {scale >= 1.3 && (
                  <>
                    <Text
                      x={10}
                      y={53}
                      text={`HF: ${p.vitals.hf != null ? p.vitals.hf + ' /min' : '---'}  |  SpO₂: ${p.vitals.spo2 != null ? p.vitals.spo2 + '%' : '---'}`}
                      fill={hasMissing ? '#38bdf8' : '#e2e8f0'}
                      fontSize={10.5}
                    />
                    <Text
                      x={10}
                      y={70}
                      text={`RR: ${p.vitals.rrSys ?? '---'} mmHg  |  AF: ${p.vitals.af ?? '---'}/min`}
                      fill="#cbd5e1"
                      fontSize={10.5}
                    />
                    <Text
                      x={10}
                      y={88}
                      width={room.width - 20}
                      text={hasMissing ? '⚠ Sensor-Signal fehlt!' : p.status}
                      fill={hasMissing ? '#38bdf8' : '#94a3b8'}
                      fontSize={10}
                      fontStyle={hasMissing ? 'bold' : 'normal'}
                    />
                  </>
                )}
              </Group>
            );
          })}
      </Layer>
    </Stage>
  );
}
