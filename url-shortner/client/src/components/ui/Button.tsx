import type { ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {}

export default function Button({
    children,
    ...props
}: Props) {
    return (
        <button
            {...props}
            className="
                rounded-xl
                bg-indigo-500
                px-5
                py-3
                font-medium
                transition
                hover:bg-indigo-400
                disabled:cursor-not-allowed
                disabled:opacity-50
            "
        >
            {children}
        </button>
    );
}