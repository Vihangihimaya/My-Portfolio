"use client"

import { motion } from "framer-motion";
import { ExternalLink, Github, Code, Globe } from "lucide-react";
import warehouseImg from "@/assets/projects/warehouse-app.jpg";
import secuvisionImg from "@/assets/projects/secuvision.jpg";
import recipeImg from "@/assets/projects/recipe-finder.jpg";
import libraryImg from "@/assets/projects/library-system.jpg";
import houseImg from "@/assets/projects/house-prediction.jpg";
import habitImg from "@/assets/projects/habit-tracker.jpg";
import learnImg from "@/assets/E-Learning Platform.png";
import expenseImg from "@/assets/Travel Planning App.png";
const projectsData = [
  {
    id: 1,
    title: "Warehouse Management System",
    description: "A comprehensive warehouse management application built with modern web technologies. Features real-time inventory tracking, order management, and analytics dashboard.",
    image: warehouseImg,
    technologies: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
    liveUrl: "https://github.com/Vihangihimaya/warehouse-app.git",
    githubUrl: "https://github.com/Vihangihimaya/warehouse-app.git",
    featured: true
  },
  {
    id: 2,
    title: "SecuVision - Security Monitoring",
    description: "Advanced security monitoring system with real-time alerts, video surveillance integration, and comprehensive reporting features.",
    image: secuvisionImg,
    technologies: ["React", "TypeScript", "Firebase", "Material-UI"],
    liveUrl: "https://github.com/Amhar-code/SecuVision.git",
    githubUrl: "https://github.com/Amhar-code/SecuVision.git",
    featured: true
  },
  {
    id: 3,
    title: "Recipe Finder Application",
    description: "A recipe discovery platform with search functionality, meal planning features, and nutritional information integration.",
    image: recipeImg,
    technologies: ["React", "JavaScript", "API Integration", "CSS3"],
    liveUrl: "https://github.com/Vihangihimaya/Recipe-Finder-Web-Application.git",
    githubUrl: "https://github.com/Vihangihimaya/Recipe-Finder-Web-Application.git",
    featured: false
  },
  {
    id: 4,
    title: "Library Management System",
    description: "Digital library system with book cataloging, member management, borrowing tracking, and automated notifications.",
    image: libraryImg,
    technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    liveUrl: "https://github.com/Vihangihimaya/Library_Managment_System-.git",
    githubUrl: "https://github.com/Vihangihimaya/Library_Managment_System-.git",
    featured: false
  },
  {
    id: 5,
    title: "House Price Prediction",
    description: "Machine learning application for predicting house prices based on various features using regression models and data analysis.",
    image: houseImg,
    technologies: ["Python", "Scikit-learn", "Pandas", "Flask", "NumPy"],
    liveUrl: "https://github.com/Vihangihimaya/House-Price-Prediction-.git",
    githubUrl: "https://github.com/Vihangihimaya/House-Price-Prediction-.git",
    featured: false
  },
  {
    id: 6,
    title: "Habit Tracker App",
    description: "Personal habit tracking application with progress visualization, streaks, reminders, and goal-setting capabilities.",
    image: habitImg,
    technologies: ["React", "TypeScript", "LocalStorage", "Chart.js"],
    liveUrl: "https://github.com/Vihangihimaya/Habit-Tracker-Website.git",
    githubUrl: "https://github.com/Vihangihimaya/Habit-Tracker-Website.git",
    featured: false
  },
   {
    id: 7,
    title: "Graduate Studies Application",
    description: "Implemented secure authentication, role management, and reporting to improve efficiency",
    image: learnImg,
    technologies: ["React", "TypeScript", "LocalStorage", "Chart.js"],
    liveUrl: "https://github.com/Sachindu-Nethmin/FOG-SM.git",
    githubUrl: "https://github.com/Sachindu-Nethmin/FOG-SM.git",
    featured: false
  },
  {
    id: 8,
    title: "Expense Tracker Application",
    description: "The Expense Tracker App helps users track and manage their daily expenses easily.",
    image: expenseImg,
    technologies: ["React", "TypeScript", "LocalStorage", "Chart.js"],
    liveUrl: "https://github.com/Ishanshehara/Expense-Tracker-.git",
    githubUrl: "https://github.com/Ishanshehara/Expense-Tracker-.git",
    featured: false
  }



];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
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

const ProjectCard = ({ project }: { project: typeof projectsData[0] }) => {
  return (
    <motion.div
      variants={itemVariants}
      className="group relative bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700"
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {project.featured && (
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            Featured
          </span>
        </div>
      )}
      
      <div className="relative overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
            <div className="flex space-x-2">
              <motion.a
                href={project.liveUrl}
                className="inline-flex items-center px-3 py-2 rounded-lg bg-white/90 hover:bg-white text-gray-900 text-sm font-medium transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Globe className="w-4 h-4 mr-2" />
                Live
              </motion.a>
              <motion.a
                href={project.githubUrl}
                className="inline-flex items-center px-3 py-2 rounded-lg bg-gray-900/90 hover:bg-gray-900 text-white text-sm font-medium transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-4 h-4 mr-2" />
                Code
              </motion.a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, index) => (
            <span 
              key={index}
              className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default function ProjectsNew() {
  const featuredProjects = projectsData.filter(project => project.featured);
  const otherProjects = projectsData.filter(project => !project.featured);

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900">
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
              Projects
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Here are some of my recent projects that showcase my skills and experience
            </p>
          </motion.div>

          {/* Featured Projects */}
          <motion.div variants={itemVariants} className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center">
              <Code className="w-6 h-6 mr-2 text-blue-600" />
              Featured Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </motion.div>

          {/* Other Projects */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center">
              <ExternalLink className="w-6 h-6 mr-2 text-purple-600" />
              Other Projects
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </motion.div>

          {/* View More Button */}
          <motion.div 
            variants={itemVariants}
            className="text-center mt-12"
          >
            <motion.a
              href="#"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-5 h-5 mr-2" />
              View More on GitHub
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}