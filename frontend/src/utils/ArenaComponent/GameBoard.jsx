import { useId } from "react";
import { BoltIcon } from "../../assets/ArenaIcons";
import { MarkO, MarkX } from "../../assets/SymbolMarks";
import { TicTacToe } from "./GameHooks";
import "./GameBoard.css";

export default function GameBoard({
    board: controlledBoard,
    turnText = "Player 1 (X)",
    winningLine = [],
    disabled = false,
    onCellClick,
}) {
    const turnStatusId = useId();
    const { board: fallbackBoard } = TicTacToe();
    const board = controlledBoard ?? fallbackBoard;

    return (
        <article className="arcade-card arena-board-card">
            <div className="arena-turn-pill">
                <BoltIcon className="arena-turn-bolt" size={26} />
                <h1 id={turnStatusId} className="arena-turn-title">
                    {turnText}
                </h1>
            </div>

            <div
                className="arena-board"
                role="grid"
                aria-label="TicTacToe Game Board"
                aria-labelledby={turnStatusId}
            >
                {board.map((val, index) => {
                    const row = Math.floor(index / 3) + 1;
                    const col = (index % 3) + 1;
                    const isWinningCell = winningLine.includes(index);
                    const cellClasses = [
                        "arena-cell",
                        isWinningCell ? "arena-cell--win" : "",
                    ]
                        .filter(Boolean)
                        .join(" ");

                    return (
                        <button
                            key={`cell-${index}`}
                            type="button"
                            className={cellClasses}
                            disabled={disabled}
                            onClick={onCellClick ? () => onCellClick(JSON.stringify({"index" : index})) : undefined}
                            aria-label={`Row ${row} Column ${col}, ${val || "Empty"}`}
                        >
                            {val === "X" && (
                                <MarkX
                                    className="arena-cell-mark arena-cell-mark--x"
                                    strokeWidth={20}
                                />
                            )}
                            {val === "O" && (
                                <MarkO
                                    className="arena-cell-mark arena-cell-mark--o"
                                    strokeWidth={20}
                                />
                            )}
                        </button>
                    );
                })}
            </div>
        </article>
    );
}
