import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShoppingCart, ShieldCheck, Info } from 'lucide-react';
import Section from '../ui/Section';

const ProductsGrid = ({ products, activeFilter, setActiveFilter }) => {
    const filters = ['All', 'Window AC', 'Split AC', 'Centralized'];

    return (
        <Section className="bg-ice">
            <div className="container mx-auto px-6">
                {/* Section Header & Filters */}
                <div className="flex flex-col items-center mb-16 space-y-8">
                    <div className="text-center space-y-4">
                        <h2 className="text-4xl md:text-5xl font-black text-secondary">
                            Discover Your <span className="text-primary">Perfect Match</span>
                        </h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">
                            Filter through our high-performance collection and find the cooling solution
                            that fits your space and lifestyle perfectly.
                        </p>
                    </div>

                    {/* Filter Pills */}
                    <div className="relative p-1.5 bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl flex flex-wrap justify-center gap-1 shadow-sm">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`relative px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 z-10 ${activeFilter === filter
                                        ? 'text-white'
                                        : 'text-gray-500 hover:text-secondary'
                                    }`}
                            >
                                {activeFilter === filter && (
                                    <motion.div
                                        layoutId="activeFilterBgGrid"
                                        className="absolute inset-0 bg-secondary rounded-xl shadow-lg"
                                        initial={false}
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10">{filter}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
                    <AnimatePresence mode="popLayout">
                        {products.map((product) => (
                            <motion.div
                                layout
                                key={product.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                className="group relative bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 hover:border-primary/20 transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)]"
                            >
                                {/* Image Area */}
                                <div className="relative h-80 overflow-hidden bg-gray-50">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                                    />

                                    {/* Glass Overlay on Hover */}
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                        <button className="bg-white/90 backdrop-blur-md text-secondary px-6 py-3 rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-primary hover:text-white">
                                            <span>Quick View</span>
                                            <Info size={18} />
                                        </button>
                                    </div>

                                    {/* Category Tag */}
                                    <div className="absolute top-6 left-6">
                                        <div className="glass px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-secondary border-white/40 shadow-sm">
                                            {product.category}
                                        </div>
                                    </div>

                                    {/* Rating */}
                                    <div className="absolute top-6 right-6">
                                        <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm">
                                            <Star size={14} className="text-orange-400 fill-orange-400" />
                                            <span className="text-sm font-bold text-secondary">{product.rating}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Content Area */}
                                <div className="p-8 space-y-6">
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-extrabold text-secondary group-hover:text-primary transition-colors">
                                            {product.name}
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {product.specs.map(spec => (
                                                <div key={spec} className="flex items-center gap-1.5 px-3 py-1 bg-ice rounded-lg text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                                                    <ShieldCheck size={12} className="text-primary/50" />
                                                    {spec}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Divider */}
                                    <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-100 to-transparent" />

                                    {/* Price & Action */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] uppercase font-black tracking-widest text-gray-300">Investment</span>
                                            <span className="text-3xl font-black text-secondary tracking-tight">
                                                {product.price}
                                            </span>
                                        </div>

                                        <button className="relative overflow-hidden group/btn bg-secondary text-white p-4 rounded-2xl transition-all duration-300 hover:bg-primary active:scale-95 shadow-lg shadow-black/5 hover:shadow-primary/30">
                                            <div className="flex items-center gap-2 relative z-10 font-bold">
                                                <ShoppingCart size={20} />
                                                <span className="max-w-0 overflow-hidden group-hover/btn:max-w-[100px] transition-all duration-500 ease-in-out whitespace-nowrap">
                                                    Add to cart
                                                </span>
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                {/* Interactive Glow Element */}
                                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </Section>
    );
};

export default ProductsGrid;

