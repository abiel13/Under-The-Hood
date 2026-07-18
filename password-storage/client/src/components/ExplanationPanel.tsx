import { type TimelineStep } from "../types/timeline";
import Card from "./Card";

type Props = {
  timeline: TimelineStep[];
  currentStep: number;
};

export default function ExplanationPanel({ timeline, currentStep }: Props) {
  if (currentStep < 0) {
    return (
      <div className="mt-8 rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
        Click Sign Up to watch what happens.
      </div>
    );
  }

  return (
    <Card title="Step Explanation">
      <h2 className="text-3xl font-bold text-green-400">
        {timeline[currentStep]?.title}
      </h2>

      <p className="mt-4 leading-8 text-gray-300 text-lg">
        {timeline[currentStep]?.description}
      </p>

      <div className="mt-8 rounded-xl bg-black p-4 font-mono text-green-400 break-all">
        {String(timeline[currentStep]?.value)}
      </div>
    </Card>
  );
}
