import { Navigate, Route,Routes } from 'react-router-dom'
import MainLayout from './components/layouts/MainLayout'
import Dashboard from './assets/features/dashboard/Dashboard'
import AssetRegister from './assets/features/AssetRegister/AssetRegister'


function App(){
  return(
    <Routes>
      <Route element={<MainLayout />}>
          {/*To Redirect Home to Dashboard */}
          <Route path='/' element={<Navigate to="/dashboard" replace />} />
          {/* Dashboard Page */}
          <Route path='/dashboard' element={<Dashboard />} />
          {/* Asset Register Page */}
          <Route path='/asset-register' element={<AssetRegister />} />
      </Route>

    </Routes>
  )
}

export default App