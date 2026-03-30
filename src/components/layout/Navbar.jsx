import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Snowflake } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    // Pages that have a dark hero section
    const darkHeaderPages = ['/about', '/services', '/products'];
    const isDarkHeader = darkHeaderPages.includes(location.pathname);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Products', path: '/products' },
    ];

    // Determine colors based on scroll and page
    const textColor = (scrolled || !isDarkHeader) ? 'text-secondary' : 'text-white';
    const logoColor = (scrolled || !isDarkHeader) ? 'text-secondary' : 'text-white';
    const navTextDefault = (scrolled || !isDarkHeader) ? 'text-secondary' : 'text-white/80';

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4 shadow-lg' : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center space-x-2 group">
                    <motion.div
                        whileHover={{ rotate: 180 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Snowflake className="text-primary w-8 h-8" />
                    </motion.div>
                    <span className={`text-2xl font-bold tracking-tight transition-colors duration-300 ${logoColor}`}>
                        AC<span className="text-primary">SOLVE</span>
                    </span>
                </Link>

                {/* Center Links (Desktop) */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path;
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-base font-medium transition-all duration-300 hover:text-primary relative group ${isActive ? 'text-primary' : navTextDefault
                                    }`}
                            >
                                {link.name}
                                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${isActive ? 'w-full' : ''}`}></span>
                            </Link>
                        );
                    })}
                </div>

                {/* Right CTA (Desktop) */}
                <div className="hidden md:block">
                    <Link
                        to="/contact"
                        className="bg-primary text-white px-6 py-3 rounded-full font-semibold text-base hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95 flex items-center"
                    >
                        Contact Us
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className={`md:hidden transition-colors duration-300 ${textColor}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass"
                    >
                        <div className="flex flex-col p-6 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`text-lg font-medium ${location.pathname === link.path ? 'text-primary' : 'text-secondary'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <Link
                                to="/contact"
                                onClick={() => setIsOpen(false)}
                                className="bg-primary text-white px-6 py-3 rounded-xl font-semibold text-center hover:bg-primary/90 transition-all"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
