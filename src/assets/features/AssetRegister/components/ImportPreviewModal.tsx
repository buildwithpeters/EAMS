// Imports
import { X } from "lucide-react"
import type { CsvAssetRow } from "./ImportAssetTypes"
import "./ImportPreviewModal.css"

// Types
interface ImportPreviewModalProps {
  parsedRows: CsvAssetRow[]
  duplicateRows: CsvAssetRow[]
  onClose: () => void
  onConfirm: () => void
}

// Component
const ImportPreviewModal = ({
  parsedRows,
  onClose,
  onConfirm,
  duplicateRows,
}: ImportPreviewModalProps) => {

  return (
    <div className="import-preview__overlay">

      <div className="import-preview">

        {/* Header */}
        <div className="import-preview__header">

          <div>
            <h2>Import Preview</h2>

            <p>
              Review your asset records before importing them.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="import-preview__close"
          >
            <X size={20} />
          </button>

        </div>

        {/* Summary */}
        <div className="import-preview__summary">

          <span>
            {parsedRows.length} valid asset records ready for import
          </span>
          <span>
            {duplicateRows.length} duplicate records skipped
          </span>

        </div>

        {/* Table */}
        <div className="import-preview__table-container">

          <table>

            <thead>
              <tr>
                <th>Asset ID</th>
                <th>Asset Name</th>
                <th>Asset Class</th>
                <th>Location</th>
                <th>Department</th>
                <th>Condition</th>
                <th>Operational Status</th>
                <th>Acquisition Date</th>
              </tr>
            </thead>

            <tbody>

              {parsedRows.map((row, index) => (

                <tr key={`${row["Asset ID"]}-${index}`}>

                  <td>{row["Asset ID"]}</td>
                  <td>{row["Asset Name"]}</td>
                  <td>{row["Asset Class"]}</td>
                  <td>{row.Location}</td>
                  <td>{row.Department}</td>
                  <td>{row.Condition}</td>
                  <td>{row["Operational Status"]}</td>
                  <td>{row["Acquisition Date"]}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* Footer */}
        <div className="import-preview__footer">

          <button
            type="button"
            onClick={onClose}
            className="import-preview__cancel"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="import-preview__confirm"
          >
            Confirm Import
          </button>

        </div>

      </div>

    </div>
  )
}

// Export
export default ImportPreviewModal