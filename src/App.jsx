import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import GitHubRepos from './components/GitHubRepos/GitHubRepos';
import Education from './components/Education/Education';
import FreelanceBanner from './components/FreelanceBanner/FreelanceBanner';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import BackToTop from './components/BackToTop/BackToTop';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <GitHubRepos />
        <Education />
        <FreelanceBanner />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
