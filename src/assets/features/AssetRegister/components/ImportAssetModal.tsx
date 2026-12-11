// Imports
import { useRef, useState } from "react"
import type { CsvAssetRow } from "./ImportAssetTypes"

import {
  X,
  Download,
  Upload,
  FileSpreadsheet
} from "lucide-react"

import Papa from "papaparse"

import "./ImportAssetModal.css"


// Props Definition
interface ImportAssetModalProps {
  onClose: () => void
  onParsed: (rows: CsvAssetRow[]) => void
}


// IMPORT ASSET MODAL COMPONENT
function ImportAssetModal({
  onClose,
  onParsed
}: ImportAssetModalProps) {

  // File Input Reference
  const fileInputRef = useRef<HTMLInputElement>(null)


  // Selected File State
  const [selectedFile, setSelectedFile] = useState<File | null>(null)


  // Import Error State
  const [importError, setImportError] = useState<string>("")


  // Invalid Row Count State
  const [invalidRowCount, setInvalidRowCount] = useState<number>(0)


  // DOWNLOAD CSV TEMPLATE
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


  // OPEN FILE PICKER
  const handleChooseFile = () => {

    fileInputRef.current?.click()

  }


  // HANDLE SELECTED FILE
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = event.target.files?.[0]

    if (!file) return


    // Check File Extension
    if (!file.name.toLowerCase().endsWith(".csv")) {

      setImportError("Please select a valid CSV file.")

      return

    }


    // Save Selected File
    setSelectedFile(file)


    // Reset Previous Validation Results
    setImportError("")
    setInvalidRowCount(0)


    // Create FileReader
    const reader = new FileReader()


    // Execute When File Reading Finishes
    reader.onload = () => {

      const content = reader.result

      if (typeof content === "string") {

        // Parse CSV
        Papa.parse<CsvAssetRow>(content, {

          header: true,

          skipEmptyLines: true,

          complete: (results) => {


            // CHECK REQUIRED HEADERS
            const requiredHeaders = [
              "Asset ID",
              "Asset Name",
              "Asset Class",
              "Location",
              "Department",
              "Condition",
              "Operational Status",
              "Acquisition Date"
            ]


            const uploadedHeaders = results.meta.fields ?? []


            const missingHeaders = requiredHeaders.filter(
              (header) => !uploadedHeaders.includes(header)
            )


            // Stop If Headers Are Missing
            if (missingHeaders.length > 0) {

              setImportError(
                `Missing required columns: ${missingHeaders.join(", ")}`
              )

              setInvalidRowCount(0)

              return

            }


            // VALIDATE INDIVIDUAL ASSET RECORDS
            const validRows = results.data.filter((row) => {

              return (
                row["Asset ID"]?.trim() &&
                row["Asset Name"]?.trim() &&
                row["Asset Class"]?.trim() &&
                row.Location?.trim() &&
                row.Department?.trim() &&
                row.Condition?.trim() &&
                row["Operational Status"]?.trim() &&
                row["Acquisition Date"]?.trim()
              )

            })


            // COUNT INVALID RECORDS
            const invalidRows = results.data.length - validRows.length

            setInvalidRowCount(invalidRows)


            // CHECK IF VALID RECORDS EXIST
            if (validRows.length === 0) {

              setImportError(
                "No valid asset records were found in this file."
              )

              return

            }


            // CLEAR PREVIOUS ERRORS
            setImportError("")


            // SEND RECORDS TO PARENT COMPONENT
            onParsed(validRows)


            console.log("Valid CSV records:", validRows)

          }

        })

      }

    }


    // HANDLE FILE READING ERRORS
    reader.onerror = () => {

      setImportError("Unable to read the selected file.")

    }


    // START READING FILE
    reader.readAsText(file)

  }


  // COMPONENT JSX
  return (

    <div className="import-modal__overlay">

      <div className="import-modal">


        {/* Modal Header */}
        <div className="import-modal__header">

          <div>
            <h2>Import Assets</h2>

            <p>
              Upload a file to import assets into your register.
            </p>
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

              <p>
                Use our template to organize your asset data.
              </p>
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
              Select a CSV file containing your asset records.
            </p>


            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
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
                Supported format: CSV
              </span>

            )}


            {/* Import Error */}
            {importError && (

              <p className="import-modal__upload-error">
                {importError}
              </p>

            )}


            {/* Invalid Records */}
            {invalidRowCount > 0 && (

              <p className="import-modal__upload-error">

                {invalidRowCount} record(s) skipped because they contain missing information.

              </p>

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