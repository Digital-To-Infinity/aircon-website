import { motion } from 'framer-motion';
import EnquiryForm from '../layout/EnquiryForm';
import { Award, Users, Thermometer, ShieldCheck } from 'lucide-react';

const AboutHero = () => {
    return (
        <section className="relative bg-secondary pt-20 lg:pt-32 pb-12 overflow-hidden min-h-[90vh] flex items-center">
            {/* Background Decorative Elements with Parallax */}
            <motion.div
                animate={{
                    x: [0, 20, 0],
                    y: [0, 30, 0]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -mr-64 -mt-32"
            ></motion.div>

            <motion.div
                animate={{
                    x: [0, -30, 0],
                    y: [0, -20, 0]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] -ml-64 -mb-32"
            ></motion.div>

            {/* Animated Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-7 space-y-10"
                    >
                        <div className="space-y-6">
                            <motion.span
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-widest"
                            >
                                Establishing Trust Since 2009
                            </motion.span>

                            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-white">
                                Our Story: <span className="relative">
                                    <span className="relative z-10 text-primary">Precision</span>
                                    <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/30 -z-0" viewBox="0 0 100 12" preserveAspectRatio="none">
                                        <path d="M0,5 Q50,12 100,5" stroke="currentColor" strokeWidth="8" fill="none" />
                                    </svg>
                                </span> In Every Breath.
                            </h1>

                            <p className="text-gray-400 text-xl leading-relaxed max-w-2xl">
                                At ACSOLVE, we believe that comfort isn't just about temperature;
                                it's about the quality of the environment you live and work in.
                                For over 15 years, we've pioneered advanced cooling technologies
                                to bring you the freshest air possible.
                            </p>
                        </div>

                        {/* Interactive Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-4">
                            {[
                                { icon: Award, label: 'Years Excellence', val: '15+', color: 'text-primary' },
                                { icon: Users, label: 'Happy Clients', val: '50k+', color: 'text-cyan-400' },
                                { icon: ShieldCheck, label: 'Certified Quality', val: '100%', color: 'text-blue-400' }
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -5 }}
                                    className="group cursor-default"
                                >
                                    <div className={`mb-3 ${stat.color} transition-transform group-hover:scale-110 duration-300`}>
                                        <stat.icon size={28} />
                                    </div>
                                    <div className="text-3xl font-extrabold text-white mb-1">{stat.val}</div>
                                    <div className="text-xs text-gray-400 uppercase tracking-widest font-semibold">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Content - Enquiry Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:col-span-5 relative"
                    >
                        {/* Decorative background for the form */}
                        <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-cyan-500/20 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity"></div>

                        <div className="relative">
                            <EnquiryForm />
                        </div>
                    </motion.div>

                </div>
            </div>

            {/* Bottom Gradient Fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-ice to-transparent opacity-10"></div>
        </section>
    );
};

export default AboutHero;

