'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SalutingCharacterProps {
  className?: string;
  size?: 'small' | 'medium' | 'large';
  animated?: boolean;
}

export default function SalutingCharacter({ 
  className = '', 
  size = 'medium', 
  animated = true 
}: SalutingCharacterProps) {
  
  const sizeClasses = {
    small: 'w-24 h-32',
    medium: 'w-32 h-40',
    large: 'w-48 h-60'
  };

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      <svg
        viewBox="0 0 200 250"
        className="w-full h-full"
        fill="none"
      >
        {/* Character Body */}
        <motion.g
          initial={animated ? { opacity: 0, y: 20 } : {}}
          animate={animated ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          {/* Head */}
          <motion.circle
            cx="100"
            cy="40"
            r="25"
            fill="#FDB68A"
            stroke="#E09E6F"
            strokeWidth="2"
            animate={animated ? {
              scale: [1, 1.02, 1],
            } : {}}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          {/* Hair */}
          <motion.path
            d="M75 25 Q100 15 125 25 Q130 30 125 35 Q100 20 75 35 Q70 30 75 25"
            fill="#4A4A4A"
            initial={animated ? { pathLength: 0 } : {}}
            animate={animated ? { pathLength: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          />

          {/* Eyes */}
          <motion.circle
            cx="92"
            cy="38"
            r="2"
            fill="#333"
            animate={animated ? {
              scaleY: [1, 0.1, 1],
            } : {}}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.circle
            cx="108"
            cy="38"
            r="2"
            fill="#333"
            animate={animated ? {
              scaleY: [1, 0.1, 1],
            } : {}}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Smile */}
          <motion.path
            d="M95 45 Q100 50 105 45"
            stroke="#333"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            initial={animated ? { pathLength: 0 } : {}}
            animate={animated ? { pathLength: 1 } : {}}
            transition={{ duration: 0.5, delay: 1 }}
          />

          {/* Body (Shirt) */}
          <motion.rect
            x="80"
            y="65"
            width="40"
            height="60"
            fill="#FFFFFF"
            stroke="#E0E0E0"
            strokeWidth="1"
            rx="5"
            animate={animated ? {
              scaleY: [1, 1.01, 1],
            } : {}}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Shirt Details */}
          <motion.line
            x1="100"
            y1="65"
            x2="100"
            y2="125"
            stroke="#D0D0D0"
            strokeWidth="1"
            initial={animated ? { pathLength: 0 } : {}}
            animate={animated ? { pathLength: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          />

          {/* Buttons */}
          {[75, 85, 95].map((y, index) => (
            <motion.circle
              key={index}
              cx="100"
              cy={y}
              r="2"
              fill="#888"
              initial={animated ? { scale: 0 } : {}}
              animate={animated ? { scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
            />
          ))}

          {/* Left Arm (Down) */}
          <motion.line
            x1="80"
            y1="75"
            x2="65"
            y2="110"
            stroke="#FDB68A"
            strokeWidth="8"
            strokeLinecap="round"
            animate={animated ? {
              rotate: [0, 2, 0, -2, 0],
            } : {}}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: '80px 75px' }}
          />

          {/* Right Arm (Saluting) */}
          <motion.g>
            <motion.line
              x1="120"
              y1="75"
              x2="145"
              y2="65"
              stroke="#FDB68A"
              strokeWidth="8"
              strokeLinecap="round"
              animate={animated ? {
                rotate: [0, 5, 0],
              } : {}}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: '120px 75px' }}
            />
            
            {/* Hand to forehead */}
            <motion.line
              x1="145"
              y1="65"
              x2="130"
              y2="35"
              stroke="#FDB68A"
              strokeWidth="6"
              strokeLinecap="round"
              animate={animated ? {
                rotate: [0, 3, 0],
              } : {}}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: '145px 65px' }}
            />
          </motion.g>

          {/* Legs */}
          <motion.line
            x1="90"
            y1="125"
            x2="85"
            y2="160"
            stroke="#4169E1"
            strokeWidth="12"
            strokeLinecap="round"
            animate={animated ? {
              rotate: [0, 1, 0, -1, 0],
            } : {}}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: '90px 125px' }}
          />
          
          <motion.line
            x1="110"
            y1="125"
            x2="115"
            y2="160"
            stroke="#4169E1"
            strokeWidth="12"
            strokeLinecap="round"
            animate={animated ? {
              rotate: [0, -1, 0, 1, 0],
            } : {}}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: '110px 125px' }}
          />

          {/* Shoes */}
          <motion.ellipse
            cx="85"
            cy="165"
            rx="8"
            ry="4"
            fill="#333"
            animate={animated ? {
              scaleX: [1, 1.1, 1],
            } : {}}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          <motion.ellipse
            cx="115"
            cy="165"
            rx="8"
            ry="4"
            fill="#333"
            animate={animated ? {
              scaleX: [1, 1.1, 1],
            } : {}}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.g>

        {/* Flag in background */}
        <motion.g
          initial={animated ? { opacity: 0, scale: 0.8 } : {}}
          animate={animated ? { opacity: 0.3, scale: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          <rect x="20" y="20" width="40" height="27" fill="#FF9933" opacity="0.7" />
          <rect x="20" y="47" width="40" height="27" fill="#FFFFFF" opacity="0.7" />
          <rect x="20" y="74" width="40" height="27" fill="#138808" opacity="0.7" />
          
          {/* Mini Ashoka Chakra */}
          <circle cx="40" cy="60.5" r="8" fill="none" stroke="#000080" strokeWidth="1" opacity="0.7" />
          {Array.from({ length: 12 }, (_, i) => (
            <line
              key={i}
              x1="40"
              y1="60.5"
              x2={40 + 6 * Math.cos((i * 30 * Math.PI) / 180)}
              y2={60.5 + 6 * Math.sin((i * 30 * Math.PI) / 180)}
              stroke="#000080"
              strokeWidth="0.5"
              opacity="0.7"
            />
          ))}
        </motion.g>

        {/* Patriotic particles */}
        {animated && (
          <motion.g>
            {Array.from({ length: 8 }, (_, i) => (
              <motion.circle
                key={i}
                cx={150 + (i % 3) * 15}
                cy={50 + (i % 4) * 20}
                r="1"
                fill={['#FF9933', '#FFFFFF', '#138808'][i % 3]}
                animate={{
                  y: [0, -10, 0],
                  opacity: [0.3, 1, 0.3],
                  scale: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2 + i * 0.2,
                  delay: i * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.g>
        )}

        {/* Speech bubble */}
        {animated && (
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 2 }}
          >
            <ellipse cx="160" cy="40" rx="30" ry="15" fill="white" stroke="#333" strokeWidth="1" />
            <path d="M145 50 L140 60 L155 55 Z" fill="white" stroke="#333" strokeWidth="1" />
            
            <text x="160" y="37" textAnchor="middle" fontSize="8" fill="#333" fontWeight="bold">
              Jai Hind!
            </text>
            <text x="160" y="47" textAnchor="middle" fontSize="6" fill="#666">
              🇮🇳
            </text>
          </motion.g>
        )}
      </svg>

      {/* Glowing effect */}
      {animated && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-orange-200 via-white to-green-200 rounded-full opacity-20 blur-xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
    </div>
  );
}