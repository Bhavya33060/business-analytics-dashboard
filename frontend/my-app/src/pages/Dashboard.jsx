import { useEffect, useState } from "react";
import SummaryCard from "../components/SummaryCard";
import RevenueBarChart from "../components/RevenueBarChart";
import MonthlyRevenueChart from "../components/MonthlyRevenueChart";
import AIInsight from "../components/AIInsight";
import RecommendationPanel from "../components/RecommendationPanel";
import {
  getSummary,
  getRevenueByProduct,
  getMonthlyRevenue,
} from "../services/api";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "../styles/Dashboard.css";
import AnomalyCard from "../components/AnomalyCard";
import HypothesisCard from "../components/HypothesisCard";



const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [productData, setProductData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [theme, setTheme] = useState("dark");
  const [selectedProduct, setSelectedProduct] = useState("All");
  const [isStreaming, setIsStreaming] = useState(false);

  /* ================= INITIAL LOAD + REAL-TIME ================= */
  useEffect(() => {
    // Initial load
    getSummary().then(setSummary);
    getRevenueByProduct().then(setProductData);
    getMonthlyRevenue().then(setMonthlyData);

    // 🔴 Real-time (Kafka-like simulation)
    const interval = setInterval(() => {
      setIsStreaming(true);

      getMonthlyRevenue().then((data) => {
        setMonthlyData(data);
        setTimeout(() => setIsStreaming(false), 600);
      });
    }, 3000); // every 3 seconds

    return () => clearInterval(interval);
  }, []);

  /* ================= EXPORT PDF ================= */
  const exportPDF = () => {
    html2canvas(document.querySelector(".dashboard")).then((canvas) => {
      const pdf = new jsPDF("landscape");
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 10, 10, 280, 160);
      pdf.save("Business_Analytics_Dashboard.pdf");
    });
  };

  if (!summary) return <p className="loading">Loading...</p>;

  const filteredProducts =
    selectedProduct === "All"
      ? productData
      : productData.filter((p) => p.product === selectedProduct);

  return (
    <div className={`dashboard ${theme}`}>
      {/* ================= HEADER ================= */}
      <div className="dashboard-header">
        <h1>
          📊 Business Analytics Dashboard
          {isStreaming && <span className="live-badge">● LIVE</span>}
        </h1>

        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? "🌞 Light Mode" : "🌙 Dark Mode"}
          </button>

          <button className="export-btn" onClick={exportPDF}>
            📄 Export PDF
          </button>
        </div>
      </div>

      {/* ================= KPI CARDS ================= */}
      <div className="card-grid">
        <SummaryCard
          title="Total Revenue"
          value={`₹ ${summary.total_revenue}`}
          icon="💰"
          trend={12}
          onClick={() => setSelectedCard("revenue")}
        />

        <SummaryCard
          title="Total Orders"
          value={summary.total_orders}
          icon="📦"
          trend={-5}
          onClick={() => setSelectedCard("orders")}
        />

        <SummaryCard
          title="Top Product"
          value={summary.top_product}
          icon="⭐"
          onClick={() => setSelectedCard("product")}
        />
      </div>

      {/* ================= AI INSIGHTS ================= */}
      {selectedCard && (
        <div className="info-panel">
          {selectedCard === "revenue" && (
            <AIInsight text="📈 Revenue is trending upward. Focus on scaling high-margin products." />
          )}
          {selectedCard === "orders" && (
            <AIInsight text="⚠️ Orders dipped slightly. Targeted promotions may improve conversions." />
          )}
          {selectedCard === "product" && (
            <AIInsight text="🥇 Laptop dominates revenue. Cross-sell accessories to increase AOV." />
          )}
        </div>
      )}

      {/* ================= FILTER ================= */}
      <select
        className="product-filter"
        value={selectedProduct}
        onChange={(e) => setSelectedProduct(e.target.value)}
      >
        <option value="All">All Products</option>
        {productData.map((p) => (
          <option key={p.product} value={p.product}>
            {p.product}
          </option>
        ))}
      </select>

      {/* ================= CHARTS ================= */}
      <div className="charts-grid">
        <RevenueBarChart data={filteredProducts} />
        <MonthlyRevenueChart data={monthlyData} />
      </div>

      {/* ================= RECOMMENDATION ANALYSIS ================= */}
      <RecommendationPanel />

      {/* ================= KEY INSIGHTS ================= */}
      <div className="insights">
        <h2>📌 Key Insights</h2>
        <ul>
          <li>📈 Revenue grew <b>+18%</b> month-over-month</li>
          <li>🥇 <b>{summary.top_product}</b> contributes the highest revenue</li>
          <li>⚠️ February recorded the lowest sales volume</li>
          <li>💡 High-value products drive most of the income</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
