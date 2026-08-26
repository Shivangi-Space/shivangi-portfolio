import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, CheckCircle, Sparkles } from "lucide-react";
import { EDUCATION, CERTIFICATIONS } from "../constants";

const Education = () => {
    return (
        <section className="py-24 bg-slate-900/40 px-6 relative" id="education">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <p className="text-blue-400 font-semibold tracking-wider uppercase text-sm mb-2">Academic & Credentials</p>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white">
                        Education & <span className="text-blue-500">Certifications</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    
                    {/* Education Column */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-2xl border border-blue-500/20">
                                <GraduationCap size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Education</h3>
                        </div>

                        <div className="space-y-6">
                            {EDUCATION.map((edu, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all relative overflow-hidden"
                                >
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-1">
                                        <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                                        <span className="inline-flex items-center gap-1.5 text-xs text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20 self-start">
                                            <Calendar size={12} />
                                            {edu.period}
                                        </span>
                                    </div>
                                    <p className="text-slate-400 text-sm font-medium mb-2">{edu.institution}</p>
                                    <p className="text-slate-500 text-xs">{edu.highlight}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications Column */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-2xl border border-emerald-500/20">
                                <Award size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Certifications</h3>
                        </div>

                        <div className="space-y-6">
                            {CERTIFICATIONS.map((cert, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/30 transition-all relative overflow-hidden group"
                                >
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                                            {cert.title}
                                        </h4>
                                        <span className="inline-flex items-center gap-1 text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 font-medium">
                                            <Sparkles size={12} />
                                            {cert.badge}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 text-sm mb-3">
                                        <span className="font-medium text-slate-300">{cert.issuer}</span>
                                        <span>•</span>
                                        <span>{cert.year}</span>
                                    </div>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        {cert.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Education;
