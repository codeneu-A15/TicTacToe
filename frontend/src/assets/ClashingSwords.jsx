/**
 * Pure UI SVG illustration of two clashing swords with a center spark.
 */
export default function ClashingSwords({ className = "lobby-swords" }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            width="192"
            height="192"
            viewBox="0 0 200 200"
            fill="none"
        >
            <g className="sword-left-anim">
                <path
                    d="M44 156L138 42L152 34L146 50L54 164Z"
                    fill="#FFFFFF"
                    stroke="#29074C"
                    strokeWidth="5"
                    strokeLinejoin="round"
                />
                <path
                    d="M50 160L144 43"
                    stroke="#EADDFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
                <path
                    d="M36 138L68 166"
                    stroke="#29074C"
                    strokeWidth="12"
                    strokeLinecap="round"
                />
                <path
                    d="M36 138L68 166"
                    stroke="#FFC82C"
                    strokeWidth="6"
                    strokeLinecap="round"
                />
                <path
                    d="M32 172L48 154"
                    stroke="#29074C"
                    strokeWidth="10"
                    strokeLinecap="round"
                />
                <circle
                    cx="29"
                    cy="175"
                    r="7"
                    fill="#FFC82C"
                    stroke="#29074C"
                    strokeWidth="4"
                />
            </g>

            <g className="sword-right-anim">
                <path
                    d="M156 156L62 42L48 34L54 50L146 164Z"
                    fill="#FFFFFF"
                    stroke="#29074C"
                    strokeWidth="5"
                    strokeLinejoin="round"
                />
                <path
                    d="M150 160L56 43"
                    stroke="#EADDFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
                <path
                    d="M164 138L132 166"
                    stroke="#29074C"
                    strokeWidth="12"
                    strokeLinecap="round"
                />
                <path
                    d="M164 138L132 166"
                    stroke="#FFC82C"
                    strokeWidth="6"
                    strokeLinecap="round"
                />
                <path
                    d="M168 172L152 154"
                    stroke="#29074C"
                    strokeWidth="10"
                    strokeLinecap="round"
                />
                <circle
                    cx="171"
                    cy="175"
                    r="7"
                    fill="#FFC82C"
                    stroke="#29074C"
                    strokeWidth="4"
                />
            </g>

            <g className="spark-anim">
                <path
                    d="M100 56L106 76L126 82L106 88L100 108L94 88L74 82L94 76Z"
                    fill="#FFC82C"
                    stroke="#29074C"
                    strokeWidth="4"
                    strokeLinejoin="round"
                />
                <circle cx="100" cy="82" r="5" fill="#FFFFFF" />
            </g>
        </svg>
    );
}
