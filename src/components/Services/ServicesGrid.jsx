import { motion } from 'framer-motion';
import {
    AirVent,
    Wrench,
    Zap,
    Snowflake,
    ShieldCheck,
    ArrowRight,
    Settings,
    Smartphone,
    Thermometer,
    CheckCircle2
} from 'lucide-react';
import Section from '../ui/Section';

const services = [
    {
        icon: <AirVent size={32} />,
        title: "Residential AC Setup",
        description: "Premium installation for homes and villas with noiseless performance and high energy efficiency ratings.",
        features: ["Multi-split units", "Window AC", "Energy saving", "Warranty cover"],
        color: "from-blue-500/20 to-cyan-500/20"
    },
    {
        icon: <Wrench size={32} />,
        title: "Master Servicing",
        description: "Comprehensive 24-step maintenance process that extends your equipment life by up to 40% annually.",
        features: ["Jet cleaning", "Gas checkup", "System health", "Anti-rust"],
        color: "from-amber-500/20 to-orange-500/20"
    },
    {
        icon: <Zap size={32} />,
        title: "Emergency Repairs",
        description: "On-call expert technicians for immediate breakdown assistance with guaranteed 4-hour response time.",
        features: ["24/7 Hotline", "Genuine parts", "On-site fix", "Brand experts"],
        color: "from-red-500/20 to-rose-500/20"
    },
    {
        icon: <Snowflake size={32} />,
        title: "Industrial HVAC",
        description: "Large-scale cooling infrastructure for factories, warehouses, and corporate headquarters.",
        features: ["Heat load calc", "Duct design", "VRV/VRF tech", "BMS link"],
        color: "from-indigo-500/20 to-blue-500/20"
    },
    {
        icon: <Smartphone size={32} />,
        title: "Smart Solutions",
        description: "Convert your old AC into a smart device with IoT integration for remote cooling control.",
        features: ["Wi-Fi kits", "Voice control", "Usage data", "Auto-scheduling"],
        color: "from-emerald-500/20 to-teal-500/20"
    },
    {
        icon: <Settings size={32} />,
        title: "Annual Contracts",
        description: "Hassle-free AMC packages for businesses to ensure zero downtime and priority support.",
        features: ["Regular visits", "Zero labor cost", "Priority fix", "Part discounts"],
        color: "from-purple-500/20 to-violet-500/20"
    }
];

const ServiceCard = ({ service, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative"
        >
            <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-700 -z-10`} />

            <div className="bg-white border border-gray-100 p-8 rounded-[2.5rem] h-full flex flex-col hover:border-primary/30 transition-all duration-500 shadow-sm hover:shadow-2xl relative overflow-hidden group">
                {/* Background Pattern */}
                <div className="absolute -right-4 -top-4 w-32 h-32 bg-ice rounded-full -z-10 group-hover:bg-primary/5 transition-colors duration-500" />

                <div className="flex justify-between items-start mb-8">
                    <div className="w-16 h-16 bg-ice rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
                        {service.icon}
                    </div>
                    <span className="text-gray-200 group-hover:text-primary font-black text-6xl transition-colors duration-500">
                        {String(index + 1).padStart(2, '0')}
                    </span>
                </div>

                <h3 className="text-2xl font-black text-secondary mb-4 group-hover:text-primary transition-colors">
                    {service.title}
                </h3>

                <p className="text-gray-500 mb-8 leading-relaxed font-medium">
                    {service.description}
                </p>

                <div className="space-y-3 mb-10 flex-grow">
                    {service.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-3">
                            <CheckCircle2 size={18} className="text-primary opacity-40 group-hover:opacity-100 transition-opacity" />
                            <span className="text-sm font-bold text-secondary/70">{feature}</span>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

const ServicesGrid = () => {
    return (
        <Section className="bg-ice relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, -90, 0],
                        opacity: [0.05, 0.15, 0.05]
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px]"
                />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-black text-xs uppercase tracking-widest mb-6"
                        >
                            <Thermometer size={14} />
                            Professional Cooling Solutions
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-5xl lg:text-7xl font-black text-secondary leading-[1.1]"
                        >
                            Everything we do <br />
                            <span className="text-primary text-outline italic">for your comfort.</span>
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-500 text-lg md:text-xl max-w-sm mb-2"
                    >
                        Precision engineering meets unparalleled customer service in every project we undertake.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, idx) => (
                        <ServiceCard key={idx} service={service} index={idx} />
                    ))}
                </div>

                {/* Bottom Trust Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 p-12 rounded-[3.5rem] bg-secondary text-white relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-12 opacity-10">
                        <ShieldCheck size={200} />
                    </div>

                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                        <div className="text-center lg:text-left">
                            <h4 className="text-3xl font-black mb-4">Need a Custom Cooling Plan?</h4>
                            <p className="text-gray-400 text-lg max-w-lg">
                                Whether it's a small studio or a massive industrial complex, we have the expertise to design the perfect HVAC system for you.
                            </p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-6">
                            <div className="flex flex-col items-center px-8 border-r border-white/10 last:border-0">
                                <span className="text-4xl font-black text-primary">15+</span>
                                <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Years Exp</span>
                            </div>
                            <div className="flex flex-col items-center px-8 border-r border-white/10 last:border-0">
                                <span className="text-4xl font-black text-primary">5k+</span>
                                <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Installs</span>
                            </div>
                            <div className="flex flex-col items-center px-8">
                                <span className="text-4xl font-black text-primary">24/7</span>
                                <span className="text-xs uppercase tracking-widest text-gray-500 font-bold">Support</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
};

export default ServicesGrid;
