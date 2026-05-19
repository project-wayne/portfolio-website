"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { FiMapPin, FiCalendar, FiAward, FiBook } from "react-icons/fi"

export function EducationSection() {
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

  const coursework = [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Computer Networks",
    "Software Engineering",
    "Embedded Systems",
  ]

  return (
    <section id="education" className="py-24 px-4">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
            Education
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Academic Background
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My educational journey in Computer Science
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div variants={itemVariants} className="p-8 rounded-2xl bg-card border border-border">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">🎓</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Bachelor of Science in Computer Science</h3>
                <p className="text-primary font-medium">University of Bohol</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <FiMapPin className="w-4 h-4" />
                <span>Tagbilaran City, Bohol, Philippines</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <FiCalendar className="w-4 h-4" />
                <span>3rd Year (Currently Enrolled)</span>
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <FiBook className="w-4 h-4 text-primary" />
                Relevant Coursework
              </h4>
              <div className="flex flex-wrap gap-2">
                {coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-secondary text-secondary-foreground"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <div className="p-6 rounded-2xl bg-card border border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FiAward className="w-5 h-5 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground">Achievements & Certifications</h4>
              </div>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <div className="flex items-center justify-between mb-1">
                    <h5 className="font-medium text-foreground">Cryptography Certification</h5>
                    <span className="text-xs text-primary font-medium">2024</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Covers key concepts in encryption, decryption, hashing, and secure data transmission
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
              <h4 className="text-lg font-semibold text-foreground mb-3">Academic Focus</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Focused on building a strong foundation in software development, embedded systems, 
                and cybersecurity. Actively participating in coding challenges and tech workshops 
                to enhance practical skills alongside theoretical knowledge.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
