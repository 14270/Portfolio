import React from 'react';
import { Code, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: 'Food Recipe Web',
      description: 'A comprehensive web application for discovering, sharing, and saving delicious food recipes from around the world.',
      tags: ['React', 'Node.js', 'MongoDB', 'API'],
      type: 'Web',
      bgChar: 'F',
      color: 'from-orange-500 to-red-500',
      githubUrl: 'https://github.com/14270/FoodAppWebsite.git',
      liveUrl: '#',
      imageUrl: '/projects/food_recipe.png'
    },
    {
      title: 'Weather Application Web',
      description: 'Real-time weather forecasting dashboard with interactive maps, hourly updates, and multi-location tracking.',
      tags: ['React', 'OpenWeather API', 'Chart.js', 'Tailwind'],
      type: 'Web',
      bgChar: 'W',
      color: 'from-blue-500 to-cyan-400',
      githubUrl: 'https://github.com/14270/Wheather-app.git',
      liveUrl: '#',
      imageUrl: '/projects/weather_app.png'
    },
    {
      title: 'TodoList Web',
      description: 'Minimalist and efficient task management tool with categories, due dates, and persistent local storage.',
      tags: ['React', 'Framer Motion', 'Local Storage', 'CSS'],
      type: 'Web',
      bgChar: 'T',
      color: 'from-indigo-500 to-purple-600',
      githubUrl: 'https://github.com/14270/todApp.git',
      liveUrl: '#',
      imageUrl: '/projects/todo_list.png'
    },
    {
      title: 'PenXpert App',
      description: 'An advanced Android application designed to work seamlessly with the Xpert Smart Pen, featuring real-time syncing, digital notebook management, and smart formatting.',
      tags: ['Kotlin', 'Jetpack Compose', 'Bluetooth LE', 'MVVM'],
      type: 'Android',
      bgChar: 'P',
      color: 'from-[#0a0a0a] to-[#311b92]',
      githubUrl: 'https://github.com/gurureddydev/PenXpert.git',
      liveUrl: '#',
      imageUrl: '/projects/penexpert.jpg',
      darkOverlay: true
    },
    {
      title: 'Daily Quotes App',
      description: 'A sophisticated Android application for daily inspiration, featuring curated collections, personalized favorites, and elegant dark-mode typography.',
      tags: ['Kotlin', 'MVVM', 'Room', 'Jetpack Compose'],
      type: 'Android',
      bgChar: 'Q',
      color: 'from-[#062016] to-[#00f5a0]',
      githubUrl: 'https://github.com/14270/Quotes-app.git',
      liveUrl: '#',
      imageUrl: '/projects/quotes_app.jpg'
    },
    {
      title: 'Smart Notes App',
      description: 'A sleek and efficient Android application for capturing ideas, organizing tasks with categories, and managing your daily digital life.',
      tags: ['Android', 'Kotlin', 'Room DB', 'Material Design'],
      type: 'Android',
      bgChar: 'N',
      color: 'from-[#2196f3] to-[#00bcd4]',
      githubUrl: 'https://github.com/14270/my-project.git',
      liveUrl: '#',
      imageUrl: '/projects/note_app.png'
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

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: 'easeOut' } 
    },
  };

  return (
    <section id="projects" className="py-24 relative z-10 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="bg-transparent backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 hover:border-purple-500/30 transition-all duration-300 flex flex-col h-full shadow-2xl"
            >
              {/* Top Banner (Image or Gradient Fallback) */}
              {project.imageUrl ? (
                <div className="h-64 relative overflow-hidden group/image">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/image:scale-110" 
                  />
                  {project.darkOverlay && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  )}
                </div>
              ) : (
                <div className={`h-64 bg-gradient-to-br ${project.color} relative flex items-center justify-center overflow-hidden`}>
                  <span className="text-[120px] font-black text-white/20 select-none">
                    {project.bgChar}
                  </span>
                </div>
              )}

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center mb-3">
                  <span className="text-[10px] font-bold text-purple-400 tracking-wider uppercase bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
                    {project.type}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 leading-tight">{project.title}</h3>
                <p className="text-gray-400 text-[15px] leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex} 
                      className="bg-white/5 text-gray-300 text-[11px] font-medium px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-6 mt-auto">
                  <a 
                    href={project.githubUrl} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white/5 rounded-full text-[#b388ff] hover:text-white hover:bg-white/10 transition-all duration-300 group/link border border-white/10 hover:border-purple-500/30 backdrop-blur-md"
                    title="View Code"
                  >
                    <svg 
                      viewBox="0 0 24 24" 
                      width="20" 
                      height="20" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      fill="none" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      className="group-hover/link:scale-110 transition-transform"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;



