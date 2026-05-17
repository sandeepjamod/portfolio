import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ArrowRight, Download, Mail } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-1/3 w-72 h-72 bg-accent-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.p variants={itemVariants} className="text-primary-600 font-semibold mb-4 tracking-wide uppercase">
            Welcome to my portfolio
          </motion.p>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-6 text-slate-800 leading-tight">
            Hi, I'm <span className="text-gradient whitespace-nowrap">Sandeep Jamod</span>
          </motion.h1>
          
          <motion.div variants={itemVariants} className="text-2xl md:text-3xl font-medium text-slate-600 mb-8 h-12">
            <span className="inline-block relative">
              <span className="absolute inset-0 bg-gradient-to-r from-primary-600 to-purple-600 opacity-20 blur-lg"></span>
              <span className="relative font-bold text-slate-700">
                Data Analyst | Frontend Developer | Python Developer
              </span>
            </span>
          </motion.div>
          
          <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-10 max-w-2xl leading-relaxed">
            I am an MCA (AI & ML) student passionate about creating data-driven solutions and modern, interactive web experiences. Let's build the future together.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <Link to="projects" smooth={true} duration={500} offset={-70} className="flex items-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-full font-medium hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer">
              View Projects
              <ArrowRight size={20} />
            </Link>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white text-slate-800 border border-slate-200 px-8 py-4 rounded-full font-medium hover:bg-slate-50 hover:border-slate-300 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
              <Download size={20} />
              Resume
            </a>
            <Link to="contact" smooth={true} duration={500} offset={-70} className="flex items-center gap-2 bg-slate-100 text-slate-800 px-8 py-4 rounded-full font-medium hover:bg-slate-200 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 md:hidden lg:flex cursor-pointer">
              <Mail size={20} />
              Contact Me
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
