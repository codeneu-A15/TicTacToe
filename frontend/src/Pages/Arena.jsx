import ArenaNav from "../utils/ArenaUtils/ArenaNav.jsx"
import GameBoard from "../utils/ArenaUtils/GameBoard.jsx"
import './Arena.css'

export default function Arena() {
    return (
        <div className="arena-page">
            <ArenaNav />
             <GameBoard/>
        </div>
    )
}