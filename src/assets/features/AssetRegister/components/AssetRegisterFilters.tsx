// Props Definition
interface AssetRegisterFiltersProps {
  draftFilters: {
    searchTerm: string
    condition: string
    operationalStatus: string
    assetClass: string
    location: string
    department: string
    acquisitionDate: string
  }

  setDraftFilters: React.Dispatch<
    React.SetStateAction<{
      searchTerm: string
      condition: string
      operationalStatus: string
      assetClass: string
      location: string
      department: string
      acquisitionDate: string
    }>
  >

  onApplyFilters: () => void
  onClearFilters: () => void
}








// Imports
import {
  Search,
  Filter,
  RotateCcw,
  ChevronDown,
  CalendarDays
} from "lucide-react"

import "./AssetRegisterFilters.css"


// Props Definition
interface AssetRegisterFiltersProps {
  draftFilters: {
    searchTerm: string
    condition: string
    operationalStatus: string
    assetClass: string
    location: string
    department: string
    acquisitionDate: string
  }

  setDraftFilters: React.Dispatch<React.SetStateAction<{
    searchTerm: string
    condition: string
    operationalStatus: string
    assetClass: string
    location: string
    department: string
    acquisitionDate: string
  }>>

  onApplyFilters: () => void
  onClearFilters: () => void
}


// Filter Options
const filterOptions = [
  {
    label: "Condition",
    stateKey: "condition",
    options: ["All Conditions", "Good", "Fair", "Poor", "Critical", "Unassessed"]
  },
  {
    label: "Operational Status",
    stateKey: "operationalStatus",
    options: ["All Statuses", "Operational", "Partially Operational", "Non-operational", "Under Maintenance", "Unknown"]
  },
  {
    label: "Asset Class",
    stateKey: "assetClass",
    options: ["All Classes", "Electrical & Power Systems", "Mechanical System", "Life & Safety System", "Civil & Structural", "Water & Drainage", "ICT", "Security & Surveillance", "Passenger Facilities", "Other"]
  },
  {
    label: "Location",
    stateKey: "location",
    options: ["All Locations", "Main Building", "Parking Area", "Administration", "Plant Room"]
  },
  {
    label: "Department",
    stateKey: "department",
    options: ["All Departments", "IT", "Finance", "Operations", "Administration"]
  }
]


// Asset Register Filters Component
function AssetRegisterFilters({
  draftFilters,
  setDraftFilters,
  onApplyFilters,
  onClearFilters
}: AssetRegisterFiltersProps) {

  // Handle Dropdown Changes
  const handleFilterChange = (
    stateKey: keyof typeof draftFilters,
    value: string
  ) => {

    setDraftFilters((previousFilters) => ({
      ...previousFilters,
      [stateKey]: value === "All Conditions" ||
        value === "All Statuses" ||
        value === "All Classes" ||
        value === "All Locations" ||
        value === "All Departments"
          ? ""
          : value
    }))

  }


  return (
    <section className="asset-register-filters">

      {/* Search Input */}
      <div className="asset-register-filters__search">

        <Search size={17} />

        <input
          type="text"
          placeholder="Search assets by name or ID..."
          value={draftFilters.searchTerm}
          onChange={(event) =>
            setDraftFilters((previousFilters) => ({
              ...previousFilters,
              searchTerm: event.target.value
            }))
          }
        />

      </div>


      {/* Filter Dropdowns */}
      <div className="asset-register-filters__dropdowns">

        {filterOptions.map((filter) => (

          <div
            className="asset-register-filters__dropdown"
            key={filter.label}
          >

            <select
              value={draftFilters[filter.stateKey as keyof typeof draftFilters]}
              onChange={(event) =>
                handleFilterChange(
                  filter.stateKey as keyof typeof draftFilters,
                  event.target.value
                )
              }
            >

              <option value="">
                {filter.label}
              </option>

              {filter.options.map((option) => (

                <option
                  value={option}
                  key={option}
                >
                  {option}
                </option>

              ))}

            </select>

            <ChevronDown size={15} />

          </div>

        ))}


        {/* Acquisition Date Picker */}
        <div className="asset-register-filters__date">

          <CalendarDays size={16} />

          <input
            type="date"
            aria-label="Acquisition date"
            value={draftFilters.acquisitionDate}
            onChange={(event) =>
              setDraftFilters((previousFilters) => ({
                ...previousFilters,
                acquisitionDate: event.target.value
              }))
            }
          />

        </div>

      </div>


      {/* Filter Action Buttons */}
      <div className="asset-register-filters__actions">

        <button
          className="asset-register-filters__button asset-register-filters__button--primary"
          onClick={onApplyFilters}
        >
          <Filter size={15} />
          <span>Apply Filters</span>
        </button>


        <button
          className="asset-register-filters__button asset-register-filters__button--clear"
          onClick={onClearFilters}
        >
          <RotateCcw size={15} />
          <span>Clear Filters</span>
        </button>

      </div>

    </section>
  )
}

export default AssetRegisterFilters
