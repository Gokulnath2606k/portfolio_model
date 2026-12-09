import { useState, useRef, useMemo } from 'react';
import { motion } from 'motion/react';
import { Shuffle, RotateCcw } from 'lucide-react';
import {
  SKILLS,
  SKILL_CATEGORIES,
  type SkillCategory,
  type SkillTile,
} from '../data/resumeData';

interface PositionedSkill extends SkillTile {
  tilt: number;
}

const TILT_PATTERN = [-3.5, 2.2, -1.8, 3.1, -2.6, 1.4, -3.0, 2.8, -1.2, 2.4];

function buildInitialOrder(): PositionedSkill[] {
  return SKILLS.map((skill, idx) => ({
    ...skill,
    tilt: TILT_PATTERN[idx % TILT_PATTERN.length],
  }));
}

function getToneClasses(tone: SkillTile['tone'], isSelected: boolean): string {
  const ring = isSelected ? 'ring-2 ring-offset-2 ring-offset-[#EFE8DC] ring-[#E85A34]' : '';
  switch (tone) {
    case 'coral':
      return `bg-[#E85A34] text-white border-[#D44B27] shadow-[0_6px_14px_-6px_rgba(232,90,52,0.5)] ${ring}`;
    case 'dark':
      return `bg-[#1E1C19] text-[#F7F3EC] border-[#1E1C19] shadow-[0_6px_14px_-6px_rgba(28,26,23,0.45)] ${ring}`;
    case 'sand':
      return `bg-[#E4D6C2] text-[#1C1A17] border-[#D4C3AA] shadow-[0_5px_12px_-6px_rgba(28,26,23,0.18)] ${ring}`;
    case 'white':
    default:
      return `bg-[#FAF7F2] text-[#1C1A17] border-[#1C1A17]/10 shadow-[0_5px_12px_-6px_rgba(28,26,23,0.16)] ${ring}`;
  }
}

export function ToolboxSection() {
  const trayRef = useRef<HTMLDivElement>(null);
  const [tiles, setTiles] = useState<PositionedSkill[]>(buildInitialOrder);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillTile>(SKILLS[0]);

  const handleShuffle = () => {
    setTiles((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next.map((item) => ({
        ...item,
        tilt: Number(((Math.random() - 0.5) * 9).toFixed(1)),
      }));
    });
    setShuffleSeed((s) => s + 1);
  };

  const handleReset = () => {
    setActiveCategory('All');
    setTiles(buildInitialOrder());
    setShuffleSeed((s) => s + 1);
  };

  const visibleCount = useMemo(() => {
    if (activeCategory === 'All') return tiles.length;
    return tiles.filter((t) => t.category === activeCategory).length;
  }, [activeCategory, tiles]);

  return (
    <section id="toolbox" className="py-20 sm:py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header Row matching reference video */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-sm font-medium text-[#655E56]">My toolbox</p>
            <h2
              className="mt-1.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1A17]"
              style={{ textWrap: 'balance' }}
            >
              Things I&apos;m{' '}
              <span className="relative inline-block text-[#E85A34]">
                good at
                <svg
                  viewBox="0 0 155 12"
                  fill="none"
                  aria-hidden="true"
                  className="w-full h-2.5 -mt-0.5 text-[#E85A34]/75"
                >
                  <path
                    d="M2 8.5C40 2.5 112 2.5 153 8.5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-hand text-xl sm:text-2xl text-[#655E56] select-none mr-1">
              psst, these blocks are draggable
            </span>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FAF7F2] text-[#1C1A17] text-xs font-semibold border border-[#1C1A17]/15 shadow-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A34]"
            >
              <Shuffle className="w-3.5 h-3.5 text-[#E85A34]" aria-hidden="true" />
              <span>Shuffle</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset skill blocks layout"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-transparent hover:bg-[#EFE8DC] text-[#655E56] hover:text-[#1C1A17] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A34]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Interactive Category Filter Segmented Controls */}
        <div
          role="tablist"
          aria-label="Filter skills by domain"
          className="flex flex-wrap items-center gap-1.5 mb-5"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A34] ${
                  isActive
                    ? 'bg-[#1C1A17] text-[#F7F3EC]'
                    : 'bg-[#EFE8DC]/75 text-[#5E574F] hover:bg-[#E7DCCB] hover:text-[#1C1A17]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Interactive Draggable Skills Sandbox Tray */}
        <div
          ref={trayRef}
          className="relative rounded-[28px] bg-[#EFE8DC] border border-[#1C1A17]/8 p-6 sm:p-10 min-h-[340px] sm:min-h-[380px] overflow-hidden shadow-inner"
        >
          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4.5">
            {tiles.map((tile) => {
              const matchesFilter =
                activeCategory === 'All' || tile.category === activeCategory;
              const isSelected = selectedSkill.id === tile.id;

              return (
                <motion.button
                  key={`${tile.id}-${shuffleSeed}`}
                  type="button"
                  layout
                  drag
                  dragConstraints={trayRef}
                  dragElastic={0.14}
                  dragMomentum={false}
                  whileHover={{ scale: 1.06, rotate: 0, zIndex: 20 }}
                  whileDrag={{ scale: 1.1, rotate: 0, zIndex: 30, cursor: 'grabbing' }}
                  whileTap={{ scale: 0.98 }}
                  animate={{
                    rotate: matchesFilter ? tile.tilt : tile.tilt * 0.4,
                    opacity: matchesFilter ? 1 : 0.25,
                    scale: matchesFilter ? 1 : 0.94,
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  onClick={() => setSelectedSkill(tile)}
                  className={`relative px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl border text-xs sm:text-sm font-bold tracking-tight cursor-grab select-none whitespace-nowrap shrink-0 focus-visible:outline-none ${getToneClasses(
                    tile.tone,
                    isSelected
                  )}`}
                >
                  {tile.label}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Interactive Skill Inspector Bar */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2 py-2 text-sm">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="font-bold text-[#1C1A17]">{selectedSkill.label}</span>
            <span aria-hidden="true" className="text-[#E85A34]">
              ·
            </span>
            <span className="text-xs font-semibold text-[#655E56]">{selectedSkill.category}</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#1C1A17]/25">
              —
            </span>
            <span className="text-[#524B44]">{selectedSkill.detail}</span>
          </div>

          <span className="font-mono-tabular text-xs text-[#655E56] whitespace-nowrap shrink-0">
            {visibleCount} of {SKILLS.length} skills
          </span>
        </div>
      </div>
    </section>
  );
}
