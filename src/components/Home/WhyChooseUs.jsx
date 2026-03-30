import { motion } from 'framer-motion';
import { Shield, Clock, Zap, Award, CheckCircle2 } from 'lucide-react';
import Section from '../ui/Section';

const WhyChooseUs = () => {
    const features = [
        {
            icon: <Shield className="w-8 h-8" />,
            title: "Trusted Security",
            description: "Fully licensed and insured professionals you can trust in your home.",
            count: "01"
        },
        {
            icon: <Clock className="w-8 h-8" />,
            title: "24/7 Support",
            description: "Emergency cooling solutions anytime, day or night. We're always on call.",
            count: "02"
        },
        {
            icon: <Zap className="w-8 h-8" />,
            title: "Fast Response",
            description: "We value your time. Quick scheduling and guaranteed on-time arrivals.",
            count: "03"
        },
        {
            icon: <Award className="w-8 h-8" />,
            title: "Expert Quality",
            description: "Certified technicians with years of hands-on precision experience.",
            count: "04"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    return (
        <Section className="relative overflow-hidden bg-white">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-8">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-2 mb-4"
                        >
                            <span className="w-8 h-[2px] bg-primary"></span>
                            <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm">Why Choose Us</h2>
                        </motion.div>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl font-extrabold text-secondary leading-tight"
                        >
                            Delivering <span className="text-primary">Superior Comfort</span> <br />
                            With Every Service Call.
                        </motion.p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="max-w-md lg:text-right"
                    >
                        <p className="text-gray-500 text-lg leading-relaxed">
                            With over a decade of specialization, we bring precision engineering
                            and a customer-first approach to every residential and commercial cooling project.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            whileHover={{ y: -12, scale: 1.02 }}
                            className="relative p-8 rounded-[2.5rem] bg-ice border border-transparent hover:border-primary/20 hover:bg-white transition-all duration-300 group shadow-sm hover:shadow-2xl overflow-hidden"
                        >
                            {/* Card Number Background */}
                            <span className="absolute -top-4 -right-2 text-8xl font-black text-primary/5 group-hover:text-primary/10 transition-colors select-none">
                                {feature.count}
                            </span>

                            <div className="relative z-10">
                                <div className="mb-8 relative inline-flex">
                                    <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl scale-0 group-hover:scale-150 transition-transform duration-500" />
                                    <div className="w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center text-primary transform group-hover:rotate-[10deg] transition-all duration-300">
                                        {feature.icon}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold text-secondary mb-4 flex items-center gap-2">
                                    {feature.title}
                                    <CheckCircle2 className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                                </h3>
                                <p className="text-gray-500 leading-relaxed group-hover:text-gray-600 transition-colors">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
};

export default WhyChooseUs;

