import { type TimelineStep } from "../../types/timeline";

import PipelineNode from "./PipelineNode";
import ConnectionLine from "./ConnectionLine";
import MovingPacket from "./MovingPacket";

interface Props {
  timeline: TimelineStep[];

  currentStep: number;
}

export default function Pipeline({ timeline, currentStep }: Props) {
  if (!timeline.length) return null;

  return (
    <section>
      <MovingPacket value={String(timeline[0].value)} />

      {timeline.map((step, index) => (
        <div key={step.id}>
          <PipelineNode
            title={step.title}
            description={step.description}
            icon={step.icon}
            active={index <= currentStep}
          />

          {index !== timeline.length - 1 && (
            <ConnectionLine active={index <= currentStep} />
          )}
        </div>
      ))}
    </section>
  );
}
