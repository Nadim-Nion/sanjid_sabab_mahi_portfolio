import { useState } from "react";
import { MotionConfig } from "framer-motion";
import type { RecordItem } from "./data";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Honors } from "./components/Honors";
import { Education } from "./components/Education";
import { Leadership } from "./components/Leadership";
import { Certificates } from "./components/Certificates";
import { Preview } from "./components/Preview";
import { Footer } from "./components/Footer";
export const App = () => {
  const [item, show] = useState<RecordItem | null>(null);
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Honors show={show} />
        <Education />
        <Leadership />
        <Certificates show={show} />
      </main>
      <Footer />
      {item && <Preview item={item} close={() => show(null)} />}
    </MotionConfig>
  );
};
