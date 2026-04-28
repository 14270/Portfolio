import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 relative z-10 w-full">
      {/* Subtle Horizontal Line */}
      <div className="w-full h-[1px] bg-white/5 mb-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-gray-500 text-sm md:text-base font-medium tracking-tight">
          &copy; 2025 Portfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
