import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BarChart3, Code2, GraduationCap } from 'lucide-react';
import { JOURNEY_MILESTONES, PROFILE, type JourneyMilestone } from '../data/resumeData';

function MilestonePolaroidVisual({ motif }: { motif: JourneyMilestone['motif'] }) {
  if (motif === 'analytics') {
    return (
      <div className="w-full h-full bg-[#EFE6D8] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[#1C1A17]">
          <BarChart3 className="w-5 h-5 text-[#E85A34]" aria-hidden="true" />
          <span className="font-mono-tabular text-[11px] font-semibold text-[#655E56]">
            LABMENTIX
          </span>
        </div>
        <div className="space-y-2 my-3">
          <div className="flex items-end gap-2 h-20">
            {[38, 56, 70, 62, 88, 95].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-md ${i >= 4 ? 'bg-[#E85A34]' : 'bg-[#D2C2AC]'}`}
              />
            ))}
          </div>
          <p className="text-[11px] font-medium text-[#524B44]">
            SQL · Python (Pandas) · Power BI · EDA · ETL
          </p>
        </div>
      </div>
    );
  }

  if (motif === 'web') {
    return (
      <div className="w-full h-full bg-[#F2EAE0] p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[#1C1A17]">
          <Code2 className="w-5 h-5 text-[#E85A34]" aria-hidden="true" />
          <span className="font-mono-tabular text-[11px] font-semibold text-[#655E56]">
            NUTURE TECH
          </span>
        </div>
        <div className="my-3 rounded-lg bg-white border border-[#1C1A17]/8 p-3 space-y-2">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-bold text-[#1C1A17]">Leave Request Tracker</span>
            <span className="font-mono-tabular text-[#3A7D5C]">HTML/CSS/JS</span>
          </div>
          <div className="h-2 w-4/5 rounded bg-[#EFE8DC]" />
          <div className="h-2 w-3/5 rounded bg-[#E85A34]/35" />
          <div className="flex justify-end pt-1">
            <span className="px-2 py-0.5 rounded bg-[#E85A34] text-white text-[9px] font-semibold">
              Submit Request
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#ECE2D3] p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[#1C1A17]">
        <GraduationCap className="w-5 h-5 text-[#E85A34]" aria-hidden="true" />
        <span className="font-mono-tabular text-[11px] font-semibold text-[#655E56]">
          2022 – 2026
        </span>
      </div>
      <div className="my-3 space-y-1.5">
        <p className="text-sm font-extrabold text-[#1C1A17] leading-snug">
          B.Tech Artificial Intelligence &amp; Data Science
        </p>
        <p className="text-[11px] text-[#5E574F]">
          Gnanamani College of Technology, Namakkal
        </p>
      </div>
      <p className="text-[10px] font-mono-tabular text-[#E85A34] font-semibold">
        OutSystems · RAG · SQL · Python
      </p>
    </div>
  );
}

export function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [avatarError, setAvatarError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  });

  // Move Gokulnath's circular avatar smoothly down the winding timeline road
  const avatarTop = useTransform(scrollYProgress, [0, 1], ['4%', '92%']);
  const avatarX = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0, -28, 28, -24, 6]);

  return (
    <section id="journey" className="py-20 sm:py-28 scroll-mt-16 overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Centered Header matching reference video */}
        <div className="text-center max-w-xl mx-auto mb-16 sm:mb-20">
          <p className="text-sm font-medium text-[#655E56]">My journey</p>
          <h2
            className="mt-1.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1A17]"
            style={{ textWrap: 'balance' }}
          >
            The story{' '}
            <span className="relative inline-block text-[#E85A34]">
              so far
              <svg
                viewBox="0 0 130 12"
                fill="none"
                aria-hidden="true"
                className="w-full h-2.5 -mt-0.5 text-[#E85A34]/75"
              >
                <path
                  d="M2 8.5C34 2.5 96 2.5 128 8.5"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
          <p className="font-hand text-2xl text-[#E85A34] mt-3 select-none">follow the road ↓</p>
        </div>

        {/* Winding Road Container */}
        <div ref={containerRef} className="relative">
          {/* Desktop Winding Coral Dashed Road SVG */}
          <svg
            viewBox="0 0 200 900"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 h-full w-40 pointer-events-none"
          >
            <path
              d="M100 10 C 40 160, 40 240, 100 320 C 160 400, 160 510, 100 600 C 45 690, 60 790, 108 890"
              stroke="#E85A34"
              strokeOpacity="0.35"
              strokeWidth="2.5"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />
          </svg>

          {/* Scroll-Linked Traveling Mini Avatar on the Road */}
          <motion.div
            style={{ top: avatarTop, x: avatarX }}
            aria-hidden="true"
            className="hidden md:flex absolute left-1/2 -ml-5 z-20 w-10 h-10 rounded-full bg-white p-0.5 shadow-md border-2 border-[#E85A34] items-center justify-center overflow-hidden pointer-events-none"
          >
            {!avatarError ? (
              <img
                src={PROFILE.portraitImage}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="w-full h-full rounded-full object-cover object-top"
              />
            ) : (
              <span className="text-[11px] font-bold text-[#1C1A17]">GK</span>
            )}
          </motion.div>

          {/* Milestones List */}
          <div className="space-y-16 sm:space-y-24 relative z-10">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const polaroidLeft = milestone.side === 'left';
              const tilt = polaroidLeft ? -3 : 3;

              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
                >
                  {/* Polaroid Side */}
                  <div
                    className={`md:col-span-5 flex justify-center ${
                      polaroidLeft ? 'md:order-1 md:justify-end' : 'md:order-3 md:justify-start'
                    }`}
                  >
                    <div
                      style={{ transform: `rotate(${tilt}deg)` }}
                      className="relative w-64 sm:w-72 rounded-xl bg-white p-3 pb-4 shadow-[0_14px_30px_-14px_rgba(28,26,23,0.2)] border border-[#1C1A17]/8 transition-transform duration-200 hover:rotate-0"
                    >
                      {/* Translucent warm tape strip on top (just like reference video) */}
                      <div
                        aria-hidden="true"
                        className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#E7D8C0]/80 backdrop-blur-xs -rotate-2 rounded-[2px] border border-[#1C1A17]/6"
                      />
                      <div className="h-44 rounded-lg overflow-hidden">
                        <MilestonePolaroidVisual motif={milestone.motif} />
                      </div>
                      <p className="font-hand text-xl text-center text-[#655E56] mt-3">
                        {milestone.polaroidCaption}
                      </p>
                    </div>
                  </div>

                  {/* Center Road Spacer */}
                  <div className="hidden md:flex md:col-span-2 md:order-2 justify-center">
                    <span className="w-3.5 h-3.5 rounded-full bg-[#F7F3EC] border-[3px] border-[#E85A34]" />
                  </div>

                  {/* Story Text Side */}
                  <div
                    className={`md:col-span-5 space-y-2.5 ${
                      polaroidLeft ? 'md:order-3 md:text-left' : 'md:order-1 md:text-right'
                    }`}
                  >
                    <p className="font-mono-tabular text-sm font-semibold text-[#E85A34]">
                      {milestone.period}
                    </p>
                    <h3 className="text-2xl font-extrabold tracking-tight text-[#1C1A17]">
                      {milestone.role}
                    </h3>
                    <p className="text-sm font-semibold text-[#655E56]">
                      {milestone.organization}{' '}
                      <span aria-hidden="true" className="mx-1">
                        ·
                      </span>{' '}
                      {milestone.location}
                    </p>
                    <p className="text-[15px] leading-relaxed text-[#4C463F] pt-1">
                      {milestone.summary}
                    </p>
                    <ul
                      className={`pt-2 space-y-1.5 text-sm text-[#5E574F] ${
                        polaroidLeft ? 'text-left' : 'md:text-right text-left'
                      }`}
                    >
                      {milestone.bullets.map((bullet) => (
                        <li key={bullet} className="leading-relaxed">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
