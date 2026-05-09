import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

          {/* Logo + name */}
          <div className="flex items-center gap-2.5">
            <AppLogo size={28} />
            <span className="font-bold text-sm tracking-tight text-foreground">
              Muhamad Fikri Azizi
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">Tentang</a>
            <a href="#experience" className="hover:text-foreground transition-colors">Pengalaman</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Kontak</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-muted-foreground">
            © 2026 Muhamad Fikri Azizi
          </p>
        </div>
      </div>
    </footer>
  );
}