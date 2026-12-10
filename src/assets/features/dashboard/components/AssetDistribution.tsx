import { BarChart3 } from 'lucide-react'

import './AssetDistribution.css'
import AssetsByCLass from './AssetsByClass'
import AssetsByLocation from './AssetsByLocation'

function AssetDistribution() {
  return (
    <section className="asset-distribution">
      <div className="asset-distribution__header">
        <div className="asset-distribution__title">
          <BarChart3 size={20} />

          <div>
            <h2>Asset Distribution</h2>
            <p>
              How your assets are categorized and where they are located
            </p>
          </div>
        </div>
      </div>

      <div className="asset-distribution__charts">
        <AssetsByCLass />
        <AssetsByLocation />

      </div>
    </section>
  )
}

export default AssetDistribution