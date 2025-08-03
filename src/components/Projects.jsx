import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code, Zap } from 'lucide-react';

const Projects = () => {
  // Example projects - you can modify this array to add your projects
  const projects = [
    {
      title: 'Weather App',
      description: 'Through this we get weather of  a specific city',
      image: 'https://raw.githubusercontent.com/kalyanram81799/photos/main/weather.JPG',
      technologies: ['React', 'Node.js', 'Express','openweather'],
      github: 'https://github.com/kalyanram81799/weather-API',
      live: 'https://guileless-lebkuchen-b54883.netlify.app',
    },
    {
      title: 'ONLINE APPOINTMENT BOOKING SYSTEM',
      description: 'Through this project we interact with doctors through online and doctors can prescribe medicine through online and patient and doctor can check check their dashboards for updates.',
      image: 'https://raw.githubusercontent.com/kalyanram81799/photos/main/pro.JPG',
      technologies: ['React', 'Node.js', 'Express'],
      github: 'https://github.com/kalyanram81799/online-op-booking',
      live: 'https://eclectic-beijinho-7c5603.netlify.app/',
    },
    {
      title: 'To do list',
      description: 'Advanced to do list .',
      image: 'https://raw.githubusercontent.com/kalyanram81799/photos/main/project%202.JPG',
      technologies: ['JavaScript', 'CSS3', 'HTML5'],
      github: 'https://github.com/kalyanram81799',
      live: 'https://cerulean-valkyrie-2e6e8b.netlify.app',
    },
     {
      title: 'ONLINE APPOINTMENT BOOKING SYSTEM',
      description:'This Project Is Build To Book Appointment Among The Number Of Hospitals In a Specified Location and We Can Choose Our Disease and Hospital .It is Very user Friendly and Effective .',
      image: 'https://raw.githubusercontent.com/kalyanram81799/photos/main/pr1.JPG',
      technologies: ['JavaScript', 'CSS3', 'HTML5'],
      github: 'https://github.com/kalyanram81799',
      live: 'https://kalyanram81799.github.io/basicweb/index.html',
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Here are some of my recent works
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="md:flex">
                <div className="relative overflow-hidden group md:w-1/3">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 md:h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
              </div>

                <div className="p-6 md:w-2/3">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-900 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors duration-200"
                  >
                    <Github size={18} />
                    <span>Code</span>
                  </motion.a>
                  
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
                  >
                    <ExternalLink size={18} />
                    <span>Live Demo</span>
                  </motion.a>
                </div>
              </div>
              </div>
            </motion.div>
          ))}
        </div>


        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Want to see more of my work?
          </p>
          <motion.a
            href="https://github.com/kalyanram81799"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-full font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300"
          >
            <Code size={20} />
            <span>View All Projects on GitHub</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;