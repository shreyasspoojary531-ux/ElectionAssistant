import { useCallback, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  MarkerType,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useElection } from '../../context/ElectionContext';
import { ELECTION_NODES, WHATIF_NODES, NODE_COLORS } from '../../data/nodes';
import { DEFAULT_EDGES, WHATIF_EDGES } from '../../data/edges';
import CustomNode from './CustomNode';
import NodeCard from './NodeCard';

const nodeTypes = { electionNode: CustomNode };

function buildFlowNodes(allNodes, activeWhatIf, timelinePhase, getNodePhaseOpacity) {
  return allNodes.map((n) => ({
    id: n.id,
    type: 'electionNode',
    position: n.position,
    data: {
      label: n.label,
      icon: n.icon,
      color: n.color,
      phase: n.phase,
      description: n.description,
    },
    draggable: true,
  }));
}

function buildFlowEdges(defaultEdges, activeWhatIf) {
  let edges = defaultEdges.map(e => ({
    ...e,
    markerEnd: { type: MarkerType.ArrowClosed, color: e.style?.stroke || '#6366f1', width: 16, height: 16 },
  }));

  activeWhatIf.forEach(branchId => {
    const whEdges = WHATIF_EDGES[branchId] || [];
    whEdges.forEach(e => {
      edges.push({
        ...e,
        markerEnd: { type: MarkerType.ArrowClosed, color: e.style?.stroke || '#ef4444', width: 16, height: 16 },
      });
    });
  });

  return edges;
}

export default function ElectionFlowMap() {
  const {
    activeNode,
    activeWhatIf,
    timelinePhase,
    selectNode,
    getNodePhaseOpacity,
  } = useElection();

  // Compose visible nodes
  const allNodes = useMemo(() => {
    const base = [...ELECTION_NODES];
    activeWhatIf.forEach(branchId => {
      const wn = WHATIF_NODES.find(n => n.id === branchId);
      if (wn && !base.find(n => n.id === wn.id)) base.push(wn);
    });
    return base;
  }, [activeWhatIf]);

  const flowNodes = useMemo(
    () => buildFlowNodes(allNodes, activeWhatIf, timelinePhase, getNodePhaseOpacity),
    [allNodes, activeWhatIf, timelinePhase, getNodePhaseOpacity]
  );

  const flowEdges = useMemo(
    () => buildFlowEdges(DEFAULT_EDGES, activeWhatIf),
    [activeWhatIf]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(flowNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(flowEdges);

  // Sync nodes/edges when dependencies change
  useMemo(() => setNodes(flowNodes), [flowNodes]);
  useMemo(() => setEdges(flowEdges), [flowEdges]);

  const onNodeClick = useCallback((_, node) => {
    selectNode(node.id);
  }, [selectNode]);

  const onPaneClick = useCallback(() => {
    selectNode(null);
  }, [selectNode]);

  // Find active node data for NodeCard
  const activeNodeData = activeNode
    ? [...ELECTION_NODES, ...WHATIF_NODES].find(n => n.id === activeNode)
    : null;

  return (
    <div className="w-full h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2, maxZoom: 1.2 }}
        minZoom={0.3}
        maxZoom={2}
        defaultViewport={{ x: 0, y: 0, zoom: 0.85 }}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1}
          color="#1e293b"
        />
        <Controls
          className="!bottom-6 !left-6"
          showInteractive={false}
        />
        <MiniMap
          className="!bottom-6 !right-6"
          nodeColor={(node) => {
            const n = [...ELECTION_NODES, ...WHATIF_NODES].find(en => en.id === node.id);
            return n ? NODE_COLORS[n.color]?.hex || '#6366f1' : '#6366f1';
          }}
          maskColor="rgba(2, 6, 23, 0.85)"
          style={{ width: 160, height: 100 }}
        />
      </ReactFlow>

      {/* Node Card overlay */}
      {activeNodeData && (
        <NodeCard
          node={activeNodeData}
          onClose={() => selectNode(null)}
        />
      )}
    </div>
  );
}
