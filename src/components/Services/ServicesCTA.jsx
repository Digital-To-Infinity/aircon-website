import Section from '../ui/Section';

const ServicesCTA = () => {
    return (
        <Section className="bg-secondary text-white">
            <div className="container mx-auto px-6">
                <div className="bg-white/5 rounded-[3rem] p-12 lg:p-20 border border-white/10 backdrop-blur-sm">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                        <div className="lg:col-span-2 space-y-6 text-center lg:text-left">
                            <h2 className="text-4xl lg:text-5xl font-extrabold leading-tight">
                                Does Your AC Need <span className="text-primary">Immediate</span> Attention?
                            </h2>
                            <p className="text-gray-400 text-lg">
                                Don't wait for your unit to break down. Our preventative maintenance saves you
                                up to 30% on energy bills and extends your unit's life by years.
                            </p>
                        </div>
                        <div className="flex justify-center lg:justify-end">
                            <button className="bg-primary text-white px-10 py-5 rounded-2xl font-bold text-xl hover:shadow-2xl hover:shadow-primary/40 transition-all hover:-translate-y-1 active:scale-95">
                                Request a Quote
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default ServicesCTA;
