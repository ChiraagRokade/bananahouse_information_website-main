import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate form submission (matching forms/contact.php success state in React)
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-50 pb-16">
      {/* Header Banner */}
      <section className="bg-primary text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 font-serif">Contact Us (संपर्क)</h1>
          <p className="text-lg text-green-50 max-w-2xl mx-auto font-medium">
            मार्गदर्शन आणि रोपे बुकिंगसाठी आमच्या कार्यालयाशी किंवा प्रतिनिधींशी संपर्क साधा
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Map Embed */}
          <div className="w-full h-[450px] rounded-3xl overflow-hidden shadow-md mb-16 border border-gray-200">
            <iframe
              scrolling="no"
              marginHeight="0"
              marginWidth="0"
              src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Shiriram%20Enterprise%20New%20Solapur%20Road,%20Pandharpur%20dis%20solapur%20-%20413%20304+(Shiriram%20Enterprise%20New%20Solapur%20Road)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
              width="100%"
              height="100%"
              frameBorder="0"
              title="Dealer Location Map"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Info Columns */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-2xl font-extrabold text-gray-900 font-serif">
                Contact Details
              </h2>
              
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-8">
                
                {/* Head Office */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-green-50 text-primary rounded-xl flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base md:text-lg">Head Office</h3>
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                      Patil Farming Technology and Solution<br />
                      Sr.No.35/8, Dhankwadi, Pune - 411 043
                    </p>
                  </div>
                </div>

                {/* Branch Office */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-green-50 text-primary rounded-xl flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base md:text-lg">Branch Office</h3>
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                      Banana House, Audumbarraoji Patil Nagar,<br />
                      Link Road, Pandharpur Dis.Solapur - 413 304
                    </p>
                  </div>
                </div>

                {/* Dealer Address */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-green-50 text-primary rounded-xl flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base md:text-lg">Dealer Address</h3>
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                      Shiriram Enterprise New Solapur Road,<br />
                      Pandharpur dis solapur - 413 304
                    </p>
                  </div>
                </div>

                <hr className="border-gray-100" />

                {/* Email */}
                <div className="flex gap-4 items-center">
                  <div className="p-3 bg-green-50 text-primary rounded-xl flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">Email Address</h3>
                    <a href="mailto:bananahousepfts@gamil.com" className="text-sm text-gray-500 hover:text-primary transition-colors mt-1 block">
                      bananahousepfts@gamil.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4 items-center">
                  <div className="p-3 bg-green-50 text-primary rounded-xl flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">Call Us</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      +91 9665823048 / +91 9423241403
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl font-extrabold text-gray-900 font-serif">
                Send Us a Message
              </h2>

              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                {submitted ? (
                  <div className="py-12 text-center space-y-4 animate-scale-up">
                    <div className="w-16 h-16 bg-green-50 text-primary rounded-full flex items-center justify-center mx-auto border border-green-150 shadow-sm">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 font-serif">Thank You!</h3>
                    <p className="text-gray-500 text-sm max-w-sm mx-auto">
                      Your message has been sent successfully. Patil Farming Technology & Solution representatives will get back to you shortly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-full transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                      <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm font-medium">
                        {error}
                      </div>
                    )}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-bold text-gray-700">Your Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Name"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary transition-colors text-sm"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-bold text-gray-700">Your Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Your Email"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary transition-colors text-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-bold text-gray-700">Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Subject"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary transition-colors text-sm"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-bold text-gray-700">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Message"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary transition-colors text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 premium-gradient text-white text-base font-bold rounded-xl shadow-lg hover:shadow-primary/20 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <span>Sending message...</span>
                      ) : (
                        <>
                          <Send className="w-5 h-5" /> Send Message
                        </>
                      )}
                    </button>

                  </form>
                )}
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
