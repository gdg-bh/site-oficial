import { Hero } from '../../components/pages/Home/Hero';
import Impact from '../../components/pages/Home/Impact';
import Participation from '../../components/pages/Home/Participation';
import About, { CodeOfConduct } from '../../components/pages/Home/About';
import Crew from '../../components/pages/Home/Crew';
import Sponsors from '../../components/pages/Home/Sponsors';
import FAQ from '../../components/pages/Home/FAQ';

export function Home() {
    return (
        <div className="text-gray-900">
            <Hero />
            <About />
            <Impact />
            <Participation />
            <Crew />
            <Sponsors />
            <CodeOfConduct />
            <FAQ />
        </div>
    );
}
