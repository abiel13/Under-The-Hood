import { motion } from "framer-motion";
import {
    Database,
    Hash,
    Globe,
    Server,
    CheckCircle2,
} from "lucide-react";

interface Props {
    title: string;
    description: string;
    icon: string;
    active: boolean;
    delay: number;
}

const icons = {
    server: Server,
    hash: Hash,
    database: Database,
    globe: Globe,
    success: CheckCircle2,
};

export default function JourneyStep({
    title,
    description,
    icon,
    active,
    delay,
}: Props) {

    const Icon =
        icons[icon as keyof typeof icons] ??
        Server;

    return (

        <motion.div
            initial={{
                opacity: 0,
                y: 20,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                delay,
                duration: .35,
            }}
            className={`
                rounded-xl
                border
                p-4
                transition-all

                ${
                    active
                        ? "border-indigo-500 bg-indigo-500/10"
                        : "border-zinc-800 bg-zinc-900"
                }
            `}
        >

            <div className="flex gap-4">

                <div
                    className={`
                        rounded-lg
                        p-3

                        ${
                            active
                                ? "bg-indigo-500"
                                : "bg-zinc-800"
                        }
                    `}
                >

                    <Icon size={18} />

                </div>

                <div>

                    <h3 className="font-semibold">

                        {title}

                    </h3>

                    <p className="mt-2 text-sm text-zinc-400">

                        {description}

                    </p>

                </div>

            </div>

        </motion.div>

    );

}