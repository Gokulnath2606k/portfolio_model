import { useState, useRef, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/resumeData';

interface HeroSectionProps {
  onOpenMessageModal: () => void;
}

export function HeroSection({ onOpenMessageModal }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [lookOffset, setLookOffset] = useState({ x: 0, y: 0, rotateX: 0, rotateY: 0 });
  const [portraitError, setPortraitError] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setLookOffset({
      x: relX * 18,
      y: relY * 14,
      rotateY: relX * 10,
      rotateX: -relY * 8,
    });
  };

  const handleMouseLeave = () => {
    setLookOffset({ x: 0, y: 0, rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Hero Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-hand text-2xl sm:text-3xl text-[#E85A34] font-semibold tracking-wide"
            >
              Hi there, I&apos;m
            </motion.p>

            <div className="relative inline-block">
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl sm:text-7xl lg:text-[5.25rem] font-extrabold tracking-[-0.035em] leading-[0.98] text-[#1C1A17]"
                style={{ textWrap: 'balance' }}
              >
                {PROFILE.firstName}
              </motion.h1>

              {/* Signature Animated Coral Hand-Drawn Underline */}
              <svg
                viewBox="0 0 320 20"
                fill="none"
                aria-hidden="true"
                className="w-48 sm:w-64 h-5 mt-1 text-[#E85A34]"
              >
                <motion.path
                  d="M4 13.5C68 5.5 198 3.5 315 11.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg leading-relaxed text-[#524B44] max-w-xl"
            >
              <strong className="font-bold text-[#1C1A17]">{PROFILE.roleHeadline}</strong>{' '}
              <span aria-hidden="true" className="text-[#E85A34] mx-1">
                ·
              </span>{' '}
              {PROFILE.heroSummary}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E85A34] hover:bg-[#D44B27] text-white text-sm font-semibold shadow-sm transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E85A34]"
              >
                <span>See my work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenMessageModal}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-transparent hover:bg-[#EFE8DC] text-[#1C1A17] text-sm font-semibold border border-[#1C1A17]/18 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E85A34]"
              >
                <span>Message me</span>
              </button>

              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-[#655E56] hover:text-[#E85A34] transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </motion.div>
          </div>

          {/* Right Interactive Portrait Column */}
          <div className="lg:col-span-5 relative flex flex-col items-center lg:items-end">
            {/* Playful Handwritten Cursor Cue (from reference video) */}
            <div className="hidden sm:flex items-start gap-1 self-start lg:self-start lg:-ml-8 mb-2 select-none pointer-events-none">
              <p className="font-hand text-xl leading-tight text-[#E85A34] -rotate-6">
                move your cursor,
                <br />
                I&apos;ll look at it!
              </p>
              <svg
                viewBox="0 0 64 46"
                fill="none"
                aria-hidden="true"
                className="w-12 h-10 text-[#E85A34] mt-3"
              >
                <path
                  d="M4 6C24 6 42 15 54 38"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M44 35L55 39L56 27"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Warm Organic Arch Backdrop + Interactive Tilting Portrait */}
            <div className="relative w-full max-w-[360px] sm:max-w-[390px] aspect-[4/4.3] flex items-end justify-center">
              {/* Soft Organic Peach Arch behind portrait */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 bottom-0 top-6 rounded-t-[190px] rounded-b-[36px] bg-gradient-to-b from-[#EDE1D0] to-[#E6D6C1]"
              />

              {/* Subtle floating coral accent circle that subtly reacts to cursor */}
              <motion.div
                aria-hidden="true"
                animate={{ x: -lookOffset.x * 0.7, y: -lookOffset.y * 0.7 }}
                transition={{ type: 'spring', stiffness: 160, damping: 20 }}
                className="absolute -right-2 top-12 w-12 h-12 rounded-full bg-[#E85A34]/90 shadow-sm pointer-events-none"
              />

              {/* Tilting Framed Portrait */}
              <motion.div
                animate={{
                  x: lookOffset.x * 0.55,
                  y: lookOffset.y * 0.45,
                  rotateX: lookOffset.rotateX,
                  rotateY: lookOffset.rotateY,
                }}
                transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                style={{ perspective: 900 }}
                className="relative z-10 w-[86%] h-[92%] rounded-t-[168px] rounded-b-[28px] overflow-hidden bg-white p-2.5 shadow-[0_18px_40px_-18px_rgba(28,26,23,0.22)] border border-[#1C1A17]/8"
              >
                <div className="w-full h-full rounded-t-[158px] rounded-b-[20px] overflow-hidden bg-[#C7DFEF] relative">
                  {!portraitError ? (
                    <motion.img
                      src={PROFILE.portraitImage}
                      alt={`${PROFILE.fullName} portrait`}
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitError(true)}
                      animate={{
                        scale: 1.04,
                        x: lookOffset.x * 0.35,
                        y: lookOffset.y * 0.25,
                      }}
                      transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#EFE8DC] text-[#1C1A17] p-6 text-center">
                      <span className="text-4xl font-extrabold tracking-tight">GK</span>
                      <span className="text-sm text-[#655E56] mt-2">{PROFILE.fullName}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Full-Width Proof & Quick Metrics Row Below the Split */}
        <div className="mt-14 pt-8 border-t border-[#1C1A17]/10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1C1A17] tabular-nums">
                {metric.value}
              </span>
              <span className="text-sm text-[#655E56] mt-0.5">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
