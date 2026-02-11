"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/utils/motion';
import { InView } from 'react-intersection-observer';
import { FaGraduationCap, FaCalendarAlt } from 'react-icons/fa';

const Education = () => {
  const educationData = [
    {
      year: "2024 - 2028",
      degree: "Electrical Engineering",
      institution: "NUST, Islamabad",
      location: "Islamabad, Pakistan",
      description: "Pursuing a Bachelor of Science in Electrical Engineering. Focus on circuit design, embedded systems, and power electronics.",
      achievements: ["Active IEEE Member", "Merit Scholar"]
    },
    {
      year: "2022 - 2024",
      degree: "FSc Pre-Engineering",
      institution: "PGC Sadiqabad",
      location: "Sadiqabad, Pakistan",
      description: "Completed Faculty of Science (FSc) with a strong foundation in physics, mathematics, and chemistry.",
      achievements: ["Academic Excellence", "Science Project Lead"]
    },
    {
      year: "2010 - 2022",
      degree: "Matriculation / Early Education",
      institution: "FFC Model School",
      location: "Sadiqabad, Pakistan",
      description: "Completed secondary education with a focus on science subjects. Developed strong analytical and problem-solving skills.",
      achievements: ["High Academic Standing", "Extracurricular Activities"]
    }
  ];

  return (
    <section id="education" className="section-padding bg-secondary/30 relative z-10">
      <div className="container-max">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            My <span className="gradient-text">Education</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl text-gray-300 max-w-2xl mx-auto"
          >
            My academic journey and continuous learning path
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent to-accent-light transform md:-translate-x-0.5"></div>

          {educationData.map((edu, index) => (
            <InView key={index} triggerOnce>
              {({ inView, ref }) => (
                <motion.div
                  ref={ref}
                  variants={fadeInUp}
                  animate={inView ? "animate" : "initial"}
                  className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-accent rounded-full transform md:-translate-x-2 z-10">
                    <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-25"></div>
                  </div>

                  {/* Content */}
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                    }`}>
                    <div className="glass-card p-6 hover-lift">
                      <div className="flex items-center gap-3 mb-3">
                        <FaGraduationCap className="text-accent text-xl" />
                        <div className="flex items-center gap-2 text-accent font-medium">
                          <FaCalendarAlt />
                          <span>{edu.year}</span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold mb-2">{edu.degree}</h3>
                      <h4 className="text-accent font-medium mb-2">{edu.institution}</h4>
                      <p className="text-gray-400 text-sm mb-3">{edu.location}</p>
                      <p className="text-gray-300 mb-4">{edu.description}</p>

                      <div className="flex flex-wrap gap-2">
                        {edu.achievements.map((achievement, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </InView>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Education;