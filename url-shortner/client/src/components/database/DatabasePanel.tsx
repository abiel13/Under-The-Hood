import Card from "../ui/Card";
import DatabaseRow from "./DatabaseRow";
import {type  UrlRecord } from "../../types/url";

interface Props {
    urls: UrlRecord[];
}

export default function DatabasePanel({
    urls,
}: Props) {

    return (


            <table className="w-full">

                <thead>

                    <tr className="border-b border-zinc-700">

                        <th className="pb-3 text-left">
                            Code
                        </th>

                        <th className="pb-3 text-left">
                            Original URL
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {urls.map((url) => (

                        <DatabaseRow
                            key={url.id}
                            url={url}
                        />

                    ))}

                </tbody>

            </table>


    );
}