"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

function DashboardTooltip({ active, payload, label, formatter }) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="chart-tooltip">
      {label ? <strong>{label}</strong> : null}
      <div className="chart-tooltip__list">
        {payload.map((item) => (
          <div key={`${item.dataKey}-${item.name}`} className="chart-tooltip__item">
            <div className="flex items-center gap-2">
              <span
                className="chart-tooltip__dot"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.name}</span>
            </div>
            <strong>{formatter ? formatter(item.value) : item.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChartLegend() {
  return (
    <Legend
      verticalAlign="top"
      align="left"
      iconType="circle"
      wrapperStyle={{ paddingBottom: 16, fontSize: 12 }}
    />
  );
}

export function TrendLineChart({
  data,
  lines,
  valueSuffix = ""
}) {
  const formatter = (value) => `${value.toLocaleString()}${valueSuffix}`;

  return (
    <div className="recharts-shell">
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data} margin={{ top: 12, right: 12, left: -18, bottom: 0 }}>
          <CartesianGrid stroke="#e4ebf5" strokeDasharray="4 8" vertical={false} />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#7a8cab", fontSize: 12 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#7a8cab", fontSize: 12 }}
          />
          <Tooltip content={<DashboardTooltip formatter={formatter} />} />
          <ChartLegend />
          {lines.map((line) => (
            <Line
              key={line.key}
              type="monotone"
              dataKey={line.key}
              name={line.name}
              stroke={line.color}
              strokeWidth={3}
              dot={{ r: 4, strokeWidth: 0, fill: line.color }}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function TrendBarChart({
  data,
  color = "#ef5a5a",
  dataKey = "value",
  name = "Value"
}) {
  return (
    <div className="recharts-shell">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} margin={{ top: 12, right: 12, left: -18, bottom: 0 }}>
          <CartesianGrid stroke="#e4ebf5" strokeDasharray="4 8" vertical={false} />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#7a8cab", fontSize: 12 }}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#7a8cab", fontSize: 12 }}
          />
          <Tooltip content={<DashboardTooltip formatter={(value) => value.toLocaleString()} />} />
          <Bar dataKey={dataKey} name={name} radius={[10, 10, 0, 0]} fill={color} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SummaryDonutChart({ data, centerLabel, centerValue }) {
  return (
    <div className="dashboard-donut">
      <div className="recharts-shell recharts-shell--donut">
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Tooltip content={<DashboardTooltip formatter={(value) => value.toLocaleString()} />} />
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              innerRadius={68}
              outerRadius={92}
              paddingAngle={2}
              cornerRadius={8}
              stroke="transparent"
            >
              {data.map((entry) => (
                <Cell key={entry.label} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="dashboard-donut__center">
          <strong>{centerValue}</strong>
          <span>{centerLabel}</span>
        </div>
      </div>

      <div className="legend-list">
        {data.map((item) => (
          <div key={item.label} className="legend-item">
            <div className="flex items-center gap-2.5">
              <span
                className="status-dot h-3 w-3"
                style={{ background: item.color }}
              />
              <span className="text-sm text-slate-600">{item.label}</span>
            </div>
            <strong className="text-sm font-semibold text-slate-900">
              {item.value.toLocaleString()}
            </strong>
          </div>
        ))}
      </div>
    </div>
  );
}
