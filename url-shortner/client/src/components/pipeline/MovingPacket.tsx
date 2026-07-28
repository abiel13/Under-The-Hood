import { motion } from "framer-motion";

interface Props {

    value: string;

}

export default function MovingPacket({

    value,

}: Props) {

    return (

        <motion.div

            initial={{

                opacity:0,

                y:-30,

            }}

            animate={{

                opacity:1,

                y:0,

            }}

            transition={{

                duration:.5,

            }}

            className="
                mx-auto
                mb-6
                max-w-sm
                rounded-xl
                border
                border-indigo-500
                bg-zinc-900
                px-4
                py-3
                text-center
                font-mono
                text-sm
            "

        >

            {value}

        </motion.div>

    );

}