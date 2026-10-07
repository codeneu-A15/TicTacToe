import { Outlet } from "react-router-dom"
import Navbar from './navBar.jsx'

function UserLayout() {
    return (
        <div className="app-shell">
            <Navbar />
            <main className="page-shell">
                <Outlet />
            </main>
        </div>
    )
}

export default UserLayout