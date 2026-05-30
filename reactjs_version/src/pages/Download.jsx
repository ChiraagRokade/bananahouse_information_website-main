import React from 'react';
import { Download as DownloadIcon, FileText } from 'lucide-react';

export default function Download() {
  const documents = [
    {
      title: 'Banana Tissue culture Booking (केळी रोपे बुकिंग फॉर्म)',
      filename: 'banana_tissue_culthure_booking.pdf'
    },
    {
      title: 'Prepare Watermelon कलिंगड पूर्व मशागत',
      filename: 'Prepare_Watermelon_कलिंगड_पूर्व.pdf'
    },
    {
      title: 'Watermelon Presentation कलिंगड पूर्व तयारी माहिती',
      filename: 'watermelon_presentation_कलिंगड_पूर्व_तयारी.pdf'
    },
    {
      title: 'ऊस फवारणी वेळापत्रक (Sugarcane Spraying Schedule)',
      filename: 'ऊस_फवारणी_वेळापत्रक.pdf'
    },
    {
      title: 'डाळिंब पेरू नियोजन (Pomegranate & Guava Management)',
      filename: 'डाळिंब_पेरू_नियोजन.pdf'
    },
    {
      title: 'निर्यात्क्षम केळी उत्पादन फवारणी वेळापत्रक (Export Quality Banana Schedule)',
      filename: 'निर्यात्क्षम_केळी_उत्पादन_फवारणी_वेळापत्रक.pdf'
    },
    {
      title: 'निर्यात्क्षम केळी उत्पादन वेळापत्रक - Patil Farming Technology',
      filename: 'निर्यात्क्षम_केळी_उत्पादन_फवारणी_वेळापत्रक_patil_Farming_Technology.pdf'
    },
    {
      title: 'पपई संपुर्ण नियोजन (Complete Papaya Cultivation Manual)',
      filename: 'पपई_संपुर्ण_नियोजन.pdf'
    }
  ];

  return (
    <div className="pt-24">
      {/* Header Banner */}
      <section className="bg-primary text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 font-serif">Download Center (डाउनलोड)</h1>
          <p className="text-lg text-green-50 max-w-2xl mx-auto font-medium">
            आमच्या विविध फवारणी आणि लागवड वेळापत्रकांच्या अधिकृत PDF मार्गदर्शिका डाउनलोड करा
          </p>
        </div>
      </section>

      {/* Documents Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {documents.map((doc, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 bg-gray-50 hover:bg-green-50/50 rounded-2xl border border-gray-150 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-primary/10 text-primary rounded-xl flex-shrink-0">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base md:text-lg">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 font-mono">{doc.filename}</p>
                  </div>
                </div>

                <a
                  href={`/assets/pdf/${doc.filename}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-primary text-primary hover:text-white border border-primary/30 hover:border-primary font-bold rounded-full transition-all flex items-center justify-center gap-2 text-sm shadow-sm"
                >
                  <DownloadIcon className="w-4 h-4" /> Download PDF
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
