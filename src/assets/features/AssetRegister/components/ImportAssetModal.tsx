// Imports
import { useRef, useState } from "react"

import {
  X,
  Download,
  Upload,
  FileSpreadsheet
} from "lucide-react"

import "./ImportAssetModal.css"


// Props Definition
interface ImportAssetModalProps {
  onClose: () => void
}


// Import Asset Modal Component
function ImportAssetModal({
  onClose
}: ImportAssetModalProps) {

  // File Input Reference
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Selected File State
  const [selectedFile, setSelectedFile] = useState<File | null>(null)


  // Download CSV Template
  const handleDownloadTemplate = () => {

    const headers = [
      "Asset ID",
      "Asset Name",
      "Asset Class",
      "Location",
      "Department",
      "Condition",
      "Operational Status",
      "Acquisition Date"
    ]

    const csvContent = headers.join(",")

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    })

    const url = URL.createObjectURL(blob)

    const link = document.createElement("a")

    link.href = url
    link.download = "asset-import-template.csv"

    document.body.appendChild(link)
    link.click()

    document.body.removeChild(link)

    URL.revokeObjectURL(url)

  }


  // Open File Picker
  const handleChooseFile = () => {
    fileInputRef.current?.click()
  }


  // Handle Selected File
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = event.target.files?.[0]

    if (!file) return

    setSelectedFile(file)

  }


  return (

    <div className="import-modal__overlay">

      <div className="import-modal">

        {/* Modal Header */}
        <div className="import-modal__header">

          <div>
            <h2>Import Assets</h2>
            <p>Upload a file to import assets into your register.</p>
          </div>

          <button
            className="import-modal__close"
            onClick={onClose}
            aria-label="Close import modal"
          >
            <X size={20} />
          </button>

        </div>


        {/* Modal Content */}
        <div className="import-modal__content">

          {/* Download Template */}
          <div className="import-modal__template">

            <div className="import-modal__template-icon">
              <FileSpreadsheet size={22} />
            </div>

            <div className="import-modal__template-text">
              <h3>Download Template</h3>
              <p>Use our template to organize your asset data.</p>
            </div>

            <button
              className="import-modal__template-button"
              onClick={handleDownloadTemplate}
            >
              <Download size={15} />
              <span>Download</span>
            </button>

          </div>


          {/* File Upload Area */}
          <div className="import-modal__upload">

            <div className="import-modal__upload-icon">
              <Upload size={25} />
            </div>

            <h3>Upload Your File</h3>

            <p>
              Select a CSV or Excel file containing your asset records.
            </p>

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xlsx"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />

            <button
              className="import-modal__upload-button"
              onClick={handleChooseFile}
            >
              Choose File
            </button>

            {/* Selected File Name */}
            {selectedFile && (
              <span className="import-modal__upload-format">
                Selected: {selectedFile.name}
              </span>
            )}

            {!selectedFile && (
              <span className="import-modal__upload-format">
                Supported formats: CSV, XLSX
              </span>
            )}

          </div>

        </div>


        {/* Modal Footer */}
        <div className="import-modal__footer">

          <button
            className="import-modal__cancel"
            onClick={onClose}
          >
            Cancel
          </button>

        </div>

      </div>

    </div>

  )

}

export default ImportAssetModal