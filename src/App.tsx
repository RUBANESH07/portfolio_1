import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app font-body-md text-body-md text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container">
      <Navigation />
      <main className="page-content min-h-screen w-full">
        {/* Hero */}
        <Hero />

        <div className="page-sections relative flex w-full flex-col overflow-hidden">
          <div className="page-glow pointer-events-none absolute left-[-150px] top-[300px] -z-10 h-[600px] w-[600px] rounded-full bg-primary-container/25 blur-[170px]" />
          <div className="page-glow pointer-events-none absolute right-[-150px] top-[1100px] -z-10 h-[600px] w-[600px] rounded-full bg-secondary-container/25 blur-[170px]" />
          <div className="page-glow pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary-container/25 blur-[170px]" />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
