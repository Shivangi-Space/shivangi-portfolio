import React from "react";
import { motion } from "framer-motion";
import { EXPERIENCE } from "../constants";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

const Experience = () => {
    return (
        <section className="py-24 bg-slate-900/30 px-6 relative" id="experience">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center mb-16">
                    <p className="text-blue-400 font-semibold tracking-wider uppercase text-sm mb-2">Career Journey</p>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white flex items-center justify-center gap-3">
                        <Briefcase className="text-blue-500" /> Work Experience
                    </h2>
                </div>

                <div className="space-y-12 relative before:absolute before:inset-0 before:left-3 md:before:left-4 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-500 before:via-indigo-500/50 before:to-transparent">
                    {EXPERIENCE.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative pl-10 md:pl-12"
                        >
                            {/* Glowing Timeline Marker */}
                            <div className="absolute left-1.5 md:left-2.5 top-1.5 w-3.5 h-3.5 -translate-x-1/2 rounded-full bg-blue-500 ring-4 ring-slate-950 shadow-[0_0_12px_#3b82f6]" />

                            <div className="p-6 md:p-8 rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-slate-700/80 transition-all">
                                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2">
                                    <div>
                                        <h3 className="text-xl md:text-2xl font-bold text-white leading-snug">
                                            {exp.role}
                                        </h3>
                                        <p className="text-blue-400 font-medium text-base mt-0.5">
                                            {exp.company}
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm text-slate-400 shrink-0">
                                        <span className="inline-flex items-center gap-1.5 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700/60">
                                            <Calendar size={14} className="text-blue-400" />
                                            {exp.period}
                                        </span>
                                    </div>
                                </div>

                                <ul className="space-y-3 mt-5">
                                    {exp.description.map((point, i) => (
                                        <li key={i} className="text-slate-300 text-sm md:text-base flex items-start gap-3 leading-relaxed">
                                            <span className="text-blue-400 mt-1 shrink-0">
                                                <CheckCircle2 size={16} />
                                            </span>
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;