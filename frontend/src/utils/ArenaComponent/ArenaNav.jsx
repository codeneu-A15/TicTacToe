import BrandLogo from "../../assets/BrandLogo";
import PlayerCard from "./PlayerCard";
import "./ArenaNav.css";

export default function ArenaNav({
    player1,
    player2,
    activeTurn = "X",
}) {
    return (
        <header className="arena-topbar">
            <PlayerCard
                roleLabel="Player 1"
                playerName={player1 ? player1.username : "User1"}
                mark="X"
                align="left"
                isActive={activeTurn === "X"}
            />

            <div className="arena-brand">
                <BrandLogo className="arena-brand-logo" size={36} />
                <span className="arena-brand-text">TicTacToe</span>
            </div>

            <PlayerCard
                roleLabel="Player 2"
                playerName={player2 ? player2.username : "User2"}
                mark="O"
                align="right"
                isActive={activeTurn === "O"}
            />
        </header>
    );
}
