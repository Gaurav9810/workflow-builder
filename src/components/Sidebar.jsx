import "../styles/header.css";

export default function Header({ onSave, onReset, onToggleStats }) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">🔄</span>
          <h1>Workflow Builder</h1>
        </div>
        <p className="subtitle">Visual Process Designer</p>
      </div>
      
      <div className="header-actions">
        <button className="btn btn-secondary" onClick={onToggleStats}>
          <span>📊</span> Toggle Stats
        </button>
        <button className="btn btn-secondary" onClick={onReset}>
          <span>🔄</span> Reset
        </button>
        <button className="btn btn-primary" onClick={onSave}>
          <span>💾</span> Save & Export
        </button>
      </div>
    </header>
  );
}