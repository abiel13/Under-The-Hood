import type { UrlRecord } from "../../types/url";

interface Props {
    url: UrlRecord;
}

export default function DatabaseRow({
    url,
}: Props) {
    return (

        <tr className="border-b border-zinc-800">

            <td className="py-3 font-mono">
                {url.short_code}
            </td>

            <td className="py-3 text-zinc-400">

                <div className="max-w-sm truncate">

                    {url.original_url}

                </div>

            </td>

        </tr>

    );
}