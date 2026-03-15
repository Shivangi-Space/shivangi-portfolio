import React from "react";
import { motion } from "framer-motion";
import { SKILLS } from "../constants";
import { Smartphone, Code2, Database, Terminal, Palette } from 'lucide-react';

const Skills = () => {

    const iconMap = {
        "Mobile": <Smartphone className="text-blue-500" size={20} />,
        "Languages": <Code2 className="text-emerald-500" size={20} />,
        "State & Backend": <Database className="text-purple-500" size={20} />,
        "Design Tools": <Palette className="text-pink-500" size={20} />,
        "Tools & Dev": <Terminal className="text-orange-500" size={20} />
    };

return (
    <section className="py-20 bg-slate-950 px-6">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
          My <span className="text-blue-500">Tech Stack</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILLS.map((skillGroup, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 relative group overflow-hidden"
            >
              {/* Subtle Glow Background */}
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-slate-800 rounded-2xl text-blue-500 group-hover:scale-110 transition-transform">
                  {iconMap[skillGroup.category]}
                </div>
                <h3 className="text-xl font-bold text-white">{skillGroup.category}</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-slate-800/50 hover:bg-blue-500/10 hover:text-blue-400 text-slate-300 text-sm rounded-xl border border-slate-700/50 transition-all cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;