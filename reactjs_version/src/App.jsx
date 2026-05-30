import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import CropConsultancy from './pages/CropConsultancy';
import TissueCulture from './pages/TissueCulture';
import Download from './pages/Download';
import GalleryPhotos from './pages/GalleryPhotos';
import GalleryVideos from './pages/GalleryVideos';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
        <Header />
        
        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/consultancy/:cropId" element={<CropConsultancy />} />
            <Route path="/tissue-culture" element={<TissueCulture />} />
            <Route path="/download" element={<Download />} />
            <Route path="/gallery/photos" element={<GalleryPhotos />} />
            <Route path="/gallery/videos" element={<GalleryVideos />} />
            <Route path="/contact" element={<Contact />} />
            {/* Fallback route */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
