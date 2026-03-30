import { motion } from 'framer-motion';
import { Target, Shield, Zap, Leaf } from 'lucide-react';
import Section from '../ui/Section';

const Values = () => {
    const values = [
        {
            icon: Target,
            title: "Precision Engineering",
            text: "Every installation is a masterpiece of technical accuracy, ensuring maximum energy efficiency.",
            color: "from-blue-500 to-cyan-400",
            bg: "bg-blue-50"
        },
        {
            icon: Shield,
            title: "Uncompromising Integrity",
            text: "Transparent pricing and honest recommendations are the foundation of our client relationships.",
            color: "from-primary to-blue-600",
            bg: "bg-cyan-50"
        },
        {
            icon: Zap,
            title: "Swift Innovation",
            text: "Integrating the latest smart-cooling technologies to keep your environment ahead of the curve.",
            color: "from-cyan-400 to-blue-500",
            bg: "bg-blue-50"
        },
        {
            icon: Leaf,
            title: "Eco-Conscious Comfort",
            text: "Prioritizing sustainable refrigerants and systems that protect both your home and our planet.",
            color: "from-blue-600 to-primary",
            bg: "bg-cyan-50"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <Section className="bg-ice relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-400/5 rounded-full blur-3xl -ml-32 -mb-32"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Our DNA</span>
                        <h2 className="text-4xl lg:text-5xl font-extrabold text-secondary mb-6 italic-primary">
                            The Values That <span className="text-primary">Drive Us</span>
                        </h2>
                        <p className="text-gray-500 text-lg leading-relaxed">
                            Beyond keeping things cool, we are committed to standards that elevate
                            your experience from standard service to premium partnership.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {values.map((value, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            className="bg-white p-8 rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 group relative overflow-hidden transition-all duration-300"
                        >
                            {/* Card Glow Effect */}
                            <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${value.color}`}></div>

                            <div className={`${value.bg} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500`}>
                                <value.icon className="text-primary" size={32} />

                                {/* Inner glow */}
                                <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-lg scale-0 group-hover:scale-100 transition-transform duration-500"></div>
                            </div>

                            <h3 className="text-xl font-bold text-secondary mb-4 relative z-10 group-hover:text-primary transition-colors">
                                {value.title}
                            </h3>

                            <p className="text-gray-600 text-base leading-relaxed mb-6 relative z-10">
                                {value.text}
                            </p>

                            {/* Bottom line animation */}
                            <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${value.color} w-0 group-hover:w-full transition-all duration-500`}></div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
};

export default Values;
