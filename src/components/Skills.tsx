"use client"

import { motion } from "framer-motion";
import { 
  SiReact, 
  SiNextdotjs, 
  SiTypescript, 
  SiJavascript, 
  SiTailwindcss, 
  SiHtml5, 
  SiCss3,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiSharp,
  SiPhp,
  SiGit,
  SiGithub,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiFirebase,
  SiDocker,
  SiVercel,
  SiNpm,
  SiFigma
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";

const skills = {
  Frontend: [
    { name: "React", icon: SiReact, color: "text-blue-500" },
    { name: "Next.js", icon: SiNextdotjs, color: "text-gray-900 dark:text-white" },
    { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
    { name: "JavaScript", icon: SiJavascript, color: "text-yellow-500" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-500" },
    { name: "HTML5", icon: SiHtml5, color: "text-orange-600" },
    { name: "CSS3", icon: SiCss3, color: "text-blue-500" },
  ],
  Backend: [
    { name: "Node.js", icon: SiNodedotjs, color: "text-green-600" },
    { name: "Express", icon: SiExpress, color: "text-gray-600 dark:text-gray-300" },
    { name: "Python", icon: SiPython, color: "text-blue-500" },
    { name: "Java", icon: FaJava, color: "text-red-600" },
    { name: "C#", icon: SiSharp, color: "text-purple-600" },
    { name: "PHP", icon: SiPhp, color: "text-indigo-600" },
  ],
  "DevTools & Database": [
    { name: "Git", icon: SiGit, color: "text-orange-600" },
    { name: "GitHub", icon: SiGithub, color: "text-gray-900 dark:text-white" },
    { name: "MySQL", icon: SiMysql, color: "text-blue-600" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-700" },
    { name: "MongoDB", icon: SiMongodb, color: "text-green-600" },
    { name: "Firebase", icon: SiFirebase, color: "text-yellow-500" },
    { name: "Docker", icon: SiDocker, color: "text-blue-500" },
    { name: "VS Code", icon: VscCode, color: "text-blue-600" },
    { name: "Vercel", icon: SiVercel, color: "text-gray-900 dark:text-white" },
    { name: "NPM", icon: SiNpm, color: "text-red-600" },
  ],
  "UI/UX": [
    { name: "Figma", icon: SiFigma, color: "text-purple-600" },
  ],
};

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      scale: 0,
      opacity: 0,
      y: 20
    },
    visible: { 
      scale: 1,
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20
      }
    }
  };

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white"
      >
        Technical Skills
      </motion.h2>

      <div className="mt-6 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(skills).map(([group, items], groupIndex) => (
          <motion.div 
            key={group}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
          >
            <h3 className="mb-6 text-center font-semibold text-lg text-gray-700 dark:text-gray-300">{group}</h3>
            <motion.div 
              className="flex flex-wrap justify-center gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {items.map((skill, index) => {
                const IconComponent = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    whileHover={{ 
                      scale: 1.15,
                      rotate: [0, -5, 5, -5, 0],
                      transition: { duration: 0.4 }
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl border-2 border-neutral-200 bg-white shadow-md cursor-pointer hover:[box-shadow:0_0_30px_4px_rgba(59,130,246,.5)] dark:border-neutral-700 dark:bg-neutral-900"
                    title={skill.name}
                  >
                    <motion.div
                      animate={{
                        y: [0, -3, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.2
                      }}
                    >
                      <IconComponent className={`h-10 w-10 sm:h-12 sm:w-12 ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
                    </motion.div>
                    <motion.span 
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      className="pointer-events-none absolute -bottom-8 rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap dark:bg-white dark:text-gray-900"
                    >
                      {skill.name}
                    </motion.span>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}