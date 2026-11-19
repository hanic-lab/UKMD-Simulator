import React, { useState, useEffect, useMemo } from 'react';
import { STATIONS, ROOMS, INITIAL_PATIENTS, getSimulatedVitals } from './data/ukmdData';
import { calculateNEWS2 } from './utils/news2';
import ControlBar from './components/ControlBar';
import AlertLog from './components/AlertLog';
import MapCanvas from './components/MapCanvas';
import PatientDetailPanel from './components/PatientDetailPanel';

export default function App() {
  const [simMinutes, setSimMinutes] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(5);
  const [scale, setScale] = useState(0.75);
  const [selectedPatientId, setSelectedPatientId] = useState(null);

  // Simulationsuhr
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setSimMinutes((prev) => prev + 0.25 * speed);
    }, 250);
    return () => clearInterval(interval);
  }, [isRunning, speed]);

  // Patienten inkl. Raumname, aktueller Vitalwerte & NEWS2 berechnen
  const enrichedPatients = useMemo(() => {
    return INITIAL_PATIENTS.map((p) => {
      const room = ROOMS.find((r) => r.id === p.roomId);
      const vitals = getSimulatedVitals(p, simMinutes);
      const news2 = calculateNEWS2(vitals);
      return {
        ...p,
        roomName: room ? room.name : p.roomId,
        vitals,
        news2,
      };
    });
  }, [simMinutes]);

  // Aktive Alarme (NEWS2-Warnungen + Datenlücken)
  const alerts = useMemo(() => {
    const list = [];
    enrichedPatients.forEach((p) => {
      if (p.news2.alertLevel !== 'normal') {
        list.push({
          id: `${p.id}-news2`,
          patientId: p.id,
          patientName: p.name,
          roomName: p.roomName,
          type: p.news2.alertLevel,
          message: p.news2.alertLabel,
        });
      }
      if (p.news2.missingParams.length > 0) {
        list.push({
          id: `${p.id}-missing`,
          patientId: p.id,
          patientName: p.name,
          roomName: p.roomName,
          type: 'sensor',
          message: `Datenlücke: ${p.news2.missingParams.join(', ')} ohne Messwert`,
        });
      }
    });
    return list;
  }, [enrichedPatients]);

  const selectedPatient = enrichedPatients.find((p) => p.id === selectedPatientId) || null;

  const handleWheelZoom = (e) => {
    e.evt.preventDefault();
    const factor = e.evt.deltaY < 0 ? 1.1 : 0.9;
    setScale((prev) => Math.min(Math.max(prev * factor, 0.5), 2.5));
  };

  const handleZoomStep = (delta) => {
    setScale((prev) => Math.min(Math.max(prev + delta, 0.5), 2.5));
  };

  const handleReset = () => {
    setIsRunning(false);
    setSimMinutes(0);
  };

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <ControlBar
        simMinutes={simMinutes}
        isRunning={isRunning}
        onToggleRun={() => setIsRunning((r) => !r)}
        speed={speed}
        onChangeSpeed={setSpeed}
        onReset={handleReset}
        scale={scale}
        onZoomStep={handleZoomStep}
      />

      <MapCanvas
        stations={STATIONS}
        rooms={ROOMS}
        patients={enrichedPatients}
        scale={scale}
        onWheelZoom={handleWheelZoom}
        onSelectPatient={setSelectedPatientId}
      />

      <AlertLog alerts={alerts} onSelectPatient={setSelectedPatientId} />

      <PatientDetailPanel
        patient={selectedPatient}
        onClose={() => setSelectedPatientId(null)}
      />
    </div>
  );
}
