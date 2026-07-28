import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

export default function Page({ children }: Props) {
    return (
        <main className="min-h-screen bg-slate-800 text-white">
            <div className="mx-auto max-w-7xl px-8 py-12">
                {children}
            </div>
        </main>
    );
}