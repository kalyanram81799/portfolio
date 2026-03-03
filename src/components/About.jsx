import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, GraduationCap, Award, Calendar } from 'lucide-react';

const About = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/kalyanram81799', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/kalyanram-ayinabathina-049149310', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:kalyan799ram@gmail.com', label: 'Email' },
  ];

  const educationJourney = [
    {
      period: '2018-2019',
      level: '10th Standard',
      school: 'Sri sai concept school',
      percentage: 'Percentage : 95%',
      icon: GraduationCap
    },
    {
      period: '2019 - 2021',
      level: 'Intermediate(M.P.C)',
      school: 'Narayana junior college',
      percentage: 'Percentage : 98%',
      icon: Award
    },
    {
      period: '2021 - 2025',
      level: 'B.Tech in Computer Science',
      school: 'RVR & JC College of Engineering',
      percentage: 'CGPA : 7.4',
      icon: Calendar
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Get to know me a little better
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch mb-16">
          
          {/* Left Side - Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-lg p-6 text-center h-full flex flex-col justify-center"
          >
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center mb-4"
            >
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative w-32 h-32 rounded-full overflow-hidden shadow-lg border-4 border-white dark:border-gray-700"
                >
                  <img
                    src="/im.jpeg"
                    alt="Kalyan Ram"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Name and Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-2 mb-4"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Kalyan Ram
              </h3>
              
              <p className="text-blue-600 dark:text-blue-400 font-medium">
                B.Tech CSD 3rd year
              </p>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex justify-center space-x-3"
            >
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-white dark:bg-gray-700 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <link.icon size={16} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-lg p-6 h-full flex flex-col justify-center"
          >
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">
                  My Vision
                </h3>
                <p className="text-gray-700 dark:text-gray-300 font-medium">
                  To become a top developer who can deliver innovative solutions to businesses worldwide.
                </p>
              </div>
              
              <div className="space-y-3 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                <p>
                  As a B.Tech CSD student, I'm passionate about building web applications that solve real-world problems. 
                  My journey in coding began in 2022, and I've been constantly learning and improving my skills since then.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
