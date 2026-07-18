import type { TimelineStep } from "../types/timeline";
import Card from "./Card";
import { motion } from "framer-motion";

export default function Timeline({
  timeline,
  currentStep,
}: {
  timeline: TimelineStep[];
  currentStep: number;
}) {
  return (
    <Card
      title="② What's Happening Right Now"
      subtitle="Watch your password move through the authentication pipeline."
    >
      <div className="space-y-5">
        {timeline.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className={`

rounded-xl
border
p-5
transition

${
  index < currentStep
    ? "border-green-500 bg-green-500/10"
    : index === currentStep
      ? "border-green-400 bg-green-500/20 shadow-lg shadow-green-500/20"
      : "border-white/10"
}

`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{step.title}</h3>

              <div>
                {index < currentStep
                  ? "✅"
                  : index === currentStep
                    ? "🟢"
                    : "⚪"}
              </div>
            </div>

            <p className="mt-2 text-sm text-gray-400">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
