import React from "react";
import { motion } from "framer-motion";
import { EXPERIENCE } from "../constants";
import { Briefcase } from "lucide-react";

const Experience = () => {
    return (
        <section className="py-20 bg-slate-900/30 px-6">
            <div className="container mx-auto max-w-4xl">
                <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
                    <Briefcase className="text-blue-500" /> Professional Experience
                </h2>

                <div className="space-y-12">
                    {EXPERIENCE.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative pl-8 border-l-2 border-blue-500/30"
                        >
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
                            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-white">
                                        {exp.role}
                                    </h3>
                                    <p className="text-blue-400 font-medium">
                                        {exp.company}
                                    </p>
                                </div>
                                <p className="text-slate-500 text-sm mt-2 md:mt-0">
                                    {exp.period}
                                </p>
                            </div>

                            <ul className="space-y-3">
                                {exp.description.map((point, i) => (
                                    <li key={i} className="text-slate-400 flex gap-2">
                                        <span className="text-blue-500">•</span> {point}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience;