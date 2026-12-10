// Imports
import type { Asset } from './types'


// Initial Asset Data
export const initialAssets: Asset[] = [
  {
    id: "A-00123",
    name: "Generator 1",
    assetClass: "Power Equipment",
    location: "Plant Room",
    department: "Operations",
    condition: "Good",
    operationalStatus: "Operational",
    acquisitionDate: "Jan 15, 2022"
  },
  {
    id: "A-00456",
    name: "Pump 3",
    assetClass: "Mechanical",
    location: "Basement",
    department: "Maintenance",
    condition: "Fair",
    operationalStatus: "Under Repair",
    acquisitionDate: "Mar 10, 2021"
  },
  {
    id: "A-00789",
    name: "Lift 2",
    assetClass: "Mechanical",
    location: "Terminal 1",
    department: "Operations",
    condition: "Fair",
    operationalStatus: "Operational",
    acquisitionDate: "Jul 22, 2020"
  },
  {
    id: "A-01021",
    name: "CCTV Camera 4",
    assetClass: "Security",
    location: "Security Room",
    department: "Security",
    condition: "Good",
    operationalStatus: "Unknown",
    acquisitionDate: "Sep 12, 2023"
  },
  {
    id: "A-01234",
    name: "Light Fittings",
    assetClass: "Electrical",
    location: "Terminal 2",
    department: "Facilities",
    condition: "Good",
    operationalStatus: "Operational",
    acquisitionDate: "Nov 05, 2021"
  }
]