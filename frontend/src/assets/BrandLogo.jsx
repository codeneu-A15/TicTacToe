
export default function BrandLogo({ size = 44, className = "" }) {
    return (
        <svg
            aria-hidden="true"
            className={className || undefined}
            width={size}
            height={size}
            viewBox="0 0 64 64"
            fill="none"
        >
            <path d="M23 7L24 57M42 8L43 56M7 22L57 22M8 42L56 42" stroke="#FF443A" strokeWidth="3.4" strokeLinecap="round" />
            <path d="M6 5L57 56" stroke="#FF443A" strokeWidth="3.6" strokeLinecap="round" />
            <circle cx="14" cy="14" r="5" stroke="#FF443A" strokeWidth="3.2" />
            <path d="M29 10L37 18M37 10L29 18" stroke="#FF443A" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M47 9L56 18M56 9L47 18" stroke="#FF443A" strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="14" cy="32" rx="5.2" ry="4.4" transform="rotate(-18 14 32)" stroke="#FF443A" strokeWidth="3.2" />
            <circle cx="33" cy="32" r="5" stroke="#FF443A" strokeWidth="3.2" />
            <path d="M48 27L56 36M56 27L48 36" stroke="#FF443A" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M10 47L19 55M19 47L10 55" stroke="#FF443A" strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="33" cy="51" rx="4.6" ry="5.4" transform="rotate(14 33 51)" stroke="#FF443A" strokeWidth="3.2" />
            <circle cx="51" cy="51" r="5" stroke="#FF443A" strokeWidth="3.2" />
        </svg>
    );
}
