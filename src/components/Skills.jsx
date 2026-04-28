import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const allSkills = [
    // Web Development
    { name: 'HTML', short: 'HTML', color: '#ff4500', textClass: 'text-white' },
    { name: 'CSS', short: 'CSS', color: '#2196f3', textClass: 'text-white' },
    { name: 'JavaScript', short: 'JS', color: '#ffcc00', textClass: 'text-black' },
    { name: 'ReactJS', short: 'React', color: '#00e5ff', textClass: 'text-white' },
    { name: 'Next.js', short: 'Next', color: '#000000', textClass: 'text-white' },
    { name: 'Tailwind CSS', short: 'Tailwind', color: '#06B6D4', textClass: 'text-white' },

    // Android Development
    { name: 'Android', short: 'Android', color: '#3DDC84', textClass: 'text-black' },
    { name: 'Kotlin', short: 'Kotlin', color: '#8a2be2', textClass: 'text-white' },
    { name: 'Jetpack Compose', short: 'Compose', color: '#4caf50', textClass: 'text-white' },
    { name: 'Retrofit', short: 'Retrofit', color: '#3178C6', textClass: 'text-white' },
    { name: 'MVVM', short: 'MVVM', color: '#ff1493', textClass: 'text-white' },
    { name: 'Room DB', short: 'Room', color: '#00C4B6', textClass: 'text-white' },

    // Others
    { name: 'Firebase', short: 'Firebase', color: '#ffa500', textClass: 'text-white' },
    { name: 'PostgreSQL', short: 'SQL', color: '#4169e1', textClass: 'text-white' },
    { name: 'Git & GitHub', short: 'Git', color: '#F05032', textClass: 'text-white' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 20
      }
    },
  };

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center mb-20 w-full"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Skills & Expertise</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 lg:grid-cols-5 gap-y-12 sm:gap-y-16 gap-x-12 sm:gap-x-20 lg:gap-x-24 w-full max-w-6xl justify-items-center"
        >
          {allSkills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative flex flex-col items-center group cursor-pointer"
            >

              {/* Core Glow Layer */}
              <div
                className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 lg:w-44 lg:h-44 rounded-full blur-xl lg:blur-2xl opacity-40 transition-all duration-500 group-hover:opacity-70 group-hover:scale-110"
                style={{ backgroundColor: skill.color }}
              />

              {/* Outer Glow Layer */}
              <div
                className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 sm:w-44 sm:h-44 lg:w-64 lg:h-64 rounded-full blur-[30px] lg:blur-[50px] opacity-15 transition-all duration-500 group-hover:opacity-30 group-hover:scale-125"
                style={{
                  background: `radial-gradient(circle, ${skill.color} 0%, transparent 70%)`
                }}
              />

              {/* The Skill Circle */}
              <div
                className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-36 lg:h-36 rounded-full flex items-center justify-center mb-5 transition-all duration-500 transform group-hover:scale-125 group-hover:rotate-12 z-10"
                style={{
                  backgroundColor: skill.color,
                  boxShadow: `inset 0 0 15px rgba(255,255,255,0.3)`
                }}
              >
                <span className={`text-lg sm:text-xl lg:text-3xl font-bold ${skill.textClass} tracking-wide transition-all duration-300`}>
                  {skill.short}
                </span>
              </div>

              {/* Label */}
              <span className="relative z-10 text-gray-400 text-xs sm:text-sm lg:text-base font-medium transition-all duration-300 transform group-hover:scale-110 group-hover:text-white text-center">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
