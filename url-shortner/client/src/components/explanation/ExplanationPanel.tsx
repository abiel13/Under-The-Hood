import { type TimelineStep } from "../../types/timeline";

import Card from "../ui/Card";


interface Props {
    step?: TimelineStep;
}

export default function ExplanationPanel({
    step,
}: Props) {

    if (!step) {
        return (
            <Card title="Explanation">
                <p className="text-zinc-400">
                    Generate a short URL to begin the visualization.
                </p>
            </Card>
        );
    }

    return (
<>

            <p className="leading-7 text-zinc-300">
                {step.description}
            </p>

            <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-950 p-4">

                <p className="mb-2 text-xs uppercase tracking-wider text-zinc-500">
                    Current Value
                </p>

                <pre className="overflow-auto text-sm">
                    {JSON.stringify(step.value, null, 2)}
                </pre>

            </div>

  </>
    );
}