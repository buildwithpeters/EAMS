
import {
  Bell,
  Search,
  UserRound,
} from 'lucide-react'

import './Header.css'

function Header() {
  return (
    <header className="header">

      {/* Search section */}
      <div className="header__search">
        <Search size={20} />

        <input
          type="search"
          placeholder="Search assets and locations..."
          aria-label="Search assets and locations"
        />
      </div>

      {/* Right-hand actions */}
      <div className="header__actions">

        <button
          type="button"
          className="header__notification"
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>

        {/* User profile */}
        <div className="header__profile">

          <div className="header__avatar">
            <UserRound size={20} />
          </div>

          <div className="header__user-info">
            <span className="header__user-name">John Doe</span>
            <span className="header__user-role">Administrator</span>
          </div>

        </div>

      </div>
    </header>
  )
}

export default Header