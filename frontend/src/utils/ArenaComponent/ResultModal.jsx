import { useEffect, useId, useRef } from "react";
import { Link } from "react-router-dom";
import { DrawIcon, LossFaceIcon, ReplayIcon } from "../../assets/ArenaIcons";
import { TrophyIcon } from "../../assets/DashboardIcons";
import "./ResultModal.css";

const OUTCOME_COPY = {
    win: {
        title: "You Win!",
        defaultSubtitle: "TESTUSER (X) claimed the arena!",
        badgeClass: "arena-result-badge--win",
    },
    loss: {
        title: "You Lose!",
        defaultSubtitle: "PixelFox (O) took this round.",
        badgeClass: "arena-result-badge--loss",
    },
    draw: {
        title: "It's a Draw!",
        defaultSubtitle: "Evenly matched — neither player yielded.",
        badgeClass: "arena-result-badge--draw",
    },
};

export default function ResultModal({
    outcome = null,
    subtitle = "",
    onPlayAgain,
    onClose,
}) {
    const dialogRef = useRef(null);
    const titleId = useId();
    const subtitleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (outcome && !dialog.open) {
            dialog.showModal();
        } else if (!outcome && dialog.open) {
            dialog.close();
        }
    }, [outcome]);

    const config = OUTCOME_COPY[outcome] ?? OUTCOME_COPY.win;
    const displaySubtitle = subtitle || config.defaultSubtitle;

    return (
        <dialog
            ref={dialogRef}
            className="arena-result-dialog"
            aria-labelledby={titleId}
            aria-describedby={subtitleId}
            onClose={onClose}
        >
            <div className="arena-result-card">
                <div className={`arena-result-badge ${config.badgeClass}`} aria-hidden="true">
                    {outcome === "loss" ? (
                        <LossFaceIcon size={36} />
                    ) : outcome === "draw" ? (
                        <DrawIcon size={36} />
                    ) : (
                        <TrophyIcon size={36} />
                    )}
                </div>

                <div className="arena-result-copy">
                    <h2 id={titleId} className="arena-result-title">
                        {config.title}
                    </h2>
                    <p id={subtitleId} className="arena-result-subtitle">
                        {displaySubtitle}
                    </p>
                </div>

                <div className="arena-result-actions">
                    <button
                        type="button"
                        className="arena-result-btn arena-result-btn--primary"
                        onClick={onPlayAgain}
                    >
                        <ReplayIcon size={20} />
                        <span>Play Again</span>
                    </button>

                    <Link
                        to="/user"
                        className="arena-result-btn arena-result-btn--secondary"
                    >
                        Back to Dashboard
                    </Link>
                </div>
            </div>
        </dialog>
    );
}
