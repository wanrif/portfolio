import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';

import ErrorBoundary from '@components/ErrorBoundary';
import { selectLocale, useAppStore } from '@stores/app/store';
import { getLocalizedModules, stableSortByName } from '@utils/mdxLocale';
import {
  modalPanelMotion,
  modalPopMotion,
  panelRevealMotion,
  stickerInViewMotion,
} from '@utils/motion';
import { useScrollLock } from '@utils/scrollLock';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LuBookOpen, LuExternalLink, LuX } from 'react-icons/lu';

interface CaseStudyMeta {
  slug: string;
  name: string;
  image?: string;
  status?: 'in-progress' | 'completed';
  inProgress?: boolean;
  summary: string;
  problem: string;
  architecture: string;
  stack: string[];
  tradeoffs: string;
  repo?: string;
  demo?: string;
}

interface CaseStudyModule {
  default: React.ComponentType;
  meta: CaseStudyMeta;
}

const DEFAULT_PROJECT_IMAGE = '/project-default.svg';

const ISSUE_HEADER_STYLES = [
  'bg-yellow text-on-accent',
  'bg-blue text-on-dark-accent',
  'bg-red text-on-dark-accent',
  'bg-cyan text-on-accent',
] as const;

const getProjectImageSrc = (meta: CaseStudyMeta): string => {
  return meta.image ?? `/${meta.slug}.webp`;
};

const Projects: React.FC = () => {
  const { t } = useTranslation();
  const locale = useAppStore(selectLocale);
  const reducedMotion = Boolean(useReducedMotion());
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const caseStudies = useMemo(() => {
    const modules = import.meta.glob<CaseStudyModule>('../../content/case-studies/*.mdx', {
      eager: true,
    });
    const selectedModules = getLocalizedModules(modules, locale);
    return stableSortByName(selectedModules);
  }, [locale]);

  const activeIndex = useMemo(
    () => caseStudies.findIndex((entry) => entry.meta.slug === activeSlug),
    [activeSlug, caseStudies],
  );
  const activeEntry = activeIndex >= 0 ? caseStudies[activeIndex] : null;
  useScrollLock(Boolean(activeEntry));

  useEffect(() => {
    if (!activeEntry) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveSlug(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeEntry]);

  return (
    <section id='projects' className='flex scroll-mt-20 flex-col gap-4 sm:gap-6'>
      <motion.div
        {...panelRevealMotion(0, reducedMotion)}
        className='flex flex-wrap items-center justify-between gap-3 border-[3px] border-ink bg-panel benday px-4 py-3 shadow-pop-sm sm:px-6 sm:py-4'
      >
        <h2 className='font-display text-[1.75rem] leading-tight tracking-wide uppercase sm:text-4xl'>
          {t('projects_title')}
        </h2>
        <motion.span
          {...stickerInViewMotion(0.1, 1, reducedMotion)}
          className='border-2 border-on-accent bg-yellow px-3 py-1 text-xs font-bold text-on-accent uppercase sm:text-sm'
        >
          {t('projects_strip_tag')}
        </motion.span>
      </motion.div>

      {caseStudies.length === 0 ? (
        <div className='border-[3px] border-ink bg-panel p-6 text-center shadow-pop'>
          <p className='text-base'>{t('projects_empty_desc')}</p>
        </div>
      ) : (
        <div className='grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-6'>
          {caseStudies.map((entry, index) => {
            const { meta } = entry;
            const issueNumber = `ISSUE #${String(index + 1).padStart(2, '0')}`;
            const headerTone = ISSUE_HEADER_STYLES[index % ISSUE_HEADER_STYLES.length];
            const projectStatus = meta.status ?? (meta.inProgress ? 'in-progress' : 'completed');
            const isInProgress = projectStatus === 'in-progress';

            return (
              <motion.article
                key={meta.slug}
                {...panelRevealMotion(index, reducedMotion)}
                className='group panel-pop flex flex-col justify-between overflow-hidden border-[3px] border-ink bg-panel shadow-pop'
              >
                <div>
                  <div
                    className={`flex items-center justify-between gap-3 border-b-[3px] border-ink p-4 ${headerTone}`}
                  >
                    <div>
                      <span className='block font-mono text-xs font-medium sm:text-sm'>
                        {issueNumber}
                      </span>
                      <h3 className='font-display text-[1.75rem] leading-tight tracking-wide uppercase'>
                        {meta.name}
                      </h3>
                    </div>
                    <span
                      className={`sticker-tilt shrink-0 rounded-full border-2 border-on-accent px-3 py-0.5 text-xs font-bold uppercase sm:py-1 sm:text-sm ${
                        isInProgress ? 'bg-pink text-on-accent' : 'bg-white text-on-accent'
                      }`}
                    >
                      {isInProgress ? t('projects_in_progress') : t('projects_completed')}
                    </span>
                  </div>

                  <div className='overflow-hidden border-b-[3px] border-ink bg-paper'>
                    <img
                      src={getProjectImageSrc(meta)}
                      alt={`${meta.name} preview`}
                      loading='lazy'
                      className='cover-img-pop h-44 w-full object-cover sm:h-48'
                      onError={(event) => {
                        const img = event.currentTarget;
                        if (img.dataset.fallbackApplied === 'true') return;
                        img.dataset.fallbackApplied = 'true';
                        img.src = DEFAULT_PROJECT_IMAGE;
                      }}
                    />
                  </div>

                  <div className='flex flex-col gap-3 p-5 sm:p-6'>
                    <p className='text-base leading-relaxed'>{meta.summary}</p>
                    <p className='font-mono text-sm font-medium text-blue dark:text-cyan'>
                      {meta.stack.slice(0, 5).join(' · ')}
                    </p>
                  </div>
                </div>

                <div className='p-5 pt-0 sm:p-6 sm:pt-0'>
                  <button
                    type='button'
                    onClick={() => setActiveSlug(meta.slug)}
                    className={`btn-pop inline-flex w-full cursor-pointer items-center justify-center gap-2 border-[3px] px-4 py-3 text-sm font-bold uppercase shadow-pop-sm ${
                      index === 0
                        ? 'border-on-accent bg-yellow text-on-accent'
                        : 'border-ink bg-paper text-ink'
                    }`}
                  >
                    <LuBookOpen className='h-4.5 w-4.5' aria-hidden='true' />
                    <span>{t('projects_open_story')}</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {createPortal(
        <AnimatePresence>
          {activeEntry && (
            <div
              role='dialog'
              aria-modal='true'
              aria-labelledby='project-modal-title'
              className='fixed inset-0 z-50 flex items-center justify-center bg-on-accent/72 p-3 sm:p-6'
              onClick={() => setActiveSlug(null)}
            >
              <motion.div
                {...modalPopMotion(reducedMotion)}
                className='flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden border-[3px] border-ink bg-panel text-ink shadow-pop'
                onClick={(event) => event.stopPropagation()}
              >
                <header className='flex items-center justify-between gap-4 border-b-[3px] border-ink bg-yellow px-5 py-4 text-on-accent'>
                  <div>
                    <span className='block font-mono text-xs font-medium sm:text-sm'>
                      ISSUE #{String(activeIndex + 1).padStart(2, '0')}
                    </span>
                    <h2
                      id='project-modal-title'
                      className='font-display text-[1.75rem] leading-tight tracking-wide uppercase'
                    >
                      {activeEntry.meta.name}
                    </h2>
                  </div>
                  <button
                    type='button'
                    onClick={() => setActiveSlug(null)}
                    aria-label={t('projects_close_story')}
                    className='btn-pop inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border-[3px] border-on-accent bg-white text-on-accent shadow-pop-sm'
                  >
                    <LuX className='h-5 w-5' aria-hidden='true' />
                  </button>
                </header>

                <div className='flex flex-col gap-6 overflow-y-auto p-5 sm:p-6'>
                  {/* 4-Panel Story Grid */}
                  <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                    <motion.div
                      {...modalPanelMotion(0, reducedMotion)}
                      className='border-[3px] border-ink bg-paper p-4'
                    >
                      <span className='mb-2 inline-block border-2 border-on-accent bg-red px-2 py-0.5 text-sm font-bold text-on-dark-accent uppercase'>
                        {t('projects_panel_problem')}
                      </span>
                      <p className='text-base leading-relaxed'>{activeEntry.meta.problem}</p>
                    </motion.div>

                    <motion.div
                      {...modalPanelMotion(1, reducedMotion)}
                      className='border-[3px] border-ink bg-paper p-4'
                    >
                      <span className='mb-2 inline-block border-2 border-on-accent bg-blue px-2 py-0.5 text-sm font-bold text-on-dark-accent uppercase'>
                        {t('projects_panel_architecture')}
                      </span>
                      <p className='text-base leading-relaxed'>{activeEntry.meta.architecture}</p>
                    </motion.div>

                    <motion.div
                      {...modalPanelMotion(2, reducedMotion)}
                      className='border-[3px] border-ink bg-paper p-4'
                    >
                      <span className='mb-2 inline-block border-2 border-on-accent bg-cyan px-2 py-0.5 text-sm font-bold text-on-accent uppercase'>
                        {t('projects_panel_stack')}
                      </span>
                      <div className='flex flex-wrap gap-2 pt-1'>
                        {activeEntry.meta.stack.map((item) => (
                          <span
                            key={item}
                            className='sticker-tilt rounded-full border-2 border-ink bg-panel px-2.5 py-1 font-mono text-xs font-medium text-ink sm:text-sm'
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>

                    <motion.div
                      {...modalPanelMotion(3, reducedMotion)}
                      className='border-[3px] border-ink bg-paper p-4'
                    >
                      <span className='mb-2 inline-block border-2 border-on-accent bg-pink px-2 py-0.5 text-sm font-bold text-on-accent uppercase'>
                        {t('projects_panel_tradeoffs')}
                      </span>
                      <p className='text-base leading-relaxed'>{activeEntry.meta.tradeoffs}</p>
                    </motion.div>
                  </div>

                  {/* Full MDX Narrative */}
                  <div className='mdx-prose border-[3px] border-ink bg-paper p-5 text-base leading-relaxed'>
                    <ErrorBoundary sectionName={`case-study-${activeEntry.meta.slug}`}>
                      <activeEntry.default />
                    </ErrorBoundary>
                  </div>

                  {/* External Links */}
                  {(activeEntry.meta.repo || activeEntry.meta.demo) && (
                    <div className='flex flex-wrap items-center gap-3'>
                      {activeEntry.meta.repo && (
                        <a
                          href={activeEntry.meta.repo}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='btn-pop inline-flex items-center gap-2 border-[3px] border-on-accent bg-yellow px-4 py-2.5 text-sm font-bold text-on-accent uppercase shadow-pop-sm'
                        >
                          <span>{t('projects_repo_frontend')}</span>
                          <LuExternalLink className='h-4 w-4' aria-hidden='true' />
                        </a>
                      )}
                      {activeEntry.meta.demo && (
                        <a
                          href={activeEntry.meta.demo}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='btn-pop inline-flex items-center gap-2 border-[3px] border-on-accent bg-cyan px-4 py-2.5 text-sm font-bold text-on-accent uppercase shadow-pop-sm'
                        >
                          <span>
                            {activeEntry.meta.demo.includes('github.com')
                              ? t('projects_repo_backend')
                              : t('projects_live_demo')}
                          </span>
                          <LuExternalLink className='h-4 w-4' aria-hidden='true' />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
};

export default Projects;
