import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Maximize2, Sparkles, X } from 'lucide-react';
import {
  KNOWLEDGE_HIGHLIGHTS,
  PORTFOLIO_ASSETS,
  SKILL_HIGHLIGHTS,
} from '../data/portfolio';
import { ImperialDivider, MeanderCorners, ResilientImage } from './ImperialDecor';

export const AchievementsSection: React.FC = () => {
  const [certOpen, setCertOpen] = useState(false);

  useEffect(() => {
    if (!certOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [certOpen]);

  return (
    <section
      id="achievements"
      className="relative z-20 overflow-hidden bg-gradient-to-b from-[#050203] via-[#1B0509] to-[#050203] py-24 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(217,20,36,0.26)_0%,transparent_62%)]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#E6B84C]">
            Continuous Growth
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-bold tracking-[0.03em] text-[#FFE07D]">
            Achievements &amp; Learning
          </h2>

          <div className="mt-4 space-y-1">
            <h3 className="text-lg font-bold text-[#F7F3EA]">Canva Design School</h3>
            <p className="font-mono-tabular text-xs text-[#E6B84C]/90">
              Currently Learning · 2026
            </p>
          </div>

          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-[1.75] text-[#D8CFC3]">
            I&apos;m continuously learning and improving my design skills through Canva
            Design School, tutorials, and hands-on practice. Every new lesson and
            experiment helps me understand design principles, explore creative
            possibilities, and develop my visual skills.
          </p>

          <ImperialDivider className="mx-auto mt-7 max-w-xs" />
        </motion.div>

        {/* Exact Original AI Fundamentals 2026 Certification Asset */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => setCertOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setCertOpen(true);
            }
          }}
          aria-label="Open full view of AI Fundamentals 2026 certification"
          className="group relative mt-12 cursor-pointer overflow-hidden rounded-2xl border border-[#E11D2E]/45 bg-[#100508] p-3 shadow-[0_28px_75px_rgba(0,0,0,0.85)] transition-all duration-300 hover:border-[#FF2436] hover:shadow-[0_28px_80px_rgba(0,0,0,0.9),0_0_32px_rgba(255,36,54,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE07D]"
        >
          <MeanderCorners size={18} className="text-[#FF2436]/80" />
          <div className="mb-3 h-1 w-full bg-gradient-to-r from-[#FF2436] via-[#E6B84C] to-[#FF2436] shadow-[0_0_12px_rgba(255,36,54,0.55)]" />

          <div className="relative overflow-hidden rounded-lg bg-[#FFFFFF]">
            <ResilientImage
              src={PORTFOLIO_ASSETS.aiCertificate}
              alt="AI Fundamentals 2026 certification screen for Sendy Pandji Prasetyo"
              titleFallback="AI Fundamentals 2026"
              className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </div>

          <div className="mt-3 flex items-center justify-between px-2 text-xs text-[#C7BDB0]">
            <span>AI Fundamentals 2026 · Canva Design School</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#FFE07D]">
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Full</span>
            </span>
          </div>
        </motion.div>

        {/* Knowledge & Skill Cards matching bagian_achivment_25af9538.jpg */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Knowledge Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="rounded-2xl border border-[#E11D2E]/30 bg-[#110508] p-7 shadow-[0_18px_48px_rgba(0,0,0,0.65)] transition-colors hover:border-[#FF2436]/65"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#4E0710] text-[#FFE07D] shadow-[0_0_16px_rgba(255,36,54,0.22)]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-[#F7F3EA]">
                  Knowledge
                </h3>
                <p className="text-xs font-medium text-[#E6B84C]">New learnings</p>
              </div>
            </div>

            <ol className="mt-6 space-y-3.5">
              {KNOWLEDGE_HIGHLIGHTS.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 text-sm leading-relaxed text-[#E3DBD0]"
                >
                  <span className="font-mono-tabular mt-0.5 text-xs font-bold text-[#FFE07D]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* Skill Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="rounded-2xl border border-[#E11D2E]/30 bg-[#110508] p-7 shadow-[0_18px_48px_rgba(0,0,0,0.65)] transition-colors hover:border-[#FF2436]/65"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#4E0710] text-[#FFE07D] shadow-[0_0_16px_rgba(255,36,54,0.22)]">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-[#F7F3EA]">
                  Skill
                </h3>
                <p className="text-xs font-medium text-[#E6B84C]">
                  Practical abilities
                </p>
              </div>
            </div>

            <ol className="mt-6 space-y-3.5">
              {SKILL_HIGHLIGHTS.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 text-sm leading-relaxed text-[#E3DBD0]"
                >
                  <span className="font-mono-tabular mt-0.5 text-xs font-bold text-[#FFE07D]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Lightbox for Original Certificate Screenshot */}
      <AnimatePresence>
        {certOpen && (
          <motion.div
            key="cert-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCertOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="AI Fundamentals 2026 full preview"
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#040102]/94 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl border border-[#FF2436]/65 bg-[#0E0407] p-3 shadow-[0_32px_90px_rgba(0,0,0,0.92),0_0_32px_rgba(217,20,36,0.28)]"
            >
              <button
                type="button"
                onClick={() => setCertOpen(false)}
                aria-label="Close certificate preview"
                className="absolute top-5 right-5 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E11D2E]/50 bg-[#050203]/90 text-[#F7F3EA] transition-colors hover:border-[#FF2436] hover:text-[#FFE07D]"
              >
                <X className="h-5 w-5" />
              </button>

              <ResilientImage
                src={PORTFOLIO_ASSETS.aiCertificate}
                alt="AI Fundamentals 2026 certification screen for Sendy Pandji Prasetyo"
                titleFallback="AI Fundamentals 2026"
                className="max-h-[82vh] w-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
