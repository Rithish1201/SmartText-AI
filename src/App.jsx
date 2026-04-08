import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Cleaner from './pages/Cleaner';
import FormatterPage from './pages/Formatter';
import Compare from './pages/Compare.jsx';
import HistoryPage from './pages/HistoryPage.jsx';
import Extractor from './pages/Extractor.jsx';
import Converter from './pages/Converter.jsx';
import AITools from './pages/AITools.jsx';
import About from './pages/About.jsx';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const location = useLocation();

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
    }
  }, [darkMode]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className="flex-1 pb-16 px-4 sm:px-6 max-w-7xl mx-auto w-full" style={{ paddingTop: '7rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cleaner" element={<Cleaner />} />
          <Route path="/formatter" element={<FormatterPage />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/extractor" element={<Extractor />} />
          <Route path="/converter" element={<Converter />} />
          <Route path="/ai-tools" element={<AITools />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
