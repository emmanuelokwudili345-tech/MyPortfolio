import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { FloatingNav } from './components/FloatingNav/FloatingNav';
import { Footer } from './components/Footer/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { About } from './pages/About/About';
import { Contact } from './pages/Contact/Contact';
import { Home } from './pages/Home/Home';
import { NotFound } from './pages/NotFound/NotFound';
import { ProjectDetail } from './pages/ProjectDetail/ProjectDetail';
import { Projects } from './pages/Projects/Projects';
import { Services } from './pages/Services/Services';

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <FloatingNav />
        <main id="main-content" className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
