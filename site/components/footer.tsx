"use client"

import { Button } from "@/components/ui/button"
import { Github, Mail, Linkedin, Heart, Globe } from "lucide-react"

export default function Footer() {
  const footerLinks = {
    Platform: [
      { name: "Translation Engine", href: "#translation-engine" },
      { name: "Model Intelligence", href: "#model-intelligence" },
      { name: "Language Learning", href: "#language-learning" },
      { name: "API Documentation", href: "#" },
    ],
    Research: [
      { name: "Published Papers", href: "#" },
      { name: "GitHub Repository", href: "#" },
      { name: "Dataset Access", href: "#" },
      { name: "Collaboration", href: "#" },
    ],
    Community: [
      { name: "Join Discord", href: "#" },
      { name: "Contribute", href: "#" },
      { name: "Language Ambassadors", href: "#" },
      { name: "Events", href: "#" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "Data Usage", href: "#" },
    ],
  }

  return (
    <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Globe className="h-8 w-8 text-orange-500" />
              <h3 className="text-2xl font-bold">Final Year Project SBCLT Model</h3>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Bridging language gaps across Africa through AI-powered translation technology. Preserving cultural
              heritage while building bridges between communities.
            </p>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                <Github className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-lg font-semibold mb-4 text-orange-400">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-gray-400 hover:text-white transition-colors duration-200">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="max-w-md mx-auto text-center">
            <h4 className="text-lg font-semibold mb-2">Stay Updated</h4>
            <p className="text-gray-400 mb-4">Get the latest updates on new languages and features</p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500"
              />
              <Button className="bg-orange-600 hover:bg-orange-700">Subscribe</Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 Final Year Project SBCLT Model. Made by Chris Mazimpaka{" "}
            <Heart className="h-4 w-4 inline text-red-500 mx-1" /> for African languages.
          </div>
          <div className="flex items-center space-x-6 text-sm text-gray-400">
            <span>🇷🇼 Kinyarwanda</span>
            <span className="text-gray-600">More languages coming soon...</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
