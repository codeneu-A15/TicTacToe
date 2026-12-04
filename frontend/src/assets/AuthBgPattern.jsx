import "./AuthBgPattern.css";
import { MarkO, MarkX } from "./SymbolMarks";

const BG_SYMBOLS = [
    {
        id: "top-left-x",
        shape: "x",
        className: "bg-symbol bg-symbol--top-left-x",
        path: "M24 24L96 96M96 24L24 96",
        strokeWidth: 26,
    },
    {
        id: "top-center-o",
        shape: "o",
        className: "bg-symbol bg-symbol--top-center-o",
        strokeWidth: 24,
    },
    {
        id: "top-right-x",
        shape: "x",
        className: "bg-symbol bg-symbol--top-right-x",
        path: "M26 26L94 94M94 26L26 94",
        strokeWidth: 24,
    },
    {
        id: "bottom-left-o",
        shape: "o",
        className: "bg-symbol bg-symbol--bottom-left-o",
        strokeWidth: 24,
    },
    {
        id: "bottom-right-x",
        shape: "x",
        className: "bg-symbol bg-symbol--bottom-right-x",
        path: "M26 26L94 94M94 26L26 94",
        strokeWidth: 24,
    },
    {
        id: "mid-right-o",
        shape: "o",
        className: "bg-symbol bg-symbol--mid-right-o",
        strokeWidth: 22,
    },
];

/**
 * Decorative X/O arcade background pattern for authentication and dashboard screens.
 */
export default function AuthBgPattern({ className = "" }) {
    const containerClass = className
        ? `auth-bg-pattern ${className}`
        : "auth-bg-pattern";

    return (
        <div aria-hidden="true" className={containerClass}>
            {BG_SYMBOLS.map((symbol) =>
                symbol.shape === "x" ? (
                    <MarkX
                        key={symbol.id}
                        className={symbol.className}
                        path={symbol.path}
                        strokeWidth={symbol.strokeWidth}
                    />
                ) : (
                    <MarkO
                        key={symbol.id}
                        className={symbol.className}
                        strokeWidth={symbol.strokeWidth}
                    />
                )
            )}
        </div>
    );
}
