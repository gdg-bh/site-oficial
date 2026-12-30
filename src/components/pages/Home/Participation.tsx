import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { contactLink } from './contact';

const ways = [
    {
        title: 'Interaja conosco',
        description:
            'Entre no nosso grupo de WhatsApp para trocar ideias e tirar dúvidas com a comunidade. Siga o GDG BH nas redes sociais para acompanhar os próximos encontros.',
        label: 'Ver WhatsApp e redes sociais',
        href: 'https://linktr.ee/gdgbh',
        color: 'border-google-blue',
    },
    {
        title: 'Palestrar',
        description:
            'Compartilhe um projeto ou uma experiência. Envie o tema, um resumo e para quem é a sua palestra.',
        label: 'Propor palestra',
        href: contactLink('Proposta de palestra para o GDG BH', 'Tema: \nResumo: \nPúblico: '),
        color: 'border-google-red',
    },
    {
        title: 'Apoiar o GDG BH',
        description:
            'Sua empresa pode ceder um espaço, oferecer o café ou patrocinar um encontro. Conheça quem já participou.',
        label: 'Ver opções de apoio',
        href: '/#patrocinio',
        color: 'border-google-green',
    },
];

export default function Participation() {
    return (
        <section id="participe" className="bg-white">
            <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    Há mais de um jeito de participar
                </h2>
                <div className="mt-9 grid gap-8 md:grid-cols-3">
                    {ways.map(({ title, description, label, href, color }) => (
                        <div key={title} className={`flex flex-col border-t-4 pt-4 ${color}`}>
                            <h3 className="text-xl font-semibold">{title}</h3>
                            <p className="mb-5 mt-2 flex-1 leading-relaxed text-slate-600">
                                {description}
                            </p>
                            <Link
                                to={href}
                                className="inline-flex w-fit items-center gap-2 font-medium text-blue-700 hover:underline"
                            >
                                {label}
                                <ArrowRight size={17} aria-hidden="true" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
