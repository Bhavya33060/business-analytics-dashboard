const BASE_URL = "http://127.0.0.1:8000";

export const getSummary = async () => {
  const res = await fetch(`${BASE_URL}/analytics/summary`);
  return res.json();
};

export const getRevenueByProduct = async () => {
  const res = await fetch(`${BASE_URL}/analytics/revenue-by-product`);
  return res.json();
};

export const getMonthlyRevenue = async () => {
  const res = await fetch(`${BASE_URL}/analytics/monthly-revenue`);
  return res.json();
};

export const getRecommendations = async () => {
  const res = await fetch("http://127.0.0.1:8000/analytics/recommendations");
  if (!res.ok) throw new Error("Failed to fetch recommendations");
  return res.json();
};
export const getAnomalyStatus = async () => {
  const res = await fetch("http://127.0.0.1:8000/analytics/anomaly");
  return res.json();
};
export const getHypothesisResult = async () => {
  const res = await fetch("http://127.0.0.1:8000/analytics/hypothesis-test");
  return res.json();
};
