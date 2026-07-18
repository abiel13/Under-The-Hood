
import { type ReactNode } from "react";

type Props = {
    title: string;
    subtitle?: string;
    children: ReactNode;
};

export default function Card({
    title,
    subtitle,
    children,
}: Props) {
    return (
        <div className="rounded-2xl border border-white/10 bg-[#121826] p-6 shadow-xl">

            <h2 className="text-2xl font-bold">
                {title}
            </h2>

            {subtitle && (
                <p className="mt-1 text-sm text-gray-400">
                    {subtitle}
                </p>
            )}

            <div className="mt-6">
                {children}
            </div>

        </div>
    );
}