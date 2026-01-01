import Node from "./Node";
import "../styles/canvas.css";

export default function Canvas({ workflow, setWorkflow }) {
  return (
    <div className="canvas">
      <div className="canvas-content">
        <Node
          node={workflow}
          parent={null}
          setWorkflow={setWorkflow}
          level={0}
        />
      </div>
    </div>
  );
}