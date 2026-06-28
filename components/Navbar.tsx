'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a href="#" className="text-2xl font-bold text-primary-600">
              Logo
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition">
              Features
            </a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition">
              Pricing
            </a>
            <a href="#testimonials" className="text-gray-600 hover:text-gray-900 transition">
              Testimonials
            </a>
            <a
              href="#cta"
              className="bg-primary-600 text-white px-5 py-2 rounded-lg hover:bg-primary-700 transition"
            >
              Get Started
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-3">
            <a href="#features" className="block text-gray-600 hover:text-gray-900">
              Features
            </a>
            <a href="#pricing" className="block text-gray-600 hover:text-gray-900">
              Pricing
            </a>
            <a href="#testimonials" className="block text-gray-600 hover:text-gray-900">
              Testimonials
            </a>
            <a
              href="#cta"
              className="block bg-primary-600 text-white px-5 py-2 rounded-lg text-center"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
