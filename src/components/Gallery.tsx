"use client"

import { motion } from "framer-motion";
import { Eye, Figma, Palette, Smartphone, Monitor, Tablet } from "lucide-react";
import mobileBankingImg from "@/assets/Mobile Banking App.png";
import eLearningImg from "@/assets/E-Learning Platform.png";
import foodDeliveryImg from "@/assets/Food Delivery App.png";
import fitnessTrackerImg from "@/assets/Fitness Tracker Dashboard.png";
import travelAppImg from "@/assets/Travel Planning App.png";

const galleryData = [
  {
    id: 1,
    title: "PayPop Mobile Banking App",
    category: "Mobile App Design",
    description: "Modern banking app interface with clean design and intuitive user experience",
    image: mobileBankingImg,
    tools: ["Figma"],
    type: "mobile"
  },
  {
    id: 2,
    title: "E-Learning Platform",
    category: "Web Design",
    description: "Educational platform with engaging visuals and user-friendly navigation",
    image: eLearningImg,
    tools: ["Figma"],
    type: "web"
  },
  {
    id: 3,
    title: "Food Delivery App",
    category: "Mobile App Design",
    description: "Colorful and appetizing food delivery app with smooth ordering flow",
    image: foodDeliveryImg,
    tools: ["Figma"],
    type: "mobile"
  },
  {
    id: 4,
    title: "Fitness Tracker Dashboard",
    category: "Dashboard Design",
    description: "Comprehensive fitness tracking dashboard with data visualization",
    image: fitnessTrackerImg,
    tools: ["Figma"],
    type: "web"
  },
  {
    id: 5,
    title: "EcoTrack – Smart Waste Management System",
    category: "Mobile App Design",
    description: " UI/UX using Figma, focusing on usability, clarity, and sustainability.",
    image: travelAppImg,
    tools: ["Figma"],
    type: "mobile"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

const getDeviceIcon = (type: string) => {
  switch (type) {
    case 'mobile':
      return <Smartphone className="w-4 h-4" />;
    case 'tablet':
      return <Tablet className="w-4 h-4" />;
    default:
      return <Monitor className="w-4 h-4" />;
  }
};

export default function GalleryNew() {
  return (
    <section id="gallery" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4 max-w-6xl">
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
              UI/UX Gallery
           
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              A showcase of my design work including mobile apps, web interfaces, and user experience designs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryData.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="group relative bg-gray-50 dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 flex flex-col"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="relative overflow-hidden flex-shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.button
                        className="inline-flex items-center px-4 py-2 rounded-lg bg-white/90 hover:bg-white text-gray-900 font-medium transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Design
                      </motion.button>
                    </div>
                    
                    {/* Category badge */}
                    <div className="absolute top-4 left-4">
                      <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-600 text-white">
                        {getDeviceIcon(item.type)}
                        <span className="ml-2">{item.category}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed flex-grow">
                    {item.description}
                  </p>
                  
                  {/* Tools used */}
                  <div className="flex items-center justify-start mt-auto">
                    <div className="flex flex-wrap gap-2">
                      {item.tools.map((tool, index) => (
                        <span 
                          key={index}
                          className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                        >
                          <Figma className="w-3 h-3 mr-1" />
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More Button */}
          <motion.div 
            variants={itemVariants}
            className="text-center mt-12"
          >
            <motion.a
              href="https://www.figma.com/files/team/1359588636328624575/recents-and-sharing?fuid=1359588633870272157"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white font-medium transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Figma className="w-5 h-5 mr-2" />
              View Full Portfolio on Figma
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}