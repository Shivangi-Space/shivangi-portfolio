import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Smartphone, Sparkles, Layers } from 'lucide-react';
import { PROJECTS } from "../constants";

const Projects = () => {
    return (
        <section className="py-24 bg-slate-950 px-6 relative" id="projects">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <p className="text-blue-400 font-semibold tracking-wider uppercase text-sm mb-2">Selected Works</p>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white">
                        Featured <span className="text-blue-500">Applications</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {PROJECTS.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group bg-slate-900/70 rounded-3xl border border-slate-800 hover:border-blue-500/40 transition-all flex flex-col overflow-hidden"
                        >
                            {/* Image Container */}
                            <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-950 m-3 rounded-2xl border border-slate-800/80">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                />

                                {/* Status Badge */}
                                <div className="absolute top-3.5 right-3.5 z-20 bg-slate-950/80 backdrop-blur-md text-[11px] font-semibold px-3 py-1 rounded-full text-blue-400 border border-blue-500/30 flex items-center gap-1.5 shadow-md">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    {project.badge || (project.playstore ? "LIVE ON PLAY STORE" : "FEATURED")}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 pt-2 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-slate-300 text-sm mb-5 leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Tech Tags */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="text-xs font-medium px-2.5 py-1 bg-blue-500/10 text-blue-400 rounded-lg border border-blue-500/20"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                {/* Action Buttons */}
                                <div className="flex items-center gap-4 pt-4 border-t border-slate-800/80 mt-auto">
                                    {project.playstore && (
                                        <a
                                            href={project.playstore}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-xl transition-colors shadow-sm"
                                        >
                                            <Smartphone size={16} /> Play Store
                                        </a>
                                    )}

                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-xl transition-colors border border-slate-700"
                                        >
                                            <Github size={16} /> Source Code
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;