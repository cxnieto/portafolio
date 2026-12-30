import { useI18n } from "./i18n/i18n";
import Navbar from "./components/Navbar/Navbar";
import Dream from "./components/Dream/Dream";
import Games from "./components/Games/Games";
import Index from "./components/Index/Index";
import NeoCase from "./components/NeoCase/NeoCase";
import Evidence from "./components/Evidence/Evidence";
import Ask from "./components/Ask/Ask";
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
        <Dream />
        <NeoCase />
        <Evidence />
        <Ask />
        <Games />
        <Index />
        <Journey />
      </main>
      <Contact />
    </>
  );
}

export default App;
