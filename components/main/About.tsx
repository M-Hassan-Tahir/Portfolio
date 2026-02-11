"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { fadeInLeft, fadeInRight, fadeInUp } from '@/utils/motion';
import { InView } from 'react-intersection-observer';

const About = () => {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="container-max relative z-10">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <InView triggerOnce>
            {({ inView, ref }) => (
              <motion.div
                ref={ref}
                variants={fadeInLeft}
                animate={inView ? "animate" : "initial"}
                className="space-y-6"
              >
                <h2 className="text-4xl md:text-5xl font-bold">
                  About <span className="gradient-text">Me</span>
                </h2>
                <div className="space-y-4 text-gray-300">
                  <p>
                    I'm a passionate developer with a love for creating beautiful,
                    functional, and user-centered digital experiences. With expertise
                    in modern web technologies, I bring ideas to life through code.
                  </p>
                  <p>
                    My journey in tech started with curiosity and has evolved into
                    a career dedicated to solving complex problems and building
                    innovative solutions that make a difference.
                  </p>
                  <p>
                    When I'm not coding, you can find me exploring new technologies,
                    contributing to open-source projects, or sharing knowledge with
                    the developer community.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="glass-card px-4 py-2">
                    <span className="text-accent font-medium">5+ Years</span>
                    <p className="text-sm text-gray-400">Experience</p>
                  </div>
                  <div className="glass-card px-4 py-2">
                    <span className="text-accent font-medium">10+</span>
                    <p className="text-sm text-gray-400">Projects</p>
                  </div>
                  <div className="glass-card px-4 py-2">
                    <span className="text-accent font-medium">10+</span>
                    <p className="text-sm text-gray-400">Technologies</p>
                  </div>
                </div>
              </motion.div>
            )}
          </InView>

          <InView triggerOnce>
            {({ inView, ref }) => (
              <motion.div
                ref={ref}
                variants={fadeInRight}
                animate={inView ? "animate" : "initial"}
                className="flex justify-center"
              >
                <div className="relative">
                  <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-accent/20 hover-lift">
                    <img
                      src="/profile-photo.jpg"
                      alt="Profile Photo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent rounded-full flex items-center justify-center">
                    <span className="text-2xl">👋</span>
                  </div>
                </div>
              </motion.div>
            )}
          </InView>
        </motion.div>
      </div>

      {/* Background Encryption Animation */}
      <div className="absolute inset-0 w-full h-full z-[-1] opacity-30 overflow-hidden pointer-events-none">
        <video
          loop
          muted
          autoPlay
          playsInline
          className="w-full h-full object-cover"
          src="/encryption.webm"
        />
      </div>
    </section>
  );
};

export default About;