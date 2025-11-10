import React, { useState } from "react";
import { FileText } from "lucide-react";
import { Handle, Position } from "reactflow";

const InputNode = React.memo(({ data, isConnectable }) => {
  const [value, setValue] = useState(data.value || "10, 20");

  const onChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    data.value = newValue;
  };

  return (
    <div className="bg-gray-800 border-2 border-indigo-500 rounded-lg shadow-xl w-72">
      <div className="bg-indigo-500 text-white p-3 font-bold rounded-t-md flex items-center gap-2">
        <FileText size={16} /> Card de Input (Números)
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-400 mb-2">Digite números separados por vírgula:</p>
        <textarea
          value={value}
          onChange={onChange}
          className="w-full h-20 p-2 bg-gray-900 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <Handle type="source" position={Position.Right} isConnectable={isConnectable} />
    </div>
  );
});

export default InputNode;
