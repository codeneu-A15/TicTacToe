import { redirect } from "react-router-dom"
import { delete_token, get_token, set_token } from "./api2"


export const backendUrl = import.meta.env.VITE_L_BACKEND_URL



export async function getData(url) {
    const token = get_token();

    if (!token) {
        throw redirect('/');
    }

    let res;
    try {
        res = await fetch(`${backendUrl}${url}`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    } catch {
        throw new Response("Server unreachable", { status: 503 });
    }

    if (res.status === 401) {
        delete_token();
        throw redirect("/");
    }

    if (!res.ok) {
        throw new Response("Request failed", { status: res.status });
    }

    const data = await res.json()

    return data;
}


export async function createRoom() {
    const token = get_token()

    if (!token) {
        return { ok: false, unauthorized: true }
    }

    try {
        const res = await fetch(`${backendUrl}/game/create_game`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })

        if (res.status === 401) {
            delete_token()
            return { ok: false, unauthorized: true }
        }

        const data = await res.json().catch(() => ({}))

        if (!res.ok) {
            const message = typeof data.detail === "string" ? data.detail : "Request failed."
            return { ok: false, error: message }
        }

        return { ok: true, matchId: data.match_id }
    } catch (error) {
        console.error(error)
        return { ok: false, error: "Network error. Please check your connection." }
    }
}


export async function loginAction({ request }) {

    const formData = await request.formData()

    let res
    try {
        res = await fetch(`${backendUrl}/auth/token`,
            {
                method: 'POST',
                body: new URLSearchParams({
                    "username": formData.get("username"),
                    "password": formData.get("password")
                }),
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
            }
        )
    } catch (error) {
        console.error(error)
        return { error: "Network error. Please check your connection." }
    }

    const data = await res.json().catch(() => ({}))

    if (!res.ok) {
        const message = typeof data.detail === "string"
            ? data.detail
            : `Login failed (status: ${res.status})`
        return { error: message }
    }

    set_token(data.access_token)

    return redirect('/user')

}



export async function createUserAction({ request }) {
    const formData = await request.formData()

    let res
    try {
        res = await fetch(`${backendUrl}/auth/create_user`,
            {
                method: 'POST',
                body: JSON.stringify({
                    "username": formData.get("username"),
                    "email": formData.get("email"),
                    "password": formData.get("password")
                }),
                headers: { 'Content-Type': 'application/json' }
            }
        )
    } catch (error) {
        console.error(error)
        return { error: "Network error. Please check your connection." }
    }

    const data = await res.json().catch(() => ({}))
//
    if (!res.ok) {
        const message = typeof data.detail === "string"
            ? data.detail
            : Array.isArray(data.detail) && typeof data.detail[0]?.msg === "string"
                ? data.detail[0].msg
                : `Signup failed (status: ${res.status})`
        return { error: message }
        //
    }

    return redirect('/')
}
