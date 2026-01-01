import { useState } from "react";
import { initialWorkflow } from "./data/initialWorkflow";
import Canvas from "./components/Canvas";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import "./styles/app.css";

function App() {
  const [workflow, setWorkflow] = useState(initialWorkflow);
  const [showStats, setShowStats] = useState(true);

  function saveWorkflow() {
    const workflowData = JSON.stringify(workflow, null, 2);
    console.log("WORKFLOW DATA:", workflowData);
    
    
    const blob = new Blob([workflowData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workflow-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    alert("Workflow saved and downloaded!");
  }

  function resetWorkflow() {
    if (confirm("Are you sure you want to reset the workflow?")) {
      setWorkflow(initialWorkflow);
    }
  }

  function countNodes(node) {
    let count = 1;
    node.children.forEach(child => {
      count += countNodes(child);
    });
    return count;
  }

  function countByType(node, type) {
    let count = node.type === type ? 1 : 0;
    node.children.forEach(child => {
      count += countByType(child, type);
    });
    return count;
  }

  const stats = {
    total: countNodes(workflow),
    actions: countByType(workflow, 'action'),
    branches: countByType(workflow, 'branch'),
    ends: countByType(workflow, 'end')
  };

  return (
    <div className="app-container">
      <Header 
        onSave={saveWorkflow} 
        onReset={resetWorkflow}
        onToggleStats={() => setShowStats(!showStats)}
      />
      
      <div className="main-content">
        {showStats && <Sidebar stats={stats} />}
        
        <div className="canvas-wrapper">
          <Canvas workflow={workflow} setWorkflow={setWorkflow} />
        </div>
      </div>
    </div>
  );
}

export default App;