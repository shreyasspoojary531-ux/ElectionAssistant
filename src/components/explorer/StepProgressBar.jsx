import { CheckCircle2, Circle } from 'lucide-react';

export default function StepProgressBar({ current, total, completedSteps = [] }) {
    const pct = Math.round((current / total) * 100);
    const segments = Array.from({ length: total }, (_, i) => i + 1);

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between text-sm font-semibold">
                <span className="text-[var(--text-muted)]">
                    Current stage: <span className="text-[var(--text-strong)]">{current}</span> of {total}
                </span>
                <span className="text-[var(--text-soft)]">{pct}% through journey</span>
            </div>

            {/* Bar */}
            <div className="relative h-2.5 overflow-hidden rounded-full bg-[var(--surface-soft-2)] shadow-[inset_0_1px_2px_rgba(0,0,0,0.05)]">
                <div
                    className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent-orange),var(--accent-green))] shadow-[0_1px_3px_rgba(255,107,0,0.2)] transition-all duration-700 ease-out"
                    style={{ width: `${pct}%` }}
                />
            </div>

            {/* Segment dots / status */}
            <div className="flex items-center justify-between px-1">
                {segments.map((n) => {
                    const isCurrent = n === current;
                    const isDone = completedSteps.includes(n);
                    
                    return (
                        <div key={n} className="flex flex-col items-center gap-2">
                            <div
                                className={`relative flex h-4 w-4 items-center justify-center rounded-full transition-all duration-300 ${
                                    isDone 
                                        ? 'bg-[var(--accent-green)] scale-110'
                                        : isCurrent
                                            ? 'bg-[var(--accent-orange)] scale-125'
                                            : 'bg-[var(--surface-soft-2)] border border-[var(--border-soft)]'
                                }`}
                            >
                                {isDone && <CheckCircle2 size={10} className="text-white" />}
                                {isCurrent && !isDone && <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />}
                            </div>
                            <span className={`text-[10px] font-bold uppercase tracking-tight ${
                                isCurrent ? 'text-[var(--text-strong)]' : 'text-[var(--text-soft)]'
                            }`}>
                                Step {n}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
