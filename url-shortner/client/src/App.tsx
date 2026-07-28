import { useEffect, useState } from "react";

import Page from "./components/layout/Page";
import Header from "./components/layout/Header";

import UrlForm from "./components/forms/UrlForm";
import Pipeline from "./components/pipeline/Pipeline";
import DatabasePanel from "./components/database/DatabasePanel";

import { shortenUrl, getUrls } from "./services/api";

import type { TimelineStep } from "./types/timeline";
import type { UrlRecord } from "./types/url";
import ExplanationPanel from "./components/explanation/ExplanationPanel";

export default function App() {
  const [timeline, setTimeline] = useState<TimelineStep[]>([]);

  const [urls, setUrls] = useState<UrlRecord[]>([]);
  const [currentStep, setCurrentStep] = useState(0);

  const [shortUrl, setShortUrl] = useState("");

  const [loading, setLoading] = useState(false);

  async function loadUrls() {
    try {
      const data = await getUrls();

      setUrls(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadUrls();
  }, []);

  async function handleShorten(url: string) {
    try {
      setLoading(true);

      const result = await shortenUrl(url);

      setTimeline(result.timeline);

      setCurrentStep(0);

      result.timeline.forEach((_, index) => {
        setTimeout(() => {
          setCurrentStep(index);
        }, index * 2400);
      });

      setShortUrl(result.shortUrl);

      await loadUrls();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
<Page>

    <div className="mx-auto max-w-6xl">

        <Header />

        <div className="mt-12">

            <UrlForm
                loading={loading}
                onSubmit={handleShorten}
            />

        </div>

        <div className="mt-20 flex justify-center">

            <div className="w-full max-w-xl">

                <Pipeline
                    timeline={timeline}
                    currentStep={currentStep}
                />

            </div>

        </div>

        {shortUrl && (

            <div className="mt-12 text-center">

                <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                    Generated URL
                </p>

                <h2 className="mt-3 text-3xl font-semibold text-indigo-400">
                    {shortUrl}
                </h2>

            </div>

        )}

        <div className="mt-24 grid gap-16 lg:grid-cols-2">

            <ExplanationPanel
                step={timeline[currentStep]}
            />

            <DatabasePanel
                urls={urls}
            />

        </div>

    </div>

</Page>
  );
}
