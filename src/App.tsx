import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Engagements from "@/pages/Engagements";
import Actions from "@/pages/Actions";
import News from "@/pages/News";
import ArticlePage from "@/pages/ArticlePage";
import Gallery from "@/pages/Gallery";
import Support from "@/pages/Support";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";
import { LegalNotice, PrivacyPolicy } from "@/pages/Legal";

function AppRoutes() {
  const location = useLocation();
  return (
    <Layout>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/a-propos" element={<About />} />
        <Route path="/engagements" element={<Engagements />} />
        <Route path="/actions" element={<Actions />} />
        <Route path="/actualites" element={<News />} />
        <Route path="/actualites/:slug" element={<ArticlePage />} />
        <Route path="/galerie" element={<Gallery />} />
        <Route path="/soutenir" element={<Support />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/mentions-legales" element={<LegalNotice />} />
        <Route path="/confidentialite" element={<PrivacyPolicy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

/**
 * Site vitrine 100 % statique : routage par hash (#/…) pour fonctionner
 * sur n'importe quel hébergement statique, sans configuration serveur.
 */
export default function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  );
}
