/* eslint-disable react-hooks/purity */
'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      {/* linear Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-linear-to-br from-purple-900/20 via-black to-pink-900/20" />
        <div className="absolute top-0 right-0 w-250 h-250 bg-purple-600/10 rounded-full blur-[200px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-200 h-200 bg-pink-600/10 rounded-full blur-[200px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Animated grid background */}
      <div className="absolute inset-0 bg-[linear-linear(to_right,#4f4f4f0a_1px,transparent_1px),linear-linear(to_bottom,#4f4f4f0a_1px,transparent_1px)] bg-size[4rem_4rem] mask-[radial-linear(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -150, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        {/* Mobile Background Images - Behind content */}
        <div className="lg:hidden absolute inset-0 -z-10 opacity-15">
          <div className="relative w-full h-full">
            {/* Glowing orb */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-linear-to-br from-purple-500/30 to-pink-500/30 blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Floating image cards */}
            <motion.div
              className="absolute top-[20%] right-[5%] w-40 h-56 bg-linear-to-br from-purple-600/40 to-pink-600/40 rounded-3xl backdrop-blur-sm border border-white/10 shadow-2xl overflow-hidden"
              animate={{
                y: [0, -20, 0],
                rotate: [-8, 2, -8],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Image
                src="/images/crypto-chart.png"
                alt="Crypto Trading Chart"
                fill
                className="object-cover"
              />
            </motion.div>

            <motion.div
              className="absolute bottom-[25%] left-[5%] w-32 h-48 bg-linear-to-br from-cyan-500/40 to-blue-600/40 rounded-3xl backdrop-blur-sm border border-white/10 shadow-2xl overflow-hidden"
              animate={{
                y: [0, 15, 0],
                rotate: [8, -2, 8],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            >
              <Image
                src="/images/crypto-dashboard.png"
                alt="Crypto Portfolio Dashboard"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Main Headline */}
            <motion.h1 
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-white">Master </span>
              <span className="bg-linear-to-r from-purple-400 via-pink-500 to-purple-400 bg-clip-text text-transparent animate-linear bg-size-[200%_auto]">
                CRYPTO
              </span>
              <br />
              <span className="text-white">Trading with</span>
              <br />
              <span className="bg-linear-to-r from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent animate-linear bg-size-[200%_auto]">
                Tradesqr Academy
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              className="text-lg md:text-xl text-gray-400 mb-8 max-w-xl leading-relaxed border-l-4 border-purple-500 pl-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Join thousands of successful traders learning advanced strategies, portfolio management, 
              and market analysis. Transform your trading journey with expert-led courses and a thriving community.
            </motion.p>

            {/* Single CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button
                size="lg"
                className="bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold px-12 py-8 text-xl shadow-[0_0_40px_rgba(168,85,247,0.6)] hover:shadow-[0_0_60px_rgba(168,85,247,0.8)] transition-all hover:scale-105"
              >
                Join Our Community
                <ArrowRight className="ml-2 w-6 h-6" />
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-12 grid grid-cols-3 gap-6"
            >
              <div>
                <div className="text-3xl font-bold bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">10K+</div>
                <div className="text-sm text-gray-500">Students</div>
              </div>
              <div>
                <div className="text-3xl font-bold bg-linear-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">50+</div>
                <div className="text-sm text-gray-500">Courses</div>
              </div>
              <div>
                <div className="text-3xl font-bold bg-linear-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">94%</div>
                <div className="text-sm text-gray-500">Success Rate</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: 3D Visual with Image Placeholders - Desktop Only */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-150 mx-auto">
              {/* Glowing orb background */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-linear-to-br from-purple-500/30 to-pink-500/30 blur-3xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Image placeholder cards - 3D effect */}
              <motion.div
                className="absolute top-[10%] right-[5%] w-56 h-80 bg-linear-to-br from-purple-600/40 to-pink-600/40 rounded-3xl backdrop-blur-sm border border-white/10 shadow-2xl overflow-hidden"
                animate={{
                  y: [0, -25, 0],
                  rotate: [-8, 2, -8],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/60" />
                <Image
                  src="/images/crypto-chart.png"
                  alt="Crypto Trading Chart"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-white text-xs font-semibold">BTC/USD</div>
                  <div className="text-emerald-400 text-sm font-bold">+12.5%</div>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-[15%] left-[10%] w-48 h-72 bg-linear-to-br from-cyan-500/40 to-blue-600/40 rounded-3xl backdrop-blur-sm border border-white/10 shadow-2xl overflow-hidden"
                animate={{
                  y: [0, 20, 0],
                  rotate: [8, -2, 8],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                <div className="absolute inset-0 bg-linear-to-b from-transparent to-black/60" />
                <Image
                  src="/images/crypto-dashboard.png"
                  alt="Crypto Portfolio Dashboard"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-white text-xs font-semibold">Portfolio</div>
                  <div className="text-purple-400 text-sm font-bold">$45,230</div>
                </div>
              </motion.div>

              {/* Floating crypto coins */}
              <motion.div
                className="absolute top-[20%] left-[12%] w-24 h-24 rounded-full bg-linear-to-br from-emerald-400 to-green-500 shadow-[0_0_50px_rgba(16,185,129,0.7)]"
                animate={{
                  y: [0, -35, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="absolute inset-3 rounded-full bg-black/20 flex items-center justify-center text-white text-2xl font-bold">₿</div>
              </motion.div>

              <motion.div
                className="absolute bottom-[25%] right-[20%] w-20 h-20 rounded-full bg-linear-to-br from-orange-400 to-red-500 shadow-[0_0_50px_rgba(249,115,22,0.7)]"
                animate={{
                  y: [0, 25, 0],
                  rotate: [0, -360],
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <div className="absolute inset-2 rounded-full bg-black/20 flex items-center justify-center text-white text-xl font-bold">Ξ</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom linear fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-black to-transparent" />
    </section>
  );
}
