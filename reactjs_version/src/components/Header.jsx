import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const cropsList = [
  { path: 'banana', name: 'केळी Banana' },
  { path: 'sugarcane', name: 'ऊस Sugarcane' },
  { path: 'pomegranate', name: 'डाळिंब Pomegrante' },
  { path: 'watermelon', name: 'कलिंगड Watermelon' },
  { path: 'muskmelon', name: 'खरबूज Muskmelon' },
  { path: 'guava', name: 'पेरू Guava' },
  { path: 'papaya', name: 'पपई Papaya' },
  { path: 'capsicum', name: 'शिमलामिरची Capsicum' },
  { path: 'greenchills', name: 'हिरवी मिरची Green Chills' },
  { path: 'vegetable', name: 'भाजीपाला Vegetable' },
  { path: 'floriculture', name: 'फुलशेती Floriculture' }
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [consultancyOpen, setConsultancyOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setConsultancyOpen(false);
    setGalleryOpen(false);
  }, [location]);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const linkClass = (path) =>
    `px-3 py-2 text-sm font-semibold transition-all duration-200 hover:text-primary ${
      isActive(path) ? 'text-primary' : 'text-gray-600'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-white py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/">
              <img
                src="/assets/images/logo.png"
                alt="Banana House Logo"
                className="h-12 w-auto transition-transform hover:scale-105"
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex space-x-1 items-center">
            <Link to="/" className={linkClass('/')}>Home</Link>
            <Link to="/about" className={linkClass('/about')}>About Us</Link>

            {/* Consultancy Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setConsultancyOpen(true)}
              onMouseLeave={() => setConsultancyOpen(false)}
            >
              <button
                className={`flex items-center gap-1 ${linkClass('/consultancy')}`}
              >
                Consultancy
                <ChevronDown className="w-4 h-4" />
              </button>

              <div
                className={`absolute left-0 top-full w-56 bg-white rounded-xl shadow-xl py-2 border border-gray-100 transition-all duration-200 origin-top-left ${
                  consultancyOpen
                    ? 'opacity-100 scale-100 translate-y-0 visible'
                    : 'opacity-0 scale-95 -translate-y-2 invisible'
                }`}
              >
                {cropsList.map((crop) => (
                  <Link
                    key={crop.path}
                    to={`/consultancy/${crop.path}`}
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary font-medium transition-colors"
                  >
                    {crop.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/tissue-culture" className={linkClass('/tissue-culture')}>
              Tissue Cultural Plant
            </Link>
            <Link to="/download" className={linkClass('/download')}>Download</Link>

            {/* Gallery Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setGalleryOpen(true)}
              onMouseLeave={() => setGalleryOpen(false)}
            >
              <button
                className={`flex items-center gap-1 ${linkClass('/gallery')}`}
              >
                Gallery
                <ChevronDown className="w-4 h-4" />
              </button>

              <div
                className={`absolute left-0 top-full w-40 bg-white rounded-xl shadow-xl py-2 border border-gray-100 transition-all duration-200 origin-top-left ${
                  galleryOpen
                    ? 'opacity-100 scale-100 translate-y-0 visible'
                    : 'opacity-0 scale-95 -translate-y-2 invisible'
                }`}
              >
                <Link
                  to="/gallery/photos"
                  className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary font-medium transition-colors"
                >
                  Photos
                </Link>
                <Link
                  to="/gallery/videos"
                  className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary font-medium transition-colors"
                >
                  Videos
                </Link>
              </div>
            </div>

            <Link to="/contact" className={linkClass('/contact')}>Contact</Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-primary hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? 'max-h-[85vh] opacity-100 border-b border-gray-200' : 'max-h-0 opacity-0 overflow-hidden'
        } bg-white shadow-inner`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1">
          <Link
            to="/"
            className="block px-3 py-2 rounded-lg text-base font-semibold text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="block px-3 py-2 rounded-lg text-base font-semibold text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
          >
            About Us
          </Link>

          {/* Mobile Consultancy Dropdown */}
          <div className="py-1">
            <button
              onClick={() => setConsultancyOpen(!consultancyOpen)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-base font-semibold text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
            >
              <span>Consultancy</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-200 ${
                  consultancyOpen ? 'rotate-180 text-primary' : ''
                }`}
              />
            </button>
            <div
              className={`pl-4 border-l-2 border-gray-100 mt-1 space-y-1 transition-all duration-200 ${
                consultancyOpen ? 'block' : 'hidden'
              }`}
            >
              {cropsList.map((crop) => (
                <Link
                  key={crop.path}
                  to={`/consultancy/${crop.path}`}
                  className="block px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary hover:bg-gray-50 transition-colors"
                >
                  {crop.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            to="/tissue-culture"
            className="block px-3 py-2 rounded-lg text-base font-semibold text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
          >
            Tissue Cultural Plant
          </Link>
          <Link
            to="/download"
            className="block px-3 py-2 rounded-lg text-base font-semibold text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
          >
            Download
          </Link>

          {/* Mobile Gallery Dropdown */}
          <div className="py-1">
            <button
              onClick={() => setGalleryOpen(!galleryOpen)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-base font-semibold text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
            >
              <span>Gallery</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-200 ${
                  galleryOpen ? 'rotate-180 text-primary' : ''
                }`}
              />
            </button>
            <div
              className={`pl-4 border-l-2 border-gray-100 mt-1 space-y-1 transition-all duration-200 ${
                galleryOpen ? 'block' : 'hidden'
              }`}
            >
              <Link
                to="/gallery/photos"
                className="block px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary hover:bg-gray-50 transition-colors"
              >
                Photos
              </Link>
              <Link
                to="/gallery/videos"
                className="block px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary hover:bg-gray-50 transition-colors"
              >
                Videos
              </Link>
            </div>
          </div>

          <Link
            to="/contact"
            className="block px-3 py-2 rounded-lg text-base font-semibold text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
