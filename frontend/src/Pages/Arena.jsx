import ArenaNav from "../utils/ArenaComponent/ArenaNav.jsx"
import GameBoard from "../utils/ArenaComponent/GameBoard.jsx"
import './Arena.css'

export default function Arena() {
    return (
        <div className="arena-page">
            <ArenaNav />
             <GameBoard/>
        </div>
    )
}