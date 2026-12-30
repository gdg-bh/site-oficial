import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { BasePage } from './pages/BasePage';
import { Home } from './pages/Home';
import { DevFest } from './pages/DevFest';
import { DevFest2024 } from './pages/DevFest2024';
import { DevFest2026 } from './pages/DevFest2026';
import { BuildWithAI2024 } from './pages/BuildWithAI2024';
import { BuildWithAI2025 } from './pages/BuildWithAI2025';
import { BuildWithAI2026 } from './pages/BuildWithAI2026';
import { GoogleIO2026 } from './pages/GoogleIO2026';
import { GoogleIO2025 } from './pages/GoogleIO2025';
import { GoogleIO2024 } from './pages/GoogleIO2024';
import { GoogleIO2023 } from './pages/GoogleIO2023';
import { GDGBHMeet } from './pages/GDGBHMeet';
import { GDGBHMeet2 } from './pages/GDGBHMeet2';
import { IWD2026 } from './pages/IWD2026';


function ScrollToDestination() {
    const { pathname, hash, key } = useLocation();

    useEffect(() => {
        const section = pathname === '/' && hash && document.getElementById(hash.slice(1));
        if (section) {
            section.scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    ? 'instant'
                    : 'smooth',
            });
        } else {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
    }, [pathname, hash, key]);

    return null;
}

export function AppRoutes() {
    return (
        <BrowserRouter>
            <ScrollToDestination />
            <Routes>
                <Route path="/" element={<BasePage />}>
                    <Route index element={<Home />} />
                    <Route path="/devfest" element={<DevFest />} />
                    <Route path="/devfest-2024" element={<DevFest2024 />} />
                    <Route path="/devfest-2026" element={<DevFest2026 />} />
                    <Route path="/build-with-ai-2024" element={<BuildWithAI2024 />} />
                    <Route path="/build-with-ai-2025" element={<BuildWithAI2025 />} />
                    <Route path="/build-with-ai-2026" element={<BuildWithAI2026 />} />
                    <Route path="/google-io-extended-2026" element={<GoogleIO2026 />} />
                    <Route path="/google-io-extended-2025" element={<GoogleIO2025 />} />
                    <Route path="/google-io-extended-2024" element={<GoogleIO2024 />} />
                    <Route path="/google-io-extended-2023" element={<GoogleIO2023 />} />
                    <Route path="/gdg-bh-meet-1" element={<GDGBHMeet />} />
                    <Route path="/gdg-bh-meet-2" element={<GDGBHMeet2 />} />
                    <Route path="/iwd-2026" element={<IWD2026 />} />
                    <Route path="*" element={<Home />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
