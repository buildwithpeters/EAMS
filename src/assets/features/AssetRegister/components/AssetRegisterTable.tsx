// Imports
import type { Asset } from "../types"
import { useState } from "react"
import type { Dispatch, SetStateAction } from "react"

import {
  ArrowUpDown,
  ChevronDown,
  ChevronLeft,
  ChevronRight,

  Pencil,
  MoreHorizontal,
  Trash
} from "lucide-react"

import {Eye, EyeOff} from 'lucide-react'
import "./AssetRegisterTable.css"

import AssetDetailsModal from "./AssetDetailsModal.tsx"
import DeleteConfirmationModal from "./DeleteConfirmationModal.tsx"
import AddAssetModal from "./AddAssetModal.tsx"


// Props Definition
interface AssetRegisterTableProps {
  assets: Asset[]
  setAssets: Dispatch<SetStateAction<Asset[]>>
}


// Condition Badge Classes
const conditionClasses: Record<string, string> = {
  Good: "asset-register-table__badge--good",
  Fair: "asset-register-table__badge--fair",
  Poor: "asset-register-table__badge--poor",
  Critical: "asset-register-table__badge--critical"
}


// Operational Status Badge Classes
const statusClasses: Record<string, string> = {
  Operational: "asset-register-table__badge--operational",
  "Under Repair": "asset-register-table__badge--repair",
  "Under Maintenance": "asset-register-table__badge--maintenance",
  Unknown: "asset-register-table__badge--unknown",
  "Non-operational": "asset-register-table__badge--non-operational"
}


// Asset Register Table Component
function AssetRegisterTable({
  assets,
  setAssets
}: AssetRegisterTableProps) {

  // Component States
  const [showBulkActions, setShowBulkActions] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [sortAscending, setSortAscending] = useState(true)

  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null)
  const [selectedAssetIds, setSelectedAssetIds] = useState<string[]>([])

  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null)

  const [deletingAsset, setDeletingAsset] = useState<Asset | null>(null)
  const [openActionMenu, setOpenActionMenu] = useState<string | null>(null)

  const [visibleAssets, setVisibleAssets] = useState<string[]>([])


  // Pagination Configuration
  const totalPages = 5


  // Sort Assets by ID
  const sortedintialAssets = [...assets].sort((a, b) => {
    return sortAscending
      ? a.id.localeCompare(b.id)
      : b.id.localeCompare(a.id)
  })


  // Toggle Individual Asset Selection
  const toggleintialAssetselection = (assetId: string) => {

    setSelectedAssetIds((previousIds) => {
      return previousIds.includes(assetId)
        ? previousIds.filter((id) => id !== assetId)
        : [...previousIds, assetId]
    })

  }


  // Toggle Select All Assets
  const toggleSelectAll = () => {

    if (selectedAssetIds.length === sortedintialAssets.length) {
      setSelectedAssetIds([])
    } else {
      setSelectedAssetIds(sortedintialAssets.map((asset) => asset.id))
    }

  }


  // Mark Selected Assets as Operational
  const handleMarkAsOperational = () => {

    if (selectedAssetIds.length === 0) {
      alert("Please select at least one asset.")
      return
    }

    setAssets((previousAssets) =>
      previousAssets.map((asset) =>
        selectedAssetIds.includes(asset.id)
          ? { ...asset, operationalStatus: "Operational" }
          : asset
      )
    )

    setSelectedAssetIds([])
    setShowBulkActions(false)

  }


  // Mark Selected Assets as Under Maintenance
  const handleMarkAsUnderMaintenance = () => {

    if (selectedAssetIds.length === 0) {
      alert("Please select at least one asset.")
      return
    }

    setAssets((previousAssets) =>
      previousAssets.map((asset) =>
        selectedAssetIds.includes(asset.id)
          ? { ...asset, operationalStatus: "Under Maintenance" }
          : asset
      )
    )

    setSelectedAssetIds([])
    setShowBulkActions(false)

  }


  // Handle Editing an Asset
  const handleEditAsset = (updatedAsset: Asset) => {

    setAssets((previousAssets) =>
      previousAssets.map((asset) =>
        asset.id === updatedAsset.id
          ? updatedAsset
          : asset
      )
    )

    setEditingAsset(null)

  }


  // Open Bulk Delete Confirmation Modal
  const handleDeleteSelected = () => {

    if (selectedAssetIds.length === 0) {
      alert("Please select at least one asset to delete.")
      return
    }

    setShowDeleteModal(true)

  }


  // Confirm and Delete Selected Assets
  const confirmDeleteSelected = () => {

    setAssets((previousAssets) =>
      previousAssets.filter(
        (asset) => !selectedAssetIds.includes(asset.id)
      )
    )

    setSelectedAssetIds([])
    setShowDeleteModal(false)
    setShowBulkActions(false)

  }


  // Delete Individual Asset
  const handleDeleteSingleAsset = () => {

    if (!deletingAsset) return

    setAssets((previousAssets) =>
      previousAssets.filter(
        (asset) => asset.id !== deletingAsset.id
      )
    )

    setDeletingAsset(null)

  }


  // Export Selected Assets
  const handleExportSelected = () => {

    if (selectedAssetIds.length === 0) {
      alert("Please select at least one asset to export.")
      return
    }

    // Get selected assets from the actual assets array
    const selectedintialAssets = assets.filter((asset) =>
      selectedAssetIds.includes(asset.id)
    )


    // CSV Column Headings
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


    // Convert Assets into CSV Rows
    const rows = selectedintialAssets.map((asset) => [
      asset.id,
      asset.name,
      asset.assetClass,
      asset.location,
      asset.department,
      asset.condition,
      asset.operationalStatus,
      asset.acquisitionDate
    ])


    // Build CSV Content
    const csvContent = [
      headers.join(","),
      ...rows.map((row) =>
        row.map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
    ].join("\n")


    // Create Downloadable CSV File
    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;"
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")

    link.href = url
    link.download = "selected-assets.csv"

    document.body.appendChild(link)
    link.click()

    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    setSelectedAssetIds([])
    setShowBulkActions(false)

  }


  // Component JSX
  return (

    <section className="asset-register-table">


      {/* Table Toolbar */}
      <div className="asset-register-table__toolbar">

        {/* Bulk Actions */}
        <div className="asset-register-table__bulk-actions">

          <input
            type="checkbox"
            aria-label="Select all assets"
            checked={
              sortedintialAssets.length > 0 &&
              selectedAssetIds.length === sortedintialAssets.length
            }
            onChange={toggleSelectAll}
          />


          <div className="asset-register-table__bulk-menu">

            <button
              className="asset-register-table__bulk-button"
              onClick={() => setShowBulkActions(!showBulkActions)}
              aria-expanded={showBulkActions}
            >
              <span>Bulk Actions</span>
              <ChevronDown size={15} />
            </button>


            {/* Bulk Actions Dropdown */}
            {showBulkActions && (

              <div className="asset-register-table__bulk-dropdown">

                <button onClick={handleExportSelected}>
                  Export Selected
                </button>

                <button onClick={handleMarkAsOperational}>
                  Mark as Operational
                </button>

                <button onClick={handleMarkAsUnderMaintenance}>
                  Mark as Under Maintenance
                </button>

                <button
                  className="asset-register-table__bulk-delete"
                  onClick={handleDeleteSelected}
                >
                  Delete Selected
                </button>

              </div>

            )}

          </div>

        </div>


        {/* Page Size Selector */}
        <div className="asset-register-table__page-size">

          <label htmlFor="page-size">Show:</label>

          <select id="page-size" defaultValue="10">
            <option value="10">10 per page</option>
            <option value="25">25 per page</option>
            <option value="50">50 per page</option>
            <option value="100">100 per page</option>
          </select>

          <ChevronDown size={14} />

        </div>

      </div>


      {/* Table Wrapper */}
      <div className="asset-register-table__wrapper">

        <table>

          {/* Table Header */}
          <thead>

            <tr>

              <th className="asset-register-table__checkbox-column">
                <input
                  type="checkbox"
                  aria-label="Select all visible assets"
                  checked={
                    sortedintialAssets.length > 0 &&
                    selectedAssetIds.length === sortedintialAssets.length
                  }
                  onChange={toggleSelectAll}
                />
              </th>

              <th>
                <button
                  className="asset-register-table__sortable"
                  onClick={() => setSortAscending(!sortAscending)}
                >
                  <span>Asset ID</span>
                  <ArrowUpDown size={14} />
                </button>
              </th>

              <th>Asset Name</th>
              <th>Asset Class</th>
              <th>Location</th>
              <th>Department</th>
              <th>Condition</th>
              <th>Operational Status</th>
              <th>Acquisition Date</th>
              <th>Actions</th>

            </tr>

          </thead>


          {/* Table Body */}
          <tbody>

            {sortedintialAssets.map((asset) => (

              <tr
                key={asset.id}
                onClick={() => setSelectedAsset(asset)}
              >

                {/* Row Checkbox */}
                <td>

                  <input
                    type="checkbox"
                    aria-label={`Select ${asset.name}`}
                    checked={selectedAssetIds.includes(asset.id)}
                    onChange={() => toggleintialAssetselection(asset.id)}
                    onClick={(event) => event.stopPropagation()}
                  />

                </td>


                {/* Asset ID */}
                <td className="asset-register-table__asset-id">
                  {asset.id}
                </td>


                {/* Asset Name */}
                <td>{asset.name}</td>


                {/* Asset Class */}
                <td>{asset.assetClass}</td>


                {/* Location */}
                <td>{asset.location}</td>


                {/* Department */}
                <td>{asset.department}</td>


                {/* Condition Badge */}
                <td>

                  <span
                    className={`asset-register-table__badge ${
                      conditionClasses[asset.condition] || ""
                    }`}
                  >
                    {asset.condition}
                  </span>

                </td>


                {/* Operational Status Badge */}
                <td>

                  <span
                    className={`asset-register-table__badge ${
                      statusClasses[asset.operationalStatus] || ""
                    }`}
                  >
                    {asset.operationalStatus}
                  </span>

                </td>


                {/* Acquisition Date */}
                <td>{asset.acquisitionDate}</td>


                {/* Action Buttons */}
                <td>

                  <div className="asset-register-table__actions">

                {/* View Asset */}
<button
  aria-label={`View ${asset.name}`}
  onClick={(event) => {
    event.stopPropagation()

    setVisibleAssets((previousAssets) =>
      previousAssets.includes(asset.id)
        ? previousAssets.filter((id) => id !== asset.id)
        : [...previousAssets, asset.id]
    )

    setSelectedAsset(asset)
  }}
>
  {visibleAssets.includes(asset.id) ? (
    <Eye size={17} />
  ) : (
    <EyeOff size={17} />
  )}
</button>


                    {/* Edit Asset */}
                    <button
                      aria-label={`Edit ${asset.name}`}
                      onClick={(event) => {
                        event.stopPropagation()
                        setEditingAsset(asset)
                      }}
                    >
                      <Pencil size={16} />
                    </button>


                    {/* More Actions */}
                   <div className="asset-register-table__action-menu">

  <button
    aria-label={`More actions for ${asset.name}`}
    onClick={(event) => {
      event.stopPropagation()

      setOpenActionMenu(
        openActionMenu === asset.id
          ? null
          : asset.id
      )
    }}
  >
    <MoreHorizontal size={18} />
  </button>

  {/* Action Dropdown */}
  {openActionMenu === asset.id && (
    <div className="asset-action-dropdown">

      <button
        className="asset-action-dropdown__delete"
        onClick={(event) => {
          event.stopPropagation()

          setDeletingAsset(asset)
          setOpenActionMenu(null)
        }}
      >
        <Trash size={14} />
        <span>Delete Asset</span>
      </button>

    </div>
  )}

</div>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>


      {/* Table Footer */}
      <div className="asset-register-table__footer">

        <p>
          Showing 1–{assets.length} of {assets.length} assets
        </p>


        {/* Pagination */}
        <div className="asset-register-table__pagination">

          {/* Previous Page */}
          <button
            className="asset-register-table__page-button"
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            <ChevronLeft size={17} />
          </button>


          {/* Page Numbers */}
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (

            <button
              key={page}
              className={`asset-register-table__page-number ${
                currentPage === page
                  ? "asset-register-table__page-number--active"
                  : ""
              }`}
              onClick={() => setCurrentPage(page)}
              aria-current={currentPage === page ? "page" : undefined}
            >
              {page}
            </button>

          ))}


          {/* Next Page */}
          <button
            className="asset-register-table__page-button"
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            <ChevronRight size={17} />
          </button>

        </div>

      </div>


      {/* Asset Details Modal */}
      {selectedAsset && (

        <AssetDetailsModal
          asset={selectedAsset}
          onClose={() => setSelectedAsset(null)}
        />

      )}


      {/* Bulk Delete Confirmation Modal */}
      {showDeleteModal && (

        <DeleteConfirmationModal
          selectedCount={selectedAssetIds.length}
          onCancel={() => setShowDeleteModal(false)}
          onConfirm={confirmDeleteSelected}
        />

      )}


      {/* Individual Asset Delete Confirmation Modal */}
      {deletingAsset && (

        <DeleteConfirmationModal
          selectedCount={1}
          assetName={deletingAsset.name}
          onCancel={() => setDeletingAsset(null)}
          onConfirm={handleDeleteSingleAsset}
        />

      )}


      {/* Edit Asset Modal */}
      {editingAsset && (

        <AddAssetModal
          initialAsset={editingAsset}
          onClose={() => setEditingAsset(null)}
          onSave={handleEditAsset}
        />

      )}

    </section>

  )

}

export default AssetRegisterTable