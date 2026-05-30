import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

const totalPages = 3;

const videosByPage = {
  1: [
    { id: 'J0ovPXDOnYo', title: 'केळी घड फवारणी तंत्रज्ञान (Banana Bunch Spraying)' },
    { id: 'WEUnu1jeIFc', title: 'केळी लागवड प्रत्यक्ष शेत पाहणी (Banana Plantation Visit)' },
    { id: 'ViucTsf43cE', title: 'केळी घड जोपासना व काढणी (Bunch Care and Harvesting)' },
    { id: 'ZFk7Cz-42Vc', title: 'टिशू कल्चर केळी यशोगाथा (Tissue Culture Banana Success)' },
    { id: 'kqFYwRDbBT0', title: 'कलिंगड लागवड पूर्वतयारी (Watermelon Land Prep)' },
    { id: 'uK2HLc-MD_c', title: 'कलिंगड बेसल डोस नियोजन (Watermelon Basal Dose)' },
    { id: 'UZ1btQwjszE', title: 'पेरू बहार नियोजन मार्गदर्शन (Guava Bahar Cultivation)' },
    { id: 'nzfpQlLVYnA', title: 'टोमॅटो लागवड व व्यवस्थापन (Tomato Cultivation Details)' },
    { id: 'ihF0EiBMWEE', title: 'डाळिंब छाटणी व पाणी व्यवस्थापन (Pomegranate Pruning)' },
    { id: 'jebIk4zsFV0', title: 'ऊस एकरी १००+ टन तंत्रज्ञान (Sugarcane High Yield)' }
  ],
  2: [
    { id: 'uOr3xnuP-nE', title: 'केळी लागवड अंतर आणि आखणी (Banana Spacing Guide)' },
    { id: 'j25QnX0iVcM', title: 'केळी खत व्यवस्थापन वेळापत्रक (Banana Fertilizer Schedule)' },
    { id: 'oupAe2lVrS0', title: 'केळी रोग व कीड नियंत्रण (Banana Pest & Disease Control)' },
    { id: 'Wzh57vo8lrU', title: 'केळी बाग पाहणी व सल्ला (Banana Farm Field Review)' },
    { id: 'b4yd0Sy0E3o', title: 'कलिंगड फवारणी व आळवणी (Watermelon Spray & Drenching)' },
    { id: '-geTcrOIpKU', title: 'खरबूज लागवड यशोगाथा (Muskmelon Success Guide)' },
    { id: 'HkLSId1SNOY', title: 'पेरू झाडांची छाटणी पद्धत (Guava Tree Pruning Method)' },
    { id: 'vubk2-SmVzw', title: 'डाळिंब फुलकळी धारणा तंत्र (Pomegranate Flowering Trick)' },
    { id: '2Wg4jEylaro', title: 'हिरवी मिरची कीड व रोग नियंत्रण (Chilli Disease Control)' },
    { id: 'Dcz7k60oqQk', title: 'ऊस खोडवा व्यवस्थापन (Sugarcane Ratoon Crop Management)' }
  ],
  3: [
    { id: '17lVycAo9cQ', title: 'केळी लागवडीसाठी माती परीक्षण (Banana Soil Test Guide)' },
    { id: '4JDpZRCSfU0', title: 'ठिबक सिंचन पाणी व्यवस्थापन (Drip Irrigation Planning)' },
    { id: 'w1lYw43X_Vc', title: 'पपई लागवड व खत डोस (Papaya Cultivation & Fertilizers)' },
    { id: 'K6k-Xunfc7M', title: 'शिमला मिरची लागवड यशोगाथा (Capsicum Success Story)' },
    { id: 'NxU8A6hxeIc', title: 'झेंडू फुलशेती संपूर्ण नियोजन (Marigold Cultivation Guide)' },
    { id: 'sLx2t0xw3ZE', title: 'पॉलिहाउस कार्नेशन व्यवस्थापन (Carnation Polyhouse Care)' },
    { id: '7OnAApan-Lo', title: 'सेंद्रिय खत निर्मिती पद्धत (Organic Manure Making Method)' },
    { id: 'JX6NcCyjmAw', title: 'शेतकऱ्यांशी थेट संवाद (Direct Farmer Interaction Session)' },
    { id: '5ghxAvsfqMk', title: 'टिशू कल्चर नर्सरी मधील कामे (Nursery Routine Practices)' },
    { id: 'GLbSzb6K3sM', title: 'G9 केळी घड वजन पाहणी (Bunch Weight Measurement)' }
  ]
};

export default function GalleryVideos() {
  const [currentPage, setCurrentPage] = useState(1);

  const videos = videosByPage[currentPage] || [];

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-16">
      {/* Header Banner */}
      <section className="bg-primary text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 font-serif">Video Gallery (व्हीडिओ गॅलरी)</h1>
          <p className="text-lg text-green-50 max-w-2xl mx-auto font-medium">
            शेती सल्ला, प्रत्यक्ष शेतातील पाहणी आणि यशोगाथा यांचे व्हीडिओ मार्गदर्शक
          </p>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map((vid) => (
              <div
                key={vid.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 flex flex-col"
              >
                <div className="aspect-video w-full">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${vid.id}`}
                    title={vid.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="p-5 flex items-center gap-3 flex-grow bg-white">
                  <div className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center flex-shrink-0">
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm md:text-base leading-tight">
                    {vid.title}
                  </h3>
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
    </div>
  );
}
