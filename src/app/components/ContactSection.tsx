'use client';

import React, { useState } from 'react';

const socials = [
  {
    name: 'GitHub',
    handle: '@mhmdfkraz',
    href: 'https://github.com/mhmdfkraz',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    handle: '@mhmdfkraz',
    href: 'https://linkedin.com/in/mhmdfkraz',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: 'Twitter / X',
    handle: '@mhmdfkraz',
    href: 'https://twitter.com/mhmdfkraz',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'Email',
    handle: 'mhmdfkraz@gmail.com',
    href: 'mailto:mhmdfkraz@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 7l10 7 10-7" />
      </svg>
    ),
  },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Mock submit handler — connect to backend/email service here
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-10 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto">

        {/* Section label */}
        <div className="scroll-fade mb-16">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-3">
            03 — Kontak
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
            Mari berkolaborasi <br className="hidden md:block" />
            <span className="text-muted-foreground">dan membangun bersama.</span>
          </h2>
        </div>

        {/* ── Split layout ── */}
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">

          {/* Left — Info + Socials */}
          <div>
            <div className="scroll-fade mb-10">
              <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
                Terbuka untuk peluang kerja full-time, freelance, atau kolaborasi
                proyek. Jangan ragu untuk menghubungi saya — saya selalu senang
                berbicara tentang teknologi dan ide baru.
              </p>
            </div>

            {/* Contact details */}
            <div className="scroll-fade scroll-fade-d1 space-y-4 mb-10">
              <div className="flex items-center gap-4 p-4 card-rounded border border-border bg-card">
                <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M2 7l10 7 10-7" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Email</p>
                  <p className="text-sm font-medium text-foreground">mhmdfkraz@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 card-rounded border border-border bg-card">
                <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Lokasi</p>
                  <p className="text-sm font-medium text-foreground">Indramayu, Indonesia</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 card-rounded border border-border bg-card">
                <div className="w-10 h-10 rounded-xl bg-foreground flex items-center justify-center flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Respons</p>
                  <p className="text-sm font-medium text-foreground">Biasanya dalam 24 jam</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="scroll-fade scroll-fade-d2">
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground mb-4">
                Media Sosial
              </p>
              <div className="grid grid-cols-2 gap-3">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link flex items-center gap-3 p-4 card-rounded border border-border bg-card text-foreground"
                  >
                    <span className="flex-shrink-0">{s.icon}</span>
                    <div>
                      <p className="text-xs font-semibold">{s.name}</p>
                      <p className="text-[10px] text-muted-foreground">{s.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Contact Form */}
          <div className="scroll-fade scroll-fade-d2">
            <div className="card-rounded border border-border bg-card p-8 md:p-10">
              <h3 className="text-xl font-bold text-foreground tracking-tight mb-2">Kirim Pesan</h3>
              <p className="text-sm text-muted-foreground mb-8">
                Isi form di bawah dan saya akan segera membalas.
              </p>

              {status === 'sent' ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-foreground flex items-center justify-center mx-auto mb-4">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p className="text-lg font-bold text-foreground mb-2">Pesan Terkirim!</p>
                  <p className="text-sm text-muted-foreground">
                    Terima kasih telah menghubungi saya. Saya akan membalas segera.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-sm font-medium text-foreground underline underline-offset-4 hover:no-underline"
                  >
                    Kirim pesan lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" autoComplete="off">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
                      Nama Lengkap
                    </label>
                    <input
                      suppressHydrationWarning
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Budi Santoso"
                      className="form-input w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
                      Alamat Email
                    </label>
                    <input
                      suppressHydrationWarning
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="budi@contoh.com"
                      className="form-input w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
                      Pesan
                    </label>
                    <textarea
                      suppressHydrationWarning
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Halo Azizi, saya tertarik untuk..."
                      className="form-input w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    suppressHydrationWarning
                    className="btn-primary w-full py-3.5 rounded-full bg-foreground text-primary-foreground font-semibold text-sm tracking-tight disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity="0.25" />
                          <path d="M21 12a9 9 0 01-9 9" />
                        </svg>
                        Mengirim...
                      </span>
                    ) : (
                      'Kirim Pesan'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}