import { useId, useState} from "react";
import {
    GamepadIcon,
    PlusCircleIcon,
    SearchIcon,
} from "../../assets/DashboardIcons";

import { backendUrl } from "../../api"
import { get_token, delete_token } from "../../api2";
import { useNavigate , useRevalidator } from "react-router-dom";

export default function ActiveRooms({ active_match = [] }) {


    const roomSearchId = useId();
    const navigate = useNavigate()
    const [error, setError] = useState("")
    const revalidator = useRevalidator() // reloads loaders


    async function createRoom() {
        setError("")

        const token = get_token()

        if (!token) {
            navigate("/")
            return
        }

        let res
        try {
            res = await fetch(`${backendUrl}/game/create_game`,
                {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            if (res.status === 401) {
                delete_token()
                navigate("/")
                return
            }

            const data = await res.json().catch(() => ({}))

            if (!res.ok) {
                const message = typeof data.detail === "string" ? data.detail : "Request failed."
                setError(message)
                revalidator.revalidate()
                return
            }

            const match_code = data.match_id

            navigate(`/lobby/${match_code}`)

        } catch (error) {
            console.error(error)
            setError("Network error. Please check your connection.")
        }
    }

    async function joinRoom(match_id) {

        setError("")

        const token = get_token()

        if (!token) {
            navigate("/")
            return
        }

        let res

        try {
            res = await fetch(`${backendUrl}/game/join_game/${match_id}`,
                {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            if (res.status === 401) {
                delete_token()
                navigate("/")
                return
            }

            const data = await res.json().catch(() => ({}))

            if (!res.ok) {
                const message = typeof data.detail === "string" ? data.detail : "Request failed"
                setError(message)
                revalidator.revalidate()
                return
            }

            const match_code = data.match_id

            navigate(`/arena/${match_code}`)


        } catch (error) {
            console.error(error)
            setError("Network error. Please check your connection.")
        }

    }
    
    return (
        <section>
            <article className="dash-card">
                <header className="dash-card-header">
                    <div className="dash-rooms-heading">
                        <span className="dash-rooms-icon-badge">
                            <GamepadIcon size={20} />
                        </span>
                        <div className="dash-rooms-title-stack">
                            <h2 className="dash-card-title">ACTIVE ROOMS</h2>
                            <p className="dash-card-subtitle">
                                Join a room by code or host your own match
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="dash-create-room-btn"
                        onClick={createRoom}
                    >
                        <PlusCircleIcon size={20} />
                        <span>Create Room</span>
                    </button>
                </header>

                {error && (
                    <p role="alert" className="dash-room-error">
                        {error}
                    </p>
                )}

                <label htmlFor={roomSearchId} className="dash-search-label">
                    <span className="dash-sr-only">Search by room code</span>
                    <span className="dash-search-icon">
                        <SearchIcon size={20} />
                    </span>
                    <input
                        id={roomSearchId}
                        type="search"
                        // value={searchQuery}
                        // onChange={(e) => setSearchQuery(e.target.value)}
                        autoCorrect="off"
                        spellCheck={false}
                        placeholder="Search by room code (e.g. 1000)"
                        className="dash-search-input"
                    />
                </label>

                <div className="dash-rooms-grid">
                    {active_match.length > 0 ? (
                        active_match.map((room) => (
                            <div
                                key={room.match_id}
                                className={
                                    room.isNew
                                        ? "dash-room-card dash-room-card--new"
                                        : "dash-room-card"
                                }
                            >
                                <div className="dash-room-info">
                                    <span className="dash-room-code">
                                        ROOM #{room.match_id}
                                    </span>
                                    <span className="dash-room-players">
                                        {room.player1?.username}

                                    </span>
                                </div>
                                <button
                                    type="button"
                                    disabled={room.full}
                                    className="dash-join-btn"
                                    onClick={() => joinRoom(room.match_id)}
                                >
                                    {room.full ? "Full" : "Join"}
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className="dash-empty-state">
                            No active rooms available
                        </p>
                    )}
                </div>
            </article>
        </section>
    );
}