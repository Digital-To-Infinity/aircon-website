import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Loader2 } from 'lucide-react';

const Contact = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);

            // Re-show form after 4 seconds
            setTimeout(() => {
                setIsSubmitted(false);
            }, 4000);
        }, 2000);
    };

    return (
        <div className="pt-20 cooling-gradient min-h-screen">
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <motion.h1
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl lg:text-6xl font-extrabold text-secondary mb-6"
                        >
                            Get In <span className="text-primary italic">Touch</span>.
                        </motion.h1>
                        <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
                            Have a cooling emergency or planning a new installation?
                            Our experts are standing by to assist you with the best solutions.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
                        {/* Left Column: Info & Map */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 space-y-8">
                                <h2 className="text-3xl font-extrabold text-secondary mb-6">Contact Information</h2>

                                <div className="space-y-6">
                                    <div className="flex items-start space-x-6">
                                        <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary flex-shrink-0">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-secondary text-lg">Office Address</h4>
                                            <p className="text-gray-500">123 Cooling St, Arctic Business Hub, NY 10001</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-6">
                                        <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary flex-shrink-0">
                                            <Phone size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-secondary text-lg">Call Us</h4>
                                            <p className="text-gray-500">+1 (555) 123-4567 (Support)</p>
                                            <p className="text-gray-500">+1 (555) 765-4321 (Emergency)</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-6">
                                        <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary flex-shrink-0">
                                            <Mail size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-secondary text-lg">Email Us</h4>
                                            <p className="text-gray-500">info@acsolve.com</p>
                                            <p className="text-gray-500">support@acsolve.com</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start space-x-6">
                                        <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary flex-shrink-0">
                                            <Clock size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-secondary text-lg">Working Hours</h4>
                                            <p className="text-gray-500">Mon - Sat: 9:00 AM - 7:00 PM</p>
                                            <p className="font-bold text-primary italic">24/7 Emergency Support Available</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Google Map Placeholder */}
                            <div className="rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white h-[300px]">
                                <iframe
                                    title="office-location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1678278234567!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                ></iframe>
                            </div>
                        </motion.div>

                        {/* Right Column: Glassmorphism Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-stretch"
                        >
                            <div className="glass-dark p-8 lg:p-12 rounded-[3rem] shadow-2xl text-white relative w-full flex flex-col justify-center">
                                <AnimatePresence mode="wait">
                                    {!isSubmitted ? (
                                        <motion.div
                                            key="contact-form"
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            className="relative z-10 space-y-8"
                                        >
                                            <div>
                                                <h2 className="text-4xl font-extrabold mb-4">Book a Service</h2>
                                                <p className="text-gray-400">Fill out the form below and our team will contact you within 60 minutes.</p>
                                            </div>

                                            <form onSubmit={handleSubmit} className="space-y-6">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div className="space-y-2">
                                                        <label className="text-sm font-bold uppercase tracking-widest text-gray-400 px-1">
                                                            Name*
                                                        </label>
                                                        <input
                                                            required
                                                            type="text"
                                                            placeholder="John Doe"
                                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-gray-300"
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-sm font-bold uppercase tracking-widest text-gray-400 px-1">
                                                            Mobile Number*
                                                        </label>
                                                        <input
                                                            required
                                                            type="tel"
                                                            placeholder="+1 (555) 000-0000"
                                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-gray-300"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div className="space-y-2">
                                                        <label className="text-sm font-bold uppercase tracking-widest text-gray-400 px-1">Email Address</label>
                                                        <input
                                                            type="email"
                                                            placeholder="john@example.com"
                                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-gray-300"
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-sm font-bold uppercase tracking-widest text-gray-400 px-1 flex justify-between">
                                                            <span>Service Type*</span>
                                                        </label>
                                                        <select
                                                            required
                                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary focus:bg-white/10 transition-all appearance-none cursor-pointer"
                                                        >
                                                            <option value="" className="bg-secondary">Select Service</option>
                                                            <option className="bg-secondary">Installation</option>
                                                            <option className="bg-secondary">Repair</option>
                                                            <option className="bg-secondary">Maintenance</option>
                                                            <option className="bg-secondary">Other</option>
                                                        </select>
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <label className="text-sm font-bold uppercase tracking-widest text-gray-400 px-1">Message</label>
                                                    <textarea
                                                        rows="4"
                                                        placeholder="Tell us about your requirements..."
                                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary focus:bg-white/10 transition-all placeholder:text-gray-300"
                                                    ></textarea>
                                                </div>

                                                <motion.button
                                                    disabled={isSubmitting}
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className={`w-full cursor-pointer ${isSubmitting ? 'bg-primary/50 cursor-not-allowed' : 'bg-primary'} text-white py-4 rounded-2xl font-extrabold text-xl flex items-center justify-center space-x-3 shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all`}
                                                >
                                                    {isSubmitting ? (
                                                        <>
                                                            <Loader2 size={24} className="animate-spin" />
                                                            <span>Submitting...</span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Send size={20} />
                                                            <span>Send Request</span>
                                                        </>
                                                    )}
                                                </motion.button>

                                                <div className="flex items-center justify-center space-x-6 pt-4">
                                                    <div className="flex items-center space-x-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                                                        <CheckCircle size={14} className="text-primary" />
                                                        <span>Secure Data</span>
                                                    </div>
                                                    <div className="flex items-center space-x-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                                                        <CheckCircle size={14} className="text-primary" />
                                                        <span>Quick Reply</span>
                                                    </div>
                                                </div>
                                            </form>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="success-message"
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            className="text-center space-y-6 py-12"
                                        >
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1, rotate: [0, 10, -10, 10, 0] }}
                                                transition={{ duration: 0.5, delay: 0.2 }}
                                                className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6"
                                            >
                                                <CheckCircle size={48} className="text-primary" />
                                            </motion.div>
                                            <h2 className="text-4xl font-extrabold text-white">Successfully Sent!</h2>
                                            <p className="text-gray-300 text-lg">
                                                Thank you for reaching out. <br />
                                                Our team will contact you very soon.
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {/* Background decorative circles */}
                                <div className="absolute top-10 right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>
                                <div className="absolute bottom-10 left-10 w-40 h-40 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none"></div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
