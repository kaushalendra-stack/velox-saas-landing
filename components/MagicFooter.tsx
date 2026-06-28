'use client'

import { motion } from 'framer-motion'
import { Twitter, Github, Linkedin, Youtube } from 'lucide-react'
import Image from 'next/image'

const footerLinks = {
  Product: ['Features', 'Pricing', 'Changelog', 'Documentation', 'API Reference'],
  Company: ['About', 'Blog', 'Careers', 'Press Kit', 'Partners'],
  Resources: ['Community', 'Help Center', 'Tutorials', 'Templates', 'Webinars'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Security', 'GDPR'],
}

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export default function MagicFooter() {
  return (
    <footer className="bg-[#09090b] border-t border-white/5 pt-16 md:pt-20 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 md:gap-8 mb-12 md:mb-16">
          <div className="col-span-2">
            <div className="mb-5 md:mb-6">
              <Image 
                src="/logo.svg" 
                alt="Velox" 
                width={120} 
                height={28}
              />
            </div>
            <p className="text-white/40 mb-6 max-w-xs text-sm leading-relaxed">
              Building the future of development, one deploy at a time.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/10 transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold mb-4 text-sm">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/40 hover:text-white transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} Velox. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-white/30 hover:text-white text-sm transition-colors">
              Privacy
            </a>
            <a href="#" className="text-white/30 hover:text-white text-sm transition-colors">
              Terms
            </a>
            <a href="#" className="text-white/30 hover:text-white text-sm transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
