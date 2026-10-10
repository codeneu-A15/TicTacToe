import { Link } from 'react-router-dom'
import './Error.css'

export default function Error() {
    return (
        <main className="error-page">
            <section className="error-card" aria-labelledby="error-title">
                <div className="error-board" aria-hidden="true">
                    <span className="error-mark error-mark-x">X</span>
                    <span className="error-mark error-mark-o">O</span>
                    <span className="error-mark error-mark-x">X</span>
                    <span className="error-mark error-mark-o">O</span>
                </div>

                <p className="error-code">404</p>
                <h1 id="error-title">Looks like this move is invalid.</h1>
                <p className="error-message">
                    The page you are looking for is not on the board. Return to the
                    game and make your next move.
                </p>

                <Link className="error-home-link" to="/">
                    Back to the game
                </Link>
            </section>
        </main>
    )
}