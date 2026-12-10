import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

import { Clock3 } from 'lucide-react'

import './ConditionDistribution.css'

const conditionData = [
  { name: 'Good', value: 464, percentage: 52, color: '#10a572' },
  { name: 'Fair', value: 214, percentage: 24, color: '#f5b91b' },
  { name: 'Poor', value: 125, percentage: 14, color: '#f58220' },
  { name: 'Critical', value: 60, percentage: 7, color: '#ef4444' },
  { name: 'Unassessed', value: 29, percentage: 3, color: '#64748b' },
]

function ConditionDistribution() {
  return (
    <article className="condition-distribution">

      {/* Card heading */}
      <div className="condition-distribution__heading">
        <Clock3 size={18} />

        <div>
          <h3>Condition Distribution</h3>
          <p>Based on 892 assessed assets (72% of total)</p>
        </div>
      </div>

      {/* Chart and legend */}
      <div className="condition-distribution__content">

        {/* Doughnut chart */}
        <div className="condition-distribution__chart">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={conditionData}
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

  const radius = innerRadius + (outerRadius - innerRadius) * 0.50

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
                {conditionData.map((item) => (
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
          <div className="condition-distribution__center">
            <strong>892</strong>
            <span>assessed assets</span>
          </div>
        </div>

        {/* Chart legend */}
        <div className="condition-distribution__legend">

          {conditionData.map((item) => (
            <div
              className="condition-distribution__legend-item"
              key={item.name}
            >
              <span
                className="condition-distribution__dot"
                style={{ backgroundColor: item.color }}
              />

              <span className="condition-distribution__name">
                {item.name}
              </span>

              <span className="condition-distribution__value">
                {item.value}
              </span>

              <span className="condition-distribution__percentage">
                {item.percentage}%
              </span>
            </div>
          ))}

        </div>

      </div>
    </article>
  )
}

export default ConditionDistribution