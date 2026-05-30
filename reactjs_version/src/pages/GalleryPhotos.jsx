import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const imagesPerPage = 10;
const totalPages = 5;

// Generate image list for each page
const getImagesForPage = (page) => {
  const images = [];
  for (let i = 1; i <= imagesPerPage; i++) {
    images.push({
      id: `${page}-${i}`,
      src: `/assets/img/ga/${page}${i}.png`,
      alt: `Banana House Farm Gallery - Page ${page} Image ${i}`
    });
  }
  return images;
};

export default function GalleryPhotos() {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(null);

  const images = getImagesForPage(currentPage);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const openLightbox = (index) => {
    setActiveImageIdx(index);
  };

  const closeLightbox = () => {
    setActiveImageIdx(null);
  };

  const showPrevImage = (e) => {
    e.stopPropagation();
    if (activeImageIdx > 0) {
      setActiveImageIdx(activeImageIdx - 1);
    } else {
      setActiveImageIdx(images.length - 1);
    }
  };

  const showNextImage = (e) => {
    e.stopPropagation();
    if (activeImageIdx < images.length - 1) {
      setActiveImageIdx(activeImageIdx + 1);
    } else {
      setActiveImageIdx(0);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-16">
      {/* Header Banner */}
      <section className="bg-primary text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 font-serif">Photo Gallery (फोटो गॅलरी)</h1>
          <p className="text-lg text-green-50 max-w-2xl mx-auto font-medium">
            आमच्या केळी आणि इतर पिकांच्या बागांची व नर्सरींची छायाचित्रे
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {images.map((img, idx) => (
              <div
                key={img.id}
                onClick={() => openLightbox(idx)}
                className="group relative bg-white p-3 rounded-2xl shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-64 sm:h-52 w-full overflow-hidden rounded-xl bg-gray-100">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback in case of missing images
                      e.target.src = 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&auto=format&fit=crop&q=60';
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white scale-90 group-hover:scale-100 transition-transform duration-300 border border-white/20">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center justify-center gap-2 mt-16" data-aos="fade-up">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="p-2.5 rounded-xl border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-xl font-bold transition-all ${
                  currentPage === page
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="p-2.5 rounded-xl border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImageIdx !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-100 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors border border-white/10"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={showPrevImage}
            className="absolute left-6 p-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors border border-white/10 hidden md:block"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[80vh] w-full flex items-center justify-center p-2 rounded-2xl overflow-hidden"
          >
            <img
              src={images[activeImageIdx].src}
              alt={images[activeImageIdx].alt}
              className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800&auto=format&fit=crop&q=80';
              }}
            />
          </div>

          <button
            onClick={showNextImage}
            className="absolute right-6 p-4 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors border border-white/10 hidden md:block"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
