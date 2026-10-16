import { useEffect } from "react";
import { useI18n } from "./i18n/i18n";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import NeoCase from "./components/NeoCase/NeoCase";
import Projects from "./components/Projects/Projects";
import Journey from "./components/Journey/Journey";
import Skills from "./components/Skills/Skills";
import Contact from "./components/Contact/Contact";

function App() {
  const { t } = useI18n();

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        {t("skip")}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <NeoCase />
        <Projects />
        <Journey />
        <Skills />
        <Contact />
      </main>
    </>
  );
}

export default App;
