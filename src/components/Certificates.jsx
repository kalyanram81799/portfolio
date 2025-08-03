import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Calendar, Building, X, Eye } from 'lucide-react';

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // Example certificates - you can modify this array to add your certificates
  const certificates = [
    {
      title: 'Web Full Stack',
      issuer: 'Edu Skills',
      date: '2024',
      image: 'https://raw.githubusercontent.com/kalyanram81799/photos/main/web%20full%20stack.JPG',
      description: 'Completed Full Stack Web Development Internship'
    },
    {
      title: 'Android Developer',
      issuer: 'Edu Skills',
      date: '2025',
      image: 'https://raw.githubusercontent.com/kalyanram81799/photos/main/android.jpg',
      description: 'Completed Android Development Internship'
    },
    {
      title: 'Java Full Stack',
      issuer: 'Edu Skills',
      date: '2025',
      image: 'https://raw.githubusercontent.com/kalyanram81799/photos/main/java.JPG',
      description: 'Completed Java Full Stack Internship '
    },
    {
      title: 'JavaScript for Beginners',
      issuer: 'Udemy',
      date: '2024',
      image: 'https://raw.githubusercontent.com/kalyanram81799/photos/main/js.JPG',
      description: 'Course Completion Certificate – JavaScript for Beginners'
    },
    {
      title: 'JS, PHP and Python',
      issuer: 'Udemy',
      date: '2024',
      image: 'https://raw.githubusercontent.com/kalyanram81799/photos/main/php.JPG',
      description: 'Course Completion Certificate – JavaScript, PHP, and Python'
    },
     {
      title: 'React Crash Course',
      issuer: 'Udemy',
      date: '2025',
      image: 'https://raw.githubusercontent.com/kalyanram81799/photos/main/react.jpg',
      description: 'Course Completion Certificate – React'
    },
    {
      title: 'Paper Presentation',
      issuer: 'RVR & JC',
      date: '2024',
      image: 'https://raw.githubusercontent.com/kalyanram81799/photos/main/paper.JPG',
      description: 'Presented a Paper – RVR & JC College of Engineering.'
    },
    {
      title: 'Tech Trivia Quiz',
      issuer: 'RVR & JC',
      date: '2024',
      image: 'https://raw.githubusercontent.com/kalyanram81799/photos/main/tech.JPG',
      description: 'Participated in Tech Trivia Inline Quiz – RVR & JC College of Engineering.'
    }
  ];

  const openCertificate = (cert) => {
    setSelectedCertificate(cert);
  };

  const closeCertificate = () => {
    setSelectedCertificate(null);
  };

  return (
    <section id="certificates" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            My Certificates
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Academic achievements and participations
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => openCertificate(cert)}
            >
              <div className="relative overflow-hidden group">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-24 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* View overlay on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 dark:bg-gray-900/90 rounded-full p-2">
                    <Eye size={16} className="text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="p-3">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">
                  {cert.title}
                </h3>
                
                <div className="flex items-center space-x-3 mb-2 text-xs text-gray-600 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Building size={12} />
                    <span>{cert.issuer}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar size={12} />
                    <span>{cert.date}</span>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-2 text-xs leading-relaxed">
                  {cert.description}
                </p>

                <div className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                  Click to view certificate
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certificate Viewer Modal */}
        <AnimatePresence>
          {selectedCertificate && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={closeCertificate}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative max-w-4xl max-h-[90vh] bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={closeCertificate}
                  className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors duration-200"
                >
                  <X size={20} />
                </button>

                {/* Certificate Image */}
                <div className="relative">
                  <img
                    src={selectedCertificate.image}
                    alt={selectedCertificate.title}
                    className="w-full h-auto max-h-[70vh] object-contain"
                  />
                </div>

                {/* Certificate Details */}
                <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {selectedCertificate.title}
                      </h3>
                      <div className="flex items-center space-x-4 mb-3 text-gray-600 dark:text-gray-400">
                        <div className="flex items-center space-x-2">
                          <Building size={16} />
                          <span>{selectedCertificate.issuer}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar size={16} />
                          <span>{selectedCertificate.date}</span>
                        </div>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {selectedCertificate.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Certificates;