"use client"

import { motion } from "framer-motion"
import { FiGithub, FiMail, FiHeart } from "react-icons/fi"
import { FaFacebook } from "react-icons/fa"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FiGithub, href: "https://github.com/project-wayne", label: "GitHub" },
    { icon: FaFacebook, href: "https://www.facebook.com/zayneestar", label: "Facebook" },
    { icon: FiMail, href: "mailto:janwhane9@gmail.com", label: "Email" },
  ]

  return (
    <footer className="py-12 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <motion.a
              href="#"
              className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              JWL
            </motion.a>
            <p className="text-sm text-muted-foreground mt-2">
              Computer Science Student | University of Bohol
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors"
                aria-label={link.label}
              >
                <link.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
            Made with <FiHeart className="w-4 h-4 text-red-500" /> by Jan Whane Ladesma
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            © {currentYear} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
