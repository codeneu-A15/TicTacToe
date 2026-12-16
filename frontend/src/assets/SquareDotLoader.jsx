const DOT_POSITIONS = [
    { cx: 7, cy: 7, delay: "0s" },
    { cx: 15.5, cy: 7, delay: "0.1s" },
    { cx: 24.5, cy: 7, delay: "0.2s" },
    { cx: 33, cy: 7, delay: "0.3s" },
    { cx: 33, cy: 15.5, delay: "0.4s" },
    { cx: 33, cy: 24.5, delay: "0.5s" },
    { cx: 33, cy: 33, delay: "0.6s" },
    { cx: 24.5, cy: 33, delay: "0.7s" },
    { cx: 15.5, cy: 33, delay: "0.8s" },
    { cx: 7, cy: 33, delay: "0.9s" },
    { cx: 7, cy: 24.5, delay: "1.0s" },
    { cx: 7, cy: 15.5, delay: "1.1s" },
];

/**
 * Pure UI SVG square-perimeter dot loader for matchmaking wait state.
 */
export default function SquareDotLoader({
    label = "Searching for opponent",
    className = "lobby-dot-loader",
}) {
    return (
        <svg
            role="status"
            aria-label={label}
            className={className}
            width="32"
            height="32"
            viewBox="0 0 40 40"
            fill="none"
        >
            {DOT_POSITIONS.map(({ cx, cy, delay }) => (
                <circle
                    key={`${cx}-${cy}`}
                    className="sq-dot"
                    style={{ animationDelay: delay }}
                    cx={cx}
                    cy={cy}
                    r="3"
                    fill="#FFC82C"
                />
            ))}
        </svg>
    );
}
