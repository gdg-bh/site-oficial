import Sponsors from '../../components/pages/Home/Sponsors';
import Ideas from '../../components/pages/Home/Ideas';

import heroBG from '../../assets/pages/home/bg.jpeg';
import { Hero } from '../../components/pages/Home/Hero';
import About from '../../components/pages/Home/About';
import Impact from '../../components/pages/Home/Impact';
import Crew from '../../components/pages/Home/Crew';
// import PastEvents from '../../components/pages/Home/PastEvents';

export function Home() {
    return (
        <>
            <Hero
                title="Google Developer Group"
                location="Belo Horizonte"
                text="Aprenda, conecte-se e evolua com uma comunidade inclusiva de desenvolvedores apaixonados por tecnologia."
                bgImage={heroBG}
            />
            <About />
            <Impact />
            <Crew />
            {/* <PastEvents /> */}
            <Sponsors />
            <Ideas />
        </>
    );
}
