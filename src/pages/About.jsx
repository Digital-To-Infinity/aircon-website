import AboutHero from '../components/About/AboutHero';
import Values from '../components/About/Values';
import Timeline from '../components/About/Timeline';
import Testimonials from '../components/About/Testimonials';
import TrustCTA from '../components/layout/TrustCTA';

const About = () => {
    return (
        <div>
            <AboutHero />
            <Values />
            <Timeline />
            <Testimonials />
            <TrustCTA />
        </div>
    );
};

export default About;


