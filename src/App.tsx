import { Suspense, lazy } from "react";
import { Background } from "@/components/layout/Background";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";

const Experience = lazy(() =>
  import("@/components/sections/Experience").then((m) => ({ default: m.Experience })),
);
const Projects = lazy(() =>
  import("@/components/sections/Projects").then((m) => ({ default: m.Projects })),
);
const Skills = lazy(() =>
  import("@/components/sections/Skills").then((m) => ({ default: m.Skills })),
);
const Certifications = lazy(() =>
  import("@/components/sections/Certifications").then((m) => ({ default: m.Certifications })),
);
const Contact = lazy(() =>
  import("@/components/sections/Contact").then((m) => ({ default: m.Contact })),
);

function SectionFallback() {
  return <div className="py-section" aria-hidden="true" />;
}

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Background />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Suspense fallback={<SectionFallback />}>
          <Experience />
          <Projects />
          <Skills />
          <Certifications />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
