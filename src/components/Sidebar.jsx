import React from "react";
import { Workflow, FileText, Calculator } from "lucide-react";

const Sidebar = () => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
    
  };

  return (
    <aside className="w-64 bg-gray-800 p-6 shadow-xl flex-shrink-0 h-full overflow-y-auto">
      <h1 className="text-2xl font-bold text-indigo-400 mb-6 border-b border-gray-700 pb-3 flex items-center gap-2">
        <Workflow size={24} /> Biblioteca
      </h1>
      <p className="text-sm text-gray-400 mb-6">Arraste os cards para o canvas à direita.</p>
      <div className="space-y-4">
        <div
          className="bg-gray-700 p-4 rounded-lg shadow-md cursor-grab hover:bg-gray-600 transition-all border-l-4 border-indigo-500"
          onDragStart={(e) => onDragStart(e, "inputNode")}
          draggable
        >
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <FileText size={16} /> Input (Números)
          </h3>
        </div>
        <div
          className="bg-gray-700 p-4 rounded-lg shadow-md cursor-grab hover:bg-gray-600 transition-all border-l-4 border-green-500"
          onDragStart={(e) => onDragStart(e, "processNode")}
          draggable
        >
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Calculator size={16} /> Processo (Soma)
          </h3>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
