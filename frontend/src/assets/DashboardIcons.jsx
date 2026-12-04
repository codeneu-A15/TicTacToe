function IconBase({ size = 20, className = "", fill = "none", stroke = "currentColor", children }) {
    return (
        <svg
            aria-hidden="true"
            className={className || undefined}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill={fill}
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {children}
        </svg>
    );
}

export function PersonIcon({ size = 20, className = "" }) {
    return (
        <IconBase size={size} className={className}>
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
        </IconBase>
    );
}

export function LogoutIcon({ size = 20, className = "" }) {
    return (
        <IconBase size={size} className={className}>
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
        </IconBase>
    );
}

export function TrophyIcon({ size = 20, className = "" }) {
    return (
        <IconBase size={size} className={className}>
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" fill="currentColor" />
        </IconBase>
    );
}

export function SkullIcon({ size = 20, className = "" }) {
    return (
        <IconBase size={size} className={className}>
            <path d="M12 3a8 8 0 0 0-8 8c0 2.7 1.3 5.1 3.3 6.5V20a1 1 0 0 0 1 1h7.4a1 1 0 0 0 1-1v-2.5A8 8 0 0 0 20 11a8 8 0 0 0-8-8Z" fill="currentColor" stroke="none" />
            <circle cx="9.25" cy="11.5" r="1.4" fill="#29074C" stroke="none" />
            <circle cx="14.75" cy="11.5" r="1.4" fill="#29074C" stroke="none" />
            <path d="M10 18v3M14 18v3" stroke="#29074C" strokeWidth="1.8" />
        </IconBase>
    );
}

export function PercentIcon({ size = 20, className = "" }) {
    return (
        <IconBase size={size} className={className}>
            <line x1="19" y1="5" x2="5" y2="19" />
            <circle cx="6.5" cy="6.5" r="2.5" />
            <circle cx="17.5" cy="17.5" r="2.5" />
        </IconBase>
    );
}

export function GamepadIcon({ size = 20, className = "" }) {
    return (
        <IconBase size={size} className={className}>
            <line x1="6" y1="11" x2="10" y2="11" />
            <line x1="8" y1="9" x2="8" y2="13" />
            <line x1="15" y1="12" x2="15.01" y2="12" />
            <line x1="18" y1="10" x2="18.01" y2="10" />
            <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
        </IconBase>
    );
}

export function PlusCircleIcon({ size = 20, className = "" }) {
    return (
        <IconBase size={size} className={className}>
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v8" />
            <path d="M8 12h8" />
        </IconBase>
    );
}

export function SearchIcon({ size = 20, className = "" }) {
    return (
        <IconBase size={size} className={className}>
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
        </IconBase>
    );
}
