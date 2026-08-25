import { Outlet } from "react-router-dom"
import Navbar from "./navbar"

function UserLayout() {
    return (
        <>  
            <Navbar/>
            <Outlet />
        </>
    )
}


export default UserLayout