import Hero from '../components/Home/Hero';
import WhyChooseUs from '../components/Home/WhyChooseUs';
import StatsSection from '../components/Home/StatsSection';
import ProcessSection from '../components/Home/ProcessSection';
import TrustCTA from '../components/layout/TrustCTA';

const Home = () => {
    return (
        <div className="overflow-hidden">
            <Hero />
            <StatsSection />
            <WhyChooseUs />
            <ProcessSection />
            <TrustCTA />
        </div>
    );
};

export default Home;

