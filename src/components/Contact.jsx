import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    Github,
    Linkedin,
    Loader2,
    CheckCircle2,
    Palette
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import { SOCIAL_LINKS } from "../constants";

const Contact = () => {
    // Form States
    const formRef = useRef(); 
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSent, setIsSent] = useState(false);

    // Handle Input Change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        // Clear error when user starts typing
        if (errors[name]) setErrors({ ...errors, [name]: "" });
    };

    // Simple Validation Logic
    const validate = () => {
        let newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }
        if (!formData.message.trim()) newErrors.message = "Message cannot be empty";
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle Form Submit
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        setIsSubmitting(true);

        const templateParams = {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            to_name: "Shivangi", 
        };

        emailjs.send(
            'service_hh9s0ae',
            'template_xgj907m',
            templateParams,
            'LGNDPVnXlfIqNCbzB'
        )
        .then((response) => {
            console.log('SUCCESS!', response.status, response.text);
            setIsSubmitting(false);
            setIsSent(true);
            setFormData({ name: "", email: "", message: "" });
            setTimeout(() => setIsSent(false), 5000);
        })
        .catch((err) => {
            setIsSubmitting(false);
            console.error('FAILED...', err);
        });
    };

    return (
        <section className="py-24 bg-slate-950 px-6 relative" id="contact">
            <div className="container mx-auto max-w-5xl">
                <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 md:p-12 relative overflow-hidden">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">

                        {/* Left side contact info */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-white">
                                Let's <span className="text-blue-500">Connect</span>
                            </h2>

                            <p className="text-slate-300 mb-8 leading-relaxed">
                                I am currently open to exciting opportunities in React Native, Android & iOS development. Whether you have a project in mind, a question, or simply want to talk mobile engineering, feel free to reach out!
                            </p>

                            <div className="space-y-5">
                                <a 
                                    href={`mailto:${SOCIAL_LINKS.email}`}
                                    className="flex items-center gap-4 text-slate-300 hover:text-blue-400 transition-colors group"
                                >
                                    <div className="w-11 h-11 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 border border-blue-500/20 group-hover:scale-105 transition-transform">
                                        <Mail size={20} />
                                    </div>
                                    <span className="text-sm sm:text-base font-medium">{SOCIAL_LINKS.email}</span>
                                </a>

                                <a 
                                    href={`tel:${SOCIAL_LINKS.phone.replace(/[^0-9+]/g, '')}`}
                                    className="flex items-center gap-4 text-slate-300 hover:text-emerald-400 transition-colors group"
                                >
                                    <div className="w-11 h-11 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 border border-emerald-500/20 group-hover:scale-105 transition-transform">
                                        <Phone size={20} />
                                    </div>
                                    <span className="text-sm sm:text-base font-medium">{SOCIAL_LINKS.phone}</span>
                                </a>

                                <div className="flex items-center gap-4 text-slate-300">
                                    <div className="w-11 h-11 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400 border border-purple-500/20">
                                        <MapPin size={20} />
                                    </div>
                                    <span className="text-sm sm:text-base font-medium">{SOCIAL_LINKS.location}</span>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="flex gap-3.5 mt-10">
                                <a 
                                    href={SOCIAL_LINKS.github} 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="p-3 bg-slate-800/80 rounded-2xl hover:bg-blue-600 hover:text-white transition-all text-slate-300 border border-slate-700/60"
                                    title="GitHub Profile"
                                >
                                    <Github size={20} />
                                </a>
                                <a 
                                    href={SOCIAL_LINKS.linkedin} 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="p-3 bg-slate-800/80 rounded-2xl hover:bg-blue-600 hover:text-white transition-all text-slate-300 border border-slate-700/60"
                                    title="LinkedIn Profile"
                                >
                                    <Linkedin size={20} />
                                </a>
                                <a 
                                    href={SOCIAL_LINKS.behance} 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="p-3 bg-slate-800/80 rounded-2xl hover:bg-pink-600 hover:text-white transition-all text-slate-300 border border-slate-700/60" 
                                    title="Behance Design Portfolio"
                                >
                                    <Palette size={20} />
                                </a>
                            </div>
                        </motion.div>

                        {/* Right side - Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Name</label>
                                    <input 
                                        type="text" 
                                        name="name" 
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`w-full bg-slate-800/90 border ${errors.name ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors text-sm`} 
                                        placeholder="Your Name..." 
                                    />
                                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                                    <input 
                                        type="email" 
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`w-full bg-slate-800/90 border ${errors.email ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors text-sm`} 
                                        placeholder="email@example.com" 
                                    />
                                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Message</label>
                                    <textarea 
                                        name="message"
                                        rows="4" 
                                        value={formData.message}
                                        onChange={handleChange}
                                        className={`w-full bg-slate-800/90 border ${errors.message ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors text-sm`} 
                                        placeholder="How can I help you?"
                                    ></textarea>
                                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                                </div>

                                <button 
                                    disabled={isSubmitting}
                                    type="submit" 
                                    className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 group cursor-pointer shadow-lg shadow-blue-600/20"
                                >
                                    {isSubmitting ? (
                                        <>Sending... <Loader2 className="animate-spin" size={18} /></>
                                    ) : (
                                        <>Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                                    )}
                                </button>
                            </form>

                            {/* Success Overlay */}
                            <AnimatePresence>
                                {isSent && (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="absolute inset-0 bg-slate-900/95 backdrop-blur-md flex flex-col items-center justify-center text-center rounded-2xl z-10 p-6"
                                    >
                                        <CheckCircle2 size={48} className="text-emerald-400 mb-3" />
                                        <h3 className="text-xl font-bold text-white">Message Sent Successfully!</h3>
                                        <p className="text-slate-300 text-sm mt-2 max-w-xs">Thanks for reaching out. I'll get back to you as soon as possible.</p>
                                        <button 
                                            onClick={() => setIsSent(false)}
                                            className="mt-5 text-blue-400 hover:underline text-sm font-medium"
                                        >
                                            Send another message
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="mt-20 text-center text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} Shivangi Bangar — Application Developer (React Native | Android & iOS)</p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;