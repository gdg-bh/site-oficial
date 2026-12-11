// import { HeroSectionCard } from '../HeroSectionCard';

interface HeroProps {
    title: string;
    location: string;
    text: string;
    bgImage: string;
}

export function Hero({ title, location, bgImage, text }: HeroProps) {
    return (
        <section className="w-full bg-gradient-to-b from-[#F4F7F9] via-[#F3F7F8] to-[#F2F6F7]">
            <h1 className="sr-only">{title} {location}</h1>
            <p className="sr-only">{text}</p>
            <img
                src={bgImage}
                alt=""
                width={2752}
                height={1536}
                className="block h-auto max-h-[660px] w-full object-contain"
                fetchPriority="high"
            />
            {/* <HeroSectionCard /> */}
        </section>
    );
}
