const SummaryCard = ({ title, value, icon, gradient, trend, onClick }) => {
  return (
    <div
      className="summary-card"
      style={{ background: gradient }}
      onClick={(e) => {
        e.stopPropagation(); // ✅ correct
        onClick && onClick();
      }}
    >
      <div className="card-top">
        <span className="card-title">{title}</span>
        <span className="card-icon">{icon}</span>
      </div>

      <div className="card-value">{value}</div>

      {trend !== undefined && (
        <div className={`kpi-trend ${trend > 0 ? "up" : "down"}`}>
          {trend > 0 ? "▲" : "▼"} {Math.abs(trend)}%
        </div>
      )}
    </div>
  );
};

export default SummaryCard;
