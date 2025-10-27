import React, { useState, useCallback } from "react";
import { ReactFlowProvider } from "reactflow"; // ✅ Added this import
import JsonInput from "./components/JsonInput";
import TreeVisualizer from "./components/TreeVisualizer";
import SearchBar from "./components/SearchBar";
import { jsonToNodes } from "./utils/jsonToNodes";
import { findNodeByPath } from "./utils/findNode";

export default function App() {
  const [treeData, setTreeData] = useState({ nodes: [], edges: [] });
  const [message, setMessage] = useState("");
  const [selectedNode, setSelectedNode] = useState(null);

  const handleVisualize = useCallback((json) => {
    const data = jsonToNodes(json);
    setTreeData(data);
    setMessage("");
    setSelectedNode(null);
  }, []);

  const handleSearch = useCallback(
    (query) => {
      if (!query || !treeData.nodes.length) {
        setMessage("No match found");
        return;
      }
      const found = findNodeByPath(treeData.nodes, query);
      if (found) {
        setMessage("Match found");
        setSelectedNode(found.id);
      } else {
        setMessage("No match found");
        setSelectedNode(null);
      }
    },
    [treeData]
  );

  const handleNodeClick = useCallback((node) => {
    if (node && node.data && node.data.label) {
      navigator.clipboard?.writeText(node.data.label);
      setMessage(`Copied: ${node.data.label}`);
    }
  }, []);

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">JSON Tree Visualizer</h1>
          <p className="text-sm text-gray-600">Built with React + React Flow</p>
        </header>

        <JsonInput onVisualize={handleVisualize} />

        <SearchBar onSearch={handleSearch} />

        {message && (
          <div className="p-2 text-center text-sm text-gray-700">{message}</div>
        )}

        <ReactFlowProvider>
          <TreeVisualizer
            elements={treeData}
            selectedNodeId={selectedNode}
            onNodeClick={handleNodeClick}
          />
        </ReactFlowProvider>

        <footer className="text-sm text-gray-500 text-center pt-4">
          Tip: click a node to copy its JSON path to clipboard. Use the buttons
          on the canvas to zoom/fit.
        </footer>
      </div>
    </div>
  );
}
