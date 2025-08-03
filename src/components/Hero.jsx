import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink, ArrowDown } from 'lucide-react';

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/kalyanram81799', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/kalyanram', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:kalyan799ram@gmail.com', label: 'Email' },
  ];

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Geometric shapes component
  const GeometricShape = ({ type, color, size, position, delay }) => (
    <motion.div
      className="absolute rounded-full opacity-20"
      style={{
        width: size,
        height: size,
        background: color,
        ...position,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: [0, 1.2, 1],
        opacity: [0, 0.3, 0.2],
        rotate: [0, 180, 360]
      }}
      transition={{
        duration: 3,
        delay: delay,
        repeat: Infinity,
        repeatDelay: 2,
        ease: "easeInOut"
      }}
    />
  );

  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden">
      {/* Geometric Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large teal circle - top left */}
        <GeometricShape
          type="circle"
          color="linear-gradient(135deg, #14b8a6, #0891b2)"
          size="400px"
          position={{ top: '-200px', left: '-200px' }}
          delay={0}
        />
        
        {/* Purple circle - top right */}
        <GeometricShape
          type="circle"
          color="linear-gradient(135deg, #8b5cf6, #a855f7)"
          size="350px"
          position={{ top: '-100px', right: '-150px' }}
          delay={0.5}
        />
        
        {/* Orange/brown circle - bottom left */}
        <GeometricShape
          type="circle"
          color="linear-gradient(135deg, #f97316, #ea580c)"
          size="300px"
          position={{ bottom: '-150px', left: '-100px' }}
          delay={1}
        />
        
        {/* Additional smaller shapes */}
        <GeometricShape
          type="circle"
          color="linear-gradient(135deg, #06b6d4, #0891b2)"
          size="200px"
          position={{ top: '30%', right: '10%' }}
          delay={1.5}
        />
        
        <GeometricShape
          type="circle"
          color="linear-gradient(135deg, #ec4899, #be185d)"
          size="150px"
          position={{ bottom: '20%', right: '20%' }}
          delay={2}
        />
      </div>

      {/* Welcome Section */}
      <section className="min-h-screen flex items-center justify-center pt-16 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-blue-400 font-medium"
            >
              Welcome to my portfolio
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-5xl lg:text-7xl font-bold text-white"
            >
              Hi, I'm <span className="text-blue-400">Kalyan Ram</span>
            </motion.h2>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-2xl lg:text-3xl font-semibold text-gray-300"
            >
              Aspiring Full Stack Developer
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
            >
              Turning ideas into impactful web solutions
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToProjects}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                View My Work
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToContact}
                className="px-8 py-4 border-2 border-gray-600 text-gray-300 rounded-lg font-semibold hover:bg-gray-800 hover:border-gray-500 transition-all duration-300"
              >
                Contact Me
              </motion.button>
            </motion.div>

            {/* Scroll Down Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-16 flex justify-center"
            >
              <motion.button
                onClick={scrollToAbout}
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex flex-col items-center justify-center space-y-2 text-gray-400 hover:text-blue-400 transition-colors duration-300"
              >
                <span className="text-sm font-medium">Scroll Down</span>
                <ArrowDown size={20} />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Hero;