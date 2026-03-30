import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import Section from '../ui/Section';

const Testimonials = () => {
    const testimonials = [
        {
            name: "Sarah Jenkins",
            role: "Homeowner",
            content: "The level of precision ACSOLVE brought to our home installation was unheard of. Not only is the cooling perfect, but the team was incredibly respectful of our space.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
        },
        {
            name: "Marcus Thornton",
            role: "Office Manager",
            content: "We had a recurring issue with our office HVAC that three other companies couldn't fix. ACSOLVE diagnosed it in 20 minutes. Highly recommended for commercial needs.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
        },
        {
            name: "Elena Rodriguez",
            role: "Interior Designer",
            content: "As a designer, I care about aesthetics. Their concealed units are sleek and powerful. They integrated perfectly into my latest project without compromising performance.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
        },
        {
            name: "David Chen",
            role: "Restaurant Owner",
            content: "The kitchen gets incredibly hot, but the system ACSOLVE installed keeps our staff comfortable and our customers happy even in peak summer.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
        },
        {
            name: "Lisa Thompson",
            role: "Property Manager",
            content: "Reliable, professional, and fast. ACSOLVE handles maintenance for our entire apartment complex, and we've had zero complaints from tenants.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
        },
        {
            name: "James Wilson",
            role: "Tech Startup Lead",
            content: "Our server rooms need precise cooling. ACSOLVE's industrial solutions have been flawless. Their monitoring systems give us peace of mind 24/7.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop"
        }
    ];

    const isScrolling = testimonials.length > 3;
    const duplicatedTestimonials = [...testimonials, ...testimonials];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 30 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <Section className="bg-white relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-0"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400/5 rounded-full blur-[100px] -z-0"></div>

            <div className="relative z-10 w-full overflow-hidden">
                <div className="container mx-auto px-6 mb-20 text-center max-w-2xl">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary font-bold uppercase tracking-[0.2em] text-sm mb-4 block"
                    >
                        Success Stories
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl lg:text-5xl font-extrabold text-secondary mb-6"
                    >
                        What Our Clients <span className="text-primary">Experience</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-500 text-lg"
                    >
                        Real feedback from the people who keep their cool with ACSOLVE.
                    </motion.p>
                </div>

                {isScrolling ? (
                    <div className="relative w-full">
                        <motion.div
                            animate={{
                                x: [0, -2880], 
                            }}
                            transition={{
                                x: {
                                    repeat: Infinity,
                                    repeatType: "loop",
                                    duration: 40,
                                    ease: "linear",
                                },
                            }}
                            className="flex items-stretch space-x-8 px-4 w-max"
                        >
                            {duplicatedTestimonials.map((t, idx) => (
                                <TestimonialCard key={idx} testimonial={t} isSmall={true} />
                            ))}
                        </motion.div>

                        {/* Gradient Fades for Marquee */}
                        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-white to-transparent z-20"></div>
                        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white to-transparent z-20"></div>
                    </div>
                ) : (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
                    >
                        {testimonials.map((t, idx) => (
                            <motion.div key={idx} variants={itemVariants} className="h-full">
                                <TestimonialCard testimonial={t} />
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </div>
        </Section>
    );
};

const TestimonialCard = ({ testimonial: t, isSmall = false }) => (
    <div className={`relative group flex flex-col h-full ${isSmall ? 'w-[450px]' : 'w-full'}`}>
        {/* Card Decoration */}
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-cyan-500 rounded-[2.5rem] blur opacity-10 group-hover:opacity-30 transition duration-500"></div>

        <div className="relative bg-white p-8 lg:p-10 rounded-[2.2rem] border border-gray-100 flex flex-col h-full flex-grow overflow-hidden transition-all duration-300">
            {/* Quote Icon */}
            <div className="absolute top-6 right-8 text-primary/5 group-hover:text-primary/10 transition-colors duration-500">
                <Quote size={80} />
            </div>

            {/* Rating */}
            <div className="flex space-x-1 mb-6 relative z-10">
                {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-primary text-primary" />
                ))}
            </div>

            <p className="text-gray-600 text-lg leading-relaxed mb-8 italic relative z-10 flex-grow">
                "{t.content}"
            </p>

            <div className="flex items-center space-x-4 pt-6 border-t border-gray-50 relative z-10 mt-auto">
                <div className="relative">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden ring-4 ring-primary/5">
                        <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full border-2 border-white flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                    </div>
                </div>
                <div>
                    <div className="font-bold text-secondary text-lg group-hover:text-primary transition-colors">{t.name}</div>
                    <div className="text-sm text-gray-400 font-medium">{t.role}</div>
                </div>
            </div>

            {/* Bottom Glow */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
        </div>
    </div>
);

export default Testimonials;

