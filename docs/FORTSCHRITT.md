# Entwicklungs- & Projektdokumentation – UKMD Notaufnahme-Simulator

Dieses Dokument hält den Projektfortschritt, architektonische Entscheidungen, Tests und offene Punkte für die Seminararbeit fest.

---

## 2026-11-19 – Projekt-Setup, Konva-Prototyp & modulare Erweiterung

### Durchgeführte Arbeiten
- **Entwicklungsumgebung (WSL2 / Node.js):** Node.js LTS über `nvm` eingerichtet und fehlende Systembibliothek `libatomic1` nachinstalliert, damit Vite und React reibungslos laufen.
- **Basis-Prototyp (React + Konva.js):** Vite-React-Projekt (`ukmd-notaufnahme`) aufgesetzt und eine Top-Down-Ansicht mit Mausrad-Zoom, Verschieben (`draggable`) und Patienten-Auswahl implementiert.
- **Modulare Struktur & Kernlogik:** Den Ein-Datei-Prototyp in `src/data/ukmdData.js`, `src/utils/news2.js` sowie die Komponenten `ControlBar.jsx`, `AlertLog.jsx`, `MapCanvas.jsx` und `PatientDetailPanel.jsx` aufgeteilt.
- **Simulationsuhr & NEWS2:** Zeitsteuerung (`Start/Pause`, `1x/5x/20x`, `Reset`), automatische NEWS2-Berechnung inklusive Risikostufen (`normal`, `warning`, `critical`) und Behandlung fehlender Sensordaten (`null` / Datenlücken) ergänzt.

### Technische Entscheidungen & Begründung
- **React + Konva.js:** Kombination aus hardwarebeschleunigtem 2D-Canvas (für flüssiges Semantic Zooming über mehrere Detailstufen) und klassischem HTML-Overlay (für stabile Bedienleiste, Alert-Log und Patientenakte).
- **Behandlung fehlender Messwerte:** Fehlende Sensordaten (`null`) führen nicht zu Rechenfehlern, sondern werden als Datenlücke markiert (`KEIN SIGNAL` / gestrichelter Rahmen), damit potenzielle Unterschätzungen des NEWS2-Scores transparent bleiben.

### Offene Punkte / Nächste Schritte
- [ ] Realitätsnähere UKMD-Raumaufteilung und Übergänge zwischen Ebenen 1 bis 4 verfeinern.
- [ ] Zeitverläufe / Vitalwert-Historie im `PatientDetailPanel` ergänzen.
- [ ] Methodik, Limitationen und Validierung für den schriftlichen Teil der Seminararbeit ausformulieren.

---

## Vorlage für neue Einträge

### JJJJ-MM-TT – [Kurztitel des Arbeitspakets]

#### Durchgeführte Arbeiten
- ...

#### Entscheidungen / Erkenntnisse / Probleme
- ...

#### Nächste Schritte
- ...
