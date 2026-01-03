
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Differentiators from './components/Differentiators';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background min-h-screen flex flex-col font-sans text-primary">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Differentiators />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
