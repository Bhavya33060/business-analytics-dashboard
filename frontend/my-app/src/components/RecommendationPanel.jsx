import { useEffect, useState } from "react";
import { getRecommendations } from "../services/api";

const RecommendationPanel = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    getRecommendations().then(setData).catch(console.error);
  }, []);

  if (!data) return null;

  return (
    <div className="recommendation-panel">
      <h2>🧠 Product Recommendation Analysis</h2>

      <p className="rec-subtitle">
        Customers who bought <b>{data.base_product}</b> also bought:
      </p>

      <div className="rec-list">
        {data.recommendations.map((item, index) => (
          <div className="rec-card" key={index}>
            <h3>{item.product}</h3>

            <div className="rec-metrics">
              <span>📊 Confidence: {(item.confidence * 100).toFixed(1)}%</span>
              <span>📈 Support: {(item.support * 100).toFixed(1)}%</span>
            </div>
          </div>
        ))}
      </div>

      <p className="rec-footer">
        💡 Generated using association-rule mining (Apriori / FP-Growth)
      </p>
    </div>
  );
};

export default RecommendationPanel;
