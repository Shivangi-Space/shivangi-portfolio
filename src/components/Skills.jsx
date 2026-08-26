import React from "react";
import { motion } from "framer-motion";
import { SKILLS } from "../constants";
import { Smartphone, Code2, Database, GitBranch, Layers, ShieldCheck, Sparkles } from 'lucide-react';

const Skills = () => {
    const iconMap = {
        "Languages": <Code2 className="text-emerald-400" size={22} />,
        "Mobile Development": <Smartphone className="text-blue-400" size={22} />,
        "Architecture & State": <Layers className="text-indigo-400" size={22} />,
        "Version Control, Testing & CI/CD": <GitBranch className="text-orange-400" size={22} />,
        "REST APIs, Storage & Real-Time": <Database className="text-purple-400" size={22} />,
        "Security & Performance": <ShieldCheck className="text-cyan-400" size={22} />,
        "Design, DB & AI": <Sparkles className="text-pink-400" size={22} />
    };

    return (
        <section className="py-24 bg-slate-950 px-6 relative" id="skills">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <p className="text-blue-400 font-semibold tracking-wider uppercase text-sm mb-2">Technical Proficiency</p>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white">
                        Skills & <span className="text-blue-500">Expertise</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SKILLS.map((skillGroup, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className="p-7 rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 relative group overflow-hidden flex flex-col justify-between"
                        >
                            {/* Subtle Glow Background */}
                            <div className="absolute -right-6 -top-6 w-28 h-28 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors" />

                            <div>
                                <div className="flex items-center gap-3.5 mb-5">
                                    <div className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700/50 group-hover:scale-105 transition-transform">
                                        {iconMap[skillGroup.category] || <Code2 className="text-blue-400" size={22} />}
                                    </div>
                                    <h3 className="text-lg font-bold text-white leading-snug">{skillGroup.category}</h3>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {skillGroup.items.map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-3 py-1.5 bg-slate-800/60 hover:bg-blue-500/10 hover:text-blue-300 text-slate-300 text-xs sm:text-sm font-medium rounded-xl border border-slate-700/60 transition-all cursor-default"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;