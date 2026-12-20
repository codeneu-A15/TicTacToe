function ArenaIconBase({
    size = 20,
    className = "",
    viewBox = "0 0 24 24",
    fill = "none",
    stroke = "currentColor",
    strokeWidth = "2",
    children,
}) {
    return (
        <svg
            aria-hidden="true"
            className={className || undefined}
            width={size}
            height={size}
            viewBox={viewBox}
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {children}
        </svg>
    );
}

/**
 * Lightning bolt icon used in the Arena turn-status pill.
 */
export function BoltIcon({ size = 24, className = "" }) {
    return (
        <ArenaIconBase size={size} className={className} fill="currentColor" stroke="none">
            <path d="M13 2 4.5 13.5h6.2L9.5 22 19.5 10.5h-6.2L13 2Z" />
        </ArenaIconBase>
    );
}

/**
 * Replay arrow icon used on the Play Again button.
 */
export function ReplayIcon({ size = 20, className = "" }) {
    return (
        <ArenaIconBase size={size} className={className} strokeWidth="2.2">
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
            <path d="M3 3v5h5" />
        </ArenaIconBase>
    );
}

/**
 * Handshake-style draw badge icon used in the draw result state.
 */
export function DrawIcon({ size = 36, className = "" }) {
    return (
        <ArenaIconBase size={size} className={className} strokeWidth="2.1">
            <path d="m11 17 2 2a1 1 0 1 0 3-3" />
            <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
            <path d="m21 3 1 11h-2" />
            <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
            <path d="M3 4h8" />
        </ArenaIconBase>
    );
}

/**
 * Sad expression icon used in the loss result badge.
 */
export function LossFaceIcon({ size = 36, className = "" }) {
    return (
        <ArenaIconBase size={size} className={className} strokeWidth="2.1">
            <circle cx="12" cy="12" r="10" />
            <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
            <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2.8" />
            <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2.8" />
        </ArenaIconBase>
    );
}
