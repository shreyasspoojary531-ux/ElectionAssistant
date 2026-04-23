import {
    ArrowLeft,
    ArrowRight,
    CheckCircle,
    CheckCircle2,
    CircleAlert,
    Home,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useMemo, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import StepAssistantBox from '../components/explorer/StepAssistantBox';
import StepProgressBar from '../components/explorer/StepProgressBar';
import ScenarioPicker from '../components/decision/ScenarioPicker';
import { useElection } from '../context/ElectionContext';
import { getStepContent } from '../data/electionContent';

const MotionDiv = motion.div;

export default function StepDetailPage() {
    const navigate = useNavigate();
    const { stepId } = useParams();
    const { 
        mainSteps, 
        selectedScenarioId, 
        selectStep, 
        markStepOpened, 
        markStepCompleted,
        stepProgress 
    } = useElection();

    // Mark as opened on mount
    useEffect(() => {
        if (stepId) {
            markStepOpened(stepId);
        }
    }, [stepId, markStepOpened]);

    // Resolve step index
    const stepIndex = useMemo(() => mainSteps.findIndex((s) => s.id === stepId), [mainSteps, stepId]);
    const resolvedIndex = stepIndex === -1 ? 0 : stepIndex;
    
    const step = useMemo(() => 
        getStepContent(mainSteps[resolvedIndex].id, selectedScenarioId),
        [resolvedIndex, mainSteps, selectedScenarioId]
    );

    const isCompleted = useMemo(() => 
        stepProgress?.[stepId]?.completed,
        [stepProgress, stepId]
    );

    const totalSteps = mainSteps.length;
    const currentNumber = resolvedIndex + 1; // 1-based
    
    const { prevStep, nextStep } = useMemo(() => ({
        prevStep: resolvedIndex > 0 ? mainSteps[resolvedIndex - 1] : null,
        nextStep: resolvedIndex < totalSteps - 1 ? mainSteps[resolvedIndex + 1] : null
    }), [resolvedIndex, mainSteps, totalSteps]);

    const handleNavigate = useCallback((targetStepId) => {
        selectStep(targetStepId);
        navigate(`/explore/${targetStepId}`);
    }, [selectStep, navigate]);

    return (
        <div className="page-wrap pb-20">
            <MotionDiv
                key={stepId}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-12"
            >
                {/* ── Top bar: back + scenario picker ── */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                        type="button"
                        onClick={() => navigate('/explore')}
                        className="btn-secondary inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5"
                    >
                        <ArrowLeft size={15} />
                        Back to Explore
                    </button>

                    <ScenarioPicker compact />
                </div>

                {/* ── Progress indicator ── */}
                <div className="surface-card rounded-[24px] px-8 py-6">
                    <StepProgressBar 
                        current={currentNumber} 
                        total={totalSteps} 
                        completedSteps={mainSteps
                            .map((s, i) => stepProgress?.[s.id]?.completed ? i + 1 : null)
                            .filter(Boolean)
                        }
                    />
                </div>

                {/* ── Hero: eyebrow + title + summary ── */}
                <div className="surface-card rounded-[32px] px-8 py-10">
                    <div className="flex flex-wrap items-start justify-between gap-6">
                        <div className="max-w-2xl">
                            <p className="eyebrow">{step.eyebrow}</p>
                            <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.03em] text-[var(--text-strong)] lg:text-4xl">
                                {step.title}
                            </h1>
                            <p className="mt-5 text-base leading-8 text-[var(--text-muted)]">
                                {step.summary}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => markStepCompleted(stepId)}
                            disabled={isCompleted}
                            className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all ${
                                isCompleted
                                    ? 'bg-[rgba(19,136,8,0.12)] text-[var(--accent-green)]'
                                    : 'btn-primary hover:-translate-y-0.5'
                            }`}
                        >
                            {isCompleted ? (
                                <>
                                    <CheckCircle size={18} />
                                    Completed
                                </>
                            ) : (
                                <>
                                    <CheckCircle2 size={18} />
                                    Mark as Completed
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* ── Why this matters ── */}
                <div className="rounded-[28px] bg-[linear-gradient(135deg,rgba(255,107,0,0.07),rgba(19,136,8,0.05))] border border-[rgba(255,107,0,0.18)] px-6 py-6">
                    <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--accent-orange)]">
                        Why this matters
                    </p>
                    <p className="mt-3 text-base leading-8 text-[var(--text-muted)]">
                        {step.callout}
                    </p>
                </div>

                {/* ── Checklist ── */}
                <div className="surface-card rounded-[28px] px-8 py-8">
                    <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--text-soft)]">
                        Checklist
                    </p>
                    <div className="mt-6 space-y-4">
                        {step.checklist.map((item, index) => (
                            <div key={item} className="flex items-start gap-4">
                                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(255,107,0,0.14),rgba(19,136,8,0.16))] text-sm font-bold text-[var(--text-strong)]">
                                    {index + 1}
                                </span>
                                <p className="pt-1 text-sm leading-7 text-[var(--text-muted)]">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Do / Don't ── */}
                <div className="grid gap-6 md:grid-cols-2">
                    {/* Do */}
                    <div className="rounded-[28px] border border-[rgba(19,136,8,0.2)] bg-[rgba(19,136,8,0.06)] px-8 py-8">
                        <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--accent-green)]">
                            Do
                        </p>
                        <div className="mt-6 space-y-4">
                            {step.dos.map((item) => (
                                <div key={item} className="flex items-start gap-4">
                                    <CheckCircle2
                                        size={18}
                                        className="mt-0.5 shrink-0 text-[var(--accent-green)]"
                                    />
                                    <p className="text-sm leading-7 text-[var(--text-muted)]">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Don't */}
                    <div className="rounded-[28px] border border-[rgba(255,107,0,0.2)] bg-[rgba(255,107,0,0.06)] px-8 py-8">
                        <p className="text-sm font-bold uppercase tracking-[0.24em] text-[var(--accent-orange)]">
                            Do not
                        </p>
                        <div className="mt-6 space-y-4">
                            {step.donts.map((item) => (
                                <div key={item} className="flex items-start gap-4">
                                    <CircleAlert
                                        size={18}
                                        className="mt-0.5 shrink-0 text-[var(--accent-orange)]"
                                    />
                                    <p className="text-sm leading-7 text-[var(--text-muted)]">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Step-level AI assistant ── */}
                <div className="surface-card rounded-[28px] px-6 py-6">
                    <StepAssistantBox stepId={step.id} />
                </div>

                {/* ── Bottom navigation ── */}
                <div className="flex items-center justify-between gap-4 border-t border-[var(--border-soft)] pt-8">
                    {/* Previous */}
                    {prevStep ? (
                        <button
                            type="button"
                            onClick={() => handleNavigate(prevStep.id)}
                            className="btn-secondary inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
                        >
                            <ArrowLeft size={15} />
                            <span>
                                <span className="hidden sm:inline">{prevStep.label}</span>
                                <span className="sm:hidden">Previous</span>
                            </span>
                        </button>
                    ) : (
                        <div />
                    )}

                    {/* Next or Finish */}
                    {nextStep ? (
                        <button
                            type="button"
                            onClick={() => handleNavigate(nextStep.id)}
                            className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
                        >
                            <span>
                                <span className="hidden sm:inline">{nextStep.label}</span>
                                <span className="sm:hidden">Next</span>
                            </span>
                            <ArrowRight size={15} />
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
                        >
                            <Home size={15} />
                            Back to Home
                        </button>
                    )}
                </div>
            </MotionDiv>
        </div>
    );
}
