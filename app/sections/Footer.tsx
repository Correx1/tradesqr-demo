'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MessageCircle, Send, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const footerLinks = {
  Academy: [
    { name: 'Courses', href: '#' },
    { name: 'Instructors', href: '#' },
    { name: 'Pricing', href: '#' },
  ],
  Community: [
    { name: 'Discord', href: '#' },
    { name: 'Telegram', href: '#' },
    { name: 'Twitter', href: '#' },
  ],
  Resources: [
    { name: 'Blog', href: '#' },
    { name: 'FAQ', href: '#' },
    { name: 'Support', href: '#' },
  ],
};

const socialLinks = [
  { icon: MessageCircle, href: 'https://chat.whatsapp.com/K8aNnryZDbN0XR0Yo7LI9G', color: '#25D366', name: 'WhatsApp' },
  { icon: Send, href: 'https://t.me/tradesqr', color: '#0088cc', name: 'Telegram' },
];

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-purple-500/10 pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Brand & Newsletter - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-linear-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <div>
                <span className="text-2xl font-bold bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Tradesqr
                </span>
                <div className="text-xs text-gray-500">Academy</div>
              </div>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Master cryptocurrency trading with expert-led courses, real-time market insights, and a thriving community of successful traders.
            </p>

            {/* Newsletter */}
            <div className="max-w-sm">
              <h4 className="text-white font-semibold mb-3 text-sm">Stay Updated</h4>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white/5 border-purple-500/20 text-white placeholder:text-gray-500 focus:border-purple-500 h-11"
                />
                <Button className="bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 shadow-[0_0_20px_rgba(168,85,247,0.3)] h-11 px-4">
                  <Mail className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Get trading tips and market updates
              </p>
            </div>
          </div>

          {/* Links - 3 columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-white mb-4 text-sm">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-purple-400 transition-colors text-sm block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-purple-500/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2025 Tradesqr Academy. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-lg bg-white/5 border border-purple-500/20 flex items-center justify-center hover:bg-purple-500/10 transition-all group"
                    style={{
                      boxShadow: `0 0 0 0 ${social.color}40`,
                    }}
                  >
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors" />
                  </motion.a>
                );
              })}
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-4 text-sm">
              <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors">
                Privacy
              </a>
              <span className="text-gray-700">•</span>
              <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
