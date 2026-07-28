import type { ReactNode } from "react";

interface Props {
    title?: string;
    children: ReactNode;
}

export default function Card({
    title,
    children,
}: Props) {
    return (
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">

            {title && (
                <h2 className="mb-6 text-lg font-semibold">
                    {title}
                </h2>
            )}

            {children}

        </section>
    );
}