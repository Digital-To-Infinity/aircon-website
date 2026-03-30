import { motion } from 'framer-motion';
import { CalendarCheck, Search, Wrench, ThermometerSun } from 'lucide-react';
import Section from '../ui/Section';

const steps = [
    {
        icon: <CalendarCheck size={40} />,
        title: "Schedule Your Service",
        description: "Book an appointment easily through our website or call our support team directly. We offer flexible scheduling to fit your busy life.",
        color: "bg-blue-500"
    },
    {
        icon: <Search size={40} />,
        title: "Expert Diagnosis",
        description: "Our certified technicians perform a 20-point inspection to identify the root cause and provide a transparent quote.",
        color: "bg-cyan-500"
    },
    {
        icon: <Wrench size={40} />,
        title: "Professional Repair",
        description: "We use genuine spare parts and advanced tools to fix your AC. Our goal is same-day resolution for most common issues.",
        color: "bg-primary"
    },
    {
        icon: <ThermometerSun size={40} />,
        title: "Test & Comfort",
        description: "We test the unit thoroughly before leaving. Enjoy optimal cooling performance and peace of mind with our service warranty.",
        color: "bg-indigo-500"
    }
];

const ProcessSection = () => {
    return (
        <Section className="bg-ice relative overflow-hidden">
            {/* Subtle background text */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-[0.03] select-none">
                <h2 className="text-[20rem] font-black absolute -top-20 -left-20">CARE</h2>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-6 text-primary">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            <span className="font-bold text-sm tracking-widest uppercase">Workflow</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-secondary mt-4 leading-tight">
                            Our Simple <span className="text-primary italic">4-Step</span> Process
                        </h2>
                        <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
                            We've streamlined our service delivery to ensure you get back to
                            your comfort zone as quickly as possible.
                        </p>
                    </motion.div>
                </div>

                <div className="relative">
                    {/* Progress Line (Desktop) */}
                    <div className="hidden lg:block absolute top-[100px] left-[10%] right-[10%] h-1 bg-gray-200 -z-10">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: "100%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            className="h-full bg-gradient-to-r from-blue-500 via-primary to-indigo-500"
                        ></motion.div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2, duration: 0.6 }}
                                whileHover={{ y: -10 }}
                                className="relative group"
                            >
                                <div className="bg-white p-8 rounded-[3rem] shadow-sm hover:shadow-2xl transition-all duration-500 h-full flex flex-col items-center text-center border border-gray-100 hover:border-primary/20">
                                    <div className="mb-8 relative">
                                        <div className={`w-24 h-24 ${step.color} rounded-[2rem] flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 relative z-10`}>
                                            {step.icon}
                                        </div>
                                        <div className="absolute -top-3 -right-3 w-10 h-10 bg-secondary text-white rounded-2xl flex items-center justify-center font-black text-lg border-4 border-white z-20 shadow-md">
                                            {idx + 1}
                                        </div>
                                        {/* Pulse effect on hover */}
                                        <div className={`absolute inset-0 ${step.color} opacity-20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-700`}></div>
                                    </div>

                                    <h3 className="text-2xl font-black text-secondary mb-4 group-hover:text-primary transition-colors">
                                        {step.title}
                                    </h3>
                                    <p className="text-gray-500 leading-relaxed text-sm">
                                        {step.description}
                                    </p>
                                </div>

                                {/* Desktop Connector */}
                                {idx < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-[100px] -right-4 translate-x-1/2 z-10">
                                        <div className="w-8 h-8 rounded-full bg-white border-2 border-primary flex items-center justify-center">
                                            <div className="w-2 h-2 rounded-full bg-primary animate-ping"></div>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default ProcessSection;
