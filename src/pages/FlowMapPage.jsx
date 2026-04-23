import { useElection } from '../context/ElectionContext';
import ElectionFlowMap from '../components/flow/ElectionFlowMap';
import TimelineSlider from '../components/timeline/TimelineSlider';
import ScenarioPicker from '../components/decision/ScenarioPicker';
import WhatIfPanel from '../components/decision/WhatIfPanel';
import AIAssistant from '../components/assistant/AIAssistant';
import GuidedWalkthrough from '../components/guide/GuidedWalkthrough';
import { useNavigate } from 'react-router-dom';
import { BookOpen, LayoutGrid } from 'lucide-react';

export default function FlowMapPage() {
  const { selectedScenario, guidedMode, startGuidedMode } = useElection();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Top Control Bar */}
      <div className="flex-shrink-0 flex items-center gap-4 px-4 py-3 glass border-b border-slate-700/50">
        {/* Timeline */}
        <div className="flex-1 min-w-0">
          <TimelineSlider />
        </div>

        {/* Divider */}
        <div className="w-px h-12 bg-slate-700/60 flex-shrink-0" />

        {/* Scenario compact picker */}
        <div className="flex-shrink-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Scenario</span>
          </div>
          <ScenarioPicker compact />
        </div>

        {/* Divider */}
        <div className="w-px h-12 bg-slate-700/60 flex-shrink-0" />

        {/* What-If + Guide Buttons */}
        <div className="flex-shrink-0 flex items-center gap-2">
          <WhatIfPanel />
          {!guidedMode && (
            <button
              onClick={() => { startGuidedMode(); navigate('/guide'); }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 text-xs font-medium transition-all cursor-pointer"
            >
              <BookOpen size={13} />
              Guide Me
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Canvas */}
        <div className="flex-1 min-w-0 relative">
          <ElectionFlowMap />
        </div>

        {/* AI Assistant Sidebar */}
        <div className="w-72 flex-shrink-0">
          <AIAssistant />
        </div>
      </div>

      {/* Guided Walkthrough Overlay */}
      <GuidedWalkthrough />
    </div>
  );
}
