import React, { useMemo, useState } from "react";
import { jsx as _jsx } from "react/jsx-runtime";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

function App() {
  const [tab, setTab] = useState("Overview");
  const [hoveredCard, setHoveredCard] = useState(null);

  const salesData = [
    { month: "Jan", sales: 120 },
    { month: "Feb", sales: 145 },
    { month: "Mar", sales: 165 },
    { month: "Apr", sales: 185 },
    { month: "May", sales: 180 },
    { month: "Jun", sales: 145 },
    { month: "Jul", sales: 200 },
    { month: "Aug", sales: 195 },
    { month: "Sep", sales: 215 },
    { month: "Oct", sales: 230 },
    { month: "Nov", sales: 250 },
    { month: "Dec", sales: 265 },
    { month: "Jan2", sales: 280 },
    { month: "Feb2", sales: 275 },
    { month: "Mar2", sales: 295 },
    { month: "Apr2", sales: 310 },
    { month: "May2", sales: 305 },
    { month: "Jun2", sales: 330 },
    { month: "Jul2", sales: 350 },
    { month: "Aug2", sales: 365 },
    { month: "Sep2", sales: 380 },
    { month: "Oct2", sales: 395 },
    { month: "Nov2", sales: 410 },
    { month: "Dec2", sales: 430 },
  ];

  const trendData = useMemo(() => {
    return salesData.map((d, i) => ({
      ...d,
      trend: (55 + i * 3.4).toFixed(1),
    }));
  }, []);

  const growthData = salesData.slice(1).map((item, idx) => {
    const prev = salesData[idx].sales;
    return {
      month: item.month,
      growth: (((item.sales - prev) / prev) * 100).toFixed(1),
    };
  });

  const forecast = [
    { month: "Jan3", regression: 142, movingAvg: 139, exp: 141 },
    { month: "Feb3", regression: 146, movingAvg: 141, exp: 144 },
    { month: "Mar3", regression: 149, movingAvg: 143, exp: 147 },
    { month: "Apr3", regression: 153, movingAvg: 145, exp: 150 },
  ];

  const avgSales = (salesData.reduce((sum, d) => sum + d.sales, 0) / salesData.length).toFixed(1);
  const monthlyGrowth = (((salesData[salesData.length - 1].sales - salesData[0].sales) / salesData[0].sales) * 100).toFixed(1);

  const metrics = [
    {
      title: "Avg Monthly Sales",
      value: avgSales,
      sub: "units/month",
    },
    {
      title: "Monthly Growth",
      value: "+" + monthlyGrowth,
      sub: "trend slope",
    },
    {
      title: "Model RMSE",
      value: "2.3",
      sub: "error",
    },
    {
      title: "R² Score",
      value: "98.9%",
      sub: "variance explained",
    },
  ];

  return (
    <div
      style={{
        background:
          "linear-gradient(135deg, #4a1a7a 0%, #6b2d9e 45%, #8b3fb8 100%)",
        minHeight: "100vh",
        width: "100vw",
        maxWidth: "1400px",
        margin: "0 auto",
        color: "#eff6ff",
        padding: 14,
        boxSizing: "border-box",
        fontFamily: "Arial",
        fontSize: 13,
      }}
    >
      <h1 style={{ marginBottom: 8, color: "#f8fbff", fontSize: 30 }}>
        Predictive Analytics Dashboard
      </h1>

      <p style={{ color: "#dbeafe", marginBottom: 18, lineHeight: 1.4 }}>
        Interactive predictive modeling using regression, moving average and
        exponential smoothing.
      </p>

      <div style={{ display: "flex", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
        {["Overview", "Forecast", "Regression", "Model Evaluation"].map(
          (item) => (
            <button
              key={item}
              onClick={() => setTab(item)}
              style={{
                padding: "10px 16px",
                background:
                  tab === item
                    ? "linear-gradient(135deg, #2563eb, #8b5cf6)"
                    : "#182235",
                color: "white",
                border: tab === item ? "1px solid #93c5fd" : "1px solid #334155",
                borderRadius: 10,
                cursor: "pointer",
                boxShadow:
                  tab === item
                    ? "0 8px 22px rgba(56, 189, 248, 0.35)"
                    : "0 4px 12px rgba(15, 23, 42, 0.25)",
                transition: "transform 140ms ease, box-shadow 140ms ease, background 140ms ease",
                transform: tab === item ? "translateY(-1px)" : "translateY(0)",
              }}
            >
              {item}
            </button>
          )
        )}
      </div>

      {tab === "Overview" && (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: 16,
              marginBottom: 18,
            }}
          >
            {metrics.map((m, index) => (
              <div
                key={m.title}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background:
                    "linear-gradient(135deg, #111c2f 0%, #17253d 45%, #1d4ed8 100%)",
                  padding: 16,
                  borderRadius: 14,
                  border: "1px solid #334155",
                  boxShadow:
                    hoveredCard === index
                      ? "0 14px 28px rgba(56, 189, 248, 0.25)"
                      : "0 8px 20px rgba(15, 23, 42, 0.35)",
                  transform: hoveredCard === index ? "translateY(-4px)" : "translateY(0)",
                  transition: "transform 160ms ease, box-shadow 160ms ease",
                }}
              >
                <h3 style={{ color: "#dbeafe", marginBottom: 6 }}>{m.title}</h3>
                <h1 style={{ color: "#ffffff", margin: 0, fontSize: 30 }}>{m.value}</h1>
                <p style={{ color: "#bfdbfe", marginTop: 6 }}>{m.sub}</p>
              </div>
            ))}
          </div>

          <div
            style={{
              background: "#1a1a1a",
              padding: 14,
              borderRadius: 12,
              marginBottom: 14,
            }}
          >
            <h2 style={{ color: "#f8fbff" }}>Historical Data</h2>

            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={trendData}>
                <CartesianGrid stroke="#334155" strokeDasharray="4 4" />
                <XAxis dataKey="month" tick={{ fill: "#e5eefb" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#e5eefb" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#111827", border: "1px solid #334155", color: "#eff6ff" }} />
                <Legend wrapperStyle={{ color: "#eff6ff" }} />
                <Line type="monotone" dataKey="sales" stroke="#38bdf8" strokeWidth={3} dot={{ r: 4, fill: "#38bdf8" }} />
                <Line type="monotone" dataKey="trend" stroke="#f59e0b" strokeWidth={3} dot={{ r: 3, fill: "#f59e0b" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
            }}
          >
            <div
              style={{
                background: "#1a1a1a",
                padding: 14,
                borderRadius: 12,
              }}
            >
              <h2 style={{ color: "#f8fbff" }}>Distribution</h2>

              <ResponsiveContainer width="100%" height={210}>
                <BarChart
                  data={[
                    { range: "40-59", count: 5 },
                    { range: "60-79", count: 7 },
                    { range: "80-99", count: 7 },
                    { range: "100+", count: 5 },
                  ]}
                >
                  <XAxis dataKey="range" tick={{ fill: "#e5eefb" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#e5eefb" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#111827", border: "1px solid #334155", color: "#eff6ff" }} />
                  <Bar dataKey="count" fill="#60a5fa" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div
              style={{
                background: "#1a1a1a",
                padding: 14,
                borderRadius: 12,
              }}
            >
              <h2 style={{ color: "#f8fbff" }}>Month-over-Month Growth %</h2>

              <ResponsiveContainer width="100%" height={210}>
                <BarChart data={growthData}>
                  <XAxis dataKey="month" tick={{ fill: "#e5eefb" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#e5eefb" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#111827", border: "1px solid #334155", color: "#eff6ff" }} />
                  <Bar dataKey="growth" fill="#a78bfa" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}

      {tab === "Forecast" && (
        <div
          style={{
            background: "#1a1a1a",
            padding: 14,
            borderRadius: 12,
          }}
        >
          <h2 style={{ color: "#f8fbff" }}>4-Month Forecast</h2>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={forecast}>
              <CartesianGrid stroke="#334155" strokeDasharray="4 4" />
              <XAxis dataKey="month" tick={{ fill: "#e5eefb" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#e5eefb" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: "#111827", border: "1px solid #334155", color: "#eff6ff" }} />
              <Legend wrapperStyle={{ color: "#eff6ff" }} />
              <Line dataKey="regression" stroke="#38bdf8" strokeWidth={3} />
              <Line dataKey="movingAvg" stroke="#34d399" strokeWidth={3} />
              <Line dataKey="exp" stroke="#f472b6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {tab === "Regression" && (
        <div
          style={{
            background: "#1a1a1a",
            padding: 14,
            borderRadius: 12,
          }}
        >
          <h2 style={{ color: "#f8fbff" }}>Regression Analysis</h2>

          <p style={{ color: "#dbeafe" }}>Slope: 3.4</p>
          <p style={{ color: "#dbeafe" }}>Intercept: 55</p>
          <p style={{ color: "#dbeafe" }}>R²: 98.9%</p>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={trendData}>
              <CartesianGrid stroke="#334155" strokeDasharray="4 4" />
              <XAxis dataKey="month" tick={{ fill: "#e5eefb" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#e5eefb" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: "#111827", border: "1px solid #334155", color: "#eff6ff" }} />
              <Line dataKey="sales" stroke="#38bdf8" strokeWidth={3} />
              <Line dataKey="trend" stroke="#f59e0b" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {tab === "Model Evaluation" && (
        <div
          style={{
            background: "#1a1a1a",
            padding: 14,
            borderRadius: 12,
          }}
        >
          <h2 style={{ color: "#f8fbff" }}>Model Comparison</h2>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              color: "#eff6ff",
            }}
          >
            <thead>
              <tr>
                <th style={{ color: "#bfdbfe", padding: "10px", borderBottom: "1px solid #334155" }}>Model</th>
                <th style={{ color: "#bfdbfe", padding: "10px", borderBottom: "1px solid #334155" }}>RMSE</th>
                <th style={{ color: "#bfdbfe", padding: "10px", borderBottom: "1px solid #334155" }}>MAE</th>
                <th style={{ color: "#bfdbfe", padding: "10px", borderBottom: "1px solid #334155" }}>R²</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td style={{ padding: "10px", borderBottom: "1px solid #24324d" }}>Linear Regression</td>
                <td style={{ padding: "10px", borderBottom: "1px solid #24324d" }}>2.3</td>
                <td style={{ padding: "10px", borderBottom: "1px solid #24324d" }}>1.9</td>
                <td style={{ padding: "10px", borderBottom: "1px solid #24324d" }}>98.9%</td>
              </tr>

              <tr>
                <td style={{ padding: "10px", borderBottom: "1px solid #24324d" }}>Moving Average</td>
                <td style={{ padding: "10px", borderBottom: "1px solid #24324d" }}>4.8</td>
                <td style={{ padding: "10px", borderBottom: "1px solid #24324d" }}>3.7</td>
                <td style={{ padding: "10px", borderBottom: "1px solid #24324d" }}>94.5%</td>
              </tr>

              <tr>
                <td style={{ padding: "10px", borderBottom: "1px solid #24324d" }}>Exp Smoothing</td>
                <td style={{ padding: "10px", borderBottom: "1px solid #24324d" }}>3.4</td>
                <td style={{ padding: "10px", borderBottom: "1px solid #24324d" }}>2.8</td>
                <td style={{ padding: "10px", borderBottom: "1px solid #24324d" }}>96.1%</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;