import React, { useEffect, useRef } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useReactFlow,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";

export default function TreeVisualizer({ elements, selectedNodeId, onNodeClick }) {
  const nodesInit = (elements && elements.nodes) ? elements.nodes : [];
  const edgesInit = (elements && elements.edges) ? elements.edges : [];

  const [nodes, setNodes, onNodesChange] = useNodesState(nodesInit);
  const [edges, setEdges, onEdgesChange] = useEdgesState(edgesInit);
  const rfInstance = useRef(null);
  const { fitView, setViewport } = useReactFlow();

  useEffect(() => {
    setNodes(elements.nodes || []);
    setEdges(elements.edges || []);
    setTimeout(() => fitView({ padding: 0.2 }), 200);
  }, [elements, setNodes, setEdges, fitView]);

  useEffect(() => {
    if (selectedNodeId && rfInstance.current) {
      const n = nodes.find((x) => x.id === selectedNodeId);
      if (n) {
        const { position } = n;
        const zoom = 1.2;
        setViewport({ x: -position.x + 250, y: -position.y + 200, zoom });
      }
    }
  }, [selectedNodeId, nodes, setViewport]);

  const handleNodeClick = (evt, node) => {
    onNodeClick && onNodeClick(node);
  };

  return (
    <div className="h-[600px] bg-white border rounded-xl shadow-sm">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        onInit={(instance) => { rfInstance.current = instance; }}
        onNodeClick={handleNodeClick}
        nodesDraggable
        nodesConnectable={false}
        edgesFocusable={false}
      >
        <MiniMap />
        <Controls />
        <Background gap={16} />
      </ReactFlow>
    </div>
  );
}