'use client';

import { useEffect } from 'react';

export default function ScrollRevealInit() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.scroll-fade');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.08,
      }
    );

    elements?.forEach((el) => observer?.observe(el));

    return () => {
      elements?.forEach((el) => observer?.unobserve(el));
    };
  }, []);

  return null;
}