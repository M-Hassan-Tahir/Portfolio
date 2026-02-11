"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/utils/motion';
import { InView } from 'react-intersection-observer';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React", image: "react" },
        { name: "Next.js", image: "nextjs" },
        { name: "TypeScript", image: "ts" },
        { name: "Tailwind CSS", image: "tailwind" },
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", image: "nodejs" },
        { name: "Python", image: "py" },
        { name: "PostgreSQL", image: "postgres" },
        { name: "MongoDB", image: "mongodb" },
      ]
    },
    {
      title: "Game Dev & 3D",
      skills: [
        { name: "Unreal Engine", image: "unreal" },
        { name: "Blender", image: "blender" },
        { name: "AutoCAD", image: "autocad" },
        { name: "Unity", image: "unity" },
      ]
    },
    {
      title: "Machine Learning",
      skills: [
        { name: "TensorFlow", image: "tensorflow" },
        { name: "PyTorch", image: "pytorch" },
        { name: "Scikit-Learn", image: "sklearn" },
        { name: "OpenCV", image: "opencv" },
      ]
    },
    {
      title: "Tools & Technologies",
      skills: [
        { name: "Git", image: "git" },
        { name: "Docker", image: "docker" },
        { name: "AWS", image: "aws" },
        { name: "Figma", image: "figma" },
      ]
    }
  ];

  return (
    <section id="skills" className="section-padding">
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
            My <span className="gradient-text">Skills</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl text-gray-300 max-w-2xl mx-auto"
          >
            Technologies and tools I use to bring ideas to life
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="glass-card p-6 flex flex-col items-center"
            >
              <h3 className="text-xl font-bold mb-6 text-center gradient-text">
                {category.title}
              </h3>

              <div className="flex flex-wrap justify-center gap-4">
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative group"
                  >
                    <img
                      src={`https://skillicons.dev/icons?i=${skill.image}`}
                      alt={skill.name}
                      className="w-12 h-12 md:w-14 md:h-14 cursor-pointer"
                    />
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-white text-xs py-1 px-2 rounded whitespace-nowrap z-10">
                      {skill.name}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="hidden md:block w-full h-full absolute top-24">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
            src="/cards-video.webm"
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;