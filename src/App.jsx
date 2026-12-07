import useContent from "@/hooks/useContent";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LangContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

function App() {
  const { data: content, isLoading } = useContent();

  if (isLoading) return <p>Loading...</p>;
  if (!content)
    return (
      <p>Error loading content / Please refresh the page and try again </p>
    );

  return (
    <>
      <LanguageProvider>
        <ThemeProvider>
          <Header />
        </ThemeProvider>

        <main className="overflow-hidden">
          <Hero />
          <Skills />
          <About />
          <Projects />
        </main>

        <Footer />
      </LanguageProvider>
    </>
  );
}

export default App;
