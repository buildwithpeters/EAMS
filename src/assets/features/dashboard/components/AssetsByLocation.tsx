import { ChevronRight } from 'lucide-react'
import './AssetsByLocation.css'

const locations = [
  { name: 'Terminal 1', value: 320, color: '#3296df' },
  { name: 'Terminal 2', value: 248, color: '#16a6a0' },
  { name: 'Main Building', value: 186, color: '#f28c28' },
  { name: 'Parking Area', value: 142, color: '#ef8c9a' },
  { name: 'Administration', value: 118, color: '#9275d8' },
  { name: 'Plant Room', value: 96, color: '#8054c7' },
  { name: 'External Area', value: 78, color: '#f0b92e' },
  { name: 'Maintenance Workshop', value: 54, color: '#3296df' },
  { name: 'Other', value: 32, color: '#cbd5e1' },
  { name: 'Generator House', value: 26, color: '#16a6a0' },
  
]

const maxValue = 400

function AssetsByLocation() {
  return (
    <article className="assets-by-location">

      <div className="assets-by-location__header">
        <h3>Assets by Location</h3>

        <button className="assets-by-location__view">
          View all
          <ChevronRight size={12} />
        </button>
      </div>

      <div className="assets-by-location__chart">

        {locations.map((item) => (
          <div className="assets-by-location__row" key={item.name}>

            <span className="assets-by-location__label">
              {item.name}
            </span>

            <div className="assets-by-location__bar-track">
              <div
                className="assets-by-location__bar"
                style={{
                  width: `${(item.value / maxValue) * 100}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>

            <span className="assets-by-location__value">
              {item.value}
            </span>

          </div>
        ))}

        <div className="assets-by-location__axis">
          <span></span>

          <div className="assets-by-location__axis-labels">
            <span>0</span>
            <span>100</span>
            <span>200</span>
            <span>300</span>
            <span>400</span>
          </div>

          <span></span>
        </div>

      </div>

    </article>
  )
}

export default AssetsByLocation