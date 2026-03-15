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

    // Ye object exactly template variables se match hona chahiye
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
        console.log('SUCCESS!', response.status, response.text); // Check in Console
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
        <section className="py-20 bg-slate-950 px-6" id="contact">
            <div className="container mx-auto max-w-5xl">
                <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 md:p-12 relative overflow-hidden">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">

                        {/* Left side contact info */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                                Let's <span className="text-blue-500">Connect</span>
                            </h2>

                            <p className="text-slate-400 mb-8 leading-relaxed">
                                I am currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4 text-slate-300">
                                    <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-500">
                                        <Mail size={20} />
                                    </div>
                                    <span>bangarshivangi@gmail.com</span>
                                </div>

                                <div className="flex items-center gap-4 text-slate-300">
                                    <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-500">
                                        <Phone size={20} />
                                    </div>
                                    <span>+91-7974333580</span>
                                </div>

                                <div className="flex items-center gap-4 text-slate-300">
                                    <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-500">
                                        <MapPin size={20} />
                                    </div>
                                    <span>Indore, Madhya Pradesh</span>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="flex gap-4 mt-10">
    <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="p-3 bg-slate-800 rounded-full hover:bg-blue-500 transition-colors text-white">
        <Github size={20} />
    </a>
    <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-slate-800 rounded-full hover:bg-blue-500 transition-colors text-white">
        <Linkedin size={20} />
    </a>
    <a href={SOCIAL_LINKS.behance} target="_blank" rel="noreferrer" className="p-3 bg-slate-800 rounded-full hover:bg-pink-600 transition-colors text-white" title="My Design Portfolio">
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
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                                    <input 
                                        type="text" 
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`w-full bg-slate-800 border ${errors.name ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors`} 
                                        placeholder="Your Name..." 
                                    />
                                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                                    <input 
                                        type="email" 
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`w-full bg-slate-800 border ${errors.email ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors`} 
                                        placeholder="email@example.com" 
                                    />
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                                    <textarea 
                                        name="message"
                                        rows="4" 
                                        value={formData.message}
                                        onChange={handleChange}
                                        className={`w-full bg-slate-800 border ${errors.message ? 'border-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors`} 
                                        placeholder="How can I help you?"
                                    ></textarea>
                                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                                </div>

                                <button 
                                    disabled={isSubmitting}
                                    type="submit" 
                                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 group"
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
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm flex flex-col items-center justify-center text-center rounded-xl z-10 p-4"
                                    >
                                        <CheckCircle2 size={50} className="text-emerald-500 mb-4" />
                                        <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                                        <p className="text-slate-400 mt-2">Thanks Shivangi, I'll get back to you soon.</p>
                                        <button 
                                            onClick={() => setIsSent(false)}
                                            className="mt-6 text-blue-500 hover:underline text-sm"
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
                    <p>© {new Date().getFullYear()} Shivangi Bangar. Built with React & Tailwind CSS.</p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;