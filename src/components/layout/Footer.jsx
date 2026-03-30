import { Link } from 'react-router-dom';
import { Snowflake, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-secondary text-white pt-20 pb-10">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {/* Brand Section */}
                <div className="space-y-6">
                    <Link to="/" className="flex items-center space-x-2">
                        <Snowflake className="text-primary w-8 h-8" />
                        <span className="text-2xl font-bold tracking-tight">
                            AC<span className="text-primary">SOLVE</span>
                        </span>
                    </Link>
                    <p className="text-gray-400 leading-relaxed">
                        Your trusted partner for all AC solutions. From installation to maintenance, we ensure you stay cool all year round.
                    </p>
                    <div className="flex space-x-4">
                        {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                            <a
                                key={idx}
                                href="#"
                                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group"
                            >
                                <Icon size={18} className="text-gray-400 group-hover:text-white" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-lg font-bold mb-6">Quick Links</h4>
                    <ul className="space-y-4">
                        {['Home', 'About', 'Services', 'Products', 'Contact'].map((link) => (
                            <li key={link}>
                                <Link
                                    to={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                                    className="text-gray-400 hover:text-primary transition-colors"
                                >
                                    {link}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h4 className="text-lg font-bold mb-6">Our Services</h4>
                    <ul className="space-y-4">
                        {['Installation', 'Maintenance', 'Repair', 'Service'].map((service) => (
                            <li key={service}>
                                <Link to="/services" className="text-gray-400 hover:text-primary transition-colors">
                                    {service}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 className="text-lg font-bold mb-6">Contact Info</h4>
                    <ul className="space-y-4">
                        <li className="flex items-start space-x-3 text-gray-400">
                            <MapPin size={32} className="text-primary mt-1" />
                            <span>123 Cooling St, Arctic Business Hub, NY 10001</span>
                        </li>
                        <li className="flex items-center space-x-3 text-gray-400">
                            <Phone size={20} className="text-primary" />
                            <span>+1 (555) 123-4567</span>
                        </li>
                        <li className="flex items-center space-x-3 text-gray-400">
                            <Mail size={20} className="text-primary" />
                            <span>support@acsolve.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                <p>© 2026 ACSOLVE. All rights reserved.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
