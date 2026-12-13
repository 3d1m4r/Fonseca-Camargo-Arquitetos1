import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDownRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES, STUDIO_INFO, buildWhatsAppUrl } from '../data/portfolio';
import { ArchitecturalImage } from './ArchitecturalImage';

const SLIDE_DURATION_MS = 5000;

export function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="inicio"
      className="bg-[#050505] pt-16 md:pt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 sm:py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Architectural Showcase Stage — Preserves Natural Proportions (1:1, 4:5, 16:9) With Zero Cropping */}
          <div className="lg:col-span-7 lg:order-2 relative overflow-hidden bg-[#050505] h-[380px] sm:h-[480px] lg:h-[600px] flex items-center justify-center">
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={currentSlide.src}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 1.25, ease: [0.16, 1, 0.3, 1] },
                  scale: { duration: 6, ease: 'easeOut' },
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <ArchitecturalImage
                  src={currentSlide.src}
                  alt={currentSlide.title}
                  fallbackTitle={currentSlide.title}
                  priority
                  className="max-w-full max-h-full w-auto h-auto object-contain animate-ken-burns"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left Editorial Identity Column on Pure Black */}
          <div className="lg:col-span-5 lg:order-1 flex flex-col justify-between py-2 lg:py-4 space-y-6 lg:space-y-8">
            <div className="space-y-5">
              {/* Studio Emblem Lockup using Architects Portrait Logo */}
              <div className="inline-flex items-center gap-3.5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 overflow-hidden border border-[#C8A97E]/40 bg-[#0D0D0D] shrink-0">
                  <ArchitecturalImage
                    src={STUDIO_INFO.emblemImage}
                    alt="Wiltton Fonseca e Carleane Camargo Fonseca"
                    fallbackTitle="FC"
                    priority
                    className="w-full h-full object-cover object-top grayscale contrast-115"
                  />
                </div>
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-[#F4F1EA] tracking-wide">
                    {STUDIO_INFO.fullBrandName}
                  </p>
                  <p className="text-xs text-[#C8A97E] tracking-wide">
                    {STUDIO_INFO.discipline}
                  </p>
                </div>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[54px] font-normal leading-[1.06] tracking-tight text-[#F4F1EA] text-balance">
                {STUDIO_INFO.tagline}
              </h1>

              <p className="text-sm text-[#9E9A90] leading-relaxed">
                Por <span className="text-[#F4F1EA]">Wiltton Fonseca</span>
                <span aria-hidden="true" className="mx-2 text-[#C8A97E]">
                  +
                </span>
                <span className="text-[#F4F1EA]">Carleane Camargo Fonseca</span>
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#050505] bg-[#C8A97E] hover:bg-[#D8BC95] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
                >
                  <span>Agendar Reunião</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#portfolio"
                  className="inline-flex items-center py-2.5 text-sm text-[#F4F1EA]/85 hover:text-[#C8A97E] border-b border-white/25 hover:border-[#C8A97E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
                >
                  Explorar Portfólio
                </a>
              </div>
            </div>

            {/* Clean Slide Controls & Project Name Outside Image */}
            <div className="border-t border-white/10 pt-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] text-[#C8A97E]">
                  <span className="font-mono tabular-nums">
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(HERO_SLIDES.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{currentSlide.category}</span>
                </div>
                <p className="font-display text-lg sm:text-xl text-[#F4F1EA] truncate mt-0.5">
                  {currentSlide.title}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Projeto anterior"
                  className="w-9 h-9 inline-flex items-center justify-center border border-white/15 bg-[#0D0D0D] text-[#F4F1EA] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Retomar apresentação' : 'Pausar apresentação'}
                  className="w-9 h-9 inline-flex items-center justify-center border border-white/15 bg-[#0D0D0D] text-[#F4F1EA] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
                >
                  {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Próximo projeto"
                  className="w-9 h-9 inline-flex items-center justify-center border border-white/15 bg-[#0D0D0D] text-[#F4F1EA] hover:border-[#C8A97E] hover:text-[#C8A97E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
