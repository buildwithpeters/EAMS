// Imports
import { useState } from "react"

import {
  Download,
  Upload,
  Plus,
  ChevronDown
} from "lucide-react"

import "./AssetRegisterHeading.css"


// Props Definition
interface AssetRegisterHeadingProps {
  onAddAsset: () => void
  onExportAll: ()=> void
  onExportFiltered: ()=> void
  onImport:()=> void
}


// Asset Register Heading Component
function AssetRegisterHeading({
  onAddAsset,
  onExportAll,
  onExportFiltered,
  onImport
}: AssetRegisterHeadingProps) {

  // Export Dropdown State
  const [showExportDropdown, setShowExportDropdown] = useState(false)


  return (
    <section className="asset-register-heading">

      <div className="asset-register-heading__text">
        <h1>Asset Register</h1>
        <p>Manage and monitor your organization's assets.</p>
      </div>


      <div className="asset-register-heading__actions">

        {/* Export Button */}
        <div className="asset-register-heading__export-wrapper">

          <button
            className="asset-register-heading__button"
            onClick={() =>
              setShowExportDropdown((previousState) => !previousState)
            }
          >
            <Download size={16} />
            <span>Export</span>
            <ChevronDown size={15} />
          </button>


          {/* Export Dropdown */}
          {showExportDropdown && (
            <div className="asset-register-heading__export-dropdown">

              <button
                 onClick={()=>{
                    onExportAll()
                    setShowExportDropdown(false)
                 }}
                
                >
                Export All Assets
              </button>

              <button
                onClick={()=>{
                    onExportFiltered()
                    setShowExportDropdown(false)
                }}
              
              >
                Export Filtered Assets
              </button>

            </div>
          )}

        </div>


        {/* Import Button */}
        <button className="asset-register-heading__button"
                onClick={onImport}
        >
          <Upload size={16} />
          <span>Import</span>
        </button>


        {/* Add New Asset Button */}
        <button
          className="asset-register-heading__button asset-register-heading__button--primary"
          onClick={onAddAsset}
        >
          <Plus size={17} />
          <span>Add New Asset</span>
        </button>

      </div>

    </section>
  )
}

export default AssetRegisterHeading