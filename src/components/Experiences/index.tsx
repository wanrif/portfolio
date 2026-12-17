import React from 'react';
import { useTranslation } from 'react-i18next';

import { EXPERIENCES, type ExperienceItem } from '@content/experiences';
import { selectLocale, useAppStore } from '@stores/app/store';
import { panelRevealMotion, stickerInViewMotion } from '@utils/motion';

import { motion, useReducedMotion } from 'framer-motion';

const BADGE_TONE_CLASSES: Record<ExperienceItem['badgeTone'], string> = {
  yellow: 'bg-yellow text-on-accent border-on-accent',
  cyan: 'bg-cyan text-on-accent border-on-accent',
  pink: 'bg-pink text-on-accent border-on-accent',
  paper: 'bg-paper text-ink border-ink',
};

const Experiences: React.FC = () => {
  const { t } = useTranslation();
  const locale = useAppStore(selectLocale);
  const reducedMotion = Boolean(useReducedMotion());
  const items = EXPERIENCES[locale] ?? EXPERIENCES.en;

  return (
    <section id='experience' className='flex scroll-mt-20 flex-col gap-4 sm:gap-6'>
      <motion.div
        {...panelRevealMotion(0, reducedMotion)}
        className='flex flex-wrap items-center justify-between gap-3 border-[3px] border-ink bg-panel benday px-4 py-3 shadow-pop-sm sm:px-6 sm:py-4'
      >
        <h2 className='font-display text-[1.75rem] leading-tight tracking-wide uppercase sm:text-4xl'>
          {t('experiences_title')}
        </h2>
        <motion.span
          {...stickerInViewMotion(0.1, -1, reducedMotion)}
          className='border-2 border-ink bg-blue px-3 py-1 text-xs font-bold text-on-dark-accent uppercase sm:text-sm'
        >
          {t('experiences_strip_tag')}
        </motion.span>
      </motion.div>

      <div className='grid grid-cols-1 items-stretch gap-4 md:grid-cols-12 md:gap-6'>
        {items.map((exp, index) => (
          <motion.article
            key={exp.id}
            {...panelRevealMotion(index, reducedMotion)}
            className={`${exp.colSpan} panel-pop flex flex-col justify-between gap-4 border-[3px] border-ink bg-panel p-5 shadow-pop sm:p-6`}
          >
            <div className='flex flex-col gap-3'>
              <div className='flex flex-wrap items-center justify-between gap-2'>
                <span
                  className={`border-2 px-2.5 py-0.5 text-xs font-bold uppercase sm:text-sm ${BADGE_TONE_CLASSES[exp.badgeTone]}`}
                >
                  {exp.period}
                </span>
                {exp.isCurrent && (
                  <motion.span
                    {...stickerInViewMotion(0.16, 2, reducedMotion)}
                    className='border-2 border-on-accent bg-red px-2.5 py-0.5 text-xs font-bold text-on-dark-accent uppercase sm:text-sm'
                  >
                    {t('experiences_current')}
                  </motion.span>
                )}
              </div>

              <div>
                <h3 className='font-display text-2xl leading-snug tracking-wide'>{exp.title}</h3>
                <p className='text-sm font-bold text-blue dark:text-cyan'>{exp.company}</p>
              </div>

              <p className='max-w-prose text-base leading-relaxed'>{exp.description}</p>
            </div>

            <div className='flex flex-wrap gap-2 pt-2'>
              {exp.skills.map((skill) => (
                <span
                  key={skill}
                  className='sticker-tilt rounded-full border-2 border-ink bg-paper px-2.5 py-1 font-mono text-xs font-medium sm:text-sm'
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Experiences;
