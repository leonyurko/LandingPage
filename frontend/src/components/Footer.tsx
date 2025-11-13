import React from 'react';
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-16 px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-light tracking-widest mb-4">
              LUXURY
              <span className="block text-xs mt-1 text-amber-400 tracking-[0.3em]">APARTMENTS</span>
            </h3>
            <p className="text-gray-400 font-light leading-relaxed">
              Curating exceptional properties for discerning clientele worldwide.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-light mb-6 tracking-wide">Properties</h4>
            <ul className="space-y-3">
              <li><a href="/gallery" className="text-gray-400 hover:text-amber-400 transition-colors font-light">Gallery</a></li>
              <li><a href="/" className="text-gray-400 hover:text-amber-400 transition-colors font-light">Featured</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-amber-400 transition-colors font-light">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-light mb-6 tracking-wide">Company</h4>
            <ul className="space-y-3">
              <li><a href="/" className="text-gray-400 hover:text-amber-400 transition-colors font-light">About Us</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-amber-400 transition-colors font-light">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-light mb-6 tracking-wide">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-amber-500 rounded-full flex items-center justify-center transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-amber-500 rounded-full flex items-center justify-center transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-amber-500 rounded-full flex items-center justify-center transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-amber-500 rounded-full flex items-center justify-center transition-all duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm font-light">
              © 2025 Luxury Apartments. All rights reserved.
            </p>
            <div className="flex gap-8 text-sm">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors font-light">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors font-light">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
