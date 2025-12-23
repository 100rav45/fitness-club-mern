import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line
} from "recharts";

export default function DashboardCharts({ memberGrowth }) {
  return (
    <div className="charts-grid">
      <div className="chart-card">
        <h3>Member Growth</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={memberGrowth}>
            <XAxis dataKey="month" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Bar dataKey="members" fill="#ff4d4d" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
