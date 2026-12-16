import { useId } from "react";
import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import AuthBgPattern from "../assets/AuthBgPattern";
import BrandLogo from "../assets/BrandLogo";
import "./Error.css";

function getErrorDetails(error) {
    if (isRouteErrorResponse(error)) {
        if (error.status === 404) {
            return {
                code: "404",
                title: "Looks like this move is invalid.",
                message:
                    "The page you are looking for is not on the board. Return to the game and make your next move.",
            };
        }
        if (error.status === 503) {
            return {
                code: "503",
                title: "Server is currently unreachable.",
                message:
                    "We could not connect to the game server. Please check that the backend is running and try again.",
            };
        }
        return {
            code: String(error.status),
            title: error.statusText || "Something went wrong.",
            message:
                typeof error.data === "string" && error.data
                    ? error.data
                    : "An unexpected response was received from the server.",
        };
    }

    return {
        code: "Oops!",
        title: "Something went off the board.",
        message:
            error instanceof Error && error.message
                ? error.message
                : "An unexpected error occurred. Return to the game and try again.",
    };
}

export default function ErrorPage() {
    const error = useRouteError();
    const headingId = useId();
    const { code, title, message } = getErrorDetails(error);

    return (
        <main className="arcade-page arcade-page--centered">
            <AuthBgPattern />

            <div className="error-stage">
                <div className="arcade-brand-badge">
                    <BrandLogo className="error-brand-logo" size={40} />
                    <span className="arcade-brand-text">TicTacToe</span>
                </div>

                <section className="arcade-card error-card" aria-labelledby={headingId}>
                    <div className="error-board" aria-hidden="true">
                        <span className="error-mark error-mark-x">X</span>
                        <span className="error-mark error-mark-o">O</span>
                        <span className="error-mark error-mark-x">X</span>
                        <span className="error-mark error-mark-o">O</span>
                    </div>

                    <p className="error-code">{code}</p>
                    <h1 id={headingId} className="error-title">
                        {title}
                    </h1>
                    <p className="error-message">{message}</p>

                    <Link className="arcade-btn error-home-link" to="/">
                        Back to the game
                    </Link>
                </section>
            </div>
        </main>
    );
}
