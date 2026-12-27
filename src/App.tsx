import { useI18n } from "./i18n/i18n";
import Navbar from "./components/Navbar/Navbar";
import WorldMap from "./components/WorldMap/WorldMap";
import NeoCase from "./components/NeoCase/NeoCase";
import Evidence from "./components/Evidence/Evidence";
import Catalog from "./components/Catalog/Catalog";
import Arcade from "./components/Arcade/Arcade";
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
        <WorldMap />
        <NeoCase />
        <Evidence />
        <Catalog />
        <Arcade />
        <Journey />
      </main>
      <Contact />
    </>
  );
}

export default App;
