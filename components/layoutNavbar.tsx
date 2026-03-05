'use client';

import React from 'react';
import { Navbar, NavbarContent, NavbarItem } from "@heroui/react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { Kbd } from "@/components/ui/kbd";

// ============================================
// LAYOUT NAVBAR — Overlay, liquid glass
// ============================================

const NAV_LINKS = [
        { label: 'Home' },
        { label: 'Demo' },
        { label: 'Blog' },
        { label: 'Docs' },
        { label: 'Pricing' },
        { label: 'About' },
];

const LayoutNavbar: React.FC = () => {
        const [hidden, setHidden] = React.useState(false);

        // Shortcut Ctrl+Space
        React.useEffect(() => {
                const handleKeyDown = (e: KeyboardEvent) => {
                        if (e.ctrlKey && e.code === 'Space') {
                                e.preventDefault();
                                setHidden(prev => !prev);
                        }
                };
                window.addEventListener('keydown', handleKeyDown);
                return () => window.removeEventListener('keydown', handleKeyDown);
        }, []);

        const toggleNavbar = () => setHidden(prev => !prev);

        return (
                <>
                        {/* Navbar con animazione slide */}
                        <div
                                className={`fixed top-0 left-0 right-0 transition-transform duration-500 ease-in-out z-40 ${hidden ? '-translate-y-full' : 'translate-y-0'
                                        }`}
                        >
                                <div className="w-full px-6 pt-4 flex justify-center">
                                        <Navbar
                                                className="max-w-3xl rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl"
                                                height="3rem"
                                                maxWidth="full"
                                        >
                                                {/* Nav links — centrati */}
                                                <NavbarContent justify="center" className="gap-1">
                                                        {NAV_LINKS.map(link => (
                                                                <NavbarItem key={link.label}>
                                                                        <a
                                                                                href="#"
                                                                                onClick={(e) => e.preventDefault()}
                                                                                className="px-3 py-1 text-sm text-white/70 hover:text-white rounded-lg hover:bg-white/10 transition-all duration-200"
                                                                        >
                                                                                {link.label}
                                                                        </a>
                                                                </NavbarItem>
                                                        ))}
                                                </NavbarContent>

                                                {/* Toggle hide + shortcut hint — a destra */}
                                                <NavbarContent justify="end" className="gap-2">
                                                        <NavbarItem>
                                                                <div className="flex items-center gap-1 opacity-40">
                                                                        <Kbd>ctrl</Kbd>
                                                                        <span className="text-white/60 text-xs">+</span>
                                                                        <Kbd>space</Kbd>
                                                                </div>
                                                        </NavbarItem>
                                                        <NavbarItem>
                                                                <button
                                                                        aria-label="Hide navbar"
                                                                        onClick={toggleNavbar}
                                                                        style={{ width: 28, height: 28, borderRadius: '50%' }}
                                                                        className="flex items-center justify-center bg-white/10 border border-white/25 backdrop-blur-lg shadow-md text-white hover:bg-white/20 transition-all duration-200"
                                                                >
                                                                        <ChevronUp size={14} />
                                                                </button>
                                                        </NavbarItem>
                                                </NavbarContent>
                                        </Navbar>
                                </div>
                        </div>

                        {/* Toggle button quando navbar è nascosta — cerchio perfetto */}
                        {hidden && (
                                <div
                                        style={{
                                                position: 'fixed',
                                                top: 12,
                                                left: '50%',
                                                transform: 'translateX(-50%)',
                                                zIndex: 50,
                                        }}
                                >
                                        <button
                                                aria-label="Show navbar"
                                                onClick={toggleNavbar}
                                                style={{ width: 28, height: 28, borderRadius: '50%' }}
                                                className="flex items-center justify-center bg-white/10 border border-white/25 backdrop-blur-lg shadow-md text-white hover:bg-white/20 transition-all duration-200"
                                        >
                                                <ChevronDown size={14} />
                                        </button>
                                </div>
                        )}
                </>
        );
};

export default LayoutNavbar;
