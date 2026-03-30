import { motion } from 'framer-motion';
import { Clock, Award, ThumbsUp, Users, ArrowRight, Fan } from 'lucide-react';
import { Link } from 'react-router-dom';

const TrustCTA = () => {
    const trustItems = [
        { icon: Clock, text: "Always On Time", color: "from-primary to-blue-600" },
        { icon: Award, text: "Focus On Quality", color: "from-cyan-400 to-primary" },
        { icon: ThumbsUp, text: "Satisfaction Guaranteed", color: "from-blue-400 to-cyan-500" },
        { icon: Users, text: "Family Owned", color: "from-sky-500 to-blue-700" }
    ];

    return (
        <section className="py-16 relative overflow-hidden bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="relative bg-secondary rounded-[4rem] p-12 md:p-10 overflow-hidden shadow-2xl border border-white/5"
                >
                    {/* Animated Background Atmosphere */}
                    <div className="absolute inset-0 z-0">
                        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
                        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-cyan-500/10 rounded-full blur-[80px] animate-pulse delay-1000"></div>

                        {/* Subtle Grid Pattern */}
                        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                    </div>

                    {/* Decorative Spinning Fan */}
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 opacity-[0.03] pointer-events-none">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <Fan size={600} className="text-white" />
                        </motion.div>
                    </div>

                    <div className="relative z-10 text-center max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-xl px-6 py-2 rounded-full border border-white/10 mb-8"
                        >
                            <span className="flex h-2 w-2 rounded-full bg-primary animate-ping"></span>
                            <span className="text-white/80 font-bold text-xs uppercase tracking-[0.2em]">Ready for a Better Climate?</span>
                        </motion.div>

                        <h2 className="text-4xl md:text-7xl font-black text-white leading-[1.1] mb-8">
                            Experience The <span className="text-primary italic">Perfect Breeze</span> Today.
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
                            {trustItems.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -8, backgroundColor: "rgba(255,255,255,0.08)" }}
                                    className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl group transition-all cursor-default"
                                >
                                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 mx-auto shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all border-2 border-white/20`}>
                                        <item.icon size={28} className="text-white" />
                                    </div>
                                    <p className="text-white font-bold text-xs uppercase tracking-wider leading-tight">
                                        {item.text}
                                    </p>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center space-x-4 bg-primary text-white px-10 py-4 rounded-[2rem] font-black text-xl shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all group overflow-hidden relative"
                                >
                                    <span className="relative z-10">Contact Us</span>
                                    <ArrowRight size={24} className="relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                                </Link>
                            </motion.div>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Link
                                    to="/services"
                                    className="inline-flex items-center space-x-4 bg-white/10 backdrop-blur-xl text-white border border-white/20 px-10 py-4 rounded-[2rem] font-black text-xl hover:bg-white/20 transition-all group overflow-hidden relative"
                                >
                                    <span className="relative z-10">Our Services</span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                                </Link>
                            </motion.div>
                        </div>

                        <p className="mt-8 text-white/40 text-sm font-medium tracking-wide">
                            Join 5,000+ happy customers who trust our expert solutions.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default TrustCTA;
