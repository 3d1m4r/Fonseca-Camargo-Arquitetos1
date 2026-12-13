import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  ArchitecturalProject,
  NaturalRatio,
  PORTFOLIO_PROJECTS,
  ProjectCategory,
} from '../data/portfolio';
import { ArchitecturalImage } from './ArchitecturalImage';
import { ProjectLightbox } from './ProjectLightbox';

const CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Residencial',
  'Lazer & Paisagismo',
  'Interiores',
];

const RATIO_CLASS_MAP: Record<NaturalRatio, string> = {
  '9/16': 'aspect-[9/16]',
  '4/5': 'aspect-[4/5]',
  '1/1': 'aspect-square',
  '10/7': 'aspect-[10/7]',
  '16/9': 'aspect-[16/9]',
};

function useColumnCount(): number {
  const [cols, setCols] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  });

  useEffect(() => {
    const updateCols = () => {
      if (window.innerWidth >= 1024) setCols(3);
      else if (window.innerWidth >= 640) setCols(2);
      else setCols(1);
    };
    window.addEventListener('resize', updateCols, { passive: true });
    return () => window.removeEventListener('resize', updateCols);
  }, []);

  return cols;
}

function PortfolioCard({
  project,
  staggerDelayMs,
  onSelect,
}: {
  project: ArchitecturalProject;
  staggerDelayMs: number;
  onSelect: (project: ArchitecturalProject) => void;
}) {
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    if (project.images.length <= 1) return;

    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setImageIndex((prev) => (prev + 1) % project.images.length);
      }, 5200);
    }, staggerDelayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [project.images.length, staggerDelayMs]);

  const currentImage = project.images[imageIndex] || project.images[0];
  const ratioClass = RATIO_CLASS_MAP[project.ratio];

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col bg-[#050505]"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="w-full text-left flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E]"
      >
        {/* True Natural Aspect Ratio — Full-Impact Uncropped Architectural Photography */}
        <div className={`relative w-full overflow-hidden bg-[#0D0D0D] ${ratioClass}`}>
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={currentImage.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <ArchitecturalImage
                src={currentImage.src}
                alt={`${project.title} — ${currentImage.caption}`}
                fallbackTitle={project.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Minimal Editorial Caption Cleanly Below the Photograph */}
        <div className="pt-3.5 pb-2 flex items-baseline justify-between gap-4 border-b border-white/10 group-hover:border-[#C8A97E]/50 transition-colors">
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-2 text-[11px] text-[#C8A97E]">
              <span className="font-mono tabular-nums">{project.index}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{project.category}</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-normal text-[#F4F1EA] group-hover:text-[#C8A97E] transition-colors leading-snug truncate">
              {project.title}
            </h3>
          </div>

          <ArrowUpRight
            className="w-4 h-4 shrink-0 text-[#9E9A90] group-hover:text-[#C8A97E] transition-colors"
            aria-hidden="true"
          />
        </div>
      </button>
    </motion.article>
  );
}

export function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Todos');
  const [activeProject, setActiveProject] = useState<ArchitecturalProject | null>(null);
  const columnCount = useColumnCount();

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'Todos') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const effectiveColumns = Math.min(columnCount, Math.max(1, filteredProjects.length));

  const distributedColumns = useMemo(() => {
    const cols: ArchitecturalProject[][] = Array.from(
      { length: effectiveColumns },
      () => []
    );
    filteredProjects.forEach((project, idx) => {
      cols[idx % effectiveColumns].push(project);
    });
    return cols;
  }, [filteredProjects, effectiveColumns]);

  const handleStepProject = (direction: -1 | 1) => {
    if (!activeProject) return;
    const currentIdx = filteredProjects.findIndex((p) => p.id === activeProject.id);
    if (currentIdx === -1) return;
    const nextIdx =
      (currentIdx + direction + filteredProjects.length) % filteredProjects.length;
    setActiveProject(filteredProjects[nextIdx]);
  };

  return (
    <section id="portfolio" className="bg-[#050505] border-t border-white/10">
      {/* Subtle Animated Editorial Ribbon Divider */}
      <div className="border-b border-white/10 py-3 overflow-hidden select-none">
        <div className="flex whitespace-nowrap animate-marquee w-max">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-8 px-4 text-[11px] tracking-[0.18em] text-[#9E9A90]"
            >
              <span>Arquitetura Residencial</span>
              <span aria-hidden="true" className="text-[#C8A97E]">
                ·
              </span>
              <span>Design de Interiores</span>
              <span aria-hidden="true" className="text-[#C8A97E]">
                ·
              </span>
              <span>Paisagismo &amp; Lazer</span>
              <span aria-hidden="true" className="text-[#C8A97E]">
                ·
              </span>
              <span>Projetos Autorais</span>
              <span aria-hidden="true" className="text-[#C8A97E]">
                ·
              </span>
              <span>Obras de Alto Padrão</span>
              <span aria-hidden="true" className="text-[#C8A97E]">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 lg:py-18 space-y-8 sm:space-y-10">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs text-[#C8A97E] tracking-wide">Portfólio Selecionado</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F4F1EA] leading-tight text-balance">
              Traço contemporâneo, matéria natural e permanência.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar projetos por categoria"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#0D0D0D] border border-white/10 self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A97E] ${
                    isActive
                      ? 'bg-[#C8A97E] text-[#050505]'
                      : 'text-[#9E9A90] hover:text-[#F4F1EA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Harmonized Natural-Ratio Masonry Gallery (9:16, 4:5, 1:1, 10:7, 16:9) */}
        <div
          className={`grid gap-6 lg:gap-8 items-start ${
            effectiveColumns === 3
              ? 'grid-cols-3'
              : effectiveColumns === 2
                ? 'grid-cols-2'
                : 'grid-cols-1'
          }`}
        >
          {distributedColumns.map((colProjects, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-8 sm:gap-10">
              {colProjects.map((project, itemIdx) => (
                <PortfolioCard
                  key={project.id}
                  project={project}
                  staggerDelayMs={(colIdx + itemIdx * effectiveColumns) * 900}
                  onSelect={setActiveProject}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <ProjectLightbox
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPrevProject={() => handleStepProject(-1)}
        onNextProject={() => handleStepProject(1)}
      />
    </section>
  );
}
