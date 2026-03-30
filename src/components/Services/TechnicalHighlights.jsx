import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Droplets, Gauge, Thermometer, ShieldCheck, Cog, Search } from 'lucide-react';
import Section from '../ui/Section';

const highlights = [
    {
        icon: Droplets,
        label: "Leak Detection",
        desc: "Advanced pressure testing to identify microscopic gas escapes.",
        color: "from-blue-400 to-blue-600",
        shadow: "shadow-blue-500/20"
    },
    {
        icon: Gauge,
        label: "Pressure Analysis",
        desc: "Precision calibration of refrigerant levels for peak efficiency.",
        color: "from-emerald-400 to-emerald-600",
        shadow: "shadow-emerald-500/20"
    },
    {
        icon: Thermometer,
        label: "Thermal Mapping",
        desc: "Infrared heat signature analysis to detect hidden hotspots.",
        color: "from-orange-400 to-orange-600",
        shadow: "shadow-orange-500/20"
    },
    {
        icon: ShieldCheck,
        label: "Safety Audit",
        desc: "Comprehensive electrical & structural integrity verification.",
        color: "from-purple-400 to-purple-600",
        shadow: "shadow-purple-500/20"
    }
];

const HighlightCard = ({ item, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            whileHover={{ y: -15 }}
            className="group relative"
        >
            {/* Background Glow */}
            <div className={`absolute -inset-2 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500 rounded-[3rem]`} />

            <div className="relative bg-white border border-gray-100 p-10 rounded-[3rem] h-full flex flex-col items-center text-center hover:border-primary/20 transition-all duration-500 shadow-sm hover:shadow-2xl">
                {/* Icon Container */}
                <div className="relative mb-8">
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-10 blur-xl rounded-full scale-150 group-hover:scale-[2] transition-transform duration-700`} />
                    <div className={`relative w-24 h-24 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center text-white shadow-lg ${item.shadow} group-hover:rotate-[10deg] transition-all duration-500`}>
                        <item.icon size={42} strokeWidth={1.5} />
                    </div>

                    {/* Spinning ring decorative */}
                    <div className="absolute -inset-3 border border-dashed border-gray-200 rounded-full animate-[spin_10s_linear_infinite] group-hover:border-primary/30 transition-colors" />
                </div>

                <h3 className="text-xl font-black text-secondary uppercase tracking-widest mb-4 group-hover:text-primary transition-colors">
                    {item.label}
                </h3>

                <p className="text-gray-500 text-base font-medium leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    {item.desc}
                </p>

                {/* Animated progress-like indicator */}
                <div className="mt-8 w-12 h-1 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                        className={`h-full bg-gradient-to-r ${item.color}`}
                    />
                </div>
            </div>
        </motion.div>
    );
};

const TechnicalHighlights = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

    return (
        <Section ref={sectionRef} className="bg-ice py-16 overflow-hidden relative">
            {/* Background Graphic Accents */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/5 rounded-full blur-[100px]" />

                {/* Subtle tech patterns */}
                <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#0F172A_1px,transparent_1px)] [background-size:40px_40px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center gap-3 mb-6"
                    >
                        <Cog className="text-primary animate-spin-slow" size={20} />
                        <span className="text-primary font-black text-xs uppercase tracking-[0.4em]">Precision Audit</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl lg:text-7xl font-black text-secondary mb-8 leading-[1.1] tracking-tighter"
                    >
                        Technical <span className="text-primary italic">Precision.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-500 text-xl font-medium leading-relaxed max-w-3xl mx-auto"
                    >
                        Our specialized diagnostics suite ensures zero-margin-for-error performance
                        across all cooling architectures and environments.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {highlights.map((item, idx) => (
                        <HighlightCard key={idx} item={item} index={idx} />
                    ))}
                </div>
            </div>

            <style jsx>{`
                .animate-spin-slow {
                    animation: spin 6s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </Section>
    );
};

export default TechnicalHighlights;
