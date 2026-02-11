"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/utils/motion';
import { InView } from 'react-intersection-observer';
import Image from 'next/image';
import { FaExternalLinkAlt, FaGithub, FaLinkedin } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "RPG Styled 3D Game",
      description: "An RPG-styled 3D game developed in Unreal Engine using C++ and Blueprints. Features include custom game mechanics, character interactions, and 3D assets integrated from Mixamo.",
      image: "/project-1.png",
      technologies: ["Unreal Engine", "C++", "Blueprints", "Mixamo"],
      live: "https://lnkd.in/dgThXdVj", // Itch.io
      linkedin: "https://www.linkedin.com/posts/muhammad-hassan-tahir-5a60b8241_unrealengine-rpg-gamedevelopment-activity-7327851000441012224-KkmY"
    },
    {
      title: "Custom Gameboy 3D Model",
      description: "A custom 3D model of a Gameboy designed in AutoCAD 2025, featuring an Arduino integration for a functional custom gaming console.",
      image: "/project-2.png",
      technologies: ["AutoCAD 2025", "Arduino", "3D Modeling"],
      linkedin: "https://www.linkedin.com/posts/muhammad-hassan-tahir-5a60b8241_autocad-3ddesign-freelance-activity-7372731742769741824-Rs8H"
    },
    {
      title: "3D Jet Model",
      description: "A detailed 3D model of a jet aircraft designed and rendered using AutoCAD 2025, showcasing precision modeling techniques.",
      image: "/project-3.png",
      technologies: ["AutoCAD 2025", "3D Modeling", "Rendering"],
      linkedin: "https://www.linkedin.com/posts/muhammad-hassan-tahir-5a60b8241_this-project-is-about-a-3d-model-of-a-fighter-activity-7277405022127030272-Y52h"
    },
    {
      title: "Full Stack MERN Book Management",
      description: "A comprehensive full-stack Book Management application built with the MERN stack (MongoDB, Express.js, React, Node.js), demonstrating complete backend and frontend integration.",
      image: "/project-4.png",
      technologies: ["MongoDB", "Express", "React", "Node.js"],
      linkedin: "https://www.linkedin.com/posts/muhammad-hammad-butt-a3b560313_webdevelopment-mernstack-fullstackdevelopment-activity-7289714537849606144-wXoh"
    }
  ];

  return (
    <section id="projects" className="section-padding bg-secondary/30">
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
            My <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl text-gray-300 max-w-2xl mx-auto"
          >
            A showcase of my recent work and creative solutions
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <InView key={index} triggerOnce>
              {({ inView, ref }) => (
                <motion.div
                  ref={ref}
                  variants={fadeInUp}
                  animate={inView ? "animate" : "initial"}
                  className="glass-card overflow-hidden hover-lift group"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                      {/* GitHub Link - Hidden as per request */}
                      {/* {project.github && (
                        <a
                          href={project.github}
                          className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="View Code"
                        >
                          <FaGithub className="text-white text-xl" />
                        </a>
                      )} */}

                      {project.live && (
                        <a
                          href={project.live}
                          className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="View Live Demo"
                        >
                          <FaExternalLinkAlt className="text-white text-xl" />
                        </a>
                      )}

                      {project.linkedin && (
                        <a
                          href={project.linkedin}
                          className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="View on LinkedIn"
                        >
                          <FaLinkedin className="text-white text-xl" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-gray-300 mb-4 text-sm">{project.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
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

export default Projects;