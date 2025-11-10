import React from "react";
import { ReactFlowProvider } from "reactflow";
import Sidebar from "./components/Sidebar";
import FlowCanvas from "./components/FlowCanvas";

function App() {
  return (
    <div className="flex bg-gray-900 text-white w-screen h-screen">
      <ReactFlowProvider>
        <Sidebar />
        <FlowCanvas />
      </ReactFlowProvider>
    </div>
  );
}

export default App;
