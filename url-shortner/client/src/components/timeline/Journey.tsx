import {type  TimelineStep } from "../../types/timeline";
import JourneyStep from "./JourneyStep";

interface Props {

    timeline: TimelineStep[];

}

export default function Journey({

    timeline,

}: Props) {

    return (

        <section className="space-y-4">

            {timeline.map((step, index) => (

                <JourneyStep

                    key={step.id}

                    {...step}

                    active={step.status === "completed"}

                    delay={index * .25}

                />

            ))}

        </section>

    );

}