import { useI18n } from "./i18n/i18n";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Selector from "./components/Selector/Selector";
import NeoCase from "./components/NeoCase/NeoCase";
import Evidence from "./components/Evidence/Evidence";
import Journey from "./components/Journey/Journey";
import Contact from "./components/Contact/Contact";

function App() {
  const { t } = useI18n();

  return (
    <>
      <a className="skip" href="#main">
        {t("skip")}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Selector />
        <NeoCase />
        <Evidence />
        <Journey />
      </main>
      <Contact />
    </>
  );
}

export default App;
