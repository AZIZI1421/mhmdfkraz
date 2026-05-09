import React from 'react';

const experiences = [
  {
    role: 'Full-Stack Developer',
    company: 'Freelance / Independent',
    period: '2024 — Sekarang',
    type: 'Full-time',
    description:
      'Membangun aplikasi web modern sebagai developer independen. Mengerjakan berbagai proyek mulai dari landing page hingga aplikasi full-stack dengan teknologi terkini.',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
  },
];

const education = [
  {
    degree: 'S1 Teknik Industri',
    institution: 'Universitas Muhammadiyah Surakarta',
    period: '2024 — Sekarang',
    gpa: '',
    description:
      'Mempelajari rekayasa sistem industri, manajemen produksi, dan pengembangan teknologi. Aktif mengembangkan kemampuan pemrograman dan membangun aplikasi modern.',
  },
  {
    degree: 'DICODING Certified Developer',
    institution: 'Dicoding',
    period: '2024',
    gpa: 'Developer Certificate',
    description:
      'Sertifikasi resmi dari Dicoding untuk pengembangan aplikasi modern, mencakup fundamental programming hingga pengembangan web dan mobile.',
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 md:py-32 px-6 md:px-10 bg-secondary border-t border-border"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section label */}
        <div className="scroll-fade mb-16">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-3">
            02 — Pengalaman & Pendidikan
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
            Perjalanan karir yang <br className="hidden md:block" />
            <span className="text-muted-foreground">terus berkembang.</span>
          </h2>
        </div>

        {/* ── Two-column asymmetric layout ── */}
        <div className="grid lg:grid-cols-[1fr_420px] gap-12 lg:gap-16 items-start">

          {/* Left — Experience Timeline */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-8 scroll-fade">
              Pengalaman Kerja
            </p>
            <div className="relative pl-8">
              {/* Vertical line */}
              <div className="timeline-line" />

              <div className="space-y-10">
                {experiences?.map((exp, i) => (
                  <div
                    key={exp?.company}
                    className={`scroll-fade scroll-fade-d${i + 1} exp-card relative bg-card border border-border card-rounded p-7`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute -left-[2.15rem] top-7 w-3 h-3 rounded-full bg-foreground border-2 border-background" />

                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-foreground tracking-tight">{exp?.role}</h3>
                        <p className="text-sm font-medium text-muted-foreground mt-0.5">{exp?.company}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-xs font-medium text-foreground bg-muted px-3 py-1 rounded-full">
                          {exp?.period}
                        </span>
                        <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1.5">{exp?.type}</p>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {exp?.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp?.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-[11px] font-medium rounded-full border border-border text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Education Cards (sticky companion) */}
          <div className="lg:sticky lg:top-28">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-8 scroll-fade">
              Pendidikan & Sertifikasi
            </p>
            <div className="space-y-5">
              {education?.map((edu, i) => (
                <div
                  key={edu?.degree}
                  className={`scroll-fade scroll-fade-d${i + 1} exp-card bg-card border border-border card-rounded p-6`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center flex-shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                        <path strokeLinecap="round" d="M6 12v5c3.33 2 8.67 2 12 0v-5" />
                      </svg>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">
                      {edu?.period}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-foreground tracking-tight mb-1">{edu?.degree}</h3>
                  <p className="text-sm font-medium text-muted-foreground mb-1">{edu?.institution}</p>
                  {edu?.gpa && (
                    <p className="text-[11px] font-bold uppercase tracking-widest text-foreground/60 mb-3">{edu?.gpa}</p>
                  )}
                  <p className="text-xs text-muted-foreground leading-relaxed">{edu?.description}</p>
                </div>
              ))}
            </div>

            {/* CV download CTA */}
            <div className="scroll-fade scroll-fade-d4 mt-6 p-6 card-rounded bg-foreground text-primary-foreground">
              <p className="text-sm font-bold mb-1">Unduh CV Lengkap</p>
              <p className="text-xs text-white/60 mb-4">
                Dokumen PDF berisi riwayat lengkap pengalaman dan keterampilan.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs font-semibold btn-primary"
              >
                Download CV
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}