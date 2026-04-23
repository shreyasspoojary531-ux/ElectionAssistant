import { ChevronDown } from 'lucide-react';
import { useElection } from '../../context/ElectionContext';

export default function ScenarioPicker({ compact = false }) {
  const { scenario, scenarioProfiles, selectScenario, selectedScenarioId } = useElection();

  if (compact) {
    return (
      <label className="surface-strong flex min-w-[220px] items-center gap-3 rounded-2xl px-4 py-3">
        <span className="eyebrow">Scenario</span>
        <div className="relative ml-auto w-full max-w-[170px]">
          <select
            value={selectedScenarioId}
            onChange={(event) => selectScenario(event.target.value)}
            className="surface-soft h-11 w-full appearance-none rounded-xl px-4 pr-10 text-sm font-semibold text-[var(--text-strong)] outline-none"
          >
            {scenarioProfiles.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-soft)]"
            size={16}
          />
        </div>
      </label>
    );
  }

  return (
    <div className="surface-card rounded-[28px] p-5">
      <div className="mb-3">
        <p className="eyebrow">Scenario Switcher</p>
        <h3 className="mt-2 text-lg font-semibold text-[var(--text-strong)]">
          Tune the guidance to your situation.
        </h3>
      </div>

      <div className="relative">
        <select
          value={selectedScenarioId}
          onChange={(event) => selectScenario(event.target.value)}
          className="surface-soft h-14 w-full appearance-none rounded-2xl px-4 pr-12 text-base font-semibold text-[var(--text-strong)] outline-none"
        >
          {scenarioProfiles.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-soft)]"
          size={18}
        />
      </div>

      <div className="surface-soft mt-4 rounded-2xl p-4">
        <p className="text-sm font-semibold text-[var(--text-strong)]">{scenario.label}</p>
        <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">{scenario.description}</p>
        <p className="mt-3 text-xs font-medium text-[var(--text-soft)]">{scenario.note}</p>
      </div>
    </div>
  );
}
