import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import { LazyMotion } from "motion/react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ContactDock } from "./components/ContactDock";
import { CookieBanner } from "./components/CookieBanner";
import { SiteEffects } from "./components/SiteEffects";
import { Seo } from "./components/Seo";
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Cases from "./pages/Cases";
import Contact from "./pages/Contact";
import Dag from "./pages/Dag";
import CaseRenke from "./pages/CaseRenke";
import CaseLume from "./pages/CaseLume";
import Diagnostico from "./pages/Diagnostico";
import Privacidade from "./pages/Privacidade";
import Produtos from "./pages/Produtos";
import ProdutoLancamentos from "./pages/ProdutoLancamentos";
import ProdutoAllegro from "./pages/ProdutoAllegro";
import ProdutoLume from "./pages/ProdutoLume";

function Router() {
  return (
    <>
      <Seo />
      <SiteEffects />
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/dag" component={Dag} />
          <Route path="/servicos" component={Services} />
          <Route path="/produtos" component={Produtos} />
          <Route path="/produtos/assistente-de-lancamentos" component={ProdutoLancamentos} />
          <Route path="/produtos/allegro-ia" component={ProdutoAllegro} />
          <Route path="/produtos/lume" component={ProdutoLume} />
          <Route path="/sobre" component={About} />
          <Route path="/cases" component={Cases} />
          <Route path="/cases/crm-renke" component={CaseRenke} />
          <Route path="/cases/lume" component={CaseLume} />
          <Route path="/diagnostico" component={Diagnostico} />
          <Route path="/contato" component={Contact} />
          <Route path="/privacidade" component={Privacidade} />
          <Route path="/404" component={NotFound} />
          {/* Final fallback route */}
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <ContactDock />
      <CookieBanner />
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <LazyMotion features={() => import("./lib/motion-features").then((r) => r.default)}>
        {/* Espaço embaixo no celular para a barra fixa de contato não cobrir o rodapé. */}
        <div className="flex min-h-screen flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
          <Router />
        </div>
        </LazyMotion>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
