import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, ChevronRight, Smartphone, Code2, Database, Layers, Cpu, Globe, Palette } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const FloatingIcon = ({ Icon, x, y, delay }) => (
    <motion.div
        initial={{ y: 0 }}
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 4, repeat: Infinity, delay: delay }}
        className="absolute text-blue-500/20 hidden md:block"
        style={{ left: x, top: y }}
    >
        <Icon size={40} />
    </motion.div>
);

const Hero = () => {

    const scrollToProjects = () => {
        document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">

            {/* Floating background icons */}
            <FloatingIcon Icon={Smartphone} x="10%" y="20%" delay={0} />
            <FloatingIcon Icon={Code2} x="85%" y="15%" delay={1} />
            <FloatingIcon Icon={Database} x="15%" y="70%" delay={2} />
            <FloatingIcon Icon={Layers} x="80%" y="75%" delay={1.5} />
            <FloatingIcon Icon={Cpu} x="50%" y="10%" delay={0.5} />
            <FloatingIcon Icon={Globe} x="5%" y="45%" delay={2.5} />

            {/* Background Animated Circle (Dekhne mein professional lagta hai) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center">

                    {/* Badge Animation */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm mb-6"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Available for new opportunities
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
                    >
                        Hi, I'm <span className="bg-gradient-to-r from-pink-500 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">Shivangi Bangar</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-lg md:text-xl text-slate-400 mb-8 leading-relaxed max-w-2xl mx-auto"
                    >
                        A <span className="text-white font-medium">React Native Developer</span> with 2+ years of experience building high-performance mobile apps. Specializing in TypeScript, Redux, and Firebase.
                    </motion.p>

                    {/* Location & Socials */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-wrap justify-center items-center gap-6 text-slate-400 mb-10"
                    >
                        <div className="flex items-center gap-2">
                            <MapPin size={18} className="text-blue-500" />
                            <span>Indore, MP, India</span>
                        </div>
                        <div className="flex gap-4">
                            <a href={SOCIAL_LINKS.github} target="_blank" className="hover:text-blue-400 transition-colors"><Github size={24} /></a>
                            <a href={SOCIAL_LINKS.linkedin} target="_blank" className="hover:text-blue-400 transition-colors"><Linkedin size={24} /></a>
                            <a href={SOCIAL_LINKS.behance} target="_blank" className="hover:text-pink-500 transition-colors" title="Behance Profile"><Palette size={24} /></a>
                            <a href={`mailto:${SOCIAL_LINKS.email}`} className="hover:text-blue-400 transition-colors"><Mail size={24} /></a>
                        </div>
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-col sm:flex-row justify-center gap-4"
                    >
                        <button onClick={scrollToProjects} className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all flex items-center justify-center gap-2 group">
                            View My Work
                            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <a
                            href="/shivangi-resume.pdf"
                            target="_blank"
                            rel="noreferrer"
                            download="Shivangi_Bangar_Resume.pdf"
                            className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-medium transition-all border border-slate-700 text-center"
                        >
                            Download CV
                        </a>
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default Hero;