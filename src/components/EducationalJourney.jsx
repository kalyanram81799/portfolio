import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const EducationalJourney = () => {
  const educationJourney = [
    {
      period: '2020-2021',
      level: '10th Standard',
      school: 'Sri sai concept school',
      percentage: 'Percentage : 95%',
      icon: GraduationCap
    },
    {
      period: '2021-2023',
      level: 'Intermediate(M.P.C)',
      school: 'Narayana junior college',
      percentage: 'Percentage : 98%',
      icon: Award
    },
    {
      period: '2023 - 2027',
      level: 'B.Tech in Computer Science',
      school: 'RVR & JC College of Engineering',
      percentage: 'CGPA : 9.2',
      icon: Calendar
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            My Educational Journey
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Academic milestones and achievements
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        {/* Educational Journey Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-600 rounded-full"></div>
            
            <div className="space-y-8">
              {educationJourney.map((education, index) => (
                <motion.div
                  key={education.level}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  {/* Content Card */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-gray-800 dark:bg-gray-700 text-white rounded-xl p-4 shadow-lg"
                    >
                      <div className="text-blue-400 font-semibold text-sm mb-1">
                        {education.period}
                      </div>
                      <h4 className="text-lg font-bold mb-1">
                        {education.level}
                      </h4>
                      <p className="text-gray-300 text-sm mb-2">
                        {education.school}
                      </p>
                      <p className="text-gray-300 text-sm">
                        {education.percentage}
                      </p>
                    </motion.div>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="w-2/12 flex justify-center">
                    <div className="w-4 h-4 bg-blue-600 rounded-full border-4 border-white dark:border-gray-800 shadow-lg z-10"></div>
                  </div>
                  
                  {/* Empty Space */}
                  <div className="w-5/12"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationalJourney;