import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/resumeData';

function HelpdeskPreview() {
  return (
    <div className="w-full h-full rounded-xl bg-[#FAF7F2] border border-[#1C1A17]/8 p-4 flex flex-col justify-between shadow-inner">
      <div className="flex items-center justify-between text-[11px] text-[#655E56]">
        <span className="font-semibold text-[#1C1A17]">OutSystems 11 · Helpdesk</span>
        <span className="font-mono-tabular text-[#E85A34] font-semibold">SLA 96%</span>
      </div>

      <div className="my-2.5 flex items-center gap-3.5">
        {/* SLA Ring */}
        <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 64 64" className="w-16 h-16 -rotate-90" aria-hidden="true">
            <circle cx="32" cy="32" r="25" stroke="#E8DFD1" strokeWidth="6" fill="none" />
            <circle
              cx="32"
              cy="32"
              r="25"
              stroke="#E85A34"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="157"
              strokeDashoffset="14"
              fill="none"
            />
          </svg>
          <span className="absolute font-mono-tabular text-xs font-bold text-[#1C1A17]">96%</span>
        </div>

        {/* Mini Ticket Queue */}
        <div className="flex-1 space-y-1.5 min-w-0">
          <div className="flex items-center justify-between text-[10px] bg-white rounded-md px-2 py-1 border border-[#1C1A17]/6">
            <span className="font-medium text-[#1C1A17] truncate">VPN Auth Timeout</span>
            <span className="font-mono-tabular text-[#E85A34] shrink-0 ml-1">18m</span>
          </div>
          <div className="flex items-center justify-between text-[10px] bg-white rounded-md px-2 py-1 border border-[#1C1A17]/6">
            <span className="font-medium text-[#1C1A17] truncate">Access Role Sync</span>
            <span className="font-mono-tabular text-[#655E56] shrink-0 ml-1">1h 20m</span>
          </div>
          <div className="flex items-center justify-between text-[10px] bg-white rounded-md px-2 py-1 border border-[#1C1A17]/6">
            <span className="font-medium text-[#1C1A17] truncate">Device Provision</span>
            <span className="font-mono-tabular text-[#3A7D5C] shrink-0 ml-1">Met</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-[#655E56] pt-2 border-t border-[#1C1A17]/6">
        <span>Employee · Agent · Admin</span>
        <span className="font-mono-tabular">Reactive Web</span>
      </div>
    </div>
  );
}

function HostelGuardPreview() {
  const bars = [44, 62, 55, 84, 72, 92];
  return (
    <div className="w-full h-full rounded-xl bg-[#FAF7F2] border border-[#1C1A17]/8 p-4 flex flex-col justify-between shadow-inner">
      <div className="flex items-center justify-between text-[11px] text-[#655E56]">
        <span className="font-semibold text-[#1C1A17]">Warden Dashboard</span>
        <span className="font-mono-tabular text-[#3A7D5C] font-semibold">Parent Verified</span>
      </div>

      <div className="my-2 grid grid-cols-12 gap-2.5 items-end">
        {/* Monthly Bar Trends */}
        <div className="col-span-7 flex items-end gap-1.5 h-16 pt-2">
          {bars.map((height, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <div
                style={{ height: `${height}%` }}
                className={`w-full rounded-t-sm ${
                  i === bars.length - 1 ? 'bg-[#E85A34]' : 'bg-[#D9CBB7]'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Live Approval Breakdown */}
        <div className="col-span-5 space-y-1.5">
          <div className="rounded-md bg-white px-2 py-1.5 border border-[#1C1A17]/6">
            <p className="text-[9px] text-[#655E56]">Approved</p>
            <p className="font-mono-tabular text-xs font-bold text-[#1C1A17]">128</p>
          </div>
          <div className="rounded-md bg-white px-2 py-1.5 border border-[#1C1A17]/6">
            <p className="text-[9px] text-[#655E56]">Pending</p>
            <p className="font-mono-tabular text-xs font-bold text-[#E85A34]">06</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-[#655E56] pt-2 border-t border-[#1C1A17]/6">
        <span>Student Portal · Filter &amp; Export</span>
        <span className="font-mono-tabular">Auto-Verify</span>
      </div>
    </div>
  );
}

function AnalyticsPreview() {
  // 5x7 warm analytical heatmap inspired by the reference video's heatmap card
  const intensities = [
    1, 2, 3, 2, 4, 3, 2,
    2, 4, 3, 1, 2, 4, 3,
    1, 2, 4, 4, 3, 2, 1,
    3, 3, 2, 4, 4, 3, 2,
  ];
  const colorMap: Record<number, string> = {
    1: 'bg-[#EDE3D4]',
    2: 'bg-[#F2B89F]',
    3: 'bg-[#EE8462]',
    4: 'bg-[#E85A34]',
  };

  return (
    <div className="w-full h-full rounded-xl bg-[#FAF7F2] border border-[#1C1A17]/8 p-4 flex flex-col justify-between shadow-inner">
      <div className="flex items-center justify-between text-[11px] text-[#655E56]">
        <span className="font-semibold text-[#1C1A17]">8+ Industry Datasets</span>
        <span className="font-mono-tabular text-[#E85A34] font-semibold">SQL · BI</span>
      </div>

      <div className="my-2 grid grid-cols-7 gap-1.5" aria-hidden="true">
        {intensities.map((level, idx) => (
          <div key={idx} className={`h-3.5 rounded-[3px] ${colorMap[level]}`} />
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] text-[#655E56] pt-2 border-t border-[#1C1A17]/6">
        <span>Retail · Aviation · Health · E-Com</span>
        <span className="font-mono-tabular">EDA &amp; ETL</span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [tidyMode, setTidyMode] = useState(false);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="work" className="py-20 sm:py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-medium text-[#655E56]">Selected work</p>
            <h2
              className="mt-1.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1C1A17]"
              style={{ textWrap: 'balance' }}
            >
              Things I&apos;ve{' '}
              <span className="text-[#E85A34]">made</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-hand text-xl sm:text-2xl text-[#E85A34] -rotate-2 select-none">
              {tidyMode ? 'all lined up neatly!' : 'click any build to inspect!'}
            </span>
            <button
              type="button"
              onClick={() => setTidyMode((prev) => !prev)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#1C1A17]/15 text-[#1C1A17] hover:bg-[#EFE8DC] transition-colors whitespace-nowrap shrink-0"
            >
              {tidyMode ? 'Tilt cards' : 'Tidy table'}
            </button>
          </div>
        </div>

        {/* 3-Column Tilted Desk Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              animate={{ rotate: tidyMode ? 0 : project.tiltDeg }}
              whileHover={{ rotate: 0, y: -6 }}
              transition={{ duration: 0.28, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Inspect ${project.title}`}
              className="group rounded-3xl bg-[#EFE8DC] p-5 border border-[#1C1A17]/8 shadow-[0_10px_28px_-16px_rgba(28,26,23,0.18)] flex flex-col justify-between text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A34]"
            >
              <div>
                {/* Upper Bespoke Interactive-Style UI Mockup Preview */}
                <div className="h-44 w-full mb-5">
                  {project.previewType === 'helpdesk' && <HelpdeskPreview />}
                  {project.previewType === 'hostelguard' && <HostelGuardPreview />}
                  {project.previewType === 'analytics' && <AnalyticsPreview />}
                </div>

                {/* Quiet unboxed kicker */}
                <p className="text-xs font-medium text-[#655E56]">{project.kicker}</p>

                <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#1C1A17] group-hover:text-[#E85A34] transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#524B44]">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#1C1A17]/8 space-y-3">
                {/* Clean Unboxed Stack Metadata (Zero Pills) */}
                <p className="text-xs text-[#655E56] leading-relaxed">
                  {project.stack.join(' · ')}
                </p>

                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#E85A34] group-hover:translate-x-0.5 transition-transform">
                    <span>View project</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-xs font-semibold text-[#655E56] hover:text-[#1C1A17] underline underline-offset-4 transition-colors"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#1C1A17]/55 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#F7F3EC] border border-[#1C1A17]/10 shadow-2xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#655E56]">{selectedProject.kicker}</p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1C1A17]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-10 h-10 rounded-full bg-[#EFE8DC] hover:bg-[#E5DAC8] flex items-center justify-center text-[#1C1A17] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 h-48 w-full">
                {selectedProject.previewType === 'helpdesk' && <HelpdeskPreview />}
                {selectedProject.previewType === 'hostelguard' && <HostelGuardPreview />}
                {selectedProject.previewType === 'analytics' && <AnalyticsPreview />}
              </div>

              <p className="mt-6 text-[15px] leading-relaxed text-[#4C463F]">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="text-sm font-bold text-[#1C1A17]">Key implementation highlights</h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4C463F]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#E85A34] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-[#1C1A17]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs font-medium text-[#655E56]">
                  {selectedProject.stack.join(' · ')}
                </p>

                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#E85A34] hover:bg-[#D44B27] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open on GitHub</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
