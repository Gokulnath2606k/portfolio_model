import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, RotateCw } from 'lucide-react';
import { ABOUT_STATS, POLAROID_SIDES, PROFILE } from '../data/resumeData';

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  const cycleCard = () => {
    setActiveIndex((prev) => (prev + 1) % POLAROID_SIDES.length);
  };

  // Order cards from back to front for authentic stacked polaroid pile
  const orderedIndices = [
    (activeIndex + 3) % POLAROID_SIDES.length,
    (activeIndex + 2) % POLAROID_SIDES.length,
    (activeIndex + 1) % POLAROID_SIDES.length,
    activeIndex,
  ];

  const currentSide = POLAROID_SIDES[activeIndex];

  return (
    <section id="about" className="py-20 sm:py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Interactive Clickable Stacked Polaroid Deck */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[330px] h-[410px] sm:h-[430px] select-none">
              <AnimatePresence initial={false} mode="popLayout">
                {orderedIndices.map((idx, stackPos) => {
                  const card = POLAROID_SIDES[idx];
                  const isTop = stackPos === orderedIndices.length - 1;
                  const depthFromTop = orderedIndices.length - 1 - stackPos;
                  const tilt =
                    depthFromTop === 0
                      ? card.rotation
                      : depthFromTop === 1
                        ? -5.5
                        : depthFromTop === 2
                          ? 4.8
                          : -2.2;
                  const offsetX =
                    depthFromTop === 0 ? 0 : depthFromTop === 1 ? -14 : depthFromTop === 2 ? 14 : -6;
                  const offsetY = depthFromTop * 6;
                  const scale = 1 - depthFromTop * 0.035;

                  return (
                    <motion.button
                      key={card.id}
                      type="button"
                      onClick={cycleCard}
                      aria-label={`View next role card. Currently showing ${card.roleTitle}`}
                      initial={{ scale: 0.92, opacity: 0, y: 24, rotate: tilt - 6 }}
                      animate={{
                        scale,
                        opacity: 1 - depthFromTop * 0.14,
                        x: offsetX,
                        y: offsetY,
                        rotate: tilt,
                        zIndex: stackPos + 1,
                      }}
                      exit={{ x: 110, opacity: 0, rotate: 14, scale: 0.92 }}
                      whileHover={isTop ? { y: -6, rotate: 0, transition: { duration: 0.18 } } : undefined}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      className={`absolute inset-0 w-full h-full rounded-2xl bg-white p-3.5 pb-6 shadow-[0_14px_34px_-14px_rgba(28,26,23,0.22)] border border-[#1C1A17]/8 flex flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A34] ${
                        isTop ? 'cursor-pointer' : 'pointer-events-none'
                      }`}
                    >
                      <div
                        className={`relative flex-1 w-full rounded-xl overflow-hidden ${card.accentBg}`}
                      >
                        {!imgError ? (
                          <img
                            src={PROFILE.portraitImage}
                            alt={`${PROFILE.fullName} — ${card.roleTitle}`}
                            referrerPolicy="no-referrer"
                            onError={() => setImgError(true)}
                            className={`w-full h-full object-cover object-top transition-all duration-300 ${card.filterClass}`}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-[#1C1A17]">
                            GK
                          </div>
                        )}
                      </div>

                      <div className="pt-4 px-1 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-base font-bold text-[#1C1A17] truncate">
                            {card.roleTitle}
                          </p>
                          <p className="text-xs text-[#655E56] truncate mt-0.5">{card.caption}</p>
                        </div>
                        <span className="font-mono-tabular text-xs font-medium text-[#8C8379] shrink-0">
                          0{idx + 1}/0{POLAROID_SIDES.length}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Playful Handwritten Prompt matching video */}
            <button
              type="button"
              onClick={cycleCard}
              className="mt-7 inline-flex items-center gap-2 font-hand text-2xl text-[#E85A34] hover:text-[#D44B27] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A34] rounded-md px-2 py-1"
            >
              <span>click to see my other sides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <p className="text-xs text-[#655E56] mt-1 inline-flex items-center gap-1.5">
              <RotateCw className="w-3 h-3" aria-hidden="true" />
              <span>Showing: {currentSide.roleTitle}</span>
            </p>
          </div>

          {/* Right: Editorial Bio & 2x2 Warm Metric Tiles */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#655E56]">About me</p>
              <h2
                className="mt-1.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1A17]"
                style={{ textWrap: 'balance' }}
              >
                A little{' '}
                <span className="relative inline-block text-[#E85A34]">
                  about me
                  <svg
                    viewBox="0 0 180 12"
                    fill="none"
                    aria-hidden="true"
                    className="w-full h-2.5 -mt-0.5 text-[#E85A34]/75"
                  >
                    <path
                      d="M2 8.5C44 2.5 130 2.5 178 8.5"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>
            </div>

            <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#4C463F]">
              <p>
                Hi, I&apos;m <strong className="font-semibold text-[#1C1A17]">{PROFILE.fullName}</strong>,
                an entry-level OutSystems developer and B.Tech Artificial Intelligence &amp; Data
                Science graduate (2022–2026) from {PROFILE.education.college}, currently based in{' '}
                {PROFILE.location}.
              </p>
              <p>
                I enjoy turning real business requirements into scalable, maintainable software —
                whether building role-based Reactive Web apps in{' '}
                <strong className="font-semibold text-[#1C1A17]">OutSystems 11 &amp; ODC</strong>,
                exploring{' '}
                <strong className="font-semibold text-[#1C1A17]">
                  Retrieval-Augmented Generation (RAG)
                </strong>{' '}
                workflows and REST APIs, or shipping SQL, Python, and Power BI analytics pipelines.
              </p>
            </div>

            {/* 2x2 Warm Highlight Stat Cards */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {ABOUT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#EFE8DC] px-5 py-4 border border-[#1C1A17]/6"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#E85A34] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5E574F] mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
