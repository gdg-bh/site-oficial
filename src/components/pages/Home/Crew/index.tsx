import { Carousel } from '../../../Common/Carousel';
import ProfileCard from '../../DevFest/ProfileCard';

// import organizers from '../../../../assets/organizers/organizers.jpg';
import fernanda from '../../../../assets/organizers/Fernanda.jpeg';
import guilherme from '../../../../assets/organizers/Guilherme.jpg';
import rayan from '../../../../assets/organizers/Rayan.jpeg';
import { SectionTitle } from '../../../Common/SectionTitle';

export default function Crew() {
    //links: { linkedin: '#', instagram: '#', github: '#' },

    const speakers = [
        {
            photoUrl: fernanda,
            name: 'Fernanda Rezende',
            description: 'Organizadora GDG BH',
            links: { linkedin: 'https://www.linkedin.com/in/ferezendee/' },
        },
        {
            photoUrl: guilherme,
            name: 'Guilherme Lobato',
            description: 'Organizador GDG BH',
            links: { linkedin: 'https://www.linkedin.com/in/guilhermeradicchi/' },
        },
        {
            photoUrl: rayan,
            name: 'Rayan Costa',
            description: 'Organizador GDG BH',
            links: { linkedin: 'https://www.linkedin.com/in/rayancrodrigues/' },
        },
    ];

    return (
        <section id="organizadores" className="bg-[#eff4fb] py-20 overflow-hidden">
            <SectionTitle text="Time de" highlight="Organizadores" />
            {/* <img
                className="max-h-[4000px] object-cover object-[50%_22%] mx-auto lg:w-10/12 mb-20 mt-10 rounded rounded-xl"
                src={organizers}
            ></img> */}
            <Carousel count={speakers.length} viewCount={3}>
                {speakers.map((card, index) => (
                    <ProfileCard
                        key={index}
                        photoUrl={card.photoUrl}
                        name={card.name}
                        description={card.description}
                        links={card.links}
                        showInfo={false}
                    />
                ))}
            </Carousel>
        </section>
    );
}
