import {Outlet} from 'react-router-dom'
import Header  from './Header'
import Sidebar from './Sidebar'
import './MainLayout.css'
import '../../App.css'

function MainLayout(){
    return(
        <div className='app-layout'>
        <Sidebar />
            <main className='app-main'>
                    <Header />
                <div className='app-content'>
                         <Outlet />
                </div>
             </main>
        </div>
    )
}
export default MainLayout