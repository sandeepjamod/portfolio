import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">About <span className="text-gradient">Me</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-1/2"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-400 to-purple-400 rounded-2xl transform rotate-3 scale-105 opacity-20 blur-lg"></div>
              <div className="glass-card rounded-2xl p-8 relative z-10 border border-slate-100/50">
                <h3 className="text-2xl font-bold text-slate-800 mb-4">Background</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  I am currently pursuing my <span className="font-semibold text-primary-600">MCA with a specialization in AI & ML</span> at SVVV Indore, currently in my 1st year, 2nd semester.
                </p>
                <p className="text-slate-600 leading-relaxed mb-6">
                  My journey in tech is driven by a deep passion for Artificial Intelligence, data-driven insights, and creating seamless frontend experiences. I thrive on solving complex problems and translating data into actionable solutions.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium border border-primary-100">AI Enthusiast</span>
                  <span className="px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-medium border border-purple-100">Problem Solver</span>
                  <span className="px-4 py-2 bg-accent-50 text-accent-700 rounded-full text-sm font-medium border border-accent-100">Continuous Learner</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {[
              { title: "Data Analysis", desc: "Extracting insights from complex datasets using Python, Pandas, and NumPy.", color: "from-blue-400 to-blue-600" },
              { title: "Frontend Dev", desc: "Building responsive, interactive UIs with modern web technologies.", color: "from-purple-400 to-purple-600" },
              { title: "Python Dev", desc: "Developing scripts, automation tools, and backend logic.", color: "from-green-400 to-teal-500" },
              { title: "AI & ML", desc: "Exploring machine learning algorithms and AI applications.", color: "from-rose-400 to-orange-500" }
            ].map((item, index) => (
              <div key={index} className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-slate-100 group">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color} mb-4 flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform`}>
                  {item.title.charAt(0)}
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
