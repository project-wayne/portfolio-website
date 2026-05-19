"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { FiCode, FiTarget, FiCpu, FiHeart } from "react-icons/fi"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  }

  const highlights = [
    { icon: FiCode, title: "Programming Journey", desc: "Started coding in my first year, now exploring various languages and frameworks" },
    { icon: FiTarget, title: "Current Goals", desc: "Learning web development, data security, and penetration testing" },
    { icon: FiCpu, title: "Tech Interests", desc: "Embedded systems, software development, and emerging technologies" },
    { icon: FiHeart, title: "Hobbies", desc: "Building Arduino projects, problem-solving challenges, and exploring new tech" },
  ]

  return (
    <section id="about" className="py-24 px-4 relative">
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
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Get to Know Me Better
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A glimpse into my journey as a developer and student
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="p-6 rounded-2xl bg-card border border-border">
              <h3 className="text-xl font-semibold text-foreground mb-4">Who I Am</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I&apos;m a passionate Computer Science student with a strong interest in software development, 
                problem-solving, and emerging technologies. Currently in my 3rd year at the University of Bohol, 
                I enjoy building projects that combine creativity and logic.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My goal is to grow as a developer, contribute to impactful innovations, and pursue a 
                career in the tech industry. I&apos;m particularly fascinated by embedded systems and 
                hardware-software integration through my Arduino projects.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                Problem Solver
              </span>
              <span className="px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium border border-accent/20">
                Creative Thinker
              </span>
              <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                Quick Learner
              </span>
              <span className="px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium border border-accent/20">
                Team Player
              </span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                whileHover={{ scale: 1.02, y: -5 }}
                className="p-5 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
