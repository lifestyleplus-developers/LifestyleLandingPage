export default function RetroGrid({ className = '' }) {
  return (
    <div className={`retro-grid-container ${className}`}>
      <div className="retro-grid-perspective">
        <div className="retro-grid"></div>
      </div>
      <div className="retro-grid-fade"></div>
    </div>
  );
}
