"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, fadeInLeft, fadeInRight } from '@/utils/motion';
import { InView } from 'react-intersection-observer';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '';
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '';
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '';

    emailjs.sendForm(serviceId, templateId, e.currentTarget as HTMLFormElement, publicKey)
      .then((result) => {
        console.log('Email successfully sent!', result.text);
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      }, (error) => {
        console.error('Email failed to send:', error.text);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: "Email",
      value: "hassantahirpk123@gmail.com",
      href: "mailto:hassantahirpk123@gmail.com"
    },
    {
      icon: FaPhone,
      label: "Phone",
      value: "+92 318 6735007",
      href: "tel:+923186735007"
    },
    {
      icon: FaMapMarkerAlt,
      label: "Location",
      value: "Islamabad, Pakistan",
      href: "#"
    }
  ];

  const socialLinks = [
    { icon: FaLinkedin, href: "https://www.linkedin.com/in/muhammad-hassan-tahir-5a60b8241/", label: "LinkedIn" },
    { icon: FaGithub, href: "https://github.com/M-Hassan-Tahir", label: "GitHub" },
    { icon: FaInstagram, href: "https://www.instagram.com/has9an__/", label: "Instagram" }
  ];

  return (
    <section id="contact" className="section-padding relative z-10">
      <div className="container-max relative z-20">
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
            Get In <span className="gradient-text">Touch</span>
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-xl text-gray-300 max-w-2xl mx-auto"
          >
            I'm always open to discussing new opportunities and interesting projects.
            Let's connect!
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <InView triggerOnce>
            {({ inView, ref }) => (
              <motion.div
                ref={ref}
                variants={fadeInLeft}
                animate={inView ? "animate" : "initial"}
                className="space-y-8"
              >
                <div>
                  <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>
                  <p className="text-gray-300 mb-8">
                    I'm currently available for freelance work and full-time opportunities.
                    If you have a project in mind or just want to chat, feel free to reach out!
                  </p>
                </div>

                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.href}
                      className="flex items-center gap-4 p-4 glass-card hover-lift transition-colors"
                    >
                      <div className="p-3 bg-accent/10 rounded-lg">
                        <info.icon className="text-accent text-xl" />
                      </div>
                      <div>
                        <p className="font-medium">{info.label}</p>
                        <p className="text-gray-300 text-sm">{info.value}</p>
                      </div>
                    </a>
                  ))}
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-4">Follow Me</h4>
                  <div className="flex gap-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 glass-card hover-lift transition-colors"
                        aria-label={social.label}
                      >
                        <social.icon className="text-xl text-accent" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </InView>

          {/* Contact Form */}
          <InView triggerOnce>
            {({ inView, ref }) => (
              <motion.div
                ref={ref}
                variants={fadeInRight}
                animate={inView ? "animate" : "initial"}
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-secondary border border-white/10 rounded-lg focus:outline-none focus:border-accent transition-colors"
                      placeholder="Your Name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-secondary border border-white/10 rounded-lg focus:outline-none focus:border-accent transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-secondary border border-white/10 rounded-lg focus:outline-none focus:border-accent transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === 'loading'}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-3 text-white rounded-lg font-medium transition-colors ${status === 'loading' ? 'bg-gray-500 cursor-not-allowed' : 'bg-accent hover:bg-accent-light'
                      }`}
                  >
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                  </motion.button>

                  {status === 'success' && (
                    <p className="text-green-500 text-sm text-center mt-2">Message sent successfully!</p>
                  )}
                  {status === 'error' && (
                    <p className="text-red-500 text-sm text-center mt-2">Failed to send message. Please try again.</p>
                  )}
                </form>
              </motion.div>
            )}
          </InView>
        </div>
      </div>
    </section>
  );
};

export default Contact;