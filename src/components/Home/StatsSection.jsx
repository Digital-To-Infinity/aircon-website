import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { Award, Users, ShieldCheck, Zap } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';
import Section from '../ui/Section';

const Counter = ({ value, duration = 2 }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    // Parse the number and suffix
    const numericPart = parseInt(value);
    const suffix = value.replace(/[0-9]/g, '');

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = numericPart;
            const totalFrames = duration * 60;
            let frame = 0;

            const timer = setInterval(() => {
                frame++;
                const progress = frame / totalFrames;
                // Ease out expo
                const easedProgress = 1 - Math.pow(2, -10 * progress);
                setCount(Math.floor(end * easedProgress));

                if (frame >= totalFrames) {
                    setCount(end);
                    clearInterval(timer);
                }
            }, 1000 / 60);

            return () => clearInterval(timer);
        }
    }, [isInView, numericPart, duration]);

    return (
        <span ref={ref}>
            {count}{suffix}
        </span>
    );
};

const stats = [
    {
        icon: <Award size={32} />,
        value: "12+",
        label: "Years of Excellence",
        description: "Delivering top-notch AC solutions since 2012.",
        color: "from-blue-400 to-primary"
    },
    {
        icon: <Users size={32} />,
        value: "15k+",
        label: "Happy Clients",
        description: "Trusted by thousands of residential & commercial users.",
        color: "from-cyan-400 to-blue-500"
    },
    {
        icon: <Zap size={32} />,
        value: "25+",
        label: "Technical Team",
        description: "Certified professionals for all your cooling needs.",
        color: "from-indigo-400 to-purple-500"
    },
    {
        icon: <ShieldCheck size={32} />,
        value: "100%",
        label: "Service Warranty",
        description: "Quality assurance on every repair and installation.",
        color: "from-emerald-400 to-teal-500"
    }
];

const StatsCard = ({ stat, idx }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            whileHover={{ y: -15 }}
            className="relative group h-full"
        >
            {/* Card Glow Effect */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500 rounded-[2.5rem]`}></div>

            <div className="relative h-full bg-white/5 border border-white/10 p-10 rounded-[2.5rem] backdrop-blur-xl overflow-hidden flex flex-col items-center text-center group-hover:border-white/20 transition-all duration-500">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>

                {/* Icon Container */}
                <div className={`w-20 h-20 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg transform group-hover:rotate-[10deg] transition-all duration-500 relative`}>
                    <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    {stat.icon}
                </div>

                <div className="flex-grow">
                    <h3 className="text-5xl font-black mb-2 text-white tracking-tight">
                        <Counter value={stat.value} />
                    </h3>
                    <p className={`text-xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-4`}>
                        {stat.label}
                    </p>
                    <p className="text-gray-400 leading-relaxed text-sm">
                        {stat.description}
                    </p>
                </div>

                {/* Bottom Accent */}
                <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${stat.color} w-0 group-hover:w-full transition-all duration-700`}></div>
            </div>
        </motion.div>
    );
};

const StatsSection = () => {
    return (
        <Section className="bg-secondary text-white relative overflow-hidden">
            {/* Animated Background Orbs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        x: [0, 50, 0],
                        y: [0, 30, 0],
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[-10%] right-[10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        x: [0, -50, 0],
                        y: [0, -30, 0],
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-[100px]"
                />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
                    {stats.map((stat, idx) => (
                        <StatsCard key={idx} stat={stat} idx={idx} />
                    ))}
                </div>
            </div>
        </Section>
    );
};

export default StatsSection;
