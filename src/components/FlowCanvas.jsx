import React, { useCallback, useMemo, useRef, useEffect } from "react";
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  Controls,
  Background,
  useReactFlow,
} from "reactflow";
import { MousePointerSquareDashed } from "lucide-react";
import InputNode from "./InputNode";
import ProcessNode from "./ProcessNode";
import "reactflow/dist/style.css";

let id = 0;
const getNextId = () => `node_${id++}`;

const FlowCanvas = () => {
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const reactFlowInstance = useReactFlow();

  const nodeTypes = useMemo(
    () => ({
      inputNode: InputNode,
      processNode: ProcessNode,
    }),
    []
  );

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }, []);

  const handleSoma = useCallback(
    (processNodeId) => {
      const currentEdges = reactFlowInstance.getEdges();
      const currentNodes = reactFlowInstance.getNodes();

      const inputEdge = currentEdges.find((edge) => edge.target === processNodeId);
      if (!inputEdge) {
        alert("Conecte um 'Card de Input' ao 'Card de Processo'.");
        return;
      }

      const inputNode = currentNodes.find((n) => n.id === inputEdge.source);
      if (!inputNode || !inputNode.data.value) {
        alert("O 'Card de Input' está vazio ou não foi encontrado.");
        return;
      }

      try {
        const numbers = inputNode.data.value.split(",").map((n) => parseFloat(n.trim()));
        const result = numbers.reduce((a, b) => a + b, 0);

        setNodes((nds) =>
          nds.map((n) => (n.id === processNodeId ? { ...n, data: { ...n.data, result } } : n))
        );
      } catch {
        alert("Entrada inválida. Use números separados por vírgula.");
      }
    },
    [reactFlowInstance, setNodes]
  );

  const onDrop = useCallback(
    (e) => {
      e.preventDefault();
      const type = e.dataTransfer.getData("application/reactflow");
      if (!type) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: e.clientX,
        y: e.clientY,
      });

      const data =
        type === "inputNode"
          ? { value: "10, 20" }
          : { onGenerate: handleSoma, result: null };

      setNodes((nds) => [
        ...nds,
        { id: getNextId(), type, position, data },
      ]);
    },
    [reactFlowInstance, handleSoma, setNodes]
  );

  // 🔥 Permite deletar conexões e cards com Delete/Backspace
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Delete" || event.key === "Backspace") {
        setEdges((eds) => eds.filter((edge) => !edge.selected));
        setNodes((nds) => nds.filter((node) => !node.selected));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setEdges, setNodes]);

  return (
    <div className="flex-1 h-full relative" ref={reactFlowWrapper}>
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-gray-800 p-3 rounded-lg shadow-xl text-indigo-300 flex items-center gap-2">
        <MousePointerSquareDashed size={16} />
        <span className="font-semibold">
          Arraste os cards, conecte-os e clique em "Gerar Soma"!
        </span>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDragOver={onDragOver}
        onDrop={onDrop}
        nodeTypes={nodeTypes}
        fitView
        className="bg-gray-900"
      >
        <Controls />
        <Background variant="dots" gap={12} size={1} color="#4b5563" />
      </ReactFlow>
    </div>
  );
};

export default FlowCanvas;
