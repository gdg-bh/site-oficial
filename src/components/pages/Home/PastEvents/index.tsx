import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { pastEvents } from '../../../../pastEvents';

export default function PastEvents() {
    const [selected, setSelected] = useState(pastEvents[0]);

    return (
        <section id="eventos" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Nossos encontros</h2>
            <div
                role="group"
                aria-label="Filtrar encontros por ano"
                className="my-7 flex flex-wrap gap-2"
            >
                {pastEvents.map((group) => (
                    <button
                        key={group.year}
                        aria-pressed={group.year === selected.year}
                        onClick={() => setSelected(group)}
                        className="rounded-full border border-slate-300 px-4 py-2 font-medium hover:border-slate-800 aria-pressed:border-gray-900 aria-pressed:bg-gray-900 aria-pressed:text-white sm:px-6"
                    >
                        {group.year}
                    </button>
                ))}
            </div>
            <ul
                aria-label={`Encontros de ${selected.year}`}
                className="divide-y divide-slate-200 border-y border-slate-200"
            >
                {selected.events.map(({ name, path, description, color }) => (
                    <li key={path} className="flex gap-4 py-6 sm:gap-6">
                        <span
                            aria-hidden="true"
                            className={`w-2 shrink-0 rounded-full sm:w-2.5 ${color}`}
                        />
                        <div className="grid flex-1 items-start gap-2 md:grid-cols-[16rem_1fr] md:gap-6">
                            <h3>
                                <Link
                                    to={path}
                                    className="inline-flex items-center gap-2 text-lg font-semibold leading-snug hover:text-blue-700 hover:underline focus-visible:text-blue-700"
                                >
                                    {name}
                                    <ArrowUpRight
                                        className="shrink-0 text-blue-700"
                                        size={18}
                                        aria-hidden="true"
                                    />
                                </Link>
                            </h3>
                            <p className="leading-relaxed text-slate-600">{description}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
