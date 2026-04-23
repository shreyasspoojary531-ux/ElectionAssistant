import { useState, useCallback, useMemo } from 'react';
import { validateStorageValue } from '../utils/security';

const STORAGE_KEY = 'election-step-progress';

export const TRACKED_STEP_IDS = ['registration', 'verification', 'voting-day', 'counting-results'];

export const STEP_LABELS = {
  registration: 'Registration',
  verification: 'Verification',
  'voting-day': 'Voting Day',
  'counting-results': 'Counting & Results',
};

function buildEmpty() {
  return TRACKED_STEP_IDS.reduce(
    (acc, id) => ({ ...acc, [id]: { opened: false, completed: false } }),
    {}
  );
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Merging ensures all keys exist
      const validated = validateStorageValue(parsed, 'object', buildEmpty());
      return { ...buildEmpty(), ...validated };
    }
  } catch {
    // ignore parse errors
  }
  return buildEmpty();
}

function persist(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

export function useProgress() {
  const [progress, setProgress] = useState(loadFromStorage);

  const markOpened = useCallback((stepId) => {
    if (!TRACKED_STEP_IDS.includes(stepId)) return;
    setProgress((prev) => {
      if (prev[stepId]?.opened) return prev; // already marked, no state update
      const next = { ...prev, [stepId]: { ...prev[stepId], opened: true } };
      persist(next);
      return next;
    });
  }, []);

  const markCompleted = useCallback((stepId) => {
    if (!TRACKED_STEP_IDS.includes(stepId)) return;
    setProgress((prev) => {
      const next = {
        ...prev,
        [stepId]: { ...prev[stepId], opened: true, completed: true },
      };
      persist(next);
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    const empty = buildEmpty();
    persist(empty);
    setProgress(empty);
  }, []);

  // Derived values memoized for performance
  const completedCount = useMemo(() => 
    TRACKED_STEP_IDS.filter((id) => progress[id]?.completed).length,
    [progress]
  );

  const openedCount = useMemo(() => 
    TRACKED_STEP_IDS.filter((id) => progress[id]?.opened).length,
    [progress]
  );

  const totalSteps = TRACKED_STEP_IDS.length;
  
  const percentage = useMemo(() => 
    Math.round((completedCount / totalSteps) * 100),
    [completedCount, totalSteps]
  );

  const nextStepId = useMemo(() => 
    TRACKED_STEP_IDS.find((id) => !progress[id]?.completed) ?? null,
    [progress]
  );

  const nextStepLabel = useMemo(() => 
    nextStepId ? STEP_LABELS[nextStepId] : null,
    [nextStepId]
  );

  const allDone = useMemo(() => 
    completedCount === totalSteps,
    [completedCount, totalSteps]
  );

  return {
    progress,
    completedCount,
    openedCount,
    totalSteps,
    percentage,
    nextStepId,
    nextStepLabel,
    allDone,
    markOpened,
    markCompleted,
    resetProgress,
  };
}
