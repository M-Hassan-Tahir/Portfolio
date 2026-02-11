"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/utils/motion';
import { BsArrowDown } from 'react-icons/bs';

const Hero = () => {
  return (
    <div className="relative h-full w-full" id="home">
      <video
        autoPlay
        muted
        loop
        className="rotate-100 absolute md:top-[-240px] lg:top-[-335px] top-[-400px] left-0 z-[1] w-full h-full object-cover opacity-50 mix-blend-screen"
      >
        <source src="/blackhole.webm" type="video/webm" />
      </video>
      <section className="min-h-screen flex items-center justify-center section-padding relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="text-center max-w-4xl"
        >
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
              Welcome to my portfolio
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Hi, I'm{' '}
            <span className="gradient-text">
              Muhammad Hassan Tahir
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto"
          >
            A passionate developer creating amazing digital experiences
            with modern technologies and creative solutions.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent-light transition-colors cursor-pointer"
            >
              View My Work
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 border border-white/20 text-white rounded-lg font-medium hover:bg-white/10 transition-colors cursor-pointer"
            >
              Get In Touch
            </motion.a>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="flex justify-center"
          >
            <motion.a
              href="#about"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="cursor-pointer"
            >
              <BsArrowDown size={24} className="text-accent" />
            </motion.a>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Hero;