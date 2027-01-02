import { lazy, Suspense, useState } from "react";
import { MotionConfig } from "framer-motion";

import type { RecordItem } from "./data";

import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Honors } from "./components/Honors";
import { Education } from "./components/Education";
import { Leadership } from "./components/Leadership";
import { Certificates } from "./components/Certificates";
import { Preview } from "./components/Preview";
import { Story, Vision } from "./components/Story";
import { SocialImpact } from "./components/SocialImpact";
import { Closing } from "./components/Closing";
import { Effects } from "./components/Effects";
import { Footer } from "./components/Footer";

// Load PDF viewer only when needed
const ResumeModal = lazy(() =>
  import("./components/ResumeModal").then((module) => ({
    default: module.ResumeModal,
  })),
);

export const App = () => {
  const [item, show] = useState<RecordItem | null>(null);

  const [resumeOpen, setResumeOpen] = useState(false);

  const openResume = () => setResumeOpen(true);
  const closeResume = () => setResumeOpen(false);

  return (
    <MotionConfig reducedMotion="user">
      <Header onOpenResume={openResume} />

      <main>
        <Hero onOpenResume={openResume} />

        <Story />
        <Vision />
        <Education />
        <Leadership />
        <SocialImpact />
        <Honors show={show} />

        <Certificates show={show} />
        <Closing onOpenResume={openResume} />
      </main>

      <Footer />
      <Effects />

      {/* Certificate Preview */}
      {item && (
        <Preview
          item={item}
          close={() => show(null)}
        />
      )}

      {/* Resume Preview */}
      {resumeOpen && (
        <Suspense
          fallback={
            <div
              className="
                fixed inset-0 z-50 flex items-center
                justify-center bg-black/60 text-white
              "
              role="status"
            >
              Loading résumé...
            </div>
          }
        >
          <ResumeModal onClose={closeResume} />
        </Suspense>
      )}
    </MotionConfig>
  );
};