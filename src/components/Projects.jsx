import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Layout, Smartphone } from 'lucide-react';
import { PROJECTS } from "../constants";


const Projects = () => {
    return (
        <section className="py-20 bg-slate-950 px-6" id="projects">
            <div className="container mx-auto max-w-6xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-white">
                    Featured <span className="text-blue-500">Applications</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {PROJECTS.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group bg-slate-900 rounded-[2.5rem] border border-slate-800 overflow-hidden hover:border-blue-500/50 transition-all flex flex-col"
                        >
                            {/* Image Container - Mobile Screenshot Look */}
                            <div className="relative h-[320px] overflow-hidden bg-slate-800 m-3 rounded-[2rem]">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                />

                                {/* Status Badge */}
                                <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md text-[10px] font-bold px-3 py-1 rounded-full text-white border border-white/10">
                                    {project.playstore ? "LIVE ON STORE" : "FEATURED PROJECT"}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 pt-2 flex-grow">
                                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                                    {project.description}
                                </p>

                                {/* Tech Tags */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((t) => (
                                        <span key={t} className="text-[10px] font-bold px-2 py-1 bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/20">
                                            {t}
                                        </span>
                                    ))}
                                    {/* {project.tech.length > 3 && <span className="text-[10px] text-slate-500">+{project.tech.length - 3} more</span>} */}
                                </div>

                                {/* Action Buttons */}
                                <div className="flex items-center gap-4 pt-4 border-t border-slate-800 mt-auto">
                                    {project.playstore && (
                                        <a
                                            href={project.playstore}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-2 text-sm font-semibold text-blue-500 hover:text-blue-400 transition-colors"
                                        >
                                            <Smartphone size={18} /> Play Store
                                        </a>
                                    )}

                                    {/* {project.github ? (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                                        >
                                            <Github size={18} /> Code
                                        </a>
                                    ) : (
                                        <span className="flex items-center gap-2 text-sm font-semibold text-slate-500 cursor-not-allowed">
                                            <Lock size={16} /> Private Code
                                        </span>
                                    )} */}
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