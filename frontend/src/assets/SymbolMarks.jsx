/**
 * Reusable TicTacToe X mark SVG component.
 */
export function MarkX({
    className = "",
    path = "M24 24L96 96M96 24L24 96",
    strokeWidth = 24,
}) {
    return (
        <svg
            aria-hidden="true"
            className={className || undefined}
            viewBox="0 0 120 120"
            fill="none"
        >
            <path
                d={path}
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
            />
        </svg>
    );
}

/**
 * Reusable TicTacToe O mark SVG component.
 */
export function MarkO({ className = "", strokeWidth = 24 }) {
    return (
        <svg
            aria-hidden="true"
            className={className || undefined}
            viewBox="0 0 120 120"
            fill="none"
        >
            <circle
                cx="60"
                cy="60"
                r="38"
                stroke="currentColor"
                strokeWidth={strokeWidth}
            />
        </svg>
    );
}
