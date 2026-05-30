import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const groupPartners = [
    'Patil Farming Technology & Solution, Pune',
    'Patil Biotech Technology, Jalgaon',
    'Callus Biotech Pvt.Ltd, Kolhapur',
    'Aryan Biotech, Pune',
    'Patil Agrochemicals, Jalgaon',
    'Surya Hi-Tech Nursery, Pandharpur',
    'Shreeram Enterprises, Pandharpur',
    'Tanishq Hi-Tech Rop Vatika, Mohal'
  ];

  const socialLinks = [
    {
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
        </svg>
      ),
      url: 'https://www.facebook.com/sandipJadhavAgriConsultant/',
      label: 'Banana House Facebook'
    },
    {
      icon: (
        <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
        </svg>
      ),
      url: 'https://www.instagram.com/sandip_jadhav_patil1/',
      label: 'Sandip Jadhav Instagram'
    },
    {
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.503a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.503 9.388.503 9.388.503s7.518 0 9.388-.503a3.003 3.003 0 0 0 2.11-2.11c.502-1.87.502-5.837.502-5.837s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
      url: 'https://www.youtube.com/channel/UCCxaITf9m4R-4cadl-hezjg/featured',
      label: 'Sandip Jadhav YouTube'
    },
    {
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      ),
      url: 'https://twitter.com/jadhavsandip89',
      label: 'Sandip Jadhav Twitter'
    },
    {
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      ),
      url: 'https://www.linkedin.com/in/sandip-jadhav-patil/',
      label: 'Sandip Jadhav LinkedIn'
    }
  ];

  return (
    <footer id="footer" className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          
          {/* Group Partners */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6 pb-2 border-b-2 border-primary w-fit">
              Group Partners
            </h4>
            <ul className="space-y-3">
              {groupPartners.map((partner, index) => (
                <li key={index} className="text-gray-400 text-sm hover:text-primary transition-colors cursor-default">
                  {partner}
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6 pb-2 border-b-2 border-primary w-fit">
              Social Links
            </h4>
            <p className="text-sm text-gray-400 mb-6">
              Connect with Sandip Jadhav Patil and Banana House on social media for regular farming tips and video guides.
            </p>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gray-800 hover:bg-primary text-gray-300 hover:text-white rounded-full transition-all duration-300 hover:-translate-y-1"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6 pb-2 border-b-2 border-primary w-fit">
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <p className="text-sm text-gray-400">
                  <strong>Head Office:</strong><br />
                  Patil Farming Technology and Solution<br />
                  Sr.No.35/8, Dhankwadi, Pune - 411 043
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="text-sm text-gray-400">
                  +91 9665823048 / +91 9423241403
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="text-sm text-gray-400 hover:text-primary transition-colors">
                  <a href="mailto:bananahousepfts@gamil.com">bananahousepfts@gamil.com</a>
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p className="text-sm text-gray-500">
            Copyright &copy; {new Date().getFullYear()} <strong><span>Banana House</span></strong>. All Rights Reserved.
          </p>
          <p className="text-xs text-gray-600">
            Designed & Developed with React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
