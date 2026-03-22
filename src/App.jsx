import { LanguageProvider } from './context/LanguageContext';
import CustomCursor from './components/Layout/CustomCursor';
import ScrollProgress from './components/Layout/ScrollProgress';
import ParticleCanvas from './components/Layout/ParticleCanvas';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Hero from './components/Sections/Hero';
import About from './components/Sections/About';
import Services from './components/Sections/Services';
import Portfolio from './components/Sections/Portfolio';
import Stats from './components/Sections/Stats';
import Testimonials from './components/Sections/Testimonials';
import Blog from './components/Sections/Blog';
import Contact from './components/Sections/Contact';
import './App.css';

export default function App() {
  return (
    <LanguageProvider>
      <CustomCursor />
      <ScrollProgress />
      <ParticleCanvas />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Stats />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
