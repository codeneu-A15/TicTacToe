import { redirect } from "react-router-dom"
import { delete_token, get_token, set_token } from "./api2"


const backendUrl="http://127.0.0.1:8000"

export async function verifyToken() {

    const token = get_token()

    if(!token){
        throw redirect("/")
    }

    const res = await fetch(`${backendUrl}/auth/verify_token` , {
        method : "GET" ,  
        headers : {Authorization : `Bearer ${token}`}
    })

    if(!res.ok){
        delete_token()
        throw redirect("/")
    }

    return await res.json()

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
        throw new Error(`HTTP error! status: ${res.status}`)
    }

    const data = await res.json()

    set_token(data.access_token)

    return redirect('/u/dashboard')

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
        throw new Error(`HTTP error! status: ${res.status}`)
    }

    const data = await res.json()

    console.log(data)

    return redirect('/')
}
