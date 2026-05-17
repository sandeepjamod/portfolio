import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">My <span className="text-gradient">Education</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative pl-8 md:pl-0"
          >
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-purple-500 transform -translate-x-1/2 opacity-30"></div>
            
            <div className="md:w-1/2 md:pr-12 md:ml-auto relative">
              {/* Timeline dot */}
              <div className="absolute left-[-41px] md:left-[-11px] top-6 w-6 h-6 rounded-full bg-white border-4 border-primary-500 z-10 shadow-lg hidden md:block"></div>
              
              <div className="glass-card rounded-2xl p-8 border-l-4 border-primary-500 md:border-l-0 md:border-r-4 hover:-translate-y-2 transition-transform duration-300">
                <div className="flex items-center gap-3 mb-2 text-primary-600">
                  <GraduationCap size={24} />
                  <h3 className="text-2xl font-bold text-slate-800">MCA (AI & ML)</h3>
                </div>
                
                <h4 className="text-xl font-semibold text-slate-700 mb-4">SVVV Indore</h4>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-slate-600">
                    <Calendar size={18} className="text-primary-500" />
                    <span>Currently in 1st Year, 2nd Semester</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <MapPin size={18} className="text-purple-500" />
                    <span>Indore, Madhya Pradesh</span>
                  </div>
                </div>
                
                <p className="mt-6 text-slate-600 leading-relaxed">
                  Focusing on advanced algorithms, machine learning models, data analytics, and modern software engineering practices to solve complex real-world problems.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
