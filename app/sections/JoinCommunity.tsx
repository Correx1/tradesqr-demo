'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Button } from '@/components/ui/button';
import {  MessageCircle} from 'lucide-react';


export default function JoinCommunity() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} id="community" className="relative py-32 overflow-hidden bg-linear-to-b from-black via-purple-950/10 to-black">
      {/* Background linear */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-250 h-250 bg-purple-600/10 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Headline */}
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Join The </span>
            <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Community
            </span>
          </h2>

          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            5 Join the Community between to the process of prospecting teachers and professionals or developing community
          </p>

          {/* Social Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Button
              size="lg"
              onClick={() => window.open('https://chat.whatsapp.com/K8aNnryZDbN0XR0Yo7LI9G', '_blank')}
              className="bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-8 py-6 gap-3 shadow-[0_0_20px_rgba(37,211,102,0.3)]"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </Button>
            <Button
              size="lg"
              onClick={() => window.open('https://t.me/tradesqr', '_blank')}
              className="bg-[#0088cc] hover:bg-[#0077b5] text-white font-semibold px-8 py-6 gap-3 shadow-[0_0_20px_rgba(0,136,204,0.3)]"
            >
              <MessageCircle className="w-5 h-5" />
              Telegram
            </Button>
            <Button
              size="lg"
              onClick={() => window.open('https://chat.whatsapp.com/K8aNnryZDbN0XR0Yo7LI9G', '_blank')}
              className="bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold px-8 py-6 gap-3 shadow-[0_0_20px_rgba(168,85,247,0.3)]"
            >
              <MessageCircle className="w-5 h-5" />
              Join WhatsApp
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
