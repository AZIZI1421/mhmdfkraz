import React from 'react';
import AppImage from '@/components/ui/AppImage';

const skills = [
'TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL',
'Prisma', 'Docker', 'AWS', 'Tailwind CSS', 'GraphQL',
'Redis', 'Git'];


export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-10 bg-background">
      <div className="max-w-7xl mx-auto">

        {/* Section label */}
        <div className="scroll-fade mb-16">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-3">
            01 — Tentang Saya
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
            Program adalah seni <br className="hidden md:block" />
            <span className="text-muted-foreground">untuk menemukan error.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* ProfileCard — col-1, row-span-2 */}
          <div className="scroll-fade scroll-fade-d1 card-rounded overflow-hidden bg-card border border-border row-span-2 min-h-[480px] relative group">
            <AppImage
              src="/assets/images/WhatsApp_Image_2026-04-29_at_22.26.55-1777476443455.jpeg"
              alt="Muhamad Fikri Azizi, full-stack developer, professional profile photo"
              fill
              className="object-cover object-center photo-hover"
              sizes="(max-width: 768px) 100vw, 50vw" />

            {/* Bottom overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <p className="text-[10px] uppercase tracking-widest text-white/60 mb-1">Based in</p>
              <p className="text-lg font-semibold">Indramayu, Indonesia</p>
            </div>
          </div>

          {/* BioCard — col-2, row-1 */}
          <div className="scroll-fade scroll-fade-d2 card-rounded bg-card border border-border p-8 flex flex-col justify-between">
            <div>
              <div className="section-divider" />
              <h3 className="text-xl font-bold tracking-tight text-foreground mb-4">
                Yow, hallo saya Azizi 👋
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Saya adalah seorang mahasiswa teknik industri yang masih belajar tentang membuat program dengan membangun aplikasi yang modern. Saya menyukai tantangan teknis dan percaya bahwa produk terbaik lahir dari perpaduan antara logika yang kuat dan estetika yang elegan. Saat tidak coding, saya bermain game untuk membuat suasana menjadi tidak jenuh dan refreshing sejenak.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-foreground animate-pulse-subtle" />
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
                Available for opportunities
              </span>
            </div>
          </div>

          {/* StatsCard — col-2, row-2 */}
          <div className="scroll-fade scroll-fade-d3 card-rounded bg-foreground text-primary-foreground p-8">
            <div className="grid grid-cols-2 gap-6">
              {[
              { value: '1+', label: 'Tahun Pengalaman' },
              { value: '5+', label: 'Proyek Selesai' },
              { value: '3', label: 'Klien Puas' },
              { value: '2', label: 'Open Source' }]?.
              map((s) =>
              <div key={s?.label}>
                  <div className="text-3xl font-bold tracking-tight text-white">{s?.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/50 mt-1">{s?.label}</div>
                </div>
              )}
            </div>
          </div>

          {/* SkillsCard — col-span-2 */}
          <div className="scroll-fade scroll-fade-d4 card-rounded bg-secondary border border-border p-8 col-span-1 md:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-5">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2.5">
              {skills?.map((skill) =>
              <span
                key={skill}
                className="skill-tag px-4 py-2 rounded-full border border-border bg-card text-foreground text-sm font-medium cursor-default">

                  {skill}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

}