import { CalendarDays, MapPin } from 'lucide-react'

import DashboardStats from './components/DashboardStats'
import AssetConditionOverview from './components/AssetConditionOverview'
import RegisterCompleteness from './components/RegisterCompleteness'
import AssetDistribution from './components/AssetDistribution'
import AttentionRequired from './components/AttentionRequired'
import RecentActivity from './components/RecentActivity'

function Dashboard() {
  return (
    <div className='dashboard-page'>
      <section className="dashboard-heading">
        <div className="dashboard-heading__text">
          <h1>Dashboard</h1>
          <p>Overview of your asset estate and key insights</p>
        </div>

        <div className="dashboard-heading__filters">
          <label className="dashboard-filter">
            <CalendarDays size={16} />
            <select aria-label="Filter by date range" defaultValue="30">
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
            </select>
          </label>

          <label className="dashboard-filter">
            <MapPin size={16} />
            <select aria-label="Filter by location">
              <option value="all">All Locations</option>
              <option value="terminal-1">Terminal 1</option>
              <option value="terminal-2">Terminal 2</option>
              <option value="main-building">Main Building</option>
            </select>
          </label>
        </div>
      </section>

      <DashboardStats />
      <AssetConditionOverview />
      <AssetDistribution />
      <AttentionRequired />

      <div className="dashboard-bottom-row">
        <RegisterCompleteness />
        <RecentActivity />
      </div>
    </div>
  )
}

export default Dashboard