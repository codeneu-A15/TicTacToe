import { Outlet } from "react-router-dom"
import Navbar from './navBar.jsx'
import { useLoaderData } from "react-router-dom"

function UserLayout() {

const loaderData = useLoaderData()
  
   

    return (
        <div className="app-shell">
            <Navbar props={loaderData}/>
            <main className="page-shell">
                <Outlet />
            </main>
        </div>
    )
}

export default UserLayout