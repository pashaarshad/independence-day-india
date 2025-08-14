'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { Play, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface IndianFlagProps {
  className?: string;
  onCelebrate?: () => void;
}

export default function IndianFlag({ className = '', onCelebrate }: IndianFlagProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const flagRef = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(flagRef, { once: true });

  useEffect(() => {
    if (isInView) {
      controls.start({
        y: 0,
        opacity: 1,
        transition: { duration: 1.5, ease: "easeOut" }
      });
    }
  }, [isInView, controls]);

  const handleCelebrate = () => {
    if (audioRef.current) {
      if (!isPlaying) {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
    setShowConfetti(true);
    onCelebrate?.();
    
    // Hide confetti after animation
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleAudioEnd = () => {
    setIsPlaying(false);
  };

  // Ashoka Chakra spokes coordinates
  const spokeCount = 24;
  const spokeAngles = Array.from({ length: spokeCount }, (_, i) => (i * 360) / spokeCount);

  return (
    <div className={`relative w-full h-full flex flex-col items-center justify-center ${className}`}>
      {/* Audio Element */}
      <audio
        ref={audioRef}
        onEnded={handleAudioEnd}
        muted={isMuted}
      >
        <source src="/music.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 50 }, (_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                backgroundColor: i % 3 === 0 ? '#FF9933' : i % 3 === 1 ? '#FFFFFF' : '#138808',
                left: `${Math.random() * 100}%`,
                top: '-10px',
              }}
              initial={{ y: -10, opacity: 1, rotate: 0 }}
              animate={{
                y: window.innerHeight + 10,
                opacity: 0,
                rotate: 360,
                x: [0, Math.random() * 200 - 100],
              }}
              transition={{
                duration: 3,
                delay: Math.random() * 0.5,
                ease: "easeOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Main Flag Container */}
      <motion.div
        ref={flagRef}
        initial={{ y: 50, opacity: 0 }}
        animate={controls}
        className="relative"
      >
        {/* Flag Wave Animation Container */}
        <motion.div
          animate={{
            rotateY: [0, 5, 0, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative perspective-1000"
        >
          {/* Flag SVG */}
          <svg
            width="400"
            height="267"
            viewBox="0 0 400 267"
            className="drop-shadow-2xl"
          >
            {/* Flag Background with Wave Effect */}
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
                <stop offset="50%" stopColor="rgba(255,255,255,1)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.9)" />
              </linearGradient>
              
              {/* Wave Animation Path */}
              <path id="wavePath" d="M0,0 Q100,10 200,0 T400,0 L400,89 Q300,99 200,89 T0,89 Z">
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values="0,0; 10,0; 0,0; -10,0; 0,0"
                  dur="3s"
                  repeatCount="indefinite"
                />
              </path>
            </defs>

            {/* Saffron Section */}
            <motion.path
              d="M0,0 Q100,10 200,0 T400,0 L400,89 Q300,99 200,89 T0,89 Z"
              fill="#FF9933"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.5 }}
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0; 5,2; 0,0; -5,-2; 0,0"
                dur="4s"
                repeatCount="indefinite"
              />
            </motion.path>

            {/* White Section */}
            <motion.path
              d="M0,89 Q100,99 200,89 T400,89 L400,178 Q300,188 200,178 T0,178 Z"
              fill="#FFFFFF"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.7 }}
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0; 3,1; 0,0; -3,-1; 0,0"
                dur="4s"
                repeatCount="indefinite"
              />
            </motion.path>

            {/* Green Section */}
            <motion.path
              d="M0,178 Q100,188 200,178 T400,178 L400,267 Q300,277 200,267 T0,267 Z"
              fill="#138808"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.9 }}
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0; 5,2; 0,0; -5,-2; 0,0"
                dur="4s"
                repeatCount="indefinite"
              />
            </motion.path>

            {/* Ashoka Chakra */}
            <g transform="translate(200, 133.5)">
              {/* Outer Circle */}
              <motion.circle
                cx="0"
                cy="0"
                r="35"
                fill="none"
                stroke="#000080"
                strokeWidth="2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1, delay: 1.5 }}
              />
              
              {/* Inner Circle */}
              <motion.circle
                cx="0"
                cy="0"
                r="4"
                fill="#000080"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 2 }}
              />

              {/* Rotating Spokes */}
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                {spokeAngles.map((angle, index) => (
                  <motion.line
                    key={index}
                    x1="0"
                    y1="0"
                    x2={30 * Math.cos((angle * Math.PI) / 180)}
                    y2={30 * Math.sin((angle * Math.PI) / 180)}
                    stroke="#000080"
                    strokeWidth="1.5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 1.8 + index * 0.03 }}
                  />
                ))}
              </motion.g>
            </g>

            {/* Flag Border */}
            <motion.rect
              x="1"
              y="1"
              width="398"
              height="265"
              fill="none"
              stroke="#333"
              strokeWidth="2"
              rx="4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, delay: 0.5 }}
            />
          </svg>
        </motion.div>

        {/* Glowing Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-orange-400 via-white to-green-400 rounded-lg opacity-20 blur-xl"
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Header Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.5 }}
        className="text-center mt-8 mb-6"
      >
        <motion.h1
          className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-500 via-white to-green-500 bg-clip-text text-transparent mb-2"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            backgroundSize: '200% 200%',
          }}
        >
          Happy 78th Independence Day
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl text-gray-700 font-semibold"
          animate={{
            textShadow: ['0 0 5px rgba(255,153,51,0.5)', '0 0 20px rgba(255,153,51,0.8)', '0 0 5px rgba(255,153,51,0.5)'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          Proud to be an Indian 🇮🇳
        </motion.p>
      </motion.div>

      {/* Control Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 3 }}
        className="flex gap-4 items-center"
      >
        {/* Celebrate Button */}
        <motion.button
          onClick={handleCelebrate}
          className="relative px-8 py-4 bg-gradient-to-r from-orange-500 to-green-500 text-white font-bold rounded-full shadow-lg overflow-hidden group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-orange-600 to-green-600"
            initial={{ x: '-100%' }}
            whileHover={{ x: '0%' }}
            transition={{ duration: 0.3 }}
          />
          <span className="relative flex items-center gap-2">
            {isPlaying ? <Sparkles className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            {isPlaying ? 'Celebrating!' : 'Click to Celebrate'}
          </span>
        </motion.button>

        {/* Mute Button */}
        <motion.button
          onClick={toggleMute}
          className="p-3 bg-white border-2 border-gray-300 rounded-full shadow-md hover:shadow-lg"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </motion.button>
      </motion.div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 6 }, (_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-orange-400"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 3) * 20}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}