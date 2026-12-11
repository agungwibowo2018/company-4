import { LangProvider } from "./i18n";
import { useReveal } from "./hooks";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Vision from "./components/Vision";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function Site() {
  useReveal();
  return (
    <div className="bg-slate-50 text-slate-800 antialiased selection:bg-amber-500 selection:text-charcoal-950">
      <Nav />
      <main>
        <Hero />
        <About />
        <Vision />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Site />
    </LangProvider>
  );
}
