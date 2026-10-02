import { Outlet } from "react-router-dom"
import { verifyToken } from "../api"


export async function loader(){
    
    return await verifyToken()

}

export default function ProtectedRoutes()
{
    return(
        <>
           <Outlet/>
        </>
    )
}