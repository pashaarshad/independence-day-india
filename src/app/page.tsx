'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroSection from '@/components/HeroSection';
import TimelineSection from '@/components/TimelineSection';
import Loader from '@/components/Loader';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [loaderType, setLoaderType] = useState<'flag' | 'chakra' | 'pulse' | 'fireworks'>('flag');

  useEffect(() => {
    // Simulate loading time and cycle through different loaders
    const loaderTypes: ('flag' | 'chakra' | 'pulse' | 'fireworks')[] = ['flag', 'chakra', 'pulse', 'fireworks'];
    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % loaderTypes.length;
      setLoaderType(loaderTypes[currentIndex]);
    }, 1500);

    const timer = setTimeout(() => {
      clearInterval(interval);
      setIsLoading(false);
    }, 6000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  if (isLoading) {
    return (
      <AnimatePresence>
        <Loader 
          type={loaderType} 
          message="Celebrating 78 Years of Freedom..." 
        />
      </AnimatePresence>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen"
    >
      {/* Hero Section */}
      <HeroSection />
      
      {/* Timeline Section */}
      <TimelineSection />
      
      {/* Footer */}
      <motion.footer
        className="bg-gradient-to-r from-orange-500 via-white to-green-500 py-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div
            className="text-2xl font-bold mb-4"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              background: 'linear-gradient(90deg, #FF9933, #000080, #138808)',
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Jai Hind! 🇮🇳
          </motion.div>
          <motion.p
            className="text-gray-700 font-medium"
            animate={{
              color: ['#FF9933', '#000080', '#138808', '#FF9933'],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            Made with ❤️ for India • Celebrating Unity in Diversity
          </motion.p>
          <motion.div
            className="mt-4 text-sm text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            © 2024 Independence Day Celebration • India 78
          </motion.div>
        </div>
      </motion.footer>
    </motion.main>
  );
}
