import { TicTacToe } from "./GameHooks"
import './GameBoard.css'

export default function GameBoard() {
    const { board } = TicTacToe()

    const BoxEl = board.map((val, index) => {
        const cellClass = val === 'X' ? 'x-mark' : val === 'O' ? 'o-mark' : ''
        return (
            <button
                key={`cell-${index}`}
                type="button"
                className={`board-cells ${cellClass}`}
                aria-label={val ? `Cell ${index + 1}: ${val}` : `Empty cell ${index + 1}`}
            >
                {val}
            </button>
        )
    })

    return (
        <div className="game-board-panel">
            <div className="game-board" aria-label="Tic Tac Toe board">
                {BoxEl}
            </div>
        </div>
    )
}