import AuthBgPattern from "../assets/AuthBgPattern";
import ArenaNav from "../utils/ArenaComponent/ArenaNav.jsx";
import GameBoard from "../utils/ArenaComponent/GameBoard.jsx";
import ResultModal from "../utils/ArenaComponent/ResultModal.jsx";
import "./Arena.css";
import { backendUrl } from "../api.js";
import { useRef, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { get_token, delete_token } from "../api2.js";


export default function Arena() {

    const wsRef = useRef(null)
    const { matchId } = useParams()
    const [playerData, setPlayerData] = useState()
    const [gameData, setGameData] = useState()
    const [error, setError] = useState()
    const navigate = useNavigate()


    useEffect(() => {
        const token = get_token()
        if (!token) {
            navigate("/")
            return
        }
        const protocol = window.location.protocol === "https:" ? "wss" : "ws";
        const ws = new WebSocket(`${protocol}//127.0.0.1:8000/game/ws/${matchId}?token=${token}`)
        wsRef.current = ws
        ws.onopen = async () => {
            let res
            try {
                res = await fetch(`${backendUrl}/game/matches/${matchId}`,
                    {
                        method: 'GET',
                        headers: {
                            Authorization: `Bearer ${token}`,
                        }
                    }
                )

                if (res.status === 401) {
                    delete_token()
                    navigate("/")
                    return
                }

                if (res.status === 404) {
                    navigate("/user")
                    return
                }

                const data = await res.json().catch(() => ({}))

                if (!res.ok) {
                    // const message = typeof data.detail === "string" ? data.detail : "Request failed."
                    return
                }

                setPlayerData(data)

            } catch (error) {
                console.error(error)
            }

        }

        ws.onmessage = (e) => {
            try {
                let data = JSON.parse(e.data)
                if (data?.type === "error") {
                    setError(data.detail)
                } else {
                    setError("")
                    setGameData(data)
                }
            } catch (e) {
                setError(e.message)
            }
        }

        ws.onerror = () => {
            console.error("Websocket closed due to error")
        }

        return () => ws.close()
    }, [matchId, navigate])

    let navData = {
        player1: playerData?.player1 ,
        player2: playerData?.player2 ,
        activeTurn: gameData?.current_turn
    }



    const sendData = (data) =>{
         if(wsRef.current?.readyState === WebSocket.OPEN){
            wsRef.current?.send(JSON.stringify(data))
         }
    }
    
    let boardData = {
        board: gameData?.board,
        turnText: `${(gameData?.current_turn === "X"? playerData?.player1?.username
               : playerData?.player2?.username) ?? "user"}-(${gameData?.current_turn ?? "-"})`,
        winningLine: gameData?.winning_line || [] , 
        onCellClick : sendData
    }

    return (

        <div className="arcade-page arena-page">
            <AuthBgPattern />

            <div className="arena-shell">
                <ArenaNav {...navData} />

                <main className="arena-main">
                    <GameBoard {...boardData } />
                </main>
            </div>
            {error && <span role="alert">{error}</span>}
            <ResultModal outcome={null} />
        </div>

    );
}