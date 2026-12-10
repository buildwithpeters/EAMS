// Imports
import "./Sidebar.css"

import {
  Box,
  LayoutDashboard,
  Boxes,
  MapPin,
  ChartNoAxesColumn,
  Wrench,
  Settings,
} from "lucide-react"

import { NavLink } from "react-router-dom"


// Sidebar Component
function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Brand */}
      <div className="sidebar__brand">
        <div className="sidebar__logo">
          <Box size={40} strokeWidth={2.2} />
        </div>

        <div className="sidebar__brand__info">
          <h2>Asset Management</h2>
          <span>EAM Systems</span>
        </div>
      </div>


      {/* Main Navigation */}
      <nav className="sidebar__navigation">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive
              ? "sidebar__link sidebar__link--active"
              : "sidebar__link"
          }
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>


        <NavLink
          to="/asset-register"
          className={({ isActive }) =>
            isActive
              ? "sidebar__link sidebar__link--active"
              : "sidebar__link"
          }
        >
          <Boxes size={20} />
          <span>Asset Register</span>
        </NavLink>


        <a href="#" className="sidebar__link">
          <MapPin size={20} />
          <span>Locations</span>
        </a>

        <a href="#" className="sidebar__link">
          <ChartNoAxesColumn size={20} />
          <span>Reports</span>
        </a>

        <a href="#" className="sidebar__link">
          <Wrench size={20} />
          <span>Maintenance</span>
        </a>

      </nav>


      {/* Bottom Navigation */}
      <div className="sidebar__botton">
        <a href="#" className="sidebar__link">
          <Settings size={20} />
          <span>Settings</span>
        </a>
      </div>

    </aside>
  )
}

export default Sidebar