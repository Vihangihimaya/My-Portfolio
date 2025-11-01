"use client"

import { motion } from "framer-motion";
import { Calendar, MapPin, GraduationCap } from "lucide-react";
import anandaLogo from "@/assets/ananda college.png";
import aquinasLogo from "@/assets/aquinas_college_logo-removebg-preview.png";
import bitLogo from "@/assets/BIT (UCSC).png";
import suslLogo from "@/assets/Sabaragamuwa_University_of_Sri_Lanka__SUSL_-removebg-preview.png";

const educationData = [
  {
    id: 1,
    degree: "BSc (Hons) Computing & Information Systems",
    institution: "Sabaragamuwa University of Sri Lanka (SUSL)",
    location: "Belihuloya, Sri Lanka",
    duration: "2025 – Present",
    description: "Undergraduate program focusing on computing fundamentals, information systems, and software engineering principles.",
    logo: suslLogo
  },
  {
    id: 2,
    degree: "Bachelor of Information Technology (BIT)",
    institution: "University of Colombo School of Computing (UCSC)",
    location: "Colombo, Sri Lanka",
    duration: "2024",
    description: "Specialized in software development, data structures, algorithms, and full-stack development. Focus on modern web technologies and database systems.",
    logo: bitLogo
  },
  {
    id: 3,
    degree: "Diploma in English Language Proficiency",
    institution: "Aquinas College of Higher Studies",
    location: "Colombo, Sri Lanka",
    duration: "2017 – 2019",
    description: "Advanced level education in the Physical Science stream, building a foundation for higher studies in technology and science.",
    logo: aquinasLogo
  },
  {
    id: 4,
    degree: "G.C.E. Advance Level (A/L) - Physical Science Stream",
    institution: "Ananda College",
    location: "Colombo, Sri Lanka",
    duration: "2017 – 2019",
    description: "Completed secondary education with strong performance in mathematics and science subjects.",
    logo: anandaLogo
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
    y: 50,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function EducationNew() {
  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-900">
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
              Education
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              My academic journey and educational background
            </p>
          </motion.div>

          <div className="space-y-8">
            {educationData.map((education, index) => (
              <motion.div
                key={education.id}
                variants={itemVariants}
                className="relative"
              >
                {/* Timeline line */}
                {index !== educationData.length - 1 && (
                  <div className="absolute left-6 top-20 w-0.5 h-32 bg-gradient-to-b from-blue-500 to-purple-500"></div>
                )}
                
                <div className="flex items-start space-x-6">
                  {/* Timeline dot */}
                  <motion.div 
                    className="relative z-10 w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg border-2 border-blue-500"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <img src={education.logo} alt={education.institution} className="w-8 h-8 object-contain" />
                  </motion.div>

                  {/* Content card */}
                  <motion.div 
                    className="flex-1 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700"
                    whileHover={{ 
                      y: -5,
                      boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                          {education.degree}
                        </h3>
                        <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">
                          {education.institution}
                        </h4>
                      </div>
                      <div className="flex flex-col sm:text-right space-y-2">
                        <div className="flex items-center text-gray-600 dark:text-gray-300">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span className="text-sm font-medium">{education.duration}</span>
                        </div>
                        <div className="flex items-center text-gray-600 dark:text-gray-300">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span className="text-sm">{education.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                      {education.description}
                    </p>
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