import { PersonIcon } from "../../assets/DashboardIcons";
import { MarkO, MarkX } from "../../assets/SymbolMarks";
import "./PlayerCard.css";

export default function PlayerCard({
    roleLabel = "Player 1",
    playerName = "user",
    mark = "X",
    align = "left",
    isActive = false,
}) {
    const isX = mark === "X";
    const slotClasses = [
        "arena-player-slot",
        align === "right" ? "arena-player-slot--right" : "arena-player-slot--left",
        isActive ? "arena-player-slot--active" : "",
    ]
        .filter(Boolean)
        .join(" ");

    const pillClasses = isX
        ? "arena-player-pill arena-player-pill--x"
        : "arena-player-pill arena-player-pill--o";

    const badgeClasses = isX
        ? "arena-sign-badge arena-sign-badge--x"
        : "arena-sign-badge arena-sign-badge--o";

    const playerPill = (
        <div className={pillClasses}>
            <span className="arena-player-icon" aria-hidden="true">
                <PersonIcon size={20} />
            </span>
            <div className="arena-player-meta">
                <span className="arena-player-role">{roleLabel}</span>
                <span className="arena-player-name">{playerName}</span>
            </div>
        </div>
    );

    const signBadge = (
        <div
            className={badgeClasses}
            role="img"
            aria-label={`${roleLabel} Sign ${mark}`}
        >
            {isX ? (
                <MarkX className="arena-sign-svg" strokeWidth={20} />
            ) : (
                <MarkO className="arena-sign-svg" strokeWidth={20} />
            )}
        </div>
    );

    return (
        <div className={slotClasses}>
            {align === "right" ? (
                <>
                    {signBadge}
                    {playerPill}
                </>
            ) : (
                <>
                    {playerPill}
                    {signBadge}
                </>
            )}
        </div>
    );
}
