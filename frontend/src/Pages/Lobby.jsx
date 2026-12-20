import { useEffect, useId, useState } from "react";
import AuthBgPattern from "../assets/AuthBgPattern";
import BrandLogo from "../assets/BrandLogo";
import ClashingSwords from "../assets/ClashingSwords";
import { ClockIcon, CloseIcon } from "../assets/LobbyIcons";
import SquareDotLoader from "../assets/SquareDotLoader";
import "./Lobby.css";
import { useNavigate, useParams } from "react-router-dom";
import { get_token, delete_token } from "../api2";
import { backendUrl } from "../api";

function formatElapsedTime(totalSeconds) {
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
}


export default function Lobby() {
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const [isCancelling, setIsCancelling] = useState(false)
    const [error, setError] = useState("")
    const statusHeadingId = useId()
    const { matchId } = useParams()
    const navigate = useNavigate()


    async function exitLobby() {
        const token = get_token()
        setIsCancelling(true)
        if (!token) {
            navigate("/")
            return;
        }

        let res
        try {
            res = await fetch(`${backendUrl}/game/matches/${matchId}/cancel`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                }
            )

            if (res.status === 401) {
                setIsCancelling(false)
                delete_token()
                navigate("/")
                return
            }

            const data = await res.json().catch(() => ({}))

            if (!res.ok) {
                setIsCancelling(false)
                const message = typeof data.detail === "string" ? data.detail : "Request failed."
                setError(message)
                return
            }
        
            navigate("/user")

        } catch (error) {
            setIsCancelling(false)
            console.error(error)
            setError("Network error. Please check your connection.")
        }
    }


    useEffect(() => {
        if (isCancelling || !matchId) return

        const controller = new AbortController()

        const arenaConnect = async () => {
            const token = get_token()
            if (!token) {
                navigate("/")
                return;
            }


            let res

            try {
                res = await fetch(`${backendUrl}/game/matches/${matchId}`,
                    {
                        method: 'GET',
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                        signal: controller.signal
                    }
                )

                if (res.status === 401) {
                    delete_token()
                    navigate("/")
                    return
                }

                if(res.status === 404){
                   navigate("/user")
                   return
                }

                const data = await res.json().catch(() => ({}))

                if (!res.ok) {
                    const message = typeof data.detail === "string" ? data.detail : "Request failed."
                    setError(message)
                    return
                }

                setError("")

                if(data.status !== "waiting" && data.status !== "in_progress"){
                    navigate("/user")
                    return
                }

                if (data.status === "in_progress") {
                    navigate(`/arena/${matchId}`)
                    return
                }

            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error(error)
                    setError("Network error. Please check your connection.")
                }
            }
        }

        arenaConnect()

        const id = window.setInterval(arenaConnect, 2000)
        return () => {
            window.clearInterval(id)
            controller.abort()
        }
    }, [matchId, navigate,isCancelling])


    useEffect(() => {
        const timerId = window.setInterval(() => {
            setElapsedSeconds((prev) => prev + 1);
        }, 1000);

        return () => window.clearInterval(timerId);
    }, []);



    return (
        <main className="arcade-page arcade-page--centered">
            <AuthBgPattern />

            <div className="lobby-stage">
                <div className="arcade-brand-badge">
                    <BrandLogo className="lobby-brand-logo" size={40} />
                    <span className="arcade-brand-text">TicTacToe</span>
                </div>

                <div className="lobby-swords-wrap">
                    <ClashingSwords />
                </div>

                <section className="arcade-card lobby-card" aria-labelledby={statusHeadingId}>
                    <div className="lobby-status-row">
                        <SquareDotLoader />
                        <h1 id={statusHeadingId} className="lobby-status-title">
                            Searching for opponent
                        </h1>
                    </div>

                    <div className="lobby-timer-pill">
                        <ClockIcon className="lobby-timer-icon" size={20} />
                        <span className="lobby-timer-label">Waiting time:</span>
                        <span className="lobby-timer-value">
                            {formatElapsedTime(elapsedSeconds)}
                        </span>
                    </div>

                    <button className="arcade-btn arcade-btn--light-border" onClick={exitLobby} disabled={isCancelling}>
                        <CloseIcon className="lobby-cancel-icon" size={20} />
                        <span>Cancel Search</span>
                    </button>
                    {error && <p role="alert">{error}</p>}
                </section>
            </div>
        </main>
    );
}