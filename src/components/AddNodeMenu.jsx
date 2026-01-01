import "../styles/addnodemenu.css";

export default function AddNodeMenu({ parent, setWorkflow, onClose }) {
  function refresh() {
    setWorkflow(prev => ({ ...prev }));
    onClose();
  }

  function addAction() {
    parent.children.push({
      id: Date.now(),
      type: "action",
      title: "New Action",
      children: []
    });
    refresh();
  }

  function addEnd() {
    parent.children.push({
      id: Date.now(),
      type: "end",
      title: "End Point",
      children: []
    });
    refresh();
  }

  function addBranch() {
    parent.children.push({
      id: Date.now(),
      type: "branch",
      title: "Decision Point",
      children: [
        {
          id: Date.now() + 1,
          type: "action",
          title: "True Branch",
          children: []
        },
        {
          id: Date.now() + 2,
          type: "action",
          title: "False Branch",
          children: []
        }
      ]
    });
    refresh();
  }

  return (
    <div className="add-node-menu">
      <div className="menu-title">Select Node Type:</div>
      
      <button className="menu-btn action-btn" onClick={addAction}>
        <span className="menu-icon">⚡</span>
        <div className="menu-text">
          <strong>Action Node</strong>
          <small>Add a process step</small>
        </div>
      </button>

      <button className="menu-btn branch-btn" onClick={addBranch}>
        <span className="menu-icon">🔀</span>
        <div className="menu-text">
          <strong>Branch Node</strong>
          <small>Add decision logic</small>
        </div>
      </button>

      <button className="menu-btn end-btn" onClick={addEnd}>
        <span className="menu-icon">🏁</span>
        <div className="menu-text">
          <strong>End Node</strong>
          <small>Mark completion point</small>
        </div>
      </button>
    </div>
  );
}