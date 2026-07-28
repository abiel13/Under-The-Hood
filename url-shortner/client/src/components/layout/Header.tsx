export default function Header() {
    return (
        <header className="mb-12">

            <p className="text-sm font-medium uppercase tracking-[0.25em] text-indigo-400">
                Under the Hood #2
            </p>

            <h1 className="mt-3 text-5xl font-bold tracking-tight">
                How URL Shorteners Actually Work
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-400">
                Paste a URL, watch the server generate a unique short code,
                store the mapping, and redirect visitors back to the original
                website.
            </p>

        </header>
    );
}