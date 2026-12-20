import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Projects from './components/Projects';
import CV from './components/CV';

function App() {
  return (
    <Router>
      <div className="app-shell">
        <div className="container">
          <Header />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/publications" element={<Projects />} />
            <Route path="/cv" element={<CV />} />
          </Routes>

          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
