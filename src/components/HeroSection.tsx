'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Star } from 'lucide-react';
import IndianFlag from './IndianFlag';
import SalutingCharacter from './SalutingCharacter';

export default function HeroSection() {
  const [showFireworks, setShowFireworks] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(0);

  const messages = [
    "India 78 – A Journey of Pride",
    "Celebrating 78 Years of Freedom",
    "Unity in Diversity",
    "Proud to be Indian 🇮🇳"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleCelebrate = () => {
    setShowFireworks(true);
    setTimeout(() => setShowFireworks(false), 5000);
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FF9933' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 180, 360],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              delay: Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {i % 3 === 0 ? (
              <Star className="w-4 h-4 text-orange-400" />
            ) : i % 3 === 1 ? (
              <Heart className="w-4 h-4 text-green-500" />
            ) : (
              <Sparkles className="w-4 h-4 text-blue-600" />
            )}
          </motion.div>
        ))}
      </div>

      {/* Fireworks Effect */}
      <AnimatePresence>
        {showFireworks && (
          <div className="fixed inset-0 pointer-events-none z-30">
            {Array.from({ length: 15 }, (_, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                initial={{ scale: 0, opacity: 1 }}
                animate={{
                  scale: [0, 2, 0],
                  opacity: [1, 0.8, 0],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 2,
                  delay: Math.random() * 1,
                  ease: "easeOut",
                }}
              >
                <div className="relative">
                  {Array.from({ length: 8 }, (_, j) => (
                    <motion.div
                      key={j}
                      className="absolute w-1 h-8 rounded-full"
                      style={{
                        backgroundColor: ['#FF9933', '#FFFFFF', '#138808'][j % 3],
                        transformOrigin: 'bottom center',
                        transform: `rotate(${j * 45}deg)`,
                      }}
                      animate={{
                        scaleY: [0, 1, 0],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        delay: j * 0.1,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-screen">
          
          {/* Left Side - Text Content */}
          <motion.div
            className="lg:w-1/2 text-center lg:text-left mb-8 lg:mb-0"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Main Heading */}
            <div className="mb-6">
              <motion.h1
                className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                <motion.span
                  className="block bg-gradient-to-r from-orange-500 via-white to-green-500 bg-clip-text text-transparent"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    backgroundSize: '200% 200%',
                  }}
                >
                  Happy 78th
                </motion.span>
                <motion.span
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-green-600"
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  Independence Day
                </motion.span>
              </motion.h1>

              {/* Rotating Messages */}
              <div className="h-16 flex items-center justify-center lg:justify-start">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentMessage}
                    className="text-xl md:text-2xl text-gray-700 font-semibold"
                    initial={{ opacity: 0, y: 20, rotateX: -90 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -20, rotateX: 90 }}
                    transition={{ duration: 0.5 }}
                  >
                    {messages[currentMessage]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-4 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-lg shadow-md">
                <motion.div
                  className="text-2xl md:text-3xl font-bold text-orange-600"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  78
                </motion.div>
                <div className="text-sm text-gray-600">Years of Freedom</div>
              </div>
              
              <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-lg shadow-md">
                <motion.div
                  className="text-2xl md:text-3xl font-bold text-green-600"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
                >
                  1.4B+
                </motion.div>
                <div className="text-sm text-gray-600">Proud Indians</div>
              </div>
              
              <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-lg shadow-md">
                <motion.div
                  className="text-2xl md:text-3xl font-bold text-blue-600"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, delay: 1, repeat: Infinity }}
                >
                  1
                </motion.div>
                <div className="text-sm text-gray-600">United Nation</div>
              </div>
            </motion.div>

            {/* Character */}
            <motion.div
              className="flex justify-center lg:justify-start mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 1 }}
            >
              <SalutingCharacter size="medium" />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              <motion.button
                onClick={handleCelebrate}
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-green-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-orange-600 to-green-600"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '0%' }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Celebrate India
                </span>
              </motion.button>

              <motion.button
                className="px-8 py-4 bg-white border-2 border-orange-500 text-orange-600 font-bold rounded-full shadow-lg hover:bg-orange-50 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn Our History
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Side - Flag */}
          <motion.div
            className="lg:w-1/2 flex justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <IndianFlag onCelebrate={handleCelebrate} />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-gradient-to-b from-orange-500 to-green-500 rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
