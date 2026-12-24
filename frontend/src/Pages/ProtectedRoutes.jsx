import { Outlet, useLoaderData } from "react-router-dom"


export default function ProtectedRoutes()
{
    const userData = useLoaderData()
    return(
        <>
           <Outlet context={userData}/>
        </>
    )
}