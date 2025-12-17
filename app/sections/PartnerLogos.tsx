'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const partners = [
  { name: 'Coinbase', color: '#0052FF' },
  { name: 'INDODAX', color: '#0088CC' },
  { name: 'Coinmarketcap', color: '#3861FB' },
  { name: 'BINANCE', color: '#F3BA2F' },
  { name: 'CryptoOffer', color: '#7B3FE4' },
];

export default function PartnerLogos() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} className="relative py-20 bg-linear-to-b from-black via-purple-950/5 to-black border-y border-purple-500/10 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-pink-600/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Info Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Trusted <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Platforms</span>
          </h3>
          <p className="text-gray-400 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
            Trade on the platforms you trust. Tradesqr Academy partners with leading exchanges
            to bring you the best trading education and real-time market insights.
          </p>
        </motion.div>

        {/* Partner Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16"
        >
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="flex items-center gap-3 opacity-70 hover:opacity-100 transition-all duration-300 group cursor-pointer"
            >
              {/* Logo with brand color */}
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg"
                style={{ 
                  backgroundColor: `${partner.color}20`, 
                  border: `2px solid ${partner.color}40`,
                  boxShadow: `0 0 20px ${partner.color}20`
                }}
              >
                <span 
                  className="font-bold text-xl"
                  style={{ color: partner.color }}
                >
                  {partner.name.charAt(0)}
                </span>
              </div>
              <span className="text-white font-semibold text-base md:text-lg group-hover:text-purple-400 transition-colors">
                {partner.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
