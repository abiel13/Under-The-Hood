import {
    Database,
    Globe,
    Hash,
    Server,
    CheckCircle2
} from "lucide-react";

interface Props {
    title: string;
    description: string;
    icon: string;
    active: boolean;
}

const icons = {
    database: Database,
    globe: Globe,
    hash: Hash,
    server: Server,
    success: CheckCircle2,
};

export default function PipelineNode({
    title,
    description,
    icon,
    active,
}: Props) {

    const Icon = icons[icon as keyof typeof icons] ?? Server;

    return (

        <div className="flex items-center gap-6">

            <div
                className={`
                    flex h-14 w-14 items-center justify-center rounded-full transition-all duration-500

                    ${
                        active
                            ? "bg-indigo-500 text-white shadow-[0_0_40px_rgba(99,102,241,.45)] scale-110"
                            : "bg-zinc-800 text-zinc-500"
                    }
                `}
            >
                <Icon size={22}/>
            </div>

            <div>

                <h3 className="font-medium text-lg">

                    {title}

                </h3>

                <p className="mt-1 text-sm text-zinc-500">

                    {description}

                </p>

            </div>

        </div>

    );

}