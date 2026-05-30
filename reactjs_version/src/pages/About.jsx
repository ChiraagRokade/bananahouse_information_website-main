import React from 'react';
import { Award, CheckCircle2, ChevronRight, Heart, Users, Target } from 'lucide-react';

export default function About() {
  const cropCategories = [
    {
      title: 'फळपिकात (Fruit Crops)',
      items: ['केळी (Banana)', 'डाळिंब (Pomegranate)', 'पेरू (Guava)', 'आंबा (Mango)', 'सीताफळ (Custard Apple)', 'द्राक्ष (Grapes)', 'चिकू (Sapodilla)', 'पपई (Papaya)']
    },
    {
      title: 'वेलवर्गीय पिकात (Vine Crops)',
      items: ['कलिंगड (Watermelon)', 'खरबूज (Muskmelon)', 'काकडी (Cucumber)', 'कारले (Bitter Gourd)', 'दोडका (Ridge Gourd)', 'भोपळा (Pumpkin)']
    },
    {
      title: 'भाजीपाला पिकात (Vegetable Crops)',
      items: ['बटाटा (Potato)', 'टोमॅटो (Tomato)', 'अद्रक (Ginger)', 'कांदा (Onion)', 'वांगी (Brinjal)', 'मिरची (Chilli)', 'शिमला मिरची (Capsicum)']
    },
    {
      title: 'फुलशेतीमध्ये (Floriculture)',
      items: ['झेंडू (Marigold)', 'गुलाब (Rose)', 'कार्नेशन (Carnation)', 'पॉलिहाउस मधील सर्व पिके (All Polyhouse Crops)']
    }
  ];

  return (
    <div className="pt-24">
      {/* Header Banner */}
      <section className="bg-primary text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 font-serif">About Us (आमच्याबद्दल)</h1>
          <p className="text-lg text-green-50 max-w-2xl mx-auto font-medium">
            ज्ञान + अनुभव = तंत्रज्ञान (ज्ञानाला अनुभवाची जोड म्हणजे तंत्रज्ञान)
          </p>
        </div>
      </section>

      {/* Main Info */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 font-serif">
              Patil Farming Technology & Solution
            </h2>
            <p className="text-lg text-gray-600 font-semibold mt-4">
              शेतकरी बंधुनो नमस्कार आम्ही गेल्या १० वर्षापासून संपुर्ण महाराष्ट्रात कृषीक्षेत्रात कार्य करत आहोत.
            </p>
          </div>

          <div className="prose prose-lg text-gray-600 mx-auto max-w-none text-justify space-y-6">
            <p>
              पाटील फार्मिंग टेक्नोलॉजी अन्ड सोल्युशन च्या माध्यमातून जे तंत्रज्ञान आम्ही देतो ते काय आहे?
              आमचा मूळ उद्देश केवळ टिशूकल्चर केळी रोपे पुरवणे इतकाच नसून त्यासोबत खात्रीशीर हमखास उत्पादन वाढवण्यासाठी संपूर्ण तंत्रज्ञान देतो.
            </p>
            <p>
              आज पर्यंत महाराष्ट्रातील <strong>४० हजार पेक्षा जास्त शेतकरी</strong> आमच्याशी जोडले जाऊन त्यांनी आपले उत्पादन हमखास वाढवले आहे आणि ते आज ही यशस्वीरीत्या आमच्या सोबत जोडलेले आहेत.
            </p>
            <p>
              बर, फक्त तुमच्या उत्पादनात वाढ झाली इथं शेतकऱ्याचा प्रश्न सुटत नाही. त्यानंतर उत्पादन केलेला शेतमाल विकायचा कुठे किंवा योग्य बाजारभाव मिळणं पण आवश्यक असतं, तरच शेतकऱ्याचा फायदा होईल. त्यासाठी पण आम्ही सुविधा देतो ज्यामध्ये एक्स्पोर्ट असेल किंवा लोकल व्यापारी असतील यांची सांगड घालून दिली जाते.
            </p>
          </div>
        </div>
      </section>

      {/* Crops Categorization */}
      <section className="py-20 bg-gray-50 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 font-serif">
              आम्ही मार्गदर्शन करत असलेली पिके
            </h2>
            <p className="text-gray-500 mt-3">
              आम्ही प्रत्यक्ष शेतात येऊन पीक पाहणी करून लागवडीपासून ते काढणीपर्यंत संपूर्ण मार्गदर्शन करतो.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cropCategories.map((cat, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 transition-all duration-300 hover:shadow-lg">
                <h3 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100 text-primary">
                  {cat.title}
                </h3>
                <ul className="space-y-2">
                  {cat.items.map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                      <ChevronRight className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Principles */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-12 font-serif">
            Our Key Principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="w-12 h-12 rounded-full bg-green-50 text-primary flex items-center justify-center mx-auto mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">ध्येयवादी मार्गदर्शन</h3>
              <p className="text-gray-500 text-sm">
                शेतकऱ्यांना वाजवी खर्चात उच्च दर्जाचे पीक उत्पादन मिळवून देणे हे आमचे ध्येय आहे.
              </p>
            </div>
            <div className="p-6">
              <div className="w-12 h-12 rounded-full bg-green-50 text-primary flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">शेतकरीभिमुख नाते</h3>
              <p className="text-gray-500 text-sm">
                ४०,०००+ शेतकऱ्यांच्या विश्वासाच्या बळावर आम्ही महाराष्ट्रातील सर्वात मोठा कृषी परिवार घडवला आहे.
              </p>
            </div>
            <div className="p-6">
              <div className="w-12 h-12 rounded-full bg-green-50 text-primary flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">शाश्वत कृषी उत्पन्न</h3>
              <p className="text-gray-500 text-sm">
                माती परीक्षण आणि भौतिक गुणधर्म लक्षात घेऊन शाश्वत उत्पादन तंत्रज्ञानाचा पुरस्कार.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
