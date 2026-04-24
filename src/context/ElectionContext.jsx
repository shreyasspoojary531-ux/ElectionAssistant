/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  startTransition,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  assistantQuickActions,
  commonProblems,
  findAssistantResponse,
  getProblemById,
  getScenarioById,
  getStepById,
  getStepContent,
  mainSteps,
  scenarioProfiles,
} from '../data/electionContent';
import { useProgress } from '../hooks/useProgress';
import { sanitizeInput } from '../utils/security';

const ElectionContext = createContext(null);

function getInitialTheme() {
  if (typeof window === 'undefined') {
    return 'light';
  }

  const storedTheme = window.localStorage.getItem('election-theme');

  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

const initialMessages = [
  {
    id: 'assistant-welcome',
    type: 'assistant',
    title: 'Election Assistant',
    steps: [
      'Ask a short question such as "I shifted house can I vote?"',
      'You will get a compact answer in steps.',
      'Each answer can send you to the right section of the explorer.',
    ],
    note: 'Quick actions on the right are the fastest place to begin.',
    suggestedStepId: 'verification',
  },
];

export function ElectionProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);
  const [selectedScenarioId, setSelectedScenarioId] = useState('first-time-voter');
  const [selectedStepId, setSelectedStepId] = useState('registration');
  const [guideMode, setGuideMode] = useState(false);
  const [guideIndex, setGuideIndex] = useState(0);
  const [electionDayMode, setElectionDayMode] = useState(false);
  const [activeProblemId, setActiveProblemId] = useState(commonProblems[0].id);
  const [assistantMessages, setAssistantMessages] = useState(initialMessages);
  const [floatingAssistantOpen, setFloatingAssistantOpen] = useState(false);

  // Progress tracking (localStorage-backed)
  const progressTracker = useProgress();

  const scenario = useMemo(() => getScenarioById(selectedScenarioId), [selectedScenarioId]);
  const activeStep = useMemo(() => getStepContent(selectedStepId, selectedScenarioId), [selectedStepId, selectedScenarioId]);
  const guideSteps = scenario.guideSteps;
  const activeProblem = useMemo(() => getProblemById(activeProblemId), [activeProblemId]);

  const progressSteps = useMemo(() => guideMode ? guideSteps : mainSteps.map((step) => step.id), [guideMode, guideSteps]);
  const progressIndex = useMemo(() => Math.max(progressSteps.indexOf(selectedStepId), 0), [progressSteps, selectedStepId]);
  const progressValue = useMemo(() => ((progressIndex + 1) / progressSteps.length) * 100, [progressIndex, progressSteps]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('election-theme', theme);
  }, [theme]);

  const selectScenario = useCallback((scenarioId) => {
    const nextScenario = getScenarioById(scenarioId);

    startTransition(() => {
      setSelectedScenarioId(nextScenario.id);
      setElectionDayMode(false);

      if (guideMode) {
        setGuideIndex(0);
        setSelectedStepId(nextScenario.guideSteps[0]);
        return;
      }

      setSelectedStepId(nextScenario.recommendedStep);
    });
  }, [guideMode]);

  const selectStep = useCallback((stepId) => {
    const safeStep = getStepById(stepId);

    startTransition(() => {
      // Toggle: clicking the already-open step closes it
      if (selectedStepId === safeStep.id && !guideMode) {
        setSelectedStepId(null);
        return;
      }

      setElectionDayMode(false);
      setSelectedStepId(safeStep.id);

      if (guideMode) {
        const matchedIndex = guideSteps.indexOf(safeStep.id);
        if (matchedIndex >= 0) {
          setGuideIndex(matchedIndex);
          return;
        }

        setGuideMode(false);
      }
    });
  }, [selectedStepId, guideMode, guideSteps]);

  const startGuide = useCallback(() => {
    startTransition(() => {
      setElectionDayMode(false);
      setGuideMode(true);
      setGuideIndex(0);
      setSelectedStepId(guideSteps[0]);
    });
  }, [guideSteps]);

  const stopGuide = useCallback(() => {
    setGuideMode(false);
  }, []);

  const nextGuideStep = useCallback(() => {
    if (guideIndex >= guideSteps.length - 1) {
      return;
    }

    const nextIndex = guideIndex + 1;
    setGuideIndex(nextIndex);
    setSelectedStepId(guideSteps[nextIndex]);
  }, [guideIndex, guideSteps]);

  const previousGuideStep = useCallback(() => {
    if (guideIndex <= 0) {
      return;
    }

    const previousIndex = guideIndex - 1;
    setGuideIndex(previousIndex);
    setSelectedStepId(guideSteps[previousIndex]);
  }, [guideIndex, guideSteps]);

  const enterElectionDayMode = useCallback(() => {
    startTransition(() => {
      setGuideMode(false);
      setElectionDayMode(true);
      setSelectedStepId('voting-day');
    });
  }, []);

  const exitElectionDayMode = useCallback(() => {
    setElectionDayMode(false);
  }, []);

  const selectProblem = useCallback((problemId) => {
    const problem = getProblemById(problemId);

    startTransition(() => {
      setActiveProblemId(problem.id);
      setGuideMode(false);
      setElectionDayMode(false);
      setSelectedStepId(problem.stepId);
    });
  }, []);

  const appendMessage = useCallback((message) => {
    setAssistantMessages((current) => [...current, message]);
  }, []);

  const askAssistant = useCallback((query, options = {}) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      return null;
    }

    // SECURITY: Sanitize user input before processing/storing
    const sanitizedQuery = sanitizeInput(trimmedQuery);
    const response = findAssistantResponse(sanitizedQuery);
    
    // Better ID generation for production
    const messageId = crypto?.randomUUID ? crypto.randomUUID() : `msg-${Date.now()}`;

    appendMessage({
      id: `user-${messageId}`,
      type: 'user',
      text: sanitizedQuery,
    });

    window.setTimeout(() => {
      appendMessage({
        id: `assistant-${messageId}`,
        type: 'assistant',
        title: response.title,
        steps: response.steps,
        note: response.note,
        suggestedStepId: response?.suggestedStepId,
      });
    }, 180);

    if (options.openPanel) {
      setFloatingAssistantOpen(true);
    }

    return response;
  }, [appendMessage]);

  const clearAssistantMessages = useCallback(() => {
    setAssistantMessages(initialMessages);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleFloatingAssistant = useCallback(() => {
    setFloatingAssistantOpen((isOpen) => !isOpen);
  }, []);

  const getNodeHighlightState = useCallback((nodeId) => {
    if (selectedStepId === nodeId) return 'active';
    if (guideMode && guideSteps[guideIndex] === nodeId) return 'guided';
    
    // Check if it's a suggested step in the latest assistant message
    const lastMessage = assistantMessages[assistantMessages.length - 1];
    if (lastMessage?.type === 'assistant' && lastMessage.suggestedStepId === nodeId) {
      return 'assistant';
    }
    
    return null;
  }, [selectedStepId, guideMode, guideSteps, guideIndex, assistantMessages]);

  const getNodePhaseOpacity = useCallback((phase) => {
    if (!electionDayMode) return 1;
    if (phase === 'election-day') return 1;
    return 0.3;
  }, [electionDayMode]);

  const value = useMemo(() => ({
    activeNode: selectedStepId,
    activeProblem,
    activeProblemId,
    activeStep,
    assistantMessages,
    assistantQuickActions,
    electionDayMode,
    floatingAssistantOpen,
    getNodeHighlightState,
    getNodePhaseOpacity,
    guideIndex,
    guideMode,
    guideSteps,
    mainSteps,
    progressIndex,
    progressSteps,
    progressValue,
    scenario,
    scenarioProfiles,
    selectedScenarioId,
    selectedStepId,
    theme,
    // Progress tracking
    stepProgress: progressTracker.progress,
    stepCompletedCount: progressTracker.completedCount,
    stepOpenedCount: progressTracker.openedCount,
    stepTotalCount: progressTracker.totalSteps,
    stepPercentage: progressTracker.percentage,
    stepNextId: progressTracker.nextStepId,
    stepNextLabel: progressTracker.nextStepLabel,
    stepAllDone: progressTracker.allDone,
    markStepOpened: progressTracker.markOpened,
    markStepCompleted: progressTracker.markCompleted,
    resetStepProgress: progressTracker.resetProgress,
    askAssistant,
    clearAssistantMessages,
    enterElectionDayMode,
    exitElectionDayMode,
    nextGuideStep,
    previousGuideStep,
    selectNode: selectStep,
    selectProblem,
    selectScenario,
    selectStep,
    setFloatingAssistantOpen,
    startGuide,
    stopGuide,
    toggleFloatingAssistant,
    toggleTheme,
  }), [
    activeProblem,
    activeProblemId,
    activeStep,
    assistantMessages,
    electionDayMode,
    floatingAssistantOpen,
    getNodeHighlightState,
    getNodePhaseOpacity,
    guideIndex,
    guideMode,
    guideSteps,
    progressIndex,
    progressSteps,
    progressValue,
    scenario,
    selectedScenarioId,
    selectedStepId,
    theme,
    progressTracker,
    askAssistant,
    clearAssistantMessages,
    enterElectionDayMode,
    exitElectionDayMode,
    nextGuideStep,
    previousGuideStep,
    selectProblem,
    selectScenario,
    selectStep,
    startGuide,
    stopGuide,
    toggleFloatingAssistant,
    toggleTheme,
  ]);

  return <ElectionContext.Provider value={value}>{children}</ElectionContext.Provider>;
}

export function useElection() {
  const context = useContext(ElectionContext);

  if (!context) {
    throw new Error('useElection must be used inside ElectionProvider');
  }

  return context;
}
