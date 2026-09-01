import PlayerCard from "./PlayerCard"
import "./ArenaNav.css"

export default function ArenaNav() {
    return (
        <nav className="arena-nav" aria-label="Arena scoreboard navigation">
            <PlayerCard playerName="Player 1" rank="5" select="X" />

            <div className="arena-match-card">
                <span className="match-label">Match 1</span>
                <span className="match-live">Live</span>
                <div className="match-score">
                    <span>1</span>
                    <span className="score-divider">:</span>
                    <span>0</span>
                </div>
            </div>

            <PlayerCard playerName="Player 2" rank="2" select="O" />
        </nav>
    )
}