import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const RevenueBarChart = ({ data }) => {
  if (!Array.isArray(data) || data.length === 0) return null;

  return (
    <div className="chart-box">
      <h2>Revenue by Product</h2>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data}>
          <XAxis dataKey="product" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="revenue"
            fill="#facc15"
            radius={[10, 10, 0, 0]}
            animationDuration={1200}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueBarChart;
