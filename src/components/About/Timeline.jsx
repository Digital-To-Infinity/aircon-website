import { motion } from 'framer-motion';
import Section from '../ui/Section';

const Timeline = () => {
    const timeline = [
        {
            year: "2010",
            title: "The Vision",
            description: "ACSOLVE was founded with a mission to provide luxury cooling at affordable rates."
        },
        {
            year: "2015",
            title: "Expansion",
            description: "Opened our second office and expanded services to commercial HVAC systems."
        },
        {
            year: "2019",
            title: "Green Tech",
            description: "Shifted focus to eco-friendly refrigerants and energy-efficient installations."
        },
        {
            year: "2026",
            title: "Market Leader",
            description: "Now serving over 50,000 households with state-of-the-art AI-driven AC maintenance."
        }
    ];

    return (
        <Section className="cooling-gradient overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-4xl font-extrabold text-secondary">Our Journey</h2>
                    <p className="text-gray-500 mt-4">Growth through dedication and excellence</p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20 hidden md:block"></div>

                    <div className="space-y-16">
                        {timeline.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className={`relative flex flex-col md:flex-row items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Circle */}
                                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full z-10 hidden md:block shadow-[0_0_15px_rgba(14,165,233,0.5)]"></div>

                                <div className="w-full md:w-1/2 px-8">
                                    <div className={`glass p-8 rounded-3xl space-y-4 hover:shadow-2xl transition-shadow ${idx % 2 === 0 ? 'text-right' : 'text-left'}`}>
                                        <div className="text-3xl font-black text-primary">{item.year}</div>
                                        <h3 className="text-xl font-bold text-secondary">{item.title}</h3>
                                        <p className="text-gray-500 leading-relaxed text-sm">{item.description}</p>
                                    </div>
                                </div>
                                <div className="w-full md:w-1/2"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Timeline;
