import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2">Sandeep <span className="text-primary-500">Jamod</span></h3>
            <p className="text-slate-400 max-w-sm">
              Data Analyst | Frontend Developer | AI Enthusiast
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all duration-300">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all duration-300">
              <FaLinkedin size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all duration-300">
              <FaTwitter size={20} />
            </a>
          </div>
          
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Sandeep Jamod. All rights reserved.
          </p>
          
          <div className="flex gap-6 text-sm">
            <Link to="home" smooth={true} duration={500} className="hover:text-primary-500 cursor-pointer transition-colors">Home</Link>
            <Link to="about" smooth={true} duration={500} className="hover:text-primary-500 cursor-pointer transition-colors">About</Link>
            <Link to="projects" smooth={true} duration={500} className="hover:text-primary-500 cursor-pointer transition-colors">Projects</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
