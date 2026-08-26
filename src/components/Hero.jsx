import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, ChevronRight, Smartphone, Code2, Database, Layers, Cpu, Globe, Palette, Sparkles, ShieldCheck } from 'lucide-react';
import { SOCIAL_LINKS, PORTFOLIO_STATS } from '../constants';

const FloatingIcon = ({ Icon, x, y, delay }) => (
    <motion.div
        initial={{ y: 0 }}
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 4, repeat: Infinity, delay: delay }}
        className="absolute text-blue-500/20 hidden md:block pointer-events-none"
        style={{ left: x, top: y }}
    >
        <Icon size={38} />
    </motion.div>
);

const Hero = () => {
    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 pt-20 pb-16">

            {/* Floating background icons */}
            <FloatingIcon Icon={Smartphone} x="8%" y="18%" delay={0} />
            <FloatingIcon Icon={Code2} x="88%" y="15%" delay={1} />
            <FloatingIcon Icon={Database} x="12%" y="72%" delay={2} />
            <FloatingIcon Icon={Layers} x="84%" y="70%" delay={1.5} />
            <FloatingIcon Icon={Cpu} x="50%" y="8%" delay={0.5} />
            <FloatingIcon Icon={Globe} x="6%" y="45%" delay={2.5} />

            {/* Background Glows */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-10 left-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">

                    {/* Available Status Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm mb-6 shadow-sm"
                    >
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>
                        <span>Application Developer — React Native | Android & iOS</span>
                    </motion.div>

                    {/* Main Name Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-6 tracking-tight text-white"
                    >
                        Hi, I'm <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">Shivangi Bangar</span>
                    </motion.h1>

                    {/* Professional Summary */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-base sm:text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-3xl mx-auto font-normal"
                    >
                        React Native developer who has shipped apps to the <span className="text-blue-400 font-medium">Google Play Store</span> and resolved <span className="text-emerald-400 font-medium">50+ production crashes</span>. 3 years as the sole React Native developer owning products end-to-end — from Figma designs to store release, automated testing pipelines (EAS + Appetize.io), and LLM/RAG integrations.
                    </motion.p>

                    {/* Location & Socials */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-wrap justify-center items-center gap-6 text-slate-400 mb-10 text-sm sm:text-base"
                    >
                        <div className="flex items-center gap-2 bg-slate-900/60 px-3 py-1.5 rounded-full border border-slate-800">
                            <MapPin size={16} className="text-blue-400" />
                            <span>Indore, MP, India</span>
                        </div>
                        <div className="flex gap-4">
                            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="p-2 bg-slate-900/80 hover:bg-slate-800 hover:text-blue-400 rounded-full border border-slate-800 transition-colors" title="GitHub">
                                <Github size={20} />
                            </a>
                            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="p-2 bg-slate-900/80 hover:bg-slate-800 hover:text-blue-400 rounded-full border border-slate-800 transition-colors" title="LinkedIn">
                                <Linkedin size={20} />
                            </a>
                            <a href={SOCIAL_LINKS.behance} target="_blank" rel="noreferrer" className="p-2 bg-slate-900/80 hover:bg-slate-800 hover:text-pink-400 rounded-full border border-slate-800 transition-colors" title="Behance">
                                <Palette size={20} />
                            </a>
                            <a href={`mailto:${SOCIAL_LINKS.email}`} className="p-2 bg-slate-900/80 hover:bg-slate-800 hover:text-emerald-400 rounded-full border border-slate-800 transition-colors" title="Email">
                                <Mail size={20} />
                            </a>
                        </div>
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
                    >
                        <button
                            onClick={() => scrollToSection('projects')}
                            className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-medium transition-all shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 group cursor-pointer"
                        >
                            <span>Explore Projects</span>
                            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => scrollToSection('contact')}
                            className="px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-medium transition-all border border-slate-700 hover:border-slate-600 flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <span>Get in Touch</span>
                        </button>
                        <a
                            href="/shivangi-resume.pdf"
                            target="_blank"
                            rel="noreferrer"
                            download="Shivangi_Bangar_Resume.pdf"
                            className="px-8 py-3.5 bg-slate-900/50 hover:bg-slate-800/80 text-slate-300 hover:text-white rounded-full font-medium transition-all border border-slate-800 text-center"
                        >
                            Download CV
                        </a>
                    </motion.div>

                    {/* Impact / Stats Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
                    >
                        {PORTFOLIO_STATS.map((stat, idx) => (
                            <div key={idx} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
                                <div className="text-2xl sm:text-3xl font-extrabold text-blue-400 mb-1">{stat.value}</div>
                                <div className="text-xs sm:text-sm text-slate-400">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default Hero;