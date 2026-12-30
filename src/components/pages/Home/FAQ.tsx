import { Plus } from 'lucide-react';
import { contactLink, eventsUrl } from './contact';

const questions = [
    {
        question: 'Quem pode participar dos eventos do GDG BH?',
        answer: 'Os eventos são abertos a quem tem interesse ou curiosidade por tecnologia. Você não precisa saber programar, ter formação técnica ou trabalhar na área. Confira na página de cada evento como se inscrever.',
    },
    {
        question: 'Os eventos são gratuitos?',
        answer: 'O valor depende do evento. Consulte a página de inscrição de cada edição para conferir o preço, os lotes e as vagas disponíveis.',
    },
    {
        question: 'Posso levar alguém comigo?',
        answer: 'Convide quem quiser e confira as regras da edição. Quando houver inscrição individual, cada pessoa deve reservar sua vaga.',
    },
    {
        question: 'Como faço para palestrar?',
        answer: (
            <>
                Envie uma{' '}
                <a
                    className="text-blue-700 underline"
                    href={contactLink('Proposta de palestra para o GDG BH')}
                >
                    proposta à organização
                </a>{' '}
                com o tema, um breve resumo e o público que você quer alcançar. Se o evento tiver
                uma chamada aberta, siga as orientações da edição.
            </>
        ),
    },
    {
        question: 'Como fico sabendo dos próximos encontros?',
        answer: (
            <>
                Confira as datas e inscrições na{' '}
                <a href={eventsUrl} className="text-blue-700 underline">
                    página do GDG BH no Bevy
                </a>{' '}
                ou acompanhe os canais da comunidade no rodapé.
            </>
        ),
    },
];

export default function FAQ() {
    return (
        <section id="faq" className="bg-[#eff4fb] px-5 py-14 sm:px-8 md:py-20">
            <div className="mx-auto max-w-4xl">
                <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">
                    Dúvidas frequentes
                </h2>
                {questions.map(({ question, answer }) => (
                    <details
                        key={question}
                        className="group border-t border-slate-200 last:border-b"
                    >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium hover:text-blue-700 [&::-webkit-details-marker]:hidden">
                            {question}
                            <Plus
                                aria-hidden="true"
                                className="shrink-0 text-blue-700 transition-transform group-open:rotate-45"
                                size={22}
                            />
                        </summary>
                        <p className="max-w-2xl pb-6 leading-relaxed text-slate-600">{answer}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}
