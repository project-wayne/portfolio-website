"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { 
  SiPython, 
  SiArduino, 
  SiGit
} from "react-icons/si"
import { FiBookOpen, FiCode } from "react-icons/fi"
import { TbLetterC } from "react-icons/tb"
import { VscCode } from "react-icons/vsc"

const programmingSkills = [
  { name: "Python", icon: SiPython, level: 75, color: "from-blue-500 to-yellow-500" },
  { name: "C#", icon: FiCode, level: 65, color: "from-purple-500 to-purple-700" },
  { name: "C", icon: TbLetterC, level: 60, color: "from-blue-400 to-blue-600" },
]

const tools = [
  { name: "Arduino", icon: SiArduino, description: "Embedded Systems" },
  { name: "Git", icon: SiGit, description: "Version Control" },
  { name: "VS Code", icon: VscCode, description: "Code Editor" },
]

const learning = [
  { name: "Web Development", progress: 40 },
  { name: "Data Security", progress: 35 },
  { name: "Penetration Testing", progress: 30 },
]

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="skills" className="py-24 px-4">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
            Skills & Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Technical Proficiency
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Languages, tools, and technologies I work with
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Programming Languages */}
          <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Programming Languages
            </h3>
            <div className="space-y-6">
              {programmingSkills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <skill.icon className="w-5 h-5 text-muted-foreground" />
                      <span className="text-sm font-medium text-foreground">{skill.name}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: index * 0.2, ease: "easeOut" }}
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Tools & Technologies */}
          <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              Tools & Technologies
            </h3>
            <div className="space-y-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <tool.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{tool.name}</p>
                    <p className="text-xs text-muted-foreground">{tool.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Currently Learning */}
          <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-card border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <FiBookOpen className="w-4 h-4 text-primary" />
              Currently Learning
            </h3>
            <div className="space-y-5">
              {learning.map((item, index) => (
                <div key={item.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{item.name}</span>
                    <span className="text-xs text-muted-foreground">In Progress</span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${item.progress}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: index * 0.2, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-accent to-primary"
                    />
                  </div>
                </div>
              ))}
              <p className="text-xs text-muted-foreground mt-4 p-3 rounded-lg bg-secondary/50">
                Always expanding my knowledge and exploring new technologies
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
