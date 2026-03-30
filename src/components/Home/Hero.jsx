import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import EnquiryForm from '../layout/EnquiryForm';

const HomeHero = () => {

    return (
        <section className="relative min-h-screen flex items-center pt-25 pb-20 cooling-gradient">
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-cyan-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    <div className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-sm">
                        <span className="flex h-2 w-2 rounded-full bg-primary animate-ping"></span>
                        <span className="text-secondary font-medium text-sm">Always Cooling, Never Failing</span>
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-extrabold text-secondary leading-tight">
                        Premium <span className="text-primary italic">AC Solutions</span> For Every Space.
                    </h1>

                    <p className="text-lg text-secondary/70 max-w-lg leading-relaxed">
                        Experience ultimate comfort with our expert AC installation,
                        maintenance, and repair services. Modern technology meets unparalleled expertise.
                    </p>

                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                        <Link
                            to="/contact"
                            className="bg-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:shadow-2xl hover:shadow-primary/40 transition-all hover:-translate-y-1 active:scale-95 group"
                        >
                            <span>Book Service</span>
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="/services"
                            className="bg-white text-secondary border border-gray-200 px-8 py-4 rounded-2xl font-bold flex items-center justify-center hover:bg-gray-50 transition-all active:scale-95"
                        >
                            View Services
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="relative"
                >
                    <EnquiryForm />
                </motion.div>
            </div>
        </section>
    );
};

export default HomeHero;

