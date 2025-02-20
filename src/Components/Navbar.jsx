"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <a href="/" className="text-xl font-bold text-gray-800">
                FastTrack
            </a>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <a href="#features" className="text-gray-600 hover:text-gray-900 px-3 py-2">
                Features
              </a>
              <a href="#about" className="text-gray-600 hover:text-gray-900 px-3 py-2">
                About
              </a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900 px-3 py-2">
                Contact
              </a>
              <a
                href="/login"
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full font-medium hover:opacity-90"
              >
                Get Started
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#features" className="block px-3 py-2 text-gray-600 hover:text-gray-900">
              Features
            </a>
            <a href="#about" className="block px-3 py-2 text-gray-600 hover:text-gray-900">
              About
            </a>
            <a href="#contact" className="block px-3 py-2 text-gray-600 hover:text-gray-900">
              Contact
            </a>
            <a
              href="/login"
              className="block px-3 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-md"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar

