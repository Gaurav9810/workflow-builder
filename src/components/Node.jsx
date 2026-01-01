import { useState } from "react";
import AddNodeMenu from "./AddNodeMenu";
import "../styles/node.css";

export default function Node({ node, parent, setWorkflow }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(node.title);

  function saveTitle() {
    node.title = title;
    setEditing(false);
    setWorkflow(prev => ({ ...prev }));
  }

  function deleteNode() {
    if (!parent) return; 

    const index = parent.children.findIndex(c => c.id === node.id);
    parent.children.splice(index, 1);

    // auto reconnect children
    parent.children.push(...node.children);

    setWorkflow(prev => ({ ...prev }));
  }

  return (
    <div className={`node ${node.type}`}>
      {editing ? (
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          onBlur={saveTitle}
          autoFocus
        />
      ) : (
        <h4 onClick={() => setEditing(true)}>{node.title}</h4>
      )}

      <button onClick={deleteNode}>❌ Delete</button>

      <AddNodeMenu parent={node} setWorkflow={setWorkflow} />

      <div className="children">
        {node.children.map(child => (
          <Node
            key={child.id}
            node={child}
            parent={node}
            setWorkflow={setWorkflow}
          />
        ))}
      </div>
    </div>
  );
}
