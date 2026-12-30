import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { pastEvents } from '../../../../pastEvents';

export interface UpcomingEvent {
    name: string;
    date: string;
    location: string;
    path: string;
}

export function HeroSectionCard({ event }: { event?: UpcomingEvent }) {
    const latest = pastEvents[0];
    const lastEvent = latest.events[0];

    return (
        <aside
            aria-labelledby="next-event"
            className="rounded-3xl border border-slate-200 border-t-[5px] border-t-google-blue bg-white p-6 shadow-soft sm:p-8"
        >
            <h2 id="next-event" className="font-medium text-[#1967d2]">
                Próximo evento
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
                {event?.name ?? 'Em breve'}
            </p>
            {!event && (
                <p className="mt-3 leading-relaxed text-gray-600">
                    Ainda não temos uma data marcada. Você pode pedir à equipe um aviso por e-mail
                    quando as inscrições abrirem.
                </p>
            )}
            <dl className="my-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-gray-800">
                <dt className="flex items-center gap-2 text-gray-600">
                    <CalendarDays size={18} aria-hidden="true" />
                    Data
                </dt>
                <dd>{event?.date ?? 'A confirmar'}</dd>
                <dt className="flex items-center gap-2 text-gray-600">
                    <MapPin size={18} aria-hidden="true" />
                    Local
                </dt>
                <dd>{event?.location ?? 'A confirmar'}</dd>
            </dl>
            {event ? (
                <Link
                    to={event.path}
                    className="inline-flex rounded-full bg-blue-700 px-5 py-3 font-medium text-white hover:bg-blue-800"
                >
                    Ver detalhes e inscrição
                </Link>
            ) : (
                <div className="border-t border-slate-200 pt-5 text-sm text-gray-600">
                    Último evento{lastEvent.date && ' · ' + lastEvent.date}
                    <Link
                        to={lastEvent.path}
                        className="mt-1 flex items-center gap-1 text-base font-medium text-blue-700 hover:underline"
                    >
                        {lastEvent.name} {latest.year}
                        <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                </div>
            )}
        </aside>
    );
}
