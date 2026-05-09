'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang', href: '#about' },
  { label: 'Pengalaman', href: '#experience' },
  { label: 'Kontak', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      // Determine active section
      const sections = ['home', 'about', 'experience', 'contact'];
      for (const id of [...sections]?.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el?.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on scroll
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    window.addEventListener('scroll', close, { once: true });
    return () => window.removeEventListener('scroll', close);
  }, [menuOpen]);

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'nav-scrolled py-4' : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <AppLogo
            size={32}
            className="transition-transform duration-300 group-hover:scale-105"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />
          <span
            className={`font-bold text-lg tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-foreground' : 'text-white'
            }`}
          >
            Muhamad Fikri Azizi
          </span>
        </a>

        {/* Desktop nav — capsule */}
        <nav className={`hidden md:flex items-center gap-1 p-1.5 rounded-full border transition-all duration-300 ${
          scrolled
            ? 'bg-secondary border-border' :'bg-white/10 border-white/15 backdrop-blur-md'
        }`}>
          {navLinks?.map((link) => {
            const sectionId = link?.href?.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link?.href}
                href={link?.href}
                className={`px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all duration-200 ${
                  isActive
                    ? scrolled
                      ? 'bg-foreground text-primary-foreground'
                      : 'bg-white text-black'
                    : scrolled
                    ? 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link?.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className={`hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 btn-primary ${
            scrolled
              ? 'bg-foreground text-primary-foreground'
              : 'bg-white text-black'
          }`}
        >
          Hubungi
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          className={`md:hidden p-2.5 rounded-full border transition-all duration-200 ${
            scrolled
              ? 'border-border bg-secondary text-foreground'
              : 'border-white/20 bg-white/10 text-white backdrop-blur-md'
          }`}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          )}
        </button>
      </div>
      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="md:hidden mobile-menu-enter absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-t border-border shadow-xl">
          <nav className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-1">
            {navLinks?.map((link) => (
              <a
                key={link?.href}
                href={link?.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3.5 rounded-xl text-sm font-semibold text-foreground hover:bg-secondary transition-colors min-h-[44px] flex items-center"
              >
                {link?.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 px-4 py-3.5 rounded-xl text-sm font-semibold bg-foreground text-primary-foreground text-center min-h-[44px] flex items-center justify-center btn-primary"
            >
              Hubungi Saya
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}