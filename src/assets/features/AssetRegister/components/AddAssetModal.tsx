// Imports
import { useState } from "react"
import { X } from "lucide-react"
import type { Asset } from "../types"

import "./AddAssetModal.css"


// Props Definition
interface AddAssetModalProps {
  onClose: () => void
  onSave: (asset: Asset) => void
  initialAsset?: Asset
}


// Empty Asset Template
const emptyAsset: Asset = {
  id: "",
  name: "",
  assetClass: "",
  location: "",
  department: "",
  condition: "",
  operationalStatus: "",
  acquisitionDate: ""
}


// Convert Date Into HTML Date Input Format
const formatDateForInput = (date: string): string => {

  if (!date) return ""

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) return ""

  const year = parsedDate.getFullYear()
  const month = String(parsedDate.getMonth() + 1).padStart(2, "0")
  const day = String(parsedDate.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}


// Add / Edit Asset Modal Component
function AddAssetModal({
  onClose,
  onSave,
  initialAsset
}: AddAssetModalProps) {


  // Form State
  const [formData, setFormData] = useState<Asset>(() =>

    initialAsset
      ? {
          ...initialAsset,
          acquisitionDate: formatDateForInput(initialAsset.acquisitionDate)
        }
      : emptyAsset

  )


  // Handle Input Changes
  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {

    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }))

  }


  // Handle Form Submission
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {

    event.preventDefault()

    onSave(formData)

  }


  // Component JSX
  return (
    <div className="add-asset-modal__overlay">

      <div className="add-asset-modal">


        {/* Modal Header */}
        <div className="add-asset-modal__header">

          <div>

            <h2>
              {initialAsset ? "Edit Asset" : "Add New Asset"}
            </h2>

            <p>
              {initialAsset
                ? "Update the information for this asset."
                : "Enter the details of the asset you want to register."}
            </p>

          </div>

          <button onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>

        </div>


        {/* Asset Form */}
        <form onSubmit={handleSubmit}>

          <div className="add-asset-modal__form-grid">


            {/* Asset ID */}
            <div className="add-asset-modal__field">

              <label htmlFor="id">Asset ID</label>

              <input
                type="text"
                id="id"
                name="id"
                value={formData.id}
                onChange={handleChange}
                placeholder="e.g. A-00125"
                required
              />

            </div>


            {/* Asset Name */}
            <div className="add-asset-modal__field">

              <label htmlFor="name">Asset Name</label>

              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter asset name"
                required
              />

            </div>


            {/* Asset Class */}
            <div className="add-asset-modal__field">

              <label htmlFor="assetClass">Asset Class</label>

              <select
                id="assetClass"
                name="assetClass"
                value={formData.assetClass}
                onChange={handleChange}
                required
              >
                <option value="">Select asset class</option>
                <option value="Electrical & Power Systems">Electrical & Power Systems</option>
                <option value="Mechanical System">Mechanical System</option>
                <option value="Life & Safety System">Life & Safety System</option>
                <option value="Civil & Structural">Civil & Structural</option>
                <option value="Water & Drainage">Water & Drainage</option>
                <option value="ICT">ICT</option>
                <option value="Security & Surveillance">Security & Surveillance</option>
                <option value="Passenger Facilities">Passenger Facilities</option>
                <option value="Other">Other</option>
              </select>

            </div>


            {/* Location */}
            <div className="add-asset-modal__field">

              <label htmlFor="location">Location</label>

              <select
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              >
                <option value="">Select location</option>
                <option value="Main Building">Main Building</option>
                <option value="Parking Area">Parking Area</option>
                <option value="Administration">Administration</option>
                <option value="Plant Room">Plant Room</option>
              </select>

            </div>


            {/* Department */}
            <div className="add-asset-modal__field">

              <label htmlFor="department">Department</label>

              <select
                id="department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="">Select department</option>
                <option value="IT">IT</option>
                <option value="Finance">Finance</option>
                <option value="Operations">Operations</option>
                <option value="Administration">Administration</option>
              </select>

            </div>


            {/* Condition */}
            <div className="add-asset-modal__field">

              <label htmlFor="condition">Condition</label>

              <select
                id="condition"
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                required
              >
                <option value="">Select condition</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Poor">Poor</option>
                <option value="Critical">Critical</option>
                <option value="Unassessed">Unassessed</option>
              </select>

            </div>


            {/* Operational Status */}
            <div className="add-asset-modal__field">

              <label htmlFor="operationalStatus">Operational Status</label>

              <select
                id="operationalStatus"
                name="operationalStatus"
                value={formData.operationalStatus}
                onChange={handleChange}
                required
              >
                <option value="">Select operational status</option>
                <option value="Operational">Operational</option>
                <option value="Partially Operational">Partially Operational</option>
                <option value="Non-operational">Non-operational</option>
                <option value="Under Maintenance">Under Maintenance</option>
                <option value="Unknown">Unknown</option>
              </select>

            </div>


            {/* Acquisition Date */}
            <div className="add-asset-modal__field">

              <label htmlFor="acquisitionDate">Acquisition Date</label>

              <input
                type="date"
                id="acquisitionDate"
                name="acquisitionDate"
                value={formData.acquisitionDate}
                onChange={handleChange}
                required
              />

            </div>

          </div>


          {/* Modal Actions */}
          <div className="add-asset-modal__actions">

            <button type="button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit">
              {initialAsset ? "Update Asset" : "Save Asset"}
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default AddAssetModal