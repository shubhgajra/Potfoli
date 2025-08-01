import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg flex items-center justify-center mr-2 shadow-lg">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-2xl font-bold text-white">Shubh</span>
            </div>
            <p className="text-gray-400">Digital Marketing Strategist</p>
          </div>

          <div className="flex items-center text-gray-400">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 mx-2 fill-current" />
            <span>for growing businesses</span>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Shubh. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;