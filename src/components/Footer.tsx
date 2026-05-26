import React from 'react';
import { MapPinIcon, MailIcon, PhoneIcon, InstagramIcon } from 'lucide-react';
const LOGO_URL = "/cyon_gbaja.png";

export function Footer() {
  return (
    <footer className="bg-[var(--color-deep-purple)] text-white pattern-geometric">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-16 h-16 bg-[var(--color-cream)] rounded-full flex items-center justify-center ring-2 ring-[var(--color-gold)]/60 shadow-lg overflow-hidden">
                <img
                  src={LOGO_URL}
                  alt="CYON Gbaja Logo"
                  className="w-full h-full object-cover scale-110"
                  style={{
                    mixBlendMode: 'multiply'
                  }} />
                
              </div>
              <div>
                <h3
                  className="font-bold text-lg"
                  style={{
                    fontFamily: 'var(--font-heading)'
                  }}>
                  
                  CYON Gbaja
                </h3>
                <p className="text-xs text-gray-300">
                  St. Anthony's Catholic Church
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              Empowering Catholic youth in Nigeria through faith, fellowship,
              and service to our community.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="font-bold text-lg mb-4"
              style={{
                fontFamily: 'var(--font-heading)'
              }}>
              
              Contact Us
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <MapPinIcon className="w-4 h-4 mt-1 text-[var(--color-gold)] flex-shrink-0" />
                <span className="text-gray-300">
                  St. Anthony's Catholic Church, Gbaja, Surulere, Lagos, Nigeria
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <MailIcon className="w-4 h-4 text-[var(--color-gold)] flex-shrink-0" />
                <span className="text-gray-300">cyon.gbaja@stanthonys.org</span>
              </div>
              <div className="flex items-center space-x-2">
                <InstagramIcon className="w-4 h-4 text-[var(--color-gold)] flex-shrink-0" />
                <span className="text-gray-300"><a href="https://www.instagram.com/cyontvgbaja?igsh=Nzd6dW43czJxYmRm" target="_blank" rel="noopener noreferrer">@cyontvgbaja</a></span>
              </div>
              <div className="flex items-center space-x-2">
                <PhoneIcon className="w-4 h-4 text-[var(--color-gold)] flex-shrink-0" />
                <span className="text-gray-300">+234 905 070 6590, +234 802 955 7358</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="font-bold text-lg mb-4"
              style={{
                fontFamily: 'var(--font-heading)'
              }}>
              
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/"
                  className="text-gray-300 hover:text-[var(--color-gold)] transition-colors">
                  
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-gray-300 hover:text-[var(--color-gold)] transition-colors">
                  
                  About CYON
                </a>
              </li>
              <li>
                <a
                  href="/gallery"
                  className="text-gray-300 hover:text-[var(--color-gold)] transition-colors">
                  
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="https://forms.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-[var(--color-gold)] transition-colors">
                  
                  Register Now
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} Catholic Youth Organization of
            Nigeria - St. Anthony's Gbaja. All rights reserved.
          </p>
        </div>
      </div>
    </footer>);

}