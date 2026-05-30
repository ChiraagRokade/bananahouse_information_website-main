import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, BookOpen, Award, Users, Sprout } from 'lucide-react';

const homeCrops = [
  { id: 'banana', name: 'केळी (Banana)', img: '/assets/img/banana/IMG_8430.png' },
  { id: 'sugarcane', name: 'ऊस (Sugarcane)', img: '/assets/img/susgarcane/IMG_7966.png' },
  { id: 'pomegranate', name: 'डाळिंब (Pomegranate)', img: '/assets/img/prom/IMG-20171231-WA0030.png' },
  { id: 'watermelon', name: 'कलिंगड (Watermelon)', img: '/assets/img/water/IMG_9058.png' }
];

const videos = [
  { id: 'J0ovPXDOnYo', title: 'Banana Planting Techniques' },
  { id: 'WEUnu1jeIFc', title: 'Consultancy Farm Visit' },
  { id: 'ViucTsf43cE', title: 'Harvest Preparation Guidelines' },
  { id: 'ZFk7Cz-42Vc', title: 'G9 Tissue Culture Success Story' }
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative h-[80vh] flex items-center justify-center bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url('/assets/img/cover.png')` }}
      >
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="relative max-w-5xl mx-auto px-4 text-center text-white z-20" data-aos="fade-up">
          <span className="inline-block bg-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 animate-pulse">
            Patil Farming Technology
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight font-serif">
            Welcome to <span className="text-primary">Banana House</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto font-medium">
            आम्ही सर्व पिकाच्या लागवडी पासून ते काढणी पर्यंत संपूर्ण मार्गदर्शन प्रत्यक्ष शेतात येऊन करतो.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/tissue-culture"
              className="px-8 py-3.5 bg-primary hover:bg-primary-hover text-white font-bold rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-primary/30 flex items-center justify-center gap-2"
            >
              Tissue Culture Plant <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/about"
              className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full border border-white/30 backdrop-blur-sm transition-all duration-300 flex items-center justify-center gap-2"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Quick Ribbon */}
      <section className="bg-white py-10 shadow-md relative z-30 -mt-16 max-w-5xl mx-auto rounded-2xl border border-gray-100 px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
          <div className="p-4 flex flex-col items-center">
            <div className="p-3 bg-green-50 rounded-full text-primary mb-3">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">40,000+</h3>
            <p className="text-sm text-gray-500 font-medium mt-1">शेतकरी जोडले गेले आहेत</p>
          </div>
          <div className="p-4 flex flex-col items-center">
            <div className="p-3 bg-green-50 rounded-full text-primary mb-3">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">10+ Years</h3>
            <p className="text-sm text-gray-500 font-medium mt-1">कृषी क्षेत्रातील प्रदीर्घ अनुभव</p>
          </div>
          <div className="p-4 flex flex-col items-center">
            <div className="p-3 bg-green-50 rounded-full text-primary mb-3">
              <Sprout className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">G9 Tissue Culture</h3>
            <p className="text-sm text-gray-500 font-medium mt-1">सर्वोत्तम रोपे आणि तंत्रज्ञान</p>
          </div>
        </div>
      </section>

      {/* About Patil Farming */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/10 rounded-2xl transform rotate-3 transition-transform group-hover:rotate-1" />
              <img
                src="/assets/images/bananahouse.png"
                alt="Banana House Office"
                className="relative rounded-2xl shadow-xl w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="space-y-6">
              <span className="text-primary font-bold text-sm uppercase tracking-widest block">
                Company Details
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight font-serif">
                Patil Farming Technology & Solution
              </h2>
              <div className="space-y-4 text-gray-600 text-justify">
                <p className="font-semibold text-gray-800 text-lg">
                  आम्ही सर्व पिकाच्या लागवडी पासून ते काढणी पर्यंत संपूर्ण मार्गदर्शन प्रत्यक्ष शेतात येऊन करतो.
                </p>
                <p>
                  आमचा उद्देश फक्त G9 केळी टिशू कल्चर रोपे पुरवणे इतकाच नसून लागवदपूर्व ते काढणी पर्यंत संपूर्ण मार्गदर्शन करणे आहे. Tissue Culture Banana Consultancy And Complete Solution.
                </p>
                <p>
                  आम्ही पिकाची निवड, योग्य अंतर, खत व फवारणी नियोजन तसेच पाणी व्यवस्थापन यासारख्या सर्व बाबींवर प्रत्यक्ष शेतात पाहणी करून शेतकऱ्यांना मार्गदर्शन करतो.
                </p>
              </div>
              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-hover transition-colors group"
                >
                  Read More About Our Services <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Consultancy Crops */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold text-sm uppercase tracking-widest block mb-2">
              Our Services
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 font-serif">
              Crop Consultancy (पिक सल्लागार)
            </h2>
            <p className="text-gray-500 mt-4">
              खालील प्रमुख फळपिके आणि वेलवर्गीय पिकांसाठी आम्ही उत्कृष्ट मार्गदर्शन पुरवतो.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {homeCrops.map((crop) => (
              <Link
                key={crop.id}
                to={`/consultancy/${crop.id}`}
                className="group bg-gray-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={crop.img}
                    alt={crop.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white text-xs font-semibold flex items-center gap-1">
                      View Schedule <BookOpen className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-grow flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
                    {crop.name}
                  </h3>
                  <div className="w-8 h-8 rounded-full bg-white group-hover:bg-primary text-gray-400 group-hover:text-white flex items-center justify-center shadow-sm transition-all">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/consultancy/banana"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-full transition-colors"
            >
              See All Crops Consultancy
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Videos Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary font-bold text-sm uppercase tracking-widest block mb-2">
              Updates
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 font-serif">
              Latest Video Tutorials
            </h2>
            <p className="text-gray-500 mt-4">
              आमच्या बागेच्या पाहणीचे आणि शेतकऱ्यांचे अनुभव दर्शवणारे व्हीडिओ पहा.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map((vid) => (
              <div
                key={vid.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group transition-all duration-300 hover:shadow-xl"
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
                <div className="p-5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center flex-shrink-0">
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-base">{vid.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/gallery/videos"
              className="inline-flex items-center gap-2 text-primary font-bold hover:underline group"
            >
              Browse All Videos <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
