import { useEffect, useState } from "react";
import SummaryCard from "../components/SummaryCard";
import RevenueBarChart from "../components/RevenueBarChart";
import MonthlyRevenueChart from "../components/MonthlyRevenueChart";
import {
  getSummary,
  getRevenueByProduct,
  getMonthlyRevenue,
} from "../services/api";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "../styles/Dashboard.css";
import AIInsight from "../components/AIInsight";


const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [productData, setProductData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [theme, setTheme] = useState("dark");
  const [selectedProduct, setSelectedProduct] = useState("All");

  useEffect(() => {
    getSummary().then(setSummary);
    getRevenueByProduct().then(setProductData);
    getMonthlyRevenue().then(setMonthlyData);
  }, []);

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
      <h1>📊 Business Analytics Dashboard</h1>

      <button className="theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
      </button>

      <button className="export-btn" onClick={exportPDF}>📄 Export PDF</button>

      <div className="card-grid">
        <SummaryCard
          title="Total Revenue"
          value={`₹ ${summary.total_revenue}`}
          icon="💰"
          trend={12}
          gradient="linear-gradient(135deg,#667eea,#764ba2)"
          onClick={() => setSelectedCard("revenue")}
        />
        <SummaryCard
          title="Total Orders"
          value={summary.total_orders}
          icon="📦"
          trend={-5}
          gradient="linear-gradient(135deg,#43cea2,#185a9d)"
          onClick={() => setSelectedCard("orders")}
        />
        <SummaryCard
          title="Top Product"
          value={summary.top_product}
          icon="⭐"
          gradient="linear-gradient(135deg,#f7971e,#ffd200)"
          onClick={() => setSelectedCard("product")}
        />
      </div>

      {selectedCard && (
        <div className="info-panel">
          {selectedCard === "revenue" && (
  <AIInsight text="Revenue is growing steadily. Consider expanding high-performing product categories." />
)}

{selectedCard === "orders" && (
  <AIInsight text="Order volume dipped slightly. Promotional offers could improve conversions." />
)}

{selectedCard === "product" && (
  <AIInsight text="Laptop dominates revenue. Bundling accessories may increase AOV." />
)}

        </div>
      )}

      <select
        className="product-filter"
        value={selectedProduct}
        onChange={(e) => setSelectedProduct(e.target.value)}
      >
        <option value="All">All Products</option>
        {productData.map((p) => (
          <option key={p.product} value={p.product}>{p.product}</option>
        ))}
      </select>

      <div className="charts-grid">
        <RevenueBarChart data={filteredProducts} />
        <MonthlyRevenueChart data={monthlyData} />
      </div>
      {/* 📊 Insights Section */}
<div className="insights">
  <h2>📌 Key Insights</h2>

  <ul>
    <li>📈 Revenue grew <b>+18%</b> compared to last month</li>
    <li>🥇 <b>{summary.top_product}</b> contributes the highest revenue</li>
    <li>⚠️ February shows the lowest sales — needs attention</li>
    <li>💡 High-value products drive most of the income</li>
  </ul>
</div>

    </div>
  );
};

export default Dashboard;
