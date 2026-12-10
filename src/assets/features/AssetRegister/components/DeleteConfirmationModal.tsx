// Imports
import { AlertTriangle, X } from "lucide-react"
import "./DeleteConfirmationModal.css"


// Props Definition
interface DeleteConfirmationModalProps {
  selectedCount: number
  assetName?: string
  onCancel: () => void
  onConfirm: () => void
}


// Delete Confirmation Modal Component
function DeleteConfirmationModal({
  selectedCount,
  assetName,
  onCancel,
  onConfirm
}: DeleteConfirmationModalProps) {

  return (
    <div className="delete-modal__overlay">

      {/* Modal Container */}
      <div className="delete-modal">

        {/* Modal Header */}
        <div className="delete-modal__header">

          <div className="delete-modal__icon">
            <AlertTriangle size={24} />
          </div>

          <button onClick={onCancel} aria-label="Close modal">
            <X size={20} />
          </button>

        </div>

        {/* Modal Content */}
        <div className="delete-modal__content">

          <h2>
            {assetName ? "Delete Asset?" : "Delete Selected Assets?"}
          </h2>

          <p>
            {assetName ? (
              <>
                Are you sure you want to delete{" "}
                <strong>{assetName}</strong>?
                This action cannot be undone.
              </>
            ) : (
              <>
                Are you sure you want to delete{" "}
                <strong>{selectedCount}</strong>{" "}
                selected asset(s)? This action cannot be undone.
              </>
            )}
          </p>

        </div>

        {/* Modal Actions */}
        <div className="delete-modal__actions">

          <button
            className="delete-modal__cancel"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="delete-modal__confirm"
            onClick={onConfirm}
          >
            {assetName ? "Delete Asset" : "Delete Assets"}
          </button>

        </div>

      </div>

    </div>
  )
}

export default DeleteConfirmationModal