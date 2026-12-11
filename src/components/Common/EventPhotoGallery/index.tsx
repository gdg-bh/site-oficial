import { ExternalLink } from 'lucide-react';
import { SectionTitle } from '../SectionTitle';

interface EventPhotoGalleryProps {
    eventName: string;
    photos: string[];
    albumUrl?: string;
}

export function EventPhotoGallery({ eventName, photos, albumUrl }: EventPhotoGalleryProps) {
    const splitIndex = Math.ceil(photos.length / 2);
    const rows = [photos.slice(0, splitIndex), photos.slice(splitIndex)].filter(
        (row) => row.length > 0
    );

    return (
        <section className="overflow-hidden bg-white py-20">
            <SectionTitle text="Galeria de" highlight="Fotos" />
            {rows.length > 0 && (
                <div className="mt-12 space-y-8">
                    <style>{`
                        @keyframes event-photo-scroll {
                            to { transform: translateX(-50%); }
                        }
                    `}</style>
                    {rows.map((row, rowIndex) => (
                        <div key={rowIndex} className="group relative overflow-hidden">
                            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent md:w-24 lg:w-48 motion-reduce:hidden" />
                            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent md:w-24 lg:w-48 motion-reduce:hidden" />
                            <div
                                className={`grid w-max min-w-[200%] grid-flow-col auto-cols-fr motion-reduce:w-full motion-reduce:min-w-0 motion-safe:group-hover:[animation-play-state:paused] ${
                                    rowIndex === 0
                                        ? 'motion-safe:animate-[event-photo-scroll_40s_linear_infinite]'
                                        : 'motion-safe:animate-[event-photo-scroll_40s_linear_infinite_reverse]'
                                }`}
                            >
                                {[false, true].map((duplicate) => (
                                    <div
                                        key={String(duplicate)}
                                        aria-hidden={duplicate || undefined}
                                        className={`flex items-center justify-around ${duplicate ? 'motion-reduce:hidden' : 'motion-reduce:flex-wrap motion-reduce:gap-y-4'}`}
                                    >
                                        {row.map((photo, index) => (
                                            <img
                                                key={photo}
                                                src={photo}
                                                alt={duplicate ? '' : `Foto ${rowIndex * splitIndex + index + 1} de ${eventName}`}
                                                loading="lazy"
                                                decoding="async"
                                                className="mx-2 h-56 w-72 shrink-0 rounded-2xl object-cover shadow-lg sm:h-64 sm:w-80"
                                            />
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {albumUrl && (
                <div className="mt-12 flex justify-center px-4">
                    <a
                        href={albumUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-google-blue px-6 py-3 font-medium text-white shadow-md transition-colors hover:bg-blue-600"
                    >
                        Ver todas as fotos no Drive
                        <ExternalLink className="h-5 w-5" aria-hidden="true" />
                    </a>
                </div>
            )}
            {rows.length === 0 && !albumUrl && (
                <p className="mx-auto mt-4 px-4 text-center text-subtitle-color">
                    As fotos de {eventName} ainda não estão disponíveis nesta página.
                </p>
            )}
        </section>
    );
}
