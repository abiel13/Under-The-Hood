import { type FormEvent, useState } from "react";
import Button from "../ui/Button";
import Card from "../ui/Card";

interface Props {
    loading: boolean;
    onSubmit: (url: string) => Promise<void>;
}

export default function UrlForm({
    loading,
    onSubmit,
}: Props) {
    const [url, setUrl] = useState("");

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();

        if (!url.trim()) return;

        await onSubmit(url);

        setUrl("");
    }

    return (
        <Card title="Original URL">

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >

                <textarea
                    rows={5}
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://openai.com/blog/..."
                    className="
                        w-full
                        rounded-xl
                        border
                        border-zinc-700
                        bg-zinc-950
                        p-4
                        outline-none
                        transition
                        focus:border-indigo-500
                    "
                />

                <Button
                    disabled={loading}
                    type="submit"
                >
                    {loading ? "Generating..." : "Generate Short URL"}
                </Button>

            </form>

        </Card>
    );
}