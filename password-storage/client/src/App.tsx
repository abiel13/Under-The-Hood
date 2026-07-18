import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import Timeline from "./components/Timeline";
import DatabasePanel from "./components/DatabasePanel";
import ExplanationPanel from "./components/ExplanationPanel";
import { type TimelineStep } from "../src/types/timeline";
import { api } from "./services/api";

function App() {

    const [timeline, setTimeline] = useState<TimelineStep[]>([]);
    const [currentStep, setCurrentStep] = useState(-1);
    const [users, setUsers] = useState([]);



const animateTimeline = async (
    steps: TimelineStep[]
) => {

    setCurrentStep(-1);

    for (let i = 0; i < steps.length; i++) {

        setCurrentStep(i);

        await new Promise(resolve =>
            setTimeout(resolve, 2000)
        );

    }

    await fetchUsers();

};


    const signUp = async (
    email: string,
    password: string
) => {

    const { data } = await api.post(
        "/auth/signup",
        {
            email,
            password
        }
    );

    setTimeline(data.timeline);

    animateTimeline(data.timeline);
};

const fetchUsers = async () => {
    const { data } = await api.get("/auth/users");

    setUsers(data);
};


useEffect(() => {
    fetchUsers();
}, []);


return (
  <main className="min-h-screen bg-[#0B0F19] text-white">
    <div className="mx-auto max-w-7xl px-8 py-12">

      <div className="text-center mb-10">
        <h1 className="text-6xl font-bold tracking-tight">
          Under the <span className="text-green-400">Hood</span>
        </h1>

        <p className="mt-3 text-xl text-gray-400">
          How Passwords Are Actually Stored
        </p>

        <div className="mt-6 inline-flex items-center rounded-full border border-green-500/30 bg-green-500/10 px-6 py-2 text-green-300">
          Every signup follows the same journey. We're slowing it down so you can see it.
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">

        <div className="col-span-3">
          <UserForm onSubmit={signUp} />
        </div>

        <div className="col-span-5">
          <Timeline
            timeline={timeline}
            currentStep={currentStep}
          />
        </div>

        <div className="col-span-4">
          <DatabasePanel users={users} />
        </div>

      </div>

      <div className="mt-8">
        <ExplanationPanel
          timeline={timeline}
          currentStep={currentStep}
        />
      </div>

    </div>
  </main>
);


}

export default App;