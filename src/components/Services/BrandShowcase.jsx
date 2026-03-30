import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck, Award, Zap, CheckCircle2, Factory } from 'lucide-react';
import Section from '../ui/Section';

const brands = [
    { name: 'Daikin', icon: <Zap size={14} />, color: 'from-blue-400 to-blue-600' },
    { name: 'Mitsubishi', icon: <Award size={14} />, color: 'from-red-400 to-red-600' },
    { name: 'Carrier', icon: <Factory size={14} />, color: 'from-blue-600 to-indigo-700' },
    { name: 'LG', icon: <Zap size={14} />, color: 'from-rose-400 to-rose-600' },
    { name: 'Samsung', icon: <ShieldCheck size={14} />, color: 'from-blue-500 to-cyan-500' },
    { name: 'Blue Star', icon: <Factory size={14} />, color: 'from-indigo-400 to-indigo-600' },
    { name: 'Voltas', icon: <Award size={14} />, color: 'from-blue-400 to-sky-500' },
    { name: 'Hitachi', icon: <CheckCircle2 size={14} />, color: 'from-red-500 to-red-700' },
    { name: 'Panasonic', icon: <Zap size={14} />, color: 'from-blue-600 to-indigo-800' },
    { name: 'O-General', icon: <Award size={14} />, color: 'from-red-600 to-rose-700' }
];

const BrandCard = ({ brand, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -15, scale: 1.02 }}
            transition={{
                delay: index * 0.05,
                duration: 0.5,
                type: "spring",
                stiffness: 150
            }}
            className="group relative h-48 bg-white rounded-[2.5rem] p-8 border border-gray-100 hover:border-primary/30 transition-all duration-500 shadow-sm hover:shadow-2xl overflow-hidden cursor-pointer"
        >
            {/* Background Spotlights */}
            <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${brand.color} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-700`} />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center">
                <motion.span
                    className="text-2xl lg:text-3xl font-black text-secondary group-hover:text-primary transition-all duration-500 tracking-tighter uppercase mb-2"
                >
                    {brand.name}
                </motion.span>

                {/* Specialty Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-ice text-[10px] font-black uppercase tracking-widest text-primary opacity-0 transform group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100"
                >
                    {brand.icon}
                </motion.div>
            </div>

            {/* Decorative Corner marker */}
            <div className="absolute bottom-6 right-6 w-3 h-3 border-r-2 border-b-2 border-gray-100 group-hover:border-primary/50 transition-colors duration-500" />
        </motion.div>
    );
};

const BrandShowcase = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const xMove = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const xMoveReverse = useTransform(scrollYProgress, [0, 1], [-200, 0]);

    return (
        <Section ref={containerRef} className="bg-white py-16 overflow-hidden relative">
            {/* Infinite Marquee Backgrounds */}
            <div className="absolute top-1/4 left-0 w-full select-none pointer-events-none opacity-[0.03]">
                <motion.div style={{ x: xMove }} className="flex whitespace-nowrap gap-20 text-[10rem] font-black tracking-tighter">
                    {brands.map(b => <span key={b.name}>{b.name.toUpperCase()}</span>)}
                    {brands.map(b => <span key={`${b.name}-2`}>{b.name.toUpperCase()}</span>)}
                </motion.div>
            </div>
            <div className="absolute bottom-1/4 left-0 w-full select-none pointer-events-none opacity-[0.03]">
                <motion.div style={{ x: xMoveReverse }} className="flex whitespace-nowrap gap-20 text-[10rem] font-black tracking-tighter">
                    {brands.map(b => <span key={b.name}>{b.name.toUpperCase()}</span>)}
                    {brands.map(b => <span key={`${b.name}-2`}>{b.name.toUpperCase()}</span>)}
                </motion.div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-secondary text-white font-black text-[10px] uppercase tracking-[0.4em] mb-8"
                    >
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        Official Service Partner
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl lg:text-7xl font-black text-secondary leading-[1.1] mb-8"
                    >
                        Global Standards <br />
                        <span className="text-primary italic">Local Excellence.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 text-xl font-medium leading-relaxed max-w-2xl mx-auto"
                    >
                        We are certified across the entire horizontal of thermodynamic engineering, service, and installation.
                    </motion.p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                    {brands.map((brand, idx) => (
                        <BrandCard key={brand.name} brand={brand} index={idx} />
                    ))}
                </div>

                {/* Technical Trust Indicators */}
                <div className="mt-22 relative group">
                    <div className="absolute inset-0 bg-ice rounded-[4rem] group-hover:bg-primary/5 transition-colors duration-700 -z-10" />

                    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 p-12">
                        {[
                            {
                                icon: <ShieldCheck className="text-primary" size={32} />,
                                count: "25+",
                                label: "Auth. Service Centers",
                                sub: "Nationwide support network"
                            },
                            {
                                icon: <Zap className="text-primary" size={32} />,
                                count: "100%",
                                label: "Genuine Spare Parts",
                                sub: "Directly sourced components"
                            },
                            {
                                icon: <Award className="text-primary" size={32} />,
                                count: "50+",
                                label: "Master Technicians",
                                sub: "Brand certified engineers"
                            }
                        ].map((stat, sIdx) => (
                            <motion.div
                                key={sIdx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: sIdx * 0.1 }}
                                className="flex items-center gap-6 px-4 py-8 md:py-4 first:pl-0 last:pr-0"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                                    {stat.icon}
                                </div>
                                <div>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-black text-secondary">{stat.count}</span>
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-secondary mb-0.5">{stat.label}</p>
                                    <p className="text-xs text-gray-400 font-medium">{stat.sub}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default BrandShowcase;
