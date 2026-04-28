import React from 'react';
import { Globe, Smartphone, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const features = [
    {
      icon: <Globe className="text-white" size={24} />,
      title: 'Web Development',
      description: 'Creating responsive and performant web applications using modern frameworks',
    },
    {
      icon: <Smartphone className="text-white" size={24} />,
      title: 'Android Development',
      description: 'Building native Android apps with Kotlin and Jetpack Compose',
    },
    {
      icon: <Zap className="text-white" size={24} />,
      title: 'Full Stack',
      description: 'End-to-end development from UI/UX to backend and database integration',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">About Me</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
        </motion.div>

        {/* Content Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-8 items-stretch"
        >
          
          {/* Left Column - Bio Card */}
          <motion.div 
            variants={itemVariants}
            className="bg-transparent border border-white/10 rounded-3xl p-8 md:p-10 flex flex-col justify-center transition-all duration-300 hover:border-purple-500/30"
          >
            <p className="text-white font-medium leading-relaxed mb-6 text-lg">
              I'm a versatile developer specializing in both web and Android development. With expertise in modern web technologies and native Android development, I create seamless digital experiences that work flawlessly across browsers and mobile devices.
            </p>
            <p className="text-white font-medium leading-relaxed text-lg">
              From building dynamic React applications to crafting beautiful Android apps with Jetpack Compose, I'm passionate about writing clean, maintainable code and staying current with the latest development trends.
            </p>
          </motion.div>
          
          {/* Right Column - Feature Cards */}
          <div className="flex flex-col gap-6 justify-center">
            {features.map((feature, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="bg-transparent border border-white/10 rounded-2xl p-6 flex gap-6 items-center hover:bg-white/5 hover:border-purple-500/30 transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shrink-0 shadow-lg shadow-purple-500/25 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{feature.title}</h3>
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default About;
