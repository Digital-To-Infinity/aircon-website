import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, ChevronDown } from 'lucide-react';

const EnquiryForm = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedService, setSelectedService] = useState("");
    const dropdownRef = useRef(null);

    const services = [
        "Installation",
        "Repair",
        "Maintenance",
        "AC Cleaning",
        "Emergency Fix"
    ];

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="glass-dark p-8 lg:p-10 rounded-[2.5rem] shadow-2xl text-white relative z-50 overflow-visible">
            <div className="relative z-10 space-y-6">
                <div>
                    <h3 className="text-3xl font-extrabold mb-2">Instant Enquiry</h3>
                    <p className="text-gray-400 text-sm">Get expert advice within 60 minutes. No obligations.</p>
                </div>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-300 px-1">Full Name*</label>
                            <input
                                type="text"
                                required
                                placeholder="John Doe"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:bg-white/10 transition-all text-sm placeholder:text-gray-300"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-300 px-1">Phone Number*</label>
                            <input
                                type="tel"
                                required
                                placeholder="+1 (555) 000-0000"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:bg-white/10 transition-all text-sm placeholder:text-gray-300"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-300 px-1">Email Address</label>
                            <input
                                type="email"
                                placeholder="john@example.com"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:bg-white/10 transition-all text-sm placeholder:text-gray-300"
                            />
                        </div>
                        <div className="space-y-2 relative" ref={dropdownRef}>
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-300 px-1">Service Type*</label>
                            <div
                                className="relative cursor-pointer group"
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            >
                                <div className={`w-full bg-white/5 border ${isDropdownOpen ? 'border-primary ring-1 ring-primary/30' : 'border-white/10'} rounded-xl px-4 py-3 transition-all text-sm flex items-center justify-between group-hover:bg-white/10`}>
                                    <span className={selectedService ? "text-white" : "text-gray-300"}>
                                        {selectedService || "Select Service"}
                                    </span>
                                    <motion.div
                                        animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <ChevronDown size={18} className={isDropdownOpen ? "text-primary" : "text-gray-300"} />
                                    </motion.div>
                                </div>

                                <AnimatePresence>
                                    {isDropdownOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            transition={{ duration: 0.2, ease: "easeOut" }}
                                            className="absolute left-0 right-0 mt-2 bg-secondary/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden"
                                        >
                                            <div className="p-1 max-h-48 overflow-y-auto no-scrollbar">
                                                {services.map((service, idx) => (
                                                    <motion.div
                                                        key={idx}
                                                        whileHover={{ backgroundColor: "rgba(14, 165, 233, 0.15)" }}
                                                        className="px-4 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-between hover:text-primary group/item"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedService(service);
                                                            setIsDropdownOpen(false);
                                                        }}
                                                    >
                                                        <span className={selectedService === service ? "text-primary font-bold" : "text-gray-300"}>
                                                            {service}
                                                        </span>
                                                        {selectedService === service && (
                                                            <CheckCircle size={14} className="text-primary" />
                                                        )}
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-300 px-1">Message</label>
                        <textarea
                            rows="2"
                            placeholder="Briefly describe your needs..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:bg-white/10 transition-all text-sm placeholder:text-gray-300 resize-none"
                        ></textarea>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all mt-2 cursor-pointer"
                    >
                        <Send size={18} />
                        <span>Send Inquiry</span>
                    </motion.button>

                    <div className="flex items-center justify-center space-x-6 pt-2">
                        <div className="flex items-center space-x-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            <CheckCircle size={12} className="text-primary" />
                            <span>24/7 Support</span>
                        </div>
                        <div className="flex items-center space-x-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            <CheckCircle size={12} className="text-primary" />
                            <span>Quick Response</span>
                        </div>
                    </div>
                </form>
            </div>

            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none -ml-16 -mb-16"></div>
        </div>
    );
};

export default EnquiryForm;
