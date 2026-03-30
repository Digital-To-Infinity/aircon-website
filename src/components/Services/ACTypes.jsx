import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
    Layout,
    Wind,
    Maximize,
    Building2,
    Cpu,
    Monitor,
} from 'lucide-react';
import Section from '../ui/Section';

const acTypes = [
    {
        icon: <Wind size={32} />,
        title: "Split AC Systems",
        category: "Residential",
        description: "Modern, high-efficiency cooling for contemporary homes and offices. Advanced inverter technology ensures silent operation.",
        features: ["Ultra-Quiet", "5-Star Rated", "Fast Cooling"],
        specs: { noise: "19dB", energy: "A+++", filter: "PM 2.5" },
        image: "https://images.unsplash.com/photo-1590486803833-2c521875132d?auto=format&fit=crop&q=80&w=800",
        color: "from-blue-600 to-cyan-500",
        accent: "bg-blue-500"
    },
    {
        icon: <Monitor size={32} />,
        title: "Window AC Units",
        category: "Traditional",
        description: "Reliable and powerful cooling for traditional installations. Rugged construction built for extreme tropical climates.",
        features: ["Robust Build", "Low Maintenance", "Easy Install"],
        specs: { noise: "45dB", energy: "3-5 Star", filter: "Washable" },
        image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=800",
        color: "from-amber-500 to-orange-400",
        accent: "bg-orange-500"
    },
    {
        icon: <Layout size={32} />,
        title: "Cassette AC",
        category: "Commercial",
        description: "Discreet ceiling-mounted units with 360° air projection. Perfect for luxury shops, cafes, and open offices.",
        features: ["Space Saving", "Invisible Look", "Uniform Flow"],
        specs: { noise: "32dB", energy: "4 Star", filter: "Ionizer" },
        image: "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&q=80&w=800",
        color: "from-indigo-600 to-purple-500",
        accent: "bg-purple-500"
    },
    {
        icon: <Maximize size={32} />,
        title: "Tower AC",
        category: "Events",
        description: "High-throw vertical units designed for large gathering spaces. Rapid cooling for conference halls and banquet marquees.",
        features: ["Wide Coverage", "High Capacity", "Floor Standing"],
        specs: { noise: "50dB", energy: "Powerful", filter: "High-Flow" },
        image: "https://images.unsplash.com/photo-1621905252507-b35242f8969d?auto=format&fit=crop&q=80&w=800",
        color: "from-teal-500 to-emerald-400",
        accent: "bg-teal-500"
    },
    {
        icon: <Building2 size={32} />,
        title: "Central / Ductable",
        category: "Enterprise",
        description: "Comprehensive cooling solutions for entire multi-room layouts. Seamless integration with architectural designs.",
        features: ["Zoned Control", "No Visible Units", "Corporate Choice"],
        specs: { noise: "Silent", energy: "Varying", filter: "HEPA" },
        image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800",
        color: "from-slate-700 to-slate-900",
        accent: "bg-slate-800"
    },
    {
        icon: <Cpu size={32} />,
        title: "VRV / VRF Systems",
        category: "Industrial",
        description: "Next-gen variable refrigerant flow for complex architecture. The ultimate in multi-zone climate control efficiency.",
        features: ["Smart Modulation", "Energy Efficient", "Precise Cooling"],
        specs: { noise: "Adaptive", energy: "Master", filter: "Carbon" },
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800",
        color: "from-rose-600 to-pink-500",
        accent: "bg-rose-500"
    }
];

const ACTypeCard = ({ type, index }) => {
    const cardRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    // Mouse movement values for 3D tilt
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring configuration
    const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

    // Parallax movement for inner elements
    const elementX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), springConfig);
    const elementY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-15, 15]), springConfig);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXRelative = (e.clientX - rect.left) / width - 0.5;
        const mouseYRelative = (e.clientY - rect.top) / height - 0.5;
        mouseX.set(mouseXRelative);
        mouseY.set(mouseYRelative);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1000 }}
            className="group relative h-[500px] w-full cursor-pointer"
        >
            <motion.div
                style={{ rotateX, rotateY }}
                className="relative h-full w-full rounded-[3rem] overflow-hidden bg-secondary shadow-2xl transition-shadow duration-500 group-hover:shadow-primary/20"
            >
                {/* Background Image & Overlays */}
                <div className="absolute inset-0">
                    <img
                        src={type.image}
                        alt={type.title}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${type.color} opacity-80 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-90`} />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                </div>

                {/* Animated Light Sweep */}
                <motion.div
                    animate={isHovered ? {
                        left: ['-100%', '200%'],
                        top: ['-100%', '200%']
                    } : {}}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="absolute w-full h-[200%] bg-white/10 -rotate-45 pointer-events-none"
                />

                {/* Content Container */}
                <div className="relative z-10 h-full p-10 flex flex-col">
                    {/* Top Section: Category & Icon */}
                    <div className="flex justify-between items-start">
                        <motion.div style={{ x: elementX, y: elementY }}>
                            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-white group-hover:bg-white group-hover:text-secondary transition-all duration-500">
                                {type.icon}
                            </div>
                        </motion.div>
                        <span className="px-4 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] text-white/90">
                            {type.category}
                        </span>
                    </div>

                    {/* Bottom Section: Text & Interactive Elements */}
                    <div className="mt-auto">
                        <motion.div style={{ x: elementX, y: elementY }} className="space-y-4">
                            <h3 className="text-4xl font-black text-white leading-tight">
                                {type.title.split(' ').map((word, i) => (
                                    <span key={i} className="block">{word}</span>
                                ))}
                            </h3>

                            <p className="text-white/70 text-sm font-medium leading-relaxed max-w-[80%] opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                {type.description}
                            </p>

                            {/* Tech Specs Grid */}
                            <div className="grid grid-cols-3 gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                                {Object.entries(type.specs).map(([key, val]) => (
                                    <div key={key} className="p-2 rounded-xl bg-white/10 border border-white">
                                        <p className="text-[8px] uppercase tracking-tighter text-white mb-0.5">{key}</p>
                                        <p className="text-[10px] font-bold text-white uppercase">{val}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full -mr-16 -mt-16" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/20 blur-3xl rounded-full -ml-24 -mb-24" />
            </motion.div>
        </motion.div>
    );
};

const ACTypes = () => {
    return (
        <Section className="bg-white overflow-hidden relative">
            {/* Background Texture/Elements */}
            <div className="absolute inset-0 pointer-events-none opacity-50">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-6xl lg:text-8xl font-black text-secondary mb-6 leading-[0.9] tracking-tighter"
                    >
                        Specialized <br />
                        <span className="text-primary italic">Cooling Systems.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-500 text-xl font-medium leading-relaxed max-w-2xl mx-auto"
                    >
                        From high-performance residential splits to complex industrial VRV networks, we provide the precision maintenance and specialized care your systems deserve.
                    </motion.p>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
                    {acTypes.map((type, idx) => (
                        <ACTypeCard key={idx} type={type} index={idx} />
                    ))}
                </div>
            </div>
        </Section>
    );
};

export default ACTypes;
