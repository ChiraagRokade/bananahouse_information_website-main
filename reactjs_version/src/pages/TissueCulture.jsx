import React from 'react';
import { Thermometer, Sun, Wind, Check, FileText, ExternalLink, Play } from 'lucide-react';

export default function TissueCulture() {
  const climateStats = [
    { icon: <Thermometer className="w-5 h-5" />, label: 'तापमान', desc: '२४ ते २८°c तापमान केळीसाठी अतिशय योग्य आहे (२७°c ला आदर्श वाढ होते).' },
    { icon: <Sun className="w-5 h-5" />, label: 'आद्रता', desc: 'हवेतील आद्रता ७५ ते ८०% च्या दरम्यान असावी.' },
    { icon: <Wind className="w-5 h-5" />, label: 'वाऱ्याचा वेग', desc: 'वाऱ्याचा वेग २० किमी प्रती तास इतका असावा.' }
  ];

  const soilStats = [
    { label: 'सामू (pH Value)', desc: 'मातीचा सामू ६.५० ते ७.५० च्या दरम्यान असावा.' },
    { label: 'निचरा', desc: 'पाण्याचा उत्तम प्रकारे निचरा होणारी जमीन आवश्यक आहे.' },
    { label: 'मर्यादा', desc: 'अति क्षारयुक्त, अति आम्ल, चुनखडी किंवा पाणी साठून राहणारी जमीन टाळावी.' }
  ];

  const features = [
    'कीड आणि रोगांपासून मुक्त निरोगी टिशू कल्चर रोपे.',
    'व्हायरस विरहित आणि अत्यंत उच्च उत्पादन देणारी सर्वोत्तम जात.',
    'सर्व रोपांची एकसारखी वाढ होते, ज्यामुळे संपूर्ण बागेत एक समान घड व बुंदा पाहावयास मिळतो.',
    'वर्षभर रोपे उपलब्ध राहत असल्याने कोणत्याही हंगामात लागवड करणे शक्य.',
    'कमी कालावधीत लागवड होऊन उत्पादन निघते, ज्यामुळे लागवडीचा खर्च कमी होतो.',
    'केळी घडाचा ९५% ते ९८% झाड भार स्वबळावर सहज सोसते.',
    'मूळ रोपे अतिशय उच्च दर्जाच्या आणि अधिक उत्पादन देणाऱ्या मातृवृक्षांपासून तयार केली जातात.',
    'लागणीच्या पिकापेक्षा खोडवा पिकाचे उत्पादन हमखास जास्त मिळते.',
    'केळीची वेन (निसवण) योग्य वेळेत आणि एकसमान होते.',
    'निर्यातक्षम उच्च दर्जाचे उत्पादन मिळवण्यासाठी लागणारे सर्व गुणधर्म रोपात समाविष्ट.',
    'केळीच्या फण्यांमधील अंतर योग्य राहते आणि प्रत्येक फणीत केळीची संख्या उत्तम मिळते.'
  ];

  const videos = [
    { id: '5ghxAvsfqMk', title: 'Nursery Rop Management' },
    { id: 'ANlP5vOY6sY', title: 'G9 Tissue Culture Sorting' },
    { id: 'Wzh57vo8lrU', title: 'Farmer Field Review' }
  ];

  const photos = [
    '/assets/img/rop/2q.png',
    '/assets/img/rop/20200411_161051.png',
    '/assets/img/rop/UT7A4745.png',
    '/assets/img/rop/UT7A4912.png'
  ];

  return (
    <div className="pt-24">
      {/* Header Banner */}
      <section className="bg-primary text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 font-serif">Tissue Culture Plant (टिशू कल्चर रोपे)</h1>
          <p className="text-lg text-green-50 max-w-2xl mx-auto font-medium">
            उच्च दर्जाची G9 केळी टिशू कल्चर रोपे आणि शाश्वत उत्पादन तंत्रज्ञान
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-green-50 border border-green-100 rounded-3xl p-8 md:p-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 font-serif">
                केळी लागवड? केळी रोप? मार्गदर्शन?
              </h2>
              <p className="text-gray-600 max-w-xl text-justify font-medium">
                केळी पिकाच्या हमखास अधिक उत्पादनासाठी रोपांची गुणवत्ता अत्यंत महत्त्वाची ठरते. आमची रोपे आधुनिक प्रयोगशाळेत शास्त्रोक्त पद्धतीने तयार केली जातात.
              </p>
            </div>
            <a
              href="https://forms.gle/rTb6j5PnZkB8QWsk7"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-primary hover:bg-primary-hover text-white text-base font-bold rounded-full shadow-lg transition-all transform hover:-translate-y-0.5 hover:shadow-primary/30 flex items-center gap-2 flex-shrink-0"
            >
              केळी रोपे बुकिंग <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Guidelines Tabs (Climate & Soil) */}
      <section className="py-16 bg-gray-50 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Climate requirements */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-extrabold text-gray-950 mb-6 font-serif border-b border-gray-100 pb-3 text-primary">
                केळी लागवडीसाठी पोषक हवामान
              </h3>
              <div className="space-y-6">
                {climateStats.map((stat, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="p-3 bg-green-50 rounded-xl text-primary flex-shrink-0 mt-1">
                      {stat.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{stat.label}</h4>
                      <p className="text-sm text-gray-500 mt-1">{stat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Soil requirements */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-extrabold text-gray-950 mb-6 font-serif border-b border-gray-100 pb-3 text-primary">
                केळी लागवडीसाठी मातीची स्थिती
              </h3>
              <div className="space-y-6">
                {soilStats.map((stat, idx) => (
                  <div key={idx} className="border-l-4 border-primary pl-4 py-1">
                    <h4 className="font-bold text-gray-900">{stat.label}</h4>
                    <p className="text-sm text-gray-500 mt-1">{stat.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* G9 Features */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 font-serif">
              आमच्याकडील G9 टिशू कल्चर रोपांची वैशिष्ट्ये
            </h2>
            <p className="text-gray-500 mt-3">
              वैज्ञानिक पद्धतीने उत्पादित रोपांचे शेतकऱ्यांना मिळणारे शाश्वत फायदे
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <div key={idx} className="flex gap-3 items-start bg-gray-50 p-5 rounded-2xl border border-gray-100">
                <div className="p-1 bg-primary text-white rounded-full flex-shrink-0 mt-1">
                  <Check className="w-4 h-4" />
                </div>
                <p className="text-sm text-gray-700 font-medium leading-relaxed">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Notice */}
      <section className="py-16 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2 text-primary border border-primary/20">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-extrabold font-serif">विशेष सूचना (Important Notice)</h3>
          <p className="text-gray-300 leading-relaxed text-justify text-sm md:text-base font-medium">
            प्रत्येक शेतकऱ्याचे पाणी, जमीन, हवामान, रोपांतील अंतर, आंतरपीक आणि हाताळण्याची पद्धत वेगळी आहे. त्यामुळे आमचे मार्गदर्शन घेत असताना प्रत्येक शेतकऱ्याला एकच साचेबद्ध नियोजन दिले जात नाही. आम्ही कोणत्याही प्रकारचे प्रिंटेड शेड्यूल देत नाही. 
            प्रत्यक्ष बागेत पीक पाहून, त्याची वाढ, वय, जमीन, अंतर व भौतिक गुणधर्म इत्यादी बाबी लक्षात घेऊनच खतांचे, फवारणीचे व पाण्याचे व्यवस्थापन केले जाते. सर्व शेतकऱ्यांसाठी एकच शेड्यूल देणे हे १००% चुकीचे आहे. त्यामुळे वेळोवेळी आमच्या प्रतिनिधीशी संपर्क साधूनच अचूक नियोजन घ्यावे. जमिनीतून संतुलित खत व पाणी दिल्यास अधिक फवारण्या करण्याची गरज पडत नाही व खर्चही कमी होतो!
          </p>
        </div>
      </section>

      {/* Videos & Photos */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Photos */}
          <div className="mb-20">
            <h3 className="text-2xl font-extrabold text-gray-900 font-serif mb-8 text-center">
              Gallery: Nursery Operations
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {photos.map((src, idx) => (
                <div key={idx} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                  <img
                    src={src}
                    alt={`Nursery Operations ${idx + 1}`}
                    className="w-full h-64 object-cover rounded-xl hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Videos */}
          <div>
            <h3 className="text-2xl font-extrabold text-gray-900 font-serif mb-8 text-center">
              Nursery Video Guides
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {videos.map((vid) => (
                <div key={vid.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-all">
                  <div className="aspect-video">
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${vid.id}`}
                      title={vid.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <div className="p-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center flex-shrink-0">
                      <Play className="w-4 h-4 fill-current" />
                    </div>
                    <span className="font-bold text-gray-900 text-sm">{vid.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
