import React, { useState } from 'react';
import { bodyBuildingZones } from '../Data/Data';
import './styles/bodybuilding.css';

const BodyBuilding = ({ onStartAdvisor }) => {
  const [selectedId, setSelectedId] = useState(bodyBuildingZones[0].id);
  const activeZone =
    bodyBuildingZones.find((zone) => zone.id === selectedId) || bodyBuildingZones[0];

  return (
    <section className="bodybuilding reveal" id="BodyBuilding">
      <div className="section-header">
        <span className="section-kicker">BODY BUILDING BLUEPRINT</span>
        <h2 className="section-title">How To Build Every Muscle Group</h2>
        <p className="section-subtitle">
          Select a body zone below to inspect the exact exercises, weekly volume, and trainer form
          cues used at IronFit Elite.
        </p>
      </div>

      <div className="bb-layout">
        <div className="bb-anatomy-panel">
          <div className="bb-svg-wrap" aria-label="Interactive muscle group selector">
            <svg viewBox="0 0 220 340" className="bb-figure" role="img" aria-label="Body muscle map">
              {/* Head & Neck */}
              <circle cx="110" cy="34" r="20" className="bb-base-part" />
              <rect x="100" y="54" width="20" height="14" rx="6" className="bb-base-part" />

              {/* Shoulders & Traps */}
              <g
                className={`bb-zone ${selectedId === 'shoulders-core' ? 'active' : ''}`}
                onClick={() => setSelectedId('shoulders-core')}
              >
                <path d="M56 76 Q110 58 164 76 L176 100 L152 106 L146 86 L74 86 L68 106 L44 100 Z" />
                <title>Shoulders &amp; Core</title>
              </g>

              {/* Chest */}
              <g
                className={`bb-zone ${selectedId === 'chest-triceps' ? 'active' : ''}`}
                onClick={() => setSelectedId('chest-triceps')}
              >
                <rect x="74" y="88" width="34" height="38" rx="8" />
                <rect x="112" y="88" width="34" height="38" rx="8" />
                {/* Triceps outer arms */}
                <rect x="44" y="104" width="22" height="58" rx="10" />
                <rect x="154" y="104" width="22" height="58" rx="10" />
                <title>Chest &amp; Triceps</title>
              </g>

              {/* Back & Biceps (Side/Lat Wings & Forearm/Bicep highlights) */}
              <g
                className={`bb-zone ${selectedId === 'back-biceps' ? 'active' : ''}`}
                onClick={() => setSelectedId('back-biceps')}
              >
                <polygon points="68,128 76,128 80,174 64,162" />
                <polygon points="152,128 144,128 140,174 156,162" />
                <rect x="38" y="164" width="20" height="44" rx="9" />
                <rect x="162" y="164" width="20" height="44" rx="9" />
                <title>Back &amp; Biceps</title>
              </g>

              {/* Core / Abs */}
              <g
                className={`bb-zone ${selectedId === 'shoulders-core' ? 'active' : ''}`}
                onClick={() => setSelectedId('shoulders-core')}
              >
                <rect x="82" y="130" width="26" height="18" rx="5" />
                <rect x="112" y="130" width="26" height="18" rx="5" />
                <rect x="82" y="152" width="26" height="18" rx="5" />
                <rect x="112" y="152" width="26" height="18" rx="5" />
                <rect x="84" y="174" width="52" height="16" rx="6" />
                <title>Shoulders &amp; Core</title>
              </g>

              {/* Legs & Glutes */}
              <g
                className={`bb-zone ${selectedId === 'legs-glutes' ? 'active' : ''}`}
                onClick={() => setSelectedId('legs-glutes')}
              >
                <rect x="74" y="198" width="32" height="72" rx="12" />
                <rect x="114" y="198" width="32" height="72" rx="12" />
                <rect x="78" y="276" width="24" height="50" rx="10" />
                <rect x="118" y="276" width="24" height="50" rx="10" />
                <title>Legs &amp; Glutes</title>
              </g>
            </svg>
          </div>

          <div className="bb-zone-tabs" role="tablist" aria-label="Muscle groups">
            {bodyBuildingZones.map((zone) => (
              <button
                key={zone.id}
                type="button"
                role="tab"
                aria-selected={zone.id === selectedId}
                className={`bb-zone-btn ${zone.id === selectedId ? 'active' : ''}`}
                onClick={() => setSelectedId(zone.id)}
              >
                <span>{zone.label}</span>
                <small>{zone.splitDay}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="bb-detail-panel">
          <div className="bb-detail-top">
            <div>
              <span className="bb-split-badge">{activeZone.splitDay}</span>
              <h3>{activeZone.label}</h3>
              <p>{activeZone.focusSummary}</p>
            </div>
            <div className="bb-volume-box">
              <span>Recommended Volume</span>
              <strong>{activeZone.weeklySets}</strong>
            </div>
          </div>

          <div className="bb-muscles-list">
            {activeZone.targetMuscles.map((muscle) => (
              <span key={muscle} className="bb-muscle-chip">
                {muscle}
              </span>
            ))}
          </div>

          <div className="bb-exercises-grid">
            {activeZone.exercises.map((exercise, index) => (
              <article key={exercise.name} className="bb-exercise-card">
                <div className="bb-ex-head">
                  <span className="bb-ex-num">0{index + 1}</span>
                  <div>
                    <h4>{exercise.name}</h4>
                    <div className="bb-ex-meta">
                      <span>{exercise.setsReps}</span>
                      <span>{exercise.rest}</span>
                    </div>
                  </div>
                </div>
                <p className="bb-ex-cue">Form Cue: {exercise.cue}</p>
              </article>
            ))}
          </div>

          <div className="bb-cta-row">
            <p>Want a full weekly plan based on your height, weight, and goal?</p>
            <button type="button" className="bb-cta-btn" onClick={onStartAdvisor}>
              Get Personalized Steps
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BodyBuilding;
