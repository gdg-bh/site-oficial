import { ArrowDown, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroSectionCard, type UpcomingEvent } from '../HeroSectionCard';
import { eventsUrl } from '../contact';
import heroBG from '../../../../assets/pages/home/bg.jpeg';

// Preencha nome, data, local e rota do próximo evento para exibir o cartão.
const upcomingEvent: UpcomingEvent | undefined = undefined;

export function Hero() {
    return (
        <section className="bg-[#f3f7f8]">
            <div
                className={`mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 ${upcomingEvent ? 'grid items-center gap-8 lg:grid-cols-[1.55fr_1fr] lg:gap-12 lg:py-14' : 'lg:py-8'}`}
            >
                <div>
                    <h1 className="sr-only">Google Developer Group Belo Horizonte</h1>
                    <div className="relative aspect-[1.7] sm:aspect-[2.2] overflow-hidden">
                        <img
                            src={heroBG}
                            alt="Aprenda, conecte-se e evolua com uma comunidade inclusiva de desenvolvedores apaixonados por tecnologia."
                            width={2752}
                            height={1536}
                            className="absolute left-1/2 top-1/2 w-[142%] max-w-none -translate-x-1/2 -translate-y-[57%] sm:w-full [mask-image:radial-gradient(ellipse_70%_70%,black_55%,transparent_100%)]"
                            fetchPriority="high"
                        />
                    </div>
                    <div className="mt-5 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
                        <a
                            href={eventsUrl}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1967d2] px-5 py-3 text-center font-medium text-white transition-colors hover:bg-blue-800"
                        >
                            <Bell size={18} className="shrink-0" aria-hidden="true" />
                            Quero saber dos próximos eventos
                        </a>
                        <Link
                            to="/#participe"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-5 py-3 font-medium text-gray-800 transition-colors hover:border-blue-600 hover:text-blue-700"
                        >
                            Ver como participar
                            <ArrowDown size={18} aria-hidden="true" />
                        </Link>
                    </div>
                </div>
                {upcomingEvent && <HeroSectionCard event={upcomingEvent} />}
            </div>
        </section>
    );
}
