import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden">

      {/* ── Background photo ── */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="/assets/images/Gemini_Generated_Image_p48xihp48xihp48x-1778300199812.png"
          alt="Karakter anime hitam putih, ilustrasi digital seorang developer"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw" />

        {/* Dark scrim — ensures white text is always readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20" />
        {/* Subtle horizontal vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/10" />
      </div>
      {/* ── Hero content ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 pb-20 md:pb-28 pt-36">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="animate-slide-in-1 mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white text-xs font-medium uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-subtle" />
              Full-Stack Developer
            </span>
          </div>

          {/* Main headline */}
          <h1 className="text-hero text-white animate-slide-in-2">
            Muhamad Fikri<br />
            <span className="text-white/70">Azizi</span>
          </h1>

          {/* Tagline */}
          <p className="text-hero-sub text-white/75 mt-6 max-w-xl animate-slide-in-3 leading-relaxed">
            Membangun pengalaman digital yang elegan dan fungsional —
            dari backend yang kokoh hingga tampilan yang memukau.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mt-10 animate-slide-in-4">
            <a
              href="#contact"
              className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm tracking-tight">

              Hubungi Saya
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#about"
              className="btn-outline inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/30 text-white font-semibold text-sm tracking-tight">

              Lihat Profil
            </a>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div className="mt-16 flex flex-wrap gap-10 md:gap-16 animate-slide-in-4">
          {[
          { value: '1+', label: 'Tahun Pengalaman' },
          { value: '5+', label: 'Proyek Selesai' },
          { value: '3', label: 'Klien Puas' },
          { value: '2', label: 'Open Source' }]?.
          map((stat) =>
          <div key={stat?.label} className="text-white">
              <div className="text-2xl md:text-3xl font-bold tracking-tight">{stat?.value}</div>
              <div className="text-[10px] uppercase tracking-widest text-white/50 mt-1">{stat?.label}</div>
            </div>
          )}
        </div>
      </div>
      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-slide-in-4">
        <span className="text-[10px] uppercase tracking-widest text-white/40">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>);

}