'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

import LiveCryptoTable from './LiveCryptoTable';

export default function GetRewarded() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} id="product" className="relative py-32 bg-linear-to-b from-black via-purple-950/10 to-black overflow-hidden">
      {/* Background linear orbs */}
      <div className="absolute top-0 left-0 w-150 h-150 bg-purple-600/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-150 h-150 bg-pink-600/10 rounded-full blur-[150px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto bg-linear-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-md border border-purple-500/20 rounded-3xl p-6 md:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
            {/* Left: CTA Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full mb-6"
              >
                <span className="text-purple-300 text-sm font-semibold">🎁 Exclusive Rewards</span>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Get rewarded using
                <br />
                <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Tradesqr
                </span>
              </h2>
              
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Gain weekly rewards based on your overall activity. Free trading education, 
                exclusive market insights, and community perks. We invest in your success.
              </p>

              {/* Benefits */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 rounded-full bg-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Weekly Rewards</h4>
                    <p className="text-gray-500 text-sm">Earn based on your learning progress and community engagement</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-pink-500/20 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 rounded-full bg-pink-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Free Trading Signals</h4>
                    <p className="text-gray-500 text-sm">Access premium market analysis and trade alerts</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 rounded-full bg-cyan-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Exclusive Community</h4>
                    <p className="text-gray-500 text-sm">Network with successful traders and industry experts</p>
                  </div>
                </div>
              </div>

              <Button className="bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold px-10 py-7 text-lg shadow-[0_0_40px_rgba(168,85,247,0.5)] hover:shadow-[0_0_60px_rgba(168,85,247,0.7)] transition-all hover:scale-105">
                Start Earning Rewards
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>

            {/* Right: Live Crypto Table */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative h-137.5"
            >
              {/* Animated glow */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-linear-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Live Crypto Table */}
              <div className="relative w-full h-full">
                <LiveCryptoTable />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
