'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface LoaderProps {
  type?: 'flag' | 'chakra' | 'pulse' | 'fireworks';
  message?: string;
}

export default function Loader({ type = 'flag', message = 'Celebrating 78 Years of Freedom...' }: LoaderProps) {
  
  if (type === 'flag') {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-orange-50 via-white to-green-50 flex flex-col items-center justify-center z-50">
        <div className="relative">
          {/* Flag Unfurl Animation */}
          <motion.div
            className="w-48 h-32 relative overflow-hidden rounded-lg shadow-2xl"
            initial={{ scaleX: 0, rotateY: -90 }}
            animate={{ scaleX: 1, rotateY: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
          >
            {/* Saffron */}
            <motion.div
              className="absolute top-0 left-0 w-full h-1/3 bg-orange-500"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
            
            {/* White */}
            <motion.div
              className="absolute top-1/3 left-0 w-full h-1/3 bg-white flex items-center justify-center"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              transition={{ duration: 1.5, delay: 0.7 }}
            >
              {/* Ashoka Chakra */}
              <motion.div
                className="w-8 h-8 border-2 border-blue-800 rounded-full flex items-center justify-center"
                initial={{ scale: 0, rotate: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{ duration: 1, delay: 1.5, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-1 h-1 bg-blue-800 rounded-full" />
              </motion.div>
            </motion.div>
            
            {/* Green */}
            <motion.div
              className="absolute top-2/3 left-0 w-full h-1/3 bg-green-600"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              transition={{ duration: 1.5, delay: 0.9 }}
            />
          </motion.div>
          
          {/* Wave Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 skew-x-12"
            animate={{ x: [-200, 200] }}
            transition={{ duration: 2, delay: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <motion.p
          className="mt-8 text-xl font-semibold text-gray-700 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
        >
          {message}
        </motion.p>

        {/* Progress Bar */}
        <motion.div
          className="mt-4 w-64 h-2 bg-gray-200 rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-orange-500 via-white to-green-600"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 3, delay: 3 }}
          />
        </motion.div>
      </div>
    );
  }

  if (type === 'chakra') {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-orange-50 via-white to-green-50 flex flex-col items-center justify-center z-50">
        <div className="relative">
          {/* Spinning Ashoka Chakra */}
          <motion.div
            className="w-24 h-24 relative"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            {/* Outer Circle */}
            <div className="absolute inset-0 border-4 border-blue-800 rounded-full" />
            
            {/* Center */}
            <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-blue-800 rounded-full transform -translate-x-1/2 -translate-y-1/2" />
            
            {/* Spokes */}
            {Array.from({ length: 24 }, (_, i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 w-10 h-0.5 bg-blue-800 origin-left"
                style={{
                  transform: `translate(-50%, -50%) rotate(${i * 15}deg)`,
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.1, delay: i * 0.05 }}
              />
            ))}
          </motion.div>

          {/* Color changing effect */}
          <motion.div
            className="absolute inset-0 w-24 h-24 rounded-full"
            animate={{
              borderColor: ['#FF9933', '#FFFFFF', '#138808', '#FF9933'],
              borderWidth: [2, 4, 2],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{ border: '2px solid' }}
          />
        </div>

        <motion.p
          className="mt-8 text-xl font-semibold text-gray-700"
          animate={{
            color: ['#FF9933', '#138808', '#FF9933'],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {message}
        </motion.p>
      </div>
    );
  }

  if (type === 'pulse') {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-orange-50 via-white to-green-50 flex flex-col items-center justify-center z-50">
        <div className="relative">
          {/* Pulsing Heart */}
          <motion.div
            className="w-16 h-16 relative"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
              <motion.path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="url(#heartGradient)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <defs>
                <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF9933" />
                  <stop offset="50%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#138808" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Pulse Rings */}
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              className="absolute inset-0 border-2 border-orange-400 rounded-full"
              animate={{
                scale: [1, 2, 3],
                opacity: [1, 0.5, 0],
              }}
              transition={{
                duration: 2,
                delay: ring * 0.3,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          ))}
        </div>

        <motion.p
          className="mt-8 text-xl font-semibold text-gray-700"
          animate={{
            textShadow: [
              '0 0 5px rgba(255,153,51,0.5)',
              '0 0 15px rgba(255,153,51,0.8)',
              '0 0 5px rgba(19,136,8,0.5)',
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {message}
        </motion.p>
      </div>
    );
  }

  if (type === 'fireworks') {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-black flex flex-col items-center justify-center z-50">
        {/* Fireworks */}
        <div className="relative w-full h-full">
          {Array.from({ length: 5 }, (_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 3) * 20}%`,
              }}
            >
              {/* Firework burst */}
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
                    delay: i * 0.3 + j * 0.1,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                />
              ))}
            </motion.div>
          ))}
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.p
            className="text-2xl font-bold text-white text-center"
            animate={{
              textShadow: [
                '0 0 10px rgba(255,153,51,0.8)',
                '0 0 20px rgba(255,255,255,1)',
                '0 0 10px rgba(19,136,8,0.8)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {message}
          </motion.p>

          <motion.div
            className="mt-8 flex space-x-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {['', '', ''].map((_, i) => (
              <motion.div
                key={i}
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: ['#FF9933', '#FFFFFF', '#138808'][i],
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>
    );
  }

  return null;
}