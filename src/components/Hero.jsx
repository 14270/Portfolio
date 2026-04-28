import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden z-10">
      <div className="max-w-5xl mx-auto px-6 md:px-12 w-full flex flex-col items-center text-center">
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-8xl font-extrabold tracking-tighter mb-6 leading-[1.1]"
        >
          Hello, I'm <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500">
            Thimmapuram Nitish
          </span>
        </motion.h1>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-2xl md:text-4xl text-gray-200 mb-8 font-semibold tracking-tight"
        >
          Web & Android Developer
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-base md:text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed font-medium"
        >
          Crafting powerful web applications and native Android apps that deliver exceptional user experiences across all platforms.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-wrap justify-center gap-6"
        >
          <a href="#about" className="bg-gradient-to-r from-purple-600 to-pink-600 px-10 py-4 rounded-full text-white font-bold hover:scale-105 transition-transform shadow-lg shadow-purple-500/25">
            Learn More
          </a>
          <a href="#contact" className="px-10 py-4 rounded-full text-white font-bold border border-white/10 hover:bg-white/5 transition-all">
            Get in Touch
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
