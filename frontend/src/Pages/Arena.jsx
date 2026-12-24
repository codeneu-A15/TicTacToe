import AuthBgPattern from "../assets/AuthBgPattern";
import ArenaNav from "../utils/ArenaComponent/ArenaNav.jsx";
import GameBoard from "../utils/ArenaComponent/GameBoard.jsx";
import ResultModal from "../utils/ArenaComponent/ResultModal.jsx";
import "./Arena.css";
import { backendUrl, createRoom } from "../api.js";
import { useRef, useEffect, useState } from "react";
import { useParams, useNavigate, useOutletContext } from "react-router-dom";
import { get_token, delete_token } from "../api2.js";




export default function Arena() {

    const user = useOutletContext()
    const wsRef = useRef(null)
    const { matchId } = useParams()
    const [playerData, setPlayerData] = useState()
    const [gameData, setGameData] = useState()
    const [error, setError] = useState()
    const navigate = useNavigate()
    const [wsStatus, setWsStatus] = useState("closed")
    const [playAgainError, setPlayAgainError] = useState("")
    const [isCreatingRoom, setIsCreatingRoom] = useState(false)
    const isRedirectingRef = useRef(false)
    const redirectTimerRef = useRef(null)
//
    useEffect(() => {
        return () => {
            if (redirectTimerRef.current) {
                window.clearTimeout(redirectTimerRef.current)
            }
        }
    }, [])

//
    useEffect(() => {
        let isClosing = false
        const token = get_token()
        if (!token) {
            navigate("/")
            return
        }

        const controller = new AbortController()

        const protocol = window.location.protocol === "https:" ? "wss" : "ws";
        const ws = new WebSocket(`${protocol}://127.0.0.1:8000/game/ws/${matchId}?token=${encodeURIComponent(token)}`)
        wsRef.current = ws

        async function getPlayerdata() {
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

                if (res.status === 404) {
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

                setPlayerData(data)

            } catch (error) {
                if (error?.name !== "AbortError"){
                    console.error(error)
                    setError(`Faced error : ${error?.name}`)

                }
            }
        }

        getPlayerdata()


        ws.onopen = () => {
            setWsStatus("open")
        }

        ws.onmessage = (e) => {
            try {
                let data = JSON.parse(e.data)
                if (data?.type === "error") {
                    if(typeof(data.detail) === "string")
                       setError(data.detail)
                    else{
                        setError("Caught an error")
                    }
                } else {
                    setError("")
                    setGameData(data)
                }
            } catch (e) {
                setError(e.message)
            }
        }

        ws.onclose = () => {
            setWsStatus("closed")
            if(!isClosing)
            setError("websocket got disconnected")
        }

        ws.onerror = () => {
            setWsStatus("closed")
            console.error("Websocket closed due to error")
        }

        return () => {
            controller.abort()
            isClosing = true
            ws.close()
        }
    }, [matchId, navigate])



    const sendData = (data) => {
        if (wsRef.current?.readyState === WebSocket.OPEN) {
            wsRef.current?.send(JSON.stringify(data))
        }
    }
//
    async function handlePlayAgain() {
        if (isCreatingRoom) return

        if (redirectTimerRef.current) {
            window.clearTimeout(redirectTimerRef.current)
            redirectTimerRef.current = null
        }

        setPlayAgainError("")
        setIsCreatingRoom(true)

        const result = await createRoom()

        if (result.unauthorized) {
            isRedirectingRef.current = true
            navigate("/")
            return
        }

        if (!result.ok) {
            setIsCreatingRoom(false)
            setPlayAgainError(`${result.error} Redirecting to dashboard...`)
            redirectTimerRef.current = window.setTimeout(() => {
                isRedirectingRef.current = true
                navigate("/user")
            }, 2000)
            return
        }

        isRedirectingRef.current = true
        navigate(`/lobby/${result.matchId}`)
    }

    function handleModalClose() {
        if (isRedirectingRef.current) return
        isRedirectingRef.current = true
        navigate("/user")
    }
//

    const player_mark = user?.id != null && playerData ? (playerData?.player1?.user_id === user.id ? "X" : 'O') : ""
    const currentTurn = gameData?.current_turn ?? "X"

    let navData = {
        player1: playerData?.player1,
        player2: playerData?.player2,
        activeTurn: currentTurn
    }

    let boardData = {
        board: gameData?.board,
        turnText: `${(currentTurn === "X" ? playerData?.player1?.username
            : playerData?.player2?.username) ?? "user"}-(${currentTurn})`,
        winningLine: gameData?.winning_line || [],
        disabled: playerData?.status === "waiting" || currentTurn !== player_mark || Boolean(gameData?.winner) || !player_mark || wsStatus !== "open",
        onCellClick: sendData
    }

    const winner = gameData?.winner
    let outcome = null
    let resultSubtitle = ""
    if (winner) {
        if (!player_mark) {
            outcome = "error"
            resultSubtitle = "Match failed: could not load player details."
        } else if (winner === "Draw") {
            outcome = "draw"
            resultSubtitle = "Evenly matched — neither player yielded."
        } else if (winner === "X" || winner === "O") {
            const winnerName = winner === "X"
                ? playerData?.player1?.username
                : playerData?.player2?.username

            if (winner === player_mark) {
                outcome = "win"
                resultSubtitle = winnerName
                    ? `${winnerName} (${winner}) won the match!`
                    : `You (${winner}) won the match!`
            } else {
                outcome = "loss"
                resultSubtitle = winnerName
                    ? `${winnerName} (${winner}) won this round.`
                    : `Player ${winner} won this round.`
            }
        } else {
            outcome = "error"
            resultSubtitle = "Match failed with an unexpected result."
        }
    }

    return (

        <div className="arcade-page arena-page">
            <AuthBgPattern />

            <div className="arena-shell">
                <ArenaNav {...navData} />

                <main className="arena-main">
                    <GameBoard {...boardData} />
                </main>
            </div>
            {error && <span role="alert">{error}</span>}
            <ResultModal
                outcome={outcome}
                subtitle={resultSubtitle}
                error={playAgainError}
                isCreating={isCreatingRoom}
                onPlayAgain={handlePlayAgain}
                onClose={handleModalClose}
            />
        </div>

    );
}