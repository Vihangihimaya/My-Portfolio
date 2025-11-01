"use client"

import { motion } from "framer-motion";
import { Calendar, MapPin, Briefcase, ExternalLink } from "lucide-react";
import bocLogo from "@/assets/BOC_Bank-removebg-preview.png";

const experienceData = [
  {
    id: 1,
    title: "Banking Trainee/Intern",
    company: "Bank of Ceylon (BOC)",
    location: "Sri Lanka",
    duration: "6 months (2020)",
    type: "Internship",
    description: "Gained comprehensive exposure to banking operations, customer service, and financial services sector practices. Worked across various departments to understand end-to-end banking processes.",
    achievements: [
      "Learned banking procedures and customer relationship management",
      "Gained experience in financial documentation and processes",
      "Developed professional communication and teamwork skills",
      "Understood regulatory compliance in financial services"
    ],
    technologies: ["Customer Service", "Financial Operations", "Documentation", "Team Collaboration"],
    logo: bocLogo
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { 
    opacity: 0, 
    x: -50,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    x: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function ExperienceNew() {
  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.div 
            className="text-center mb-16"
            variants={itemVariants}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Experience
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              My professional journey and work experience
            </p>
          </motion.div>

          <div className="space-y-8">
            {experienceData.map((experience, index) => (
              <motion.div
                key={experience.id}
                variants={itemVariants}
                className="relative"
              >
                {/* Timeline line */}
                {index !== experienceData.length - 1 && (
                  <div className="absolute left-6 top-20 w-0.5 h-40 bg-gradient-to-b from-blue-500 to-purple-500"></div>
                )}
                
                <div className="flex items-start space-x-6">
                  {/* Timeline dot */}
                  <motion.div 
                    className="relative z-10 w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg border-2 border-blue-500"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <img src={experience.logo} alt={experience.company} className="w-8 h-8 object-contain" />
                  </motion.div>

                  {/* Content card */}
                  <motion.div 
                    className="flex-1 bg-gray-50 dark:bg-gray-900 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700"
                    whileHover={{ 
                      y: -5,
                      boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                          {experience.title}
                        </h3>
                        <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2 flex items-center">
                          {experience.company}
                          <ExternalLink className="w-4 h-4 ml-2 opacity-60" />
                        </h4>
                      </div>
                      <div className="flex flex-col sm:text-right space-y-2">
                        <div className="flex items-center text-gray-600 dark:text-gray-300">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span className="text-sm font-medium">{experience.duration}</span>
                        </div>
                        <div className="flex items-center text-gray-600 dark:text-gray-300">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span className="text-sm">{experience.location}</span>
                        </div>
                        <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          {experience.type}
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                      {experience.description}
                    </p>
                    
                    {/* Achievements */}
                    <div className="mb-4">
                      <h5 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Key Achievements:</h5>
                      <ul className="space-y-1">
                        {experience.achievements.map((achievement, idx) => (
                          <li key={idx} className="text-sm text-gray-700 dark:text-gray-300 flex items-start">
                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Technologies */}
                    <div>
                      <h5 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Technologies:</h5>
                      <div className="flex flex-wrap gap-2">
                        {experience.technologies.map((tech, idx) => (
                          <span 
                            key={idx}
                            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}