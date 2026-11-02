import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import Service from './pages/Service';
import Guide from './pages/Guide';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';


import { ThemeProvider } from './context/ThemeContext';
import { FocusingFloatProvider } from './context/FocusingFloatContext';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <FocusingFloatProvider>
          <div className="app-wrapper">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/service" element={<Service />} />
                <Route path="/guide" element={<Guide />} />
                <Route path="/guide/:docId" element={<Guide />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />

              </Routes>
            </main>
            <Footer />
          </div>
        </FocusingFloatProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
