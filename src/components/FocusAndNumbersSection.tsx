import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  BarChart3,
  Cloud,
  Database,
  GitBranch,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  BY_THE_NUMBERS,
  FOCUS_PILLARS,
  type FocusPillar,
  type NumberHighlight,
} from '../data/resumeData';

function PillarIcon({ iconKey }: { iconKey: FocusPillar['iconKey'] }) {
  const cls = 'w-4 h-4 text-white';
  switch (iconKey) {
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'chart':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={cls} aria-hidden="true" />;
  }
}

function AnimatedStatNumber({ item }: { item: NumberHighlight }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [displayVal, setDisplayVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayVal(Math.round(eased * item.target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, item.target]);

  const formatted =
    item.padZero && displayVal < 10 ? `0${displayVal}` : String(displayVal);

  return (
    <div ref={ref} className="space-y-2">
      <p className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1C1A17] tabular-nums">
        {formatted}
        {item.suffix && <span className="text-[#E85A34]">{item.suffix}</span>}
      </p>
      <p className="text-sm font-bold text-[#1C1A17]">{item.label}</p>
      <p className="text-xs text-[#655E56] leading-relaxed">{item.sublabel}</p>
    </div>
  );
}

export function FocusAndNumbersSection() {
  return (
    <section id="focus" className="py-20 sm:py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-24">
        {/* Part 1: Core Focus Wall (inspired by the clean card wall in the reference video) */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-sm font-medium text-[#655E56]">Specialties</p>
            <h2
              className="mt-1.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1A17]"
              style={{ textWrap: 'balance' }}
            >
              Core focus{' '}
              <span className="relative inline-block text-[#E85A34]">
                wall
                <svg
                  viewBox="0 0 96 12"
                  fill="none"
                  aria-hidden="true"
                  className="w-full h-2.5 -mt-0.5 text-[#E85A34]/75"
                >
                  <path
                    d="M2 8.5C28 2.5 68 2.5 94 8.5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FOCUS_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-[#EFE8DC] border border-[#1C1A17]/7 px-6 py-7 flex flex-col items-center justify-between text-center hover:bg-[#EAE1D2] transition-colors duration-150"
              >
                <div>
                  <h3 className="text-base font-extrabold text-[#1C1A17]">{pillar.title}</h3>
                  <p className="text-xs font-semibold text-[#E85A34] mt-1">{pillar.subtitle}</p>
                  <p className="text-xs leading-relaxed text-[#5E574F] mt-3">{pillar.topics}</p>
                </div>

                {/* Signature circular coral emblem at bottom of each wall card */}
                <div className="mt-6 w-9 h-9 rounded-full bg-[#E85A34] flex items-center justify-center shadow-xs">
                  <PillarIcon iconKey={pillar.iconKey} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part 2: By the Numbers Animated Tabular Strip */}
        <div>
          <div className="text-center max-w-lg mx-auto mb-12">
            <h2
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1A17]"
              style={{ textWrap: 'balance' }}
            >
              By the{' '}
              <span className="relative inline-block text-[#E85A34]">
                numbers
                <svg
                  viewBox="0 0 180 12"
                  fill="none"
                  aria-hidden="true"
                  className="w-full h-2.5 -mt-0.5 text-[#E85A34]/75"
                >
                  <path
                    d="M2 8.5C48 2.5 132 2.5 178 8.5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-8 border-y border-[#1C1A17]/10">
            {BY_THE_NUMBERS.map((item) => (
              <AnimatedStatNumber key={item.label} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
