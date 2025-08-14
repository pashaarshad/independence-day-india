'use client';

import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Calendar, Star, Award, Rocket } from 'lucide-react';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    year: "1947",
    title: "Independence Day",
    description: "India gained independence from British rule on August 15, 1947. Pandit Jawaharlal Nehru became the first Prime Minister.",
    icon: <Star className="w-6 h-6" />,
    color: "from-orange-500 to-orange-600"
  },
  {
    year: "1950",
    title: "Republic Day",
    description: "India adopted its Constitution and became a Republic on January 26, 1950. Dr. Rajendra Prasad became the first President.",
    icon: <Award className="w-6 h-6" />,
    color: "from-green-500 to-green-600"
  },
  {
    year: "1975",
    title: "Aryabhatta Satellite",
    description: "India launched its first satellite Aryabhatta, marking the beginning of the space age for India.",
    icon: <Rocket className="w-6 h-6" />,
    color: "from-blue-500 to-blue-600"
  },
  {
    year: "1991",
    title: "Economic Liberalization",
    description: "India opened its economy to the world, leading to rapid economic growth and technological advancement.",
    icon: <Calendar className="w-6 h-6" />,
    color: "from-purple-500 to-purple-600"
  },
  {
    year: "2008",
    title: "Chandrayaan-1",
    description: "India's first lunar mission was launched, confirming the presence of water on the Moon.",
    icon: <Rocket className="w-6 h-6" />,
    color: "from-indigo-500 to-indigo-600"
  },
  {
    year: "2014",
    title: "Mars Orbiter Mission",
    description: "India became the first country to reach Mars in its first attempt, at the lowest cost ever.",
    icon: <Star className="w-6 h-6" />,
    color: "from-red-500 to-red-600"
  },
  {
    year: "2016",
    title: "Digital India",
    description: "Launch of Digital India initiative to transform India into a digitally empowered society.",
    icon: <Award className="w-6 h-6" />,
    color: "from-teal-500 to-teal-600"
  },
  {
    year: "2023",
    title: "Chandrayaan-3",
    description: "India successfully landed on the Moon's south pole, becoming the 4th country to land on the Moon.",
    icon: <Rocket className="w-6 h-6" />,
    color: "from-yellow-500 to-yellow-600"
  }
];

export default function TimelineSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <section ref={containerRef} className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 opacity-5"
      >
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23FF9933' fill-opacity='0.1'%3E%3Cpath d='M50 50m-25 0a25 25 0 1 1 50 0a25 25 0 1 1 -50 0'/%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </motion.div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              background: 'linear-gradient(90deg, #FF9933, #FFFFFF, #138808, #FF9933)',
              backgroundSize: '300% 300%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            78 Years of Progress
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            From independence to space missions, witness India's incredible journey of growth, innovation, and achievements
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-500 via-white to-green-500" />
          
          {/* Timeline Events */}
          <div className="space-y-12">
            {timelineEvents.map((event, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <TimelineCard
                  key={event.year}
                  event={event}
                  index={index}
                  isEven={isEven}
                />
              );
            })}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            { number: "78", label: "Years of Independence", color: "text-orange-600" },
            { number: "28", label: "States & UTs", color: "text-green-600" },
            { number: "22", label: "Official Languages", color: "text-blue-600" },
            { number: "1.4B+", label: "Population", color: "text-purple-600" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-6 bg-white rounded-xl shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <motion.div
                className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2`}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function TimelineCard({ event, index, isEven }: { event: TimelineEvent; index: number; isEven: boolean }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={cardRef}
      className={`relative flex items-center ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      } flex-col md:flex-row`}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
    >
      {/* Card Content */}
      <div className={`w-full md:w-5/12 ${isEven ? 'md:pr-8' : 'md:pl-8'} ml-12 md:ml-0`}>
        <motion.div
          className="bg-white rounded-xl shadow-lg p-6 relative overflow-hidden group"
          whileHover={{ scale: 1.02, rotateY: isEven ? 2 : -2 }}
          transition={{ duration: 0.3 }}
        >
          {/* Background Gradient */}
          <motion.div
            className={`absolute inset-0 bg-gradient-to-br ${event.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
          />
          
          {/* Year Badge */}
          <motion.div
            className={`inline-block px-4 py-2 rounded-full text-white font-bold mb-4 bg-gradient-to-r ${event.color} shadow-lg`}
            whileHover={{ scale: 1.1 }}
          >
            {event.year}
          </motion.div>
          
          {/* Icon */}
          <motion.div
            className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r ${event.color} text-white mb-4 shadow-lg`}
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            {event.icon}
          </motion.div>
          
          {/* Content */}
          <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
          <p className="text-gray-600 leading-relaxed">{event.description}</p>
          
          {/* Decorative Elements */}
          <div className="absolute top-2 right-2 w-20 h-20 bg-gradient-to-br from-orange-100 to-green-100 rounded-full opacity-20" />
          <div className="absolute bottom-2 left-2 w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-20" />
        </motion.div>
      </div>

      {/* Timeline Dot */}
      <motion.div
        className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 rounded-full bg-white border-4 shadow-lg z-10"
        style={{
          borderColor: `var(--${event.color.split(' ')[1].split('-')[1]}-500)`,
        }}
        animate={isInView ? {
          scale: [1, 1.2, 1],
          borderColor: ['#3B82F6', '#EF4444', '#10B981', '#3B82F6'],
        } : {}}
        transition={{
          scale: { duration: 1, repeat: Infinity, delay: index * 0.2 },
          borderColor: { duration: 2, repeat: Infinity, delay: index * 0.2 }
        }}
      >
        <motion.div
          className={`w-full h-full rounded-full bg-gradient-to-r ${event.color}`}
          animate={isInView ? { scale: [0.5, 1, 0.5] } : {}}
          transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
        />
      </motion.div>

      {/* Connecting Line Animation */}
      <motion.div
        className={`hidden md:block absolute top-1/2 ${
          isEven ? 'left-1/2 ml-3' : 'right-1/2 mr-3'
        } w-8 h-px bg-gradient-to-r ${event.color}`}
        initial={{ width: 0 }}
        animate={isInView ? { width: 32 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
      />
    </motion.div>
  );
}
