import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

import { ActivitySquare} from 'lucide-react'

import './OperationalStatus.css'

const operationalData = [
  { name: 'Operational', value: 848, percentage: 68, color: '#10a572' },
  { name: 'Partially Operational', value: 150, percentage: 12, color: '#f5b91b' },
  { name: 'Non-operational', value: 98, percentage: 8, color: '#f58220' },
  { name: 'Under Maintenance', value: 102, percentage: 8, color: '#ef4444' },
  { name: 'Unknown', value: 54, percentage: 4, color: '#64748b' },
]

function OperationalStatus() {
  return (
    <article className="condition-distribution">

      {/* Card heading */}
      <div className="condition-distribution__heading">
        <ActivitySquare size={18} />

        <div>
          <h3>Operational Status</h3>
          <p>Current operational state of your assets</p>
        </div>
      </div>

      <div className="operational-status__content">

        {/* Doughnut chart */}
        <div className="operational-status__chart">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={operationalData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius="65%"
                outerRadius="95%"
                paddingAngle={1}
                stroke="none"
                labelLine={false}
                label={(props) => {
  const {
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  } = props

  if (
    cx === undefined ||
    cy === undefined ||
    midAngle === undefined ||
    innerRadius === undefined ||
    outerRadius === undefined ||
    percent === undefined
  ) {
    return null
  }

  const RADIAN = Math.PI / 180

  const radius = innerRadius + (outerRadius - innerRadius) * 0.55

  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)

  return (
    <text
      x={x}
      y={y}
      fill="#ffffff"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={11}
      fontWeight={600}
    >
      {`${Math.round(percent * 100)}%`}
    </text>
  )
}}
              >
                {operationalData.map((item) => (
                  <Cell
                    key={item.name}
                    fill={item.color}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          {/* Centre label */}
          <div className="operational-status__center">
            <strong>892</strong>
            <span>assessed assets</span>
          </div>
        </div>

        {/* Chart legend */}
        <div className="operational-status__legend">

          {operationalData.map((item) => (
            <div
              className="operational-status__legend-item"
              key={item.name}
            >
              <span
                className="operational-status__dot"
                style={{ backgroundColor: item.color }}
              />

              <span className="operational-status__name">
                {item.name}
              </span>

              <span className="operational-status__value">
                {item.value}
              </span>

              <span className="operational-status__percentage">
                {item.percentage}%
              </span>
            </div>
          ))}

        </div>

      </div>
    </article>
  )
}

export default OperationalStatus