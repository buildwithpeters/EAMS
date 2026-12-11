// Imports
import { useState, useEffect } from "react"
import type { Asset } from "./types"
import { initialAssets } from "./data"

import AssetRegisterHeading from "./components/AssetRegisterHeading"
import AssetRegisterFilters from "./components/AssetRegisterFilters"
import AssetRegisterTable from "./components/AssetRegisterTable"
import AddAssetModal from "./components/AddAssetModal"
import AssetSuccessModal from "./components/AssetSuccessModal"
import ImportAssetModal from "./components/ImportAssetModal"
import ImportPreviewModal from "./components/ImportPreviewModal"

import type { CsvAssetRow } from "./components/ImportAssetTypes"


// Export Assets to CSV
const exportAssetsToCSV = (
  assetsToExport: Asset[],
  fileName: string
) => {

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
  const rows = assetsToExport.map((asset) => [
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
  link.download = fileName

  document.body.appendChild(link)
  link.click()

  document.body.removeChild(link)
  URL.revokeObjectURL(url)

}


// Filter Types
interface AssetFilters {
  searchTerm: string
  condition: string
  operationalStatus: string
  assetClass: string
  location: string
  department: string
  acquisitionDate: string
}


// Default Filter Values
const defaultFilters: AssetFilters = {
  searchTerm: "",
  condition: "",
  operationalStatus: "",
  assetClass: "",
  location: "",
  department: "",
  acquisitionDate: ""
}


// Asset Register Component
function AssetRegister() {

  // Assets State
  const [assets, setAssets] = useState<Asset[]>(() => {

    const savedAssets = localStorage.getItem("eam-assets")

    if (!savedAssets) {
      return initialAssets
    }

    try {
      return JSON.parse(savedAssets) as Asset[]
    } catch {
      return initialAssets
    }

  })


  // Export All Assets
  const handleExportAll = () => {
    exportAssetsToCSV(assets, "all-assets.csv")
  }


  // Export Filtered Assets
  const handleExportFiltered = () => {
    exportAssetsToCSV(filteredAssets, "filtered-assets.csv")
  }


  // Save Assets to Local Storage
  useEffect(() => {

    localStorage.setItem("eam-assets", JSON.stringify(assets))

  }, [assets])


  // Draft Filter State
  const [draftFilters, setDraftFilters] = useState<AssetFilters>(
    defaultFilters
  )


  // Applied Filter State
  const [appliedFilters, setAppliedFilters] = useState<AssetFilters>(
    defaultFilters
  )


  // Import Modal State
  const [showImportModal, setShowImportModal] = useState(false)


  // Import Preview State
  const [showPreviewModal, setShowPreviewModal] = useState(false)

  const [parsedRows, setParsedRows] = useState<CsvAssetRow[]>([])
  const [duplicateRows, setDuplicateRows]= useState<CsvAssetRow[]>([])


  // Handle Successfully Parsed CSV Records
 // Handle Successfully Parsed CSV Records
const handleParsedRows = (rows: CsvAssetRow[]) => {

  // Get existing Asset IDs
  const existingAssetIds = new Set(
    assets.map((asset) => asset.id.trim().toLowerCase())
  )

  // Track IDs already encountered in the uploaded CSV
  const uploadedAssetIds = new Set<string>()

  // Store unique and duplicate records separately
  const uniqueRows: CsvAssetRow[] = []
  const duplicates: CsvAssetRow[] = []

  rows.forEach((row) => {

    const assetId = row["Asset ID"].trim().toLowerCase()

    if (
      existingAssetIds.has(assetId) ||
      uploadedAssetIds.has(assetId)
    ) {

      duplicates.push(row)

    } else {

      uniqueRows.push(row)

      uploadedAssetIds.add(assetId)

    }

  })

  // Save Results
  setParsedRows(uniqueRows)
  setDuplicateRows(duplicates)

  // Switch Modals
  setShowImportModal(false)
  setShowPreviewModal(true)

}

// Handle Confirming Asset Import
const handleConfirmImport = () => {

  // Convert CSV Records into Asset Objects
  const importedAssets: Asset[] = parsedRows.map((row) => ({

    id: row["Asset ID"].trim(),
    name: row["Asset Name"].trim(),
    assetClass: row["Asset Class"].trim(),
    location: row.Location.trim(),
    department: row.Department.trim(),
    condition: row.Condition.trim(),
    operationalStatus: row["Operational Status"].trim(),
    acquisitionDate: row["Acquisition Date"].trim()

  }))


  // Add Imported Assets to Existing Assets
  setAssets((previousAssets) => [
    ...previousAssets,
    ...importedAssets
  ])


  // Close Preview Modal
  setShowPreviewModal(false)

  // Clear Previous Import Data
  setParsedRows([])
  setDuplicateRows([])

  // Show Success Modal
  setShowSuccessModal(true)

}
  // Filter Assets
  const filteredAssets = assets.filter((asset) => {

    const matchesSearch =
      asset.name.toLowerCase().includes(
        draftFilters.searchTerm.trim().toLowerCase()
      ) ||
      asset.id.toLowerCase().includes(
        draftFilters.searchTerm.trim().toLowerCase()
      )

    const matchesCondition =
      !appliedFilters.condition ||
      asset.condition === appliedFilters.condition

    const matchesOperationalStatus =
      !appliedFilters.operationalStatus ||
      asset.operationalStatus === appliedFilters.operationalStatus

    const matchesAssetClass =
      !appliedFilters.assetClass ||
      asset.assetClass === appliedFilters.assetClass

    const matchesLocation =
      !appliedFilters.location ||
      asset.location === appliedFilters.location

    const matchesDepartment =
      !appliedFilters.department ||
      asset.department === appliedFilters.department

    const matchesAcquisitionDate =
      !appliedFilters.acquisitionDate ||
      asset.acquisitionDate === appliedFilters.acquisitionDate


    return (
      matchesSearch &&
      matchesCondition &&
      matchesOperationalStatus &&
      matchesAssetClass &&
      matchesLocation &&
      matchesDepartment &&
      matchesAcquisitionDate
    )

  })


  // Add Asset Modal State
  const [showAddAssetModal, setShowAddAssetModal] = useState(false)


  // Success Modal State
  const [showSuccessModal, setShowSuccessModal] = useState(false)


  // Handle Adding New Asset
  const handleAddAsset = (newAsset: Asset) => {

    setAssets((previousAssets) => [
      ...previousAssets,
      newAsset
    ])

    setShowAddAssetModal(false)
    setShowSuccessModal(true)

  }


  // Success Modal Timer
  useEffect(() => {

    if (!showSuccessModal) return

    const timer = setTimeout(() => {
      setShowSuccessModal(false)
    }, 2000)

    return () => clearTimeout(timer)

  }, [showSuccessModal])


  // Component JSX
  return (

    <div className="asset-register-page">

      <AssetRegisterHeading
        onAddAsset={() => setShowAddAssetModal(true)}
        onExportAll={handleExportAll}
        onExportFiltered={handleExportFiltered}
        onImport={() => setShowImportModal(true)}
      />


      <AssetRegisterFilters
        draftFilters={draftFilters}
        setDraftFilters={setDraftFilters}
        onApplyFilters={() => setAppliedFilters(draftFilters)}
        onClearFilters={() => {
          setDraftFilters(defaultFilters)
          setAppliedFilters(defaultFilters)
        }}
      />


      <AssetRegisterTable
        assets={filteredAssets}
        setAssets={setAssets}
      />


      {/* Add Asset Modal */}
      {showAddAssetModal && (

        <AddAssetModal
          onClose={() => setShowAddAssetModal(false)}
          onSave={handleAddAsset}
        />

      )}


      {/* Success Modal */}
      {showSuccessModal && <AssetSuccessModal />}


      {/* Import Asset Modal */}
      {showImportModal && (

        <ImportAssetModal
          onClose={() => setShowImportModal(false)}
          onParsed={handleParsedRows}
        />

      )}


      {/* Import Preview Modal */}
      {showPreviewModal && (

        <ImportPreviewModal
          parsedRows={parsedRows}
          duplicateRows={duplicateRows}
          onClose={() => setShowPreviewModal(false)}
          onConfirm={handleConfirmImport}
        />

      )}

    </div>

  )

}

export default AssetRegister