"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { FiExternalLink, FiGithub } from "react-icons/fi"
import { SiArduino } from "react-icons/si"

const projects = [
  {
    title: "Forest Guardian",
    description: "A monitoring system aimed at detecting and preventing illegal logging activities. It helps improve forest protection by identifying suspicious activities and supporting early intervention.",
    technologies: ["Arduino", "Sensors", "IoT"],
    featured: true,
    icon: "🌲",
  },
  {
    title: "Arduino Star Wars 8-bit Game",
    description: "An embedded system project featuring a retro-style Star Wars game built with Arduino, combining hardware and software for an interactive gaming experience.",
    technologies: ["Arduino", "C++", "LCD Display"],
    icon: "🎮",
  },
  {
    title: "Student Management System",
    description: "A comprehensive system for managing student records, including enrollment, grades, and attendance tracking with a user-friendly interface.",
    technologies: ["C#", "Database", "UI Design"],
    icon: "📚",
  },
  {
    title: "Portfolio Website",
    description: "A modern, responsive personal portfolio website built with React and Tailwind CSS, showcasing projects and skills with smooth animations.",
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
    icon: "💼",
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/30 to-transparent" />
      
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto relative z-10"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
            My Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A collection of projects that showcase my skills and passion for technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className={`group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 ${
                project.featured ? "md:col-span-2" : ""
              }`}
            >
              <div className={`${project.featured ? "md:flex md:gap-8 md:items-center" : ""}`}>
                <div className={`${project.featured ? "md:flex-1" : ""}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{project.icon}</span>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        {project.featured && (
                          <span className="text-xs text-primary font-medium">Featured Project</span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                        aria-label="View on GitHub"
                      >
                        <FiGithub className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                        aria-label="View project"
                      >
                        <FiExternalLink className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
