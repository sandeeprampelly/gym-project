import React, { useMemo, useState } from 'react';
import { updateFitnessProfile } from '../api';
import { goalMeta } from '../Data/Data';
import './styles/advisor.css';

const DEFAULT_PROFILE = {
  goal: 'muscle',
  experience: 'beginner',
  daysPerWeek: 4,
  weightKg: 70,
  heightCm: 175,
  age: 24,
  completedSteps: [],
};

function buildSuggestedSteps(profile) {
  const meta = goalMeta[profile.goal] || goalMeta.muscle;
  const weight = Math.max(35, Number(profile.weightKg) || 70);
  const height = Math.max(120, Number(profile.heightCm) || 175);
  const age = Math.max(14, Number(profile.age) || 24);
  const days = Math.min(6, Math.max(2, Number(profile.daysPerWeek) || 4));

  const activityMultiplier = days >= 5 ? 1.58 : days === 4 ? 1.48 : 1.36;
  const bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  const maintenanceCalories = Math.round(bmr * activityMultiplier);
  const targetCalories = Math.max(1400, maintenanceCalories + meta.calorieOffset);
  const proteinGrams = Math.round(weight * meta.proteinPerKg);
  const waterLiters = (weight * 0.038).toFixed(1);
  const heightMeters = height / 100;
  const bmi = (weight / (heightMeters * heightMeters)).toFixed(1);

  const repRange =
    profile.experience === 'beginner'
      ? '3 sets × 10–12 controlled reps (focus on form first)'
      : profile.experience === 'intermediate'
        ? '4 sets × 6–10 reps on compounds, 3 × 12–15 on isolations'
        : '4–5 sets × 5–8 heavy strength reps + 3 drop/intensity sets';

  const steps = [
    {
      id: 'step-nutrition',
      title: 'Step 1: Lock In Daily Calories & Protein',
      action: `Target ~${targetCalories} kcal/day and ${proteinGrams}g protein/day across 3–4 meals.`,
      advice: `At ${weight} kg for "${meta.label}", eat ${proteinGrams}g protein from eggs, chicken, paneer, whey, fish, or lentils so muscle repairs and grows.`,
    },
    {
      id: 'step-split',
      title: `Step 2: Follow Your ${days}-Day Training Split`,
      action: `Train ${days} days/week using "${meta.splitName}" (${repRange}).`,
      advice:
        days <= 3
          ? 'Use Full-Body sessions (Mon/Wed/Fri) hitting Squat, Press, Row, and Hinge each workout.'
          : 'Alternate Push, Pull, and Legs days so each muscle gets 48 hours to recover before its next heavy session.',
    },
    {
      id: 'step-overload',
      title: 'Step 3: Apply Progressive Overload Every Week',
      action: 'Log every set and add +1 rep or +2.5 kg once you hit the top of your rep range.',
      advice:
        'Muscles only grow when challenged slightly beyond last week. Keep 1–2 reps in reserve (RIR) with clean technique.',
    },
    {
      id: 'step-recovery',
      title: 'Step 4: Hydration, Cardio & Deep Recovery',
      action: `Drink ${waterLiters}L water daily, sleep 7.5–9 hours, and follow your conditioning guide.`,
      advice: `${meta.cardioTip} Muscle tissue is built during sleep, not just during your gym hour.`,
    },
    {
      id: 'step-checkin',
      title: 'Step 5: Track Weekly Check-Ins & Form',
      action: 'Weigh yourself 3 mornings/week (use weekly average) and review lifting form bi-weekly.',
      advice:
        'Take waist/arm measurements every 14 days. If progress stalls for 2 full weeks, adjust daily calories by ±150 kcal.',
    },
  ];

  return {
    metrics: {
      bmi,
      maintenanceCalories,
      targetCalories,
      proteinGrams,
      waterLiters,
      splitName: meta.splitName,
    },
    steps,
  };
}

const FitnessAdvisor = ({ user, onUserUpdated, onOpenAuth }) => {
  const [profile, setProfile] = useState(() =>
    user?.fitnessProfile ? { ...DEFAULT_PROFILE, ...user.fitnessProfile } : DEFAULT_PROFILE
  );
  const [saveState, setSaveState] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const { metrics, steps } = useMemo(() => buildSuggestedSteps(profile), [profile]);

  const handleFieldChange = (field, value) => {
    setSaveState(null);
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleStepDone = (stepId) => {
    setSaveState(null);
    setProfile((prev) => {
      const current = Array.isArray(prev.completedSteps) ? prev.completedSteps : [];
      const exists = current.includes(stepId);
      return {
        ...prev,
        completedSteps: exists ? current.filter((id) => id !== stepId) : [...current, stepId],
      };
    });
  };

  const handleSaveToAccount = async () => {
    if (!user) {
      onOpenAuth('register');
      return;
    }

    setIsSaving(true);
    setSaveState(null);
    try {
      const result = await updateFitnessProfile(profile);
      onUserUpdated?.(result.user);
      setSaveState({ type: 'success', message: 'Your personalized plan and checklist are saved!' });
    } catch (error) {
      setSaveState({
        type: 'error',
        message: error instanceof Error ? error.message : 'Could not save your plan.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const completedCount = (profile.completedSteps || []).filter((id) =>
    steps.some((step) => step.id === id)
  ).length;

  return (
    <section className="advisor reveal" id="Advisor">
      <div className="section-header">
        <span className="section-kicker">PERSONAL COACH ADVISOR</span>
        <h2 className="section-title">Your Suggested Body-Building Steps</h2>
        <p className="section-subtitle">
          Enter your goal and body metrics to generate step-by-step advice, calorie &amp; protein
          targets, and a trackable action checklist.
        </p>
      </div>

      <div className="advisor-grid">
        <div className="advisor-inputs-card">
          <h3>Your Fitness Profile</h3>

          <div className="advisor-field">
            <label htmlFor="adv-goal">Primary Goal</label>
            <select
              id="adv-goal"
              value={profile.goal}
              onChange={(e) => handleFieldChange('goal', e.target.value)}
            >
              <option value="muscle">Build Muscle (Clean Bulk)</option>
              <option value="fatloss">Fat Loss &amp; Definition</option>
              <option value="strength">Strength &amp; Athletic Power</option>
              <option value="recomp">Body Recomposition</option>
            </select>
          </div>

          <div className="advisor-field-row">
            <div className="advisor-field">
              <label htmlFor="adv-exp">Experience</label>
              <select
                id="adv-exp"
                value={profile.experience}
                onChange={(e) => handleFieldChange('experience', e.target.value)}
              >
                <option value="beginner">Beginner (0–1 yr)</option>
                <option value="intermediate">Intermediate (1–3 yrs)</option>
                <option value="advanced">Advanced (3+ yrs)</option>
              </select>
            </div>

            <div className="advisor-field">
              <label htmlFor="adv-days">Gym Days / Week</label>
              <select
                id="adv-days"
                value={profile.daysPerWeek}
                onChange={(e) => handleFieldChange('daysPerWeek', Number(e.target.value))}
              >
                <option value={3}>3 Days / Week</option>
                <option value={4}>4 Days / Week</option>
                <option value={5}>5 Days / Week</option>
                <option value={6}>6 Days / Week</option>
              </select>
            </div>
          </div>

          <div className="advisor-field-row three">
            <div className="advisor-field">
              <label htmlFor="adv-weight">Weight (kg)</label>
              <input
                id="adv-weight"
                type="number"
                min={35}
                max={220}
                value={profile.weightKg}
                onChange={(e) => handleFieldChange('weightKg', Number(e.target.value))}
              />
            </div>
            <div className="advisor-field">
              <label htmlFor="adv-height">Height (cm)</label>
              <input
                id="adv-height"
                type="number"
                min={120}
                max={230}
                value={profile.heightCm}
                onChange={(e) => handleFieldChange('heightCm', Number(e.target.value))}
              />
            </div>
            <div className="advisor-field">
              <label htmlFor="adv-age">Age</label>
              <input
                id="adv-age"
                type="number"
                min={14}
                max={85}
                value={profile.age}
                onChange={(e) => handleFieldChange('age', Number(e.target.value))}
              />
            </div>
          </div>

          <div className="advisor-metrics-grid">
            <div className="metric-box">
              <span>Daily Calories</span>
              <strong>{metrics.targetCalories} kcal</strong>
            </div>
            <div className="metric-box">
              <span>Daily Protein</span>
              <strong>{metrics.proteinGrams} g</strong>
            </div>
            <div className="metric-box">
              <span>Water Target</span>
              <strong>{metrics.waterLiters} L</strong>
            </div>
            <div className="metric-box">
              <span>Est. BMI</span>
              <strong>{metrics.bmi}</strong>
            </div>
          </div>

          <button
            type="button"
            className="advisor-save-btn"
            onClick={handleSaveToAccount}
            disabled={isSaving}
          >
            {isSaving
              ? 'Saving...'
              : user
                ? 'Save Plan & Progress to Account'
                : 'Register / Login to Save Plan'}
          </button>

          {saveState && (
            <p className={`form-status ${saveState.type}`} role="status">
              {saveState.message}
            </p>
          )}
        </div>

        <div className="advisor-steps-card">
          <div className="steps-header">
            <div>
              <h3>Recommended 5-Step Action Plan</h3>
              <p>Recommended Split: {metrics.splitName}</p>
            </div>
            <span className="steps-progress">
              {completedCount}/{steps.length} Done
            </span>
          </div>

          <ol className="steps-list">
            {steps.map((step) => {
              const isDone = (profile.completedSteps || []).includes(step.id);
              return (
                <li key={step.id} className={`step-item ${isDone ? 'done' : ''}`}>
                  <button
                    type="button"
                    className="step-check"
                    aria-pressed={isDone}
                    aria-label={`Mark ${step.title} as ${isDone ? 'incomplete' : 'complete'}`}
                    onClick={() => toggleStepDone(step.id)}
                  >
                    {isDone ? '✓' : ''}
                  </button>
                  <div className="step-body">
                    <h4>{step.title}</h4>
                    <p className="step-action">{step.action}</p>
                    <p className="step-advice">{step.advice}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default FitnessAdvisor;
