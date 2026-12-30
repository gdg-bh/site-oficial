import { ChevronDown, ChevronLeft, Menu, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { pastEvents } from '../../../pastEvents';
import logoGdgBlack from '../../../assets/logos/logo-gdg-black.svg';

const sections = [
    { label: 'Sobre o GDG', id: 'about' },
    { label: 'Organizadores', id: 'organizadores' },
    { label: 'Patrocínio', id: 'patrocinio' },
    { label: 'Fale conosco', id: 'contato' },
];

export function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const mobileTrigger = useRef<HTMLButtonElement>(null);
    const [menu, setMenu] = useState<'hover' | 'open' | null>(null);
    const [activeYear, setActiveYear] = useState<number | null>(null);
    const navRef = useRef<HTMLElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const isOpen = menu !== null;

    const closeMenu = useCallback(() => {
        setMenu(null);
        setActiveYear(null);
    }, []);

    const closeNavigation = useCallback(() => {
        setMobileOpen(false);
        closeMenu();
    }, [closeMenu]);

    useEffect(() => {
        if (!isOpen && !mobileOpen) return;

        function closeOutside(event: PointerEvent) {
            if (!navRef.current?.contains(event.target as Node)) closeNavigation();
        }

        document.addEventListener('pointerdown', closeOutside);
        return () => document.removeEventListener('pointerdown', closeOutside);
    }, [isOpen, mobileOpen, closeNavigation]);

    return (
        <header className="bg-white shadow-soft sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 gap-2">
                <Link to="/" className="flex items-center">
                    <img
                        src={logoGdgBlack}
                        alt="Google Developer Group Belo Horizonte"
                        className="max-h-6 md:max-h-8 w-auto max-w-full"
                    />
                </Link>

                <nav
                    ref={navRef}
                    aria-label="Navegação principal"
                    className="shrink-0 text-google-gray"
                    onBlur={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget)) closeNavigation();
                    }}
                    onKeyDown={(event) => {
                        if (event.key !== 'Escape') return;
                        if (isOpen) {
                            closeMenu();
                            triggerRef.current?.focus();
                        } else if (mobileOpen) {
                            closeNavigation();
                            mobileTrigger.current?.focus();
                        }
                    }}
                >
                    <button
                        ref={mobileTrigger}
                        aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
                        aria-expanded={mobileOpen}
                        aria-controls="main-menu"
                        onClick={() => {
                            if (mobileOpen) closeNavigation();
                            else setMobileOpen(true);
                        }}
                        className="lg:hidden p-2 hover:text-google-blue"
                    >
                        {mobileOpen ? <X /> : <Menu />}
                    </button>

                    <div
                        id="main-menu"
                        className={`${mobileOpen ? 'block' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto bg-white px-4 pb-3 shadow-lg lg:static lg:flex lg:items-center lg:gap-6 xl:gap-8 lg:max-h-none lg:overflow-visible lg:p-0 lg:shadow-none`}
                    >
                        {sections.map(({ label, id }) => (
                            <Link
                                key={id}
                                to={`/#${id}`}
                                onClick={closeNavigation}
                                className="block py-3 hover:text-google-blue focus-visible:text-google-blue"
                            >
                                {label}
                            </Link>
                        ))}
                        <div
                            className="relative"
                            onPointerEnter={(event) => {
                                if (event.pointerType === 'mouse' && !mobileOpen) setMenu('hover');
                            }}
                            onPointerLeave={(event) => {
                                if (event.pointerType === 'mouse' && !mobileOpen) closeMenu();
                            }}
                            onBlur={(event) => {
                                if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
                            }}
                        >
                            <button
                                ref={triggerRef}
                                aria-expanded={isOpen}
                                onClick={() => {
                                    if (menu === 'open') closeMenu();
                                    else setMenu('open');
                                }}
                                className="flex items-center gap-1 py-3 w-full justify-between hover:text-google-blue aria-expanded:text-google-blue"
                            >
                                Eventos
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                                />
                            </button>

                            {isOpen && (
                                <div className="lg:absolute lg:top-full lg:right-0 lg:pt-2 lg:w-36">
                                    <ul className="rounded-lg bg-white shadow-lg border border-gray-100 py-1">
                                        {pastEvents.map(({ year, events }) => (
                                            <li
                                                key={year}
                                                className="relative"
                                                onPointerEnter={(event) => {
                                                    if (event.pointerType === 'mouse')
                                                        setActiveYear(year);
                                                }}
                                            >
                                                <button
                                                    aria-expanded={activeYear === year}
                                                    onClick={(event) => {
                                                        if (
                                                            event.nativeEvent instanceof
                                                                PointerEvent &&
                                                            event.nativeEvent.pointerType ===
                                                                'mouse'
                                                        ) {
                                                            setActiveYear(year);
                                                        } else {
                                                            setActiveYear(
                                                                activeYear === year ? null : year
                                                            );
                                                        }
                                                    }}
                                                    className="group flex items-center justify-between w-full px-4 py-2.5 hover:bg-gray-50 aria-expanded:bg-blue-50 aria-expanded:text-google-blue"
                                                >
                                                    <ChevronLeft className="hidden lg:block w-4 h-4" />
                                                    {year}
                                                    <ChevronDown className="lg:hidden w-4 h-4 group-aria-expanded:rotate-180" />
                                                </button>

                                                {activeYear === year && (
                                                    <ul className="pl-3 lg:pl-0 lg:absolute lg:right-full lg:-top-1 lg:w-64 lg:py-1 lg:bg-white lg:rounded-lg lg:shadow-lg lg:border lg:border-gray-100">
                                                        {events.map(({ name, path }) => (
                                                            <li key={path}>
                                                                <Link
                                                                    to={path}
                                                                    onClick={closeNavigation}
                                                                    className="block px-4 py-2.5 hover:bg-gray-50 hover:text-google-blue focus-visible:text-google-blue"
                                                                >
                                                                    {name}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
}
