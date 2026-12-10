
import { X } from 'lucide-react'
import type { Asset } from '../types'
import './AssetDetailsModal.css'



interface AssetDetailsModalProps {
  asset: Asset
  onClose: () => void
}



function AssetDetailsModal({ asset, onClose }: AssetDetailsModalProps) {

  return (
    <div className="asset-details-modal__overlay">

      <div className="asset-details-modal">

        {/* Modal Header */}
        <div className="asset-details-modal__header">

          <div>
            <h2>{asset.name}</h2>
            <p>{asset.id}</p>
          </div>

          <button
            className="asset-details-modal__close"
            onClick={onClose}
            aria-label="Close asset details"
          >
            <X size={20} />
          </button>

        </div>


        {/* Asset Information */}
        <div className="asset-details-modal__content">

          <div className="asset-details-modal__item">
            <span>Asset Class</span>
            <p>{asset.assetClass}</p>
          </div>

          <div className="asset-details-modal__item">
            <span>Location</span>
            <p>{asset.location}</p>
          </div>

          <div className="asset-details-modal__item">
            <span>Department</span>
            <p>{asset.department}</p>
          </div>

          <div className="asset-details-modal__item">
            <span>Condition</span>
            <p>{asset.condition}</p>
          </div>

          <div className="asset-details-modal__item">
            <span>Operational Status</span>
            <p>{asset.operationalStatus}</p>
          </div>

          <div className="asset-details-modal__item">
            <span>Acquisition Date</span>
            <p>{asset.acquisitionDate}</p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default AssetDetailsModal