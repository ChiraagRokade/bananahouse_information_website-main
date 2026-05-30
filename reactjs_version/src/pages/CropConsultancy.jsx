import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { cropsData } from '../data/cropsData';
import { Play, Clipboard, HelpCircle, FileCheck2, ExternalLink } from 'lucide-react';

export default function CropConsultancy() {
  const { cropId } = useParams();
  const crop = cropsData[cropId];

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [cropId]);

  if (!crop) {
    return (
      <div className="pt-32 pb-20 text-center space-y-6">
        <h2 className="text-3xl font-bold text-gray-900 font-serif">Crop Consultancy Not Found</h2>
        <p className="text-gray-500">The crop you are looking for does not exist in our consultancy program.</p>
        <Link to="/" className="inline-block px-6 py-2.5 bg-primary text-white rounded-full font-bold">
          Go Back Home
        </Link>
      </div>
    );
  }

  const renderElement = (el, idx) => {
    const text = el.text || '';
    
    // Check if it is a Google form link element
    if (text.includes('मार्गदशन मिळवण्यासाठी') || text.includes('Click Hare') || text.includes('Click Here')) {
      return (
        <div key={idx} className="my-10 bg-green-50 rounded-3xl p-8 border border-green-100 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <h4 className="text-xl font-bold text-gray-900 font-serif">मार्गदर्शन मिळवण्यासाठी खालील अर्ज भरा</h4>
            <p className="text-sm text-gray-500 mt-1">आमचे प्रतिनिधी तुमच्याशी संपर्क साधतील आणि संपूर्ण मार्गदर्शन करतील.</p>
          </div>
          <a
            href="https://forms.gle/VPdGeJpqSba28wzW6"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-full transition-all shadow-md flex items-center gap-2"
          >
            मार्गदर्शन अर्ज भरा (Apply For Consultancy) <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      );
    }

    switch (el.type) {
      case 'h3':
        return (
          <h3 key={idx} className="text-2xl font-extrabold text-gray-900 mt-10 mb-6 font-serif text-center pb-2 border-b border-gray-100">
            {text}
          </h3>
        );
      case 'h4':
        return (
          <h4 key={idx} className="text-lg font-bold text-gray-950 mt-8 mb-3 font-serif border-l-4 border-primary pl-3 py-0.5">
            {text}
          </h4>
        );
      case 'p':
        return (
          <p key={idx} className="text-sm md:text-base text-gray-600 leading-relaxed text-justify mb-4">
            {text}
          </p>
        );
      case 'ol':
        return (
          <ol key={idx} className="list-decimal list-inside space-y-2.5 my-6 pl-4">
            {el.items && el.items.map((item, itemIdx) => (
              <li key={itemIdx} className="text-sm md:text-base text-gray-600 leading-relaxed pl-1 text-justify">
                <span className="font-semibold text-gray-800">{item}</span>
              </li>
            ))}
          </ol>
        );
      case 'ul':
        return (
          <ul key={idx} className="list-disc list-inside space-y-2.5 my-6 pl-4">
            {el.items && el.items.map((item, itemIdx) => (
              <li key={itemIdx} className="text-sm md:text-base text-gray-600 leading-relaxed pl-1 text-justify">
                <span className="font-semibold text-gray-800">{item}</span>
              </li>
            ))}
          </ul>
        );
      default:
        return null;
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-16">
      {/* Header Banner */}
      <section className="bg-primary text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-2 font-serif">{crop.title}</h1>
          <p className="text-green-50 text-sm md:text-base max-w-2xl mx-auto font-medium">
            पिकाच्या लागवडीपासून ते काढणीपर्यंत संपूर्ण शाश्वत सल्ला आणि वेळापत्रक
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Elements Panel */}
          <div className="bg-white p-8 md:p-12 rounded-3xl border border-gray-200 shadow-sm mb-16">
            {crop.elements && crop.elements.map((el, idx) => renderElement(el, idx))}
          </div>

          {/* Photos Section */}
          {crop.photos && crop.photos.length > 0 && (
            <div className="mb-20">
              <h3 className="text-2xl font-extrabold text-gray-900 font-serif mb-8 text-center pb-2 border-b border-gray-200 w-fit mx-auto">
                Photo Gallery (पीक छायाचित्रे)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {crop.photos.map((src, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                    <img
                      src={src}
                      alt={`${crop.title} crop site ${idx + 1}`}
                      className="w-full h-64 object-cover rounded-xl hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Videos Section */}
          {crop.videos && crop.videos.length > 0 && (
            <div>
              <h3 className="text-2xl font-extrabold text-gray-900 font-serif mb-8 text-center pb-2 border-b border-gray-200 w-fit mx-auto">
                Video Guides (व्हीडिओ मार्गदर्शक)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {crop.videos.map((vid) => (
                  <div key={vid} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300">
                    <div className="aspect-video w-full">
                      <iframe
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${vid}`}
                        title={`${crop.title} video guide`}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    <div className="p-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center flex-shrink-0">
                        <Play className="w-4 h-4 fill-current" />
                      </div>
                      <span className="font-bold text-gray-900 text-sm">YouTube Guide</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
