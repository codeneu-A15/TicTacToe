import { redirect } from "react-router-dom"
import { delete_token, get_token, set_token } from "./api2"


const backendUrl="http://127.0.0.1:8000"



export async function fetchFunc(url , options = {}){
     const token = get_token()

     if(!token){
        throw redirect("/")
     }
      
     let res
     try{
         res = await fetch(`${backendUrl}${url}` ,{ 
            ...options , 
            headers : {
                ...options.headers , 
                Authorization : `Bearer ${token}` 
            }
     })
    }catch {
        throw new Response("Server unreachable", { status: 503 })
    }

    if(res.status === 401){
        delete_token()
        throw redirect("/")
    }

    if(!res.ok){
        throw new Response("Request failed", { status: res.status })
    }

    return res.json()     
}



export async function loginAction({ request } ) {

    const formData = await request.formData()


    const res = await fetch(`${backendUrl}/auth/token` , 
           {
            method : 'POST' , 
            body : new URLSearchParams({
                "username" : formData.get("username") ,
                "password" : formData.get("password")
            }) ,
            headers : {'Content-Type' : 'application/x-www-form-urlencoded'}
           }
    )

    if(!res.ok){
        return {error : `HTTP error! status: ${res.status}`}
    }

    const data = await res.json()

    set_token(data.access_token)

    return redirect('/user')

}

export async function createUserAction({ request }) {
    const formData = await request.formData()

    const res = await fetch(`${backendUrl}/auth/create_user` , 
        {
            method : 'POST' , 
            body : JSON.stringify({
                     "username" : formData.get("username") , 
                     "email" : formData.get("email"),
                     "password" : formData.get("password")
                }) , 
            headers : {'Content-Type' : 'application/json'}
        }
    )

    if(!res.ok){
        return {error : `HTTP error! status: ${res.status}`}
    }

    const data = await res.json()

    console.log(data)

    return redirect('/')
}

export async function dashboardData() {
    const token = get_token()

    if(!token){
        throw redirect("/")
    }



}
