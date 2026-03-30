import { motion } from 'framer-motion';
import { Snowflake, CheckCircle, ShieldCheck, Zap, Fan } from 'lucide-react';
import EnquiryForm from '../layout/EnquiryForm';

const ServicesHero = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-secondary pt-20 lg:pt-30">
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[100px]"></div>

                {/* Animated Floating Icons */}
                <motion.div
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 10, 0]
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 left-10 text-primary/10 hidden lg:block"
                >
                    <Snowflake size={120} />
                </motion.div>
                <motion.div
                    animate={{
                        y: [0, 20, 0],
                        rotate: [0, -10, 0]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-1/4 right-1/2 text-primary/5 hidden lg:block"
                >
                    <Fan size={180} />
                </motion.div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Side: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full mb-6">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                            </span>
                            <span className="text-primary font-bold text-sm tracking-tight uppercase">Premium HVAC Solutions</span>
                        </div>

                        <h1 className="text-5xl lg:text-8xl font-black text-white leading-tight mb-8">
                            Professional <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">Cooling Services</span>
                        </h1>

                        <p className="text-gray-400 text-xl max-w-xl mb-10 leading-relaxed">
                            From precision residential installations to complex industrial HVAC infrastructure,
                            we deliver peak performance and reliability 24/7.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                            {[
                                { icon: <ShieldCheck className="text-primary" />, title: "Certified Experts", desc: "Licensed & insured pros" },
                                { icon: <Zap className="text-primary" />, title: "Fast Response", desc: "Emergency calls welcome" }
                            ].map((item, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ x: 10 }}
                                    className="flex items-start space-x-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors"
                                >
                                    <div className="p-3 bg-primary/10 rounded-xl">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold">{item.title}</h4>
                                        <p className="text-gray-500 text-sm">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Side: Enquiry Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Decorative Shape behind form */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-cyan-500/20 blur-2xl rounded-[3rem] -rotate-2"></div>
                        <EnquiryForm />
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default ServicesHero;

