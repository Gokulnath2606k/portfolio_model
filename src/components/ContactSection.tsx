import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';

interface ContactSectionProps {
  messageModalOpen: boolean;
  onOpenMessageModal: () => void;
  onCloseMessageModal: () => void;
}

export function ContactSection({
  messageModalOpen,
  onOpenMessageModal,
  onCloseMessageModal,
}: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [portraitError, setPortraitError] = useState(false);

  // Quick message modal form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [submittedNote, setSubmittedNote] = useState(false);

  useEffect(() => {
    if (!messageModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMessageModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [messageModalOpen, onCloseMessageModal]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const handleSendQuickMessage = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'a visitor'}`
    );
    const body = encodeURIComponent(
      `${messageText.trim()}\n\n— ${senderName.trim()}${
        senderEmail.trim() ? ` (${senderEmail.trim()})` : ''
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmittedNote(true);
    setTimeout(() => {
      setSubmittedNote(false);
      setSenderName('');
      setSenderEmail('');
      setMessageText('');
      onCloseMessageModal();
    }, 1800);
  };

  return (
    <>
      <section id="contact" className="pt-8 pb-16 sm:pb-20 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Signature Full-Width Coral Contact Card (frame 00:22 of reference video) */}
          <div className="relative rounded-[32px] bg-[#E85A34] text-white overflow-hidden px-6 py-10 sm:px-12 sm:py-14 shadow-[0_24px_60px_-24px_rgba(232,90,52,0.55)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              {/* Left Content */}
              <div className="lg:col-span-7 space-y-5">
                <p className="text-sm font-medium text-white/80">Contact</p>

                <h2
                  className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.02] text-white"
                  style={{ textWrap: 'balance' }}
                >
                  Let&apos;s be
                  <br />
                  friends!
                </h2>

                <p className="text-sm sm:text-base leading-relaxed text-white/90 max-w-lg">
                  Hiring for OutSystems, Low-Code, AI, or Data Analytics roles, collaborating on a
                  build, or just want to say hi? My inbox is always open, and I usually reply within
                  a day.
                </p>

                {/* Copyable Email Strip */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <div className="inline-flex items-center gap-3 rounded-2xl bg-black/15 px-4 py-2.5 border border-white/15 max-w-full">
                    <span className="font-mono-tabular text-sm sm:text-base font-medium text-white truncate">
                      {PROFILE.email}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-[#1C1A17] hover:bg-[#FAF7F2] text-xs font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#3A7D5C]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Quiet Contact Details */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-white/85 pt-1">
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="font-mono-tabular">{PROFILE.phone}</span>
                  </a>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </span>
                </div>

                {/* Action Row */}
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <button
                    type="button"
                    onClick={onOpenMessageModal}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#FAF7F2] text-[#1C1A17] text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#E85A34] focus-visible:ring-white"
                  >
                    <span>Send an email</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/14 hover:bg-white/22 text-white text-sm font-semibold border border-white/25 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/14 hover:bg-white/22 text-white text-sm font-semibold border border-white/25 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/14 hover:bg-white/22 text-white text-sm font-semibold border border-white/25 transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Resume</span>
                  </a>
                </div>
              </div>

              {/* Right Portrait + Handwritten "say hi!" callout */}
              <div className="lg:col-span-5 flex flex-col items-center lg:items-end relative">
                <div className="relative w-64 sm:w-72">
                  {/* Handwritten "say hi!" speech tag */}
                  <div className="absolute -left-5 sm:-left-10 -top-4 z-20 flex items-center gap-1 select-none pointer-events-none">
                    <span className="px-3.5 py-1 rounded-full bg-[#F7F3EC] text-[#E85A34] font-hand text-xl font-bold shadow-sm -rotate-6">
                      say hi!
                    </span>
                  </div>

                  <div className="rounded-[26px] bg-[#FAF7F2] p-2.5 shadow-[0_20px_44px_-16px_rgba(28,26,23,0.35)] rotate-1">
                    <div className="aspect-[4/4.4] rounded-[18px] overflow-hidden bg-[#C7DFEF]">
                      {!portraitError ? (
                        <img
                          src={PROFILE.portraitImage}
                          alt={PROFILE.fullName}
                          referrerPolicy="no-referrer"
                          onError={() => setPortraitError(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-3xl font-extrabold text-[#1C1A17] bg-[#EFE8DC]">
                          GK
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Minimal Clean Footer */}
          <footer className="mt-10 pt-6 border-t border-[#1C1A17]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#655E56]">
            <p>
              © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.location}
            </p>
            <div className="flex items-center gap-6">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C1A17] transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C1A17] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="#top"
                className="inline-flex items-center gap-1 font-semibold text-[#1C1A17] hover:text-[#E85A34] transition-colors"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </footer>
        </div>
      </section>

      {/* Interactive Quick Message Modal */}
      <AnimatePresence>
        {messageModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseMessageModal}
            className="fixed inset-0 z-50 bg-[#1C1A17]/55 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="message-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#F7F3EC] border border-[#1C1A17]/10 shadow-2xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-hand text-2xl text-[#E85A34]">say hello</p>
                  <h3
                    id="message-modal-title"
                    className="text-2xl font-extrabold tracking-tight text-[#1C1A17]"
                  >
                    Message {PROFILE.firstName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onCloseMessageModal}
                  aria-label="Close message dialog"
                  className="w-10 h-10 rounded-full bg-[#EFE8DC] hover:bg-[#E5DAC8] flex items-center justify-center text-[#1C1A17] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {submittedNote ? (
                <div className="py-10 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#E85A34]/15 text-[#E85A34] flex items-center justify-center mx-auto">
                    <Mail className="w-6 h-6" />
                  </div>
                  <p className="text-lg font-bold text-[#1C1A17]">Opening your email client</p>
                  <p className="text-sm text-[#655E56]">
                    Draft addressed to <span className="font-mono-tabular">{PROFILE.email}</span>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSendQuickMessage} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#524B44] mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Priya Sharma"
                      className="w-full rounded-xl bg-white border border-[#1C1A17]/12 px-4 py-2.5 text-sm text-[#1C1A17] placeholder:text-[#9A9188] focus:outline-none focus:ring-2 focus:ring-[#E85A34]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#524B44] mb-1.5"
                    >
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="priya@company.com"
                      className="w-full rounded-xl bg-white border border-[#1C1A17]/12 px-4 py-2.5 text-sm text-[#1C1A17] placeholder:text-[#9A9188] focus:outline-none focus:ring-2 focus:ring-[#E85A34]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#524B44] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Hi Gokulnath, I'd love to discuss an OutSystems / AI developer opportunity..."
                      className="w-full rounded-xl bg-white border border-[#1C1A17]/12 px-4 py-2.5 text-sm text-[#1C1A17] placeholder:text-[#9A9188] focus:outline-none focus:ring-2 focus:ring-[#E85A34] resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#655E56] hover:text-[#1C1A17] transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#3A7D5C]" />
                          <span>Email copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy {PROFILE.email}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E85A34] hover:bg-[#D44B27] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Compose email</span>
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
