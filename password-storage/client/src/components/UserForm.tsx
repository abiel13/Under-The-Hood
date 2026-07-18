import { useState } from "react";
import Card from "./Card";

type Props = {
    onSubmit: (email: string, password: string) => void;
};

export default function UserForm({ onSubmit }: Props) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (

     <Card
    title="① User Input"
    subtitle="Enter credentials to begin the journey."
>

            <input
            className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] px-4 py-3 outline-none focus:border-green-400"
                placeholder="Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
            />

            <input
            className="w-full rounded-lg border border-gray-700 bg-[#0B0F19] px-4 py-3 outline-none focus:border-green-400"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
            />

            <button
            className="mt-6 w-full rounded-lg bg-green-500 py-3 font-semibold transition hover:bg-green-400"
                onClick={()=>onSubmit(email,password)}
            >
                Sign Up
            </button>

        </Card>

    );
}