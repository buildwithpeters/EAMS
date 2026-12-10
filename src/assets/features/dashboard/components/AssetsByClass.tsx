import { ChevronRight } from 'lucide-react'
import './AssetsByClass.css'

const assetClasses = [
  { name: 'Electrical & Power Systems', value: 180, color: '#3296df' },
  { name: 'Mechanical Systems', value: 145, color: '#16a6a0' },
  { name: 'Fire & Life Safety Systems', value: 102, color: '#f28c28' },
  { name: 'Security & Surveillance', value: 86, color: '#ef5350' },
  { name: 'Civil & Structural', value: 74, color: '#9275d8' },
  { name: 'Water & Drainage', value: 64, color: '#3976d5' },
  { name: 'ICT & Communication', value: 52, color: '#8054c7' },
  { name: 'Passenger Facilities & Amenities', value: 42, color: '#f0b92e' },
  { name: 'Other', value: 29, color: '#ed9ca6' },
]

const maxValue = 200

function AssetsByClass() {
  return (
    <article className="assets-by-class">

      <div className="assets-by-class__header">
        <h3>Assets by Class</h3>

        <button className="assets-by-class__view">
          View all
          <ChevronRight size={12} />
        </button>
      </div>

      <div className="assets-by-class__chart">

        {assetClasses.map((item) => (
          <div className="assets-by-class__row" key={item.name}>

            <span className="assets-by-class__label">
              {item.name}
            </span>

            <div className="assets-by-class__bar-track">
              <div
                className="assets-by-class__bar"
                style={{
                  width: `${(item.value / maxValue) * 100}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>

            <span className="assets-by-class__value">
              {item.value}
            </span>

          </div>
        ))}

        <div className="assets-by-class__axis">
          <span></span>

          <div className="assets-by-class__axis-labels">
            <span>0</span>
            <span>50</span>
            <span>100</span>
            <span>150</span>
            <span>200</span>
          </div>

          <span></span>
        </div>

      </div>

    </article>
  )
}

export default AssetsByClass