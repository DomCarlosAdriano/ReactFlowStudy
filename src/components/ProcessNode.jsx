import React, { useState } from "react";
import { Calculator } from "lucide-react";
import { Handle, Position } from "reactflow";

const ProcessNode = React.memo(({ id, data, isConnectable }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { result } = data;

  const onGenerateClick = () => {
    if (data.onGenerate) {
      setIsLoading(true);
      setTimeout(() => {
        data.onGenerate(id);
        setIsLoading(false);
      }, 500);
    }
  };

  return (
    <div className="bg-gray-800 border-2 border-green-500 rounded-lg shadow-xl w-72">
      <Handle type="target" position={Position.Left} isConnectable={isConnectable} />
      <div className="bg-green-500 text-white p-3 font-bold rounded-t-md flex items-center gap-2">
        <Calculator size={16} /> Card de Processo (Soma)
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-400 mb-4">Soma os números do card conectado.</p>
        <button
          onClick={onGenerateClick}
          disabled={isLoading}
          className="w-full flex items-center justify-center bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg transition-all duration-300
                     disabled:bg-gray-600 disabled:opacity-50
                     hover:enabled:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Calculando...
            </>
          ) : (
            "Gerar Soma"
          )}
        </button>
        {result !== null && result !== undefined && (
          <div className="mt-4 p-3 bg-gray-900 rounded-md border border-green-500">
            <span className="text-sm font-semibold text-green-400">Resultado:</span>
            <span className="text-xl font-bold text-white ml-2">{result}</span>
          </div>
        )}
      </div>
    </div>
  );
});

export default ProcessNode;
