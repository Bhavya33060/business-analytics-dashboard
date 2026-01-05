import { useEffect, useState } from "react";
import { getAnomalyStatus } from "../services/api";

const AnomalyCard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    getAnomalyStatus().then(setData);
  }, []);

  if (!data) return null;

  return (
    <div className={`anomaly-card ${data.anomaly ? "alert" : "normal"}`}>
      <h3>🚨 Revenue Monitor</h3>
      <p>Latest Revenue: ₹{data.latest_revenue}</p>

      {data.anomaly ? (
        <p className="danger">⚠ Anomaly Detected</p>
      ) : (
        <p className="safe">✅ Revenue Normal</p>
      )}
    </div>
  );
};

export default AnomalyCard;
