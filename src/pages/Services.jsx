import ServicesHero from '../components/Services/ServicesHero';
import ServicesGrid from '../components/Services/ServicesGrid';
import ACTypes from '../components/Services/ACTypes';
import BrandShowcase from '../components/Services/BrandShowcase';
import TechnicalHighlights from '../components/Services/TechnicalHighlights';
import TrustCTA from '../components/layout/TrustCTA';

const Services = () => {
    return (
        <>
            <ServicesHero />
            <BrandShowcase />
            <ServicesGrid />
            <ACTypes />
            <TechnicalHighlights />
            <TrustCTA />
        </>
    );
};

export default Services;
