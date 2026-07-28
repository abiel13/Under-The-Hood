export default function ConnectionLine({
    active,
}: {
    active:boolean;
}) {

    return (

        <div className="ml-7 h-20">

            <div
                className={`
                    h-full
                    w-[2px]
                    transition-all duration-700

                    ${
                        active
                        ? "bg-gradient-to-b from-indigo-500 to-transparent"
                        : "bg-zinc-800"
                    }
                `}
            />

        </div>

    );

}