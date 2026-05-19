"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { FiUsers, FiAward, FiTool } from "react-icons/fi"

const experiences = [
  {
    type: "Group Project",
    title: "Embedded System (Arduino Game)",
    description: "Collaborated with team members to develop an 8-bit Star Wars game using Arduino, demonstrating skills in embedded systems programming and teamwork.",
    icon: FiTool,
    tags: ["Arduino", "C++", "Team Collaboration"],
  },
  {
    type: "Organization",
    title: "UBytes - Young Thinkers Society",
    description: "Active member of the university&apos;s tech organization, participating in coding workshops, tech talks, and collaborative projects with fellow tech enthusiasts.",
    icon: FiUsers,
    tags: ["Leadership", "Networking", "Learning"],
  },
  {
    type: "Workshops",
    title: "Tech & Programming Workshops",
    description: "Participated in various computer science and technology-related workshops focused on programming, software development, and cybersecurity fundamentals.",
    icon: FiAward,
    tags: ["Programming", "Software Dev", "Cybersecurity"],
  },
]

export function ExperienceSection() {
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
    <section id="experience" className="py-24 px-4 relative">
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
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Activities & Involvement
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Projects, organizations, and learning experiences that shaped my journey
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                variants={itemVariants}
                className="relative"
              >
                <div className="md:ml-20">
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-8 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block" />
                  
                  <motion.div
                    whileHover={{ y: -3 }}
                    className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <exp.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <span className="text-xs font-medium text-primary uppercase tracking-wider">
                          {exp.type}
                        </span>
                        <h3 className="text-lg font-semibold text-foreground mt-1 mb-2">
                          {exp.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                          {exp.description.replace("&apos;", "'")}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {exp.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
