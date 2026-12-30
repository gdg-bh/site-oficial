import { contactLink } from '../contact';

export default function About() {
    return (
        <section id="about" className="bg-white px-5 py-12 text-center sm:px-8 md:py-16">
            <div className="mx-auto max-w-3xl">
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                    Sobre o{' '}
                    <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                        GDG BH
                    </span>
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-slate-700 sm:text-xl">
                    O GDG BH é uma comunidade de tecnologia de Belo Horizonte. Nossos eventos são
                    abertos a todas as pessoas que gostam de tecnologia ou têm curiosidade sobre o
                    assunto, mesmo que nunca tenham programado ou trabalhem em outra área.
                </p>
                <p className="mt-4 leading-relaxed text-slate-600">
                    Fazemos parte da rede mundial Google Developer Groups. Organizamos encontros,
                    palestras e oficinas em que você pode conhecer pessoas, tirar dúvidas,
                    experimentar novas ferramentas e compartilhar o que aprendeu.
                </p>
            </div>
        </section>
    );
}

export function CodeOfConduct() {
    return (
        <section id="conduta" className="bg-white px-5 py-14 sm:px-8 md:py-20">
            <div className="mx-auto max-w-4xl">
                <h2 className="text-3xl font-bold tracking-tight">Código de conduta</h2>
                <p className="mt-5 leading-relaxed text-slate-600">
                    Respeite as diferenças, ouça sem interromper e peça permissão antes de
                    fotografar ou gravar alguém. Nos encontros e nos canais da comunidade, trate
                    cada pessoa com respeito. Assédio, intimidação e discriminação não têm espaço
                    aqui.
                </p>
                <p className="mt-4 leading-relaxed text-slate-600">
                    Se você presenciar ou passar por uma situação de desrespeito, procure a equipe
                    organizadora no evento ou escreva para nós.
                </p>
                <a
                    href={contactLink('Código de conduta do GDG BH')}
                    className="mt-5 inline-block font-medium text-blue-700 hover:underline"
                >
                    Falar com a organização
                </a>
            </div>
        </section>
    );
}
