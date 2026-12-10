// Imports
import { CheckCircle2 } from 'lucide-react'

import './AssetSuccessModal.css'


// Asset Success Modal Component
function AssetSuccessModal() {

  return (
    <div className="asset-success-modal__overlay">

      <div className="asset-success-modal">

        {/* Success Icon */}
        <div className="asset-success-modal__icon">
          <CheckCircle2 size={42} />
        </div>


        {/* Success Message */}
        <div className="asset-success-modal__content">
          <h2>Asset Added Successfully!</h2>

          <p>
            Your new asset has been successfully added to the Asset Register.
          </p>
        </div>

      </div>

    </div>
  )
}

export default AssetSuccessModal