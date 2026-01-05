import { useEffect, useState } from "react";
import { getHypothesisResult } from "../services/api";

const HypothesisCard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    getHypothesisResult().then(setData);
  }, []);

  if (!data || data.error) return null;

  return (
    <div className="hypothesis-card">
      <h3>📊 Hypothesis Test</h3>
      <p>Correlation: {data.correlation}</p>
      <p>p-value: {data.p_value}</p>
      <p>
        Result:{" "}
        <b className={data.result === "Significant" ? "sig" : "ns"}>
          {data.result}
        </b>
      </p>
    </div>
  );
};

export default HypothesisCard;
