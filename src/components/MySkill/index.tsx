import React from 'react';
import { useTranslation } from 'react-i18next';

import { SKILL_LAYERS, type SkillLayer } from '@content/skills';
import { panelRevealMotion, stickerInViewMotion } from '@utils/motion';

import { motion, useReducedMotion } from 'framer-motion';

const SURFACE_STYLES: Record<SkillLayer['surface'], { container: string; chip: string }> = {
  cyan: {
    container: 'bg-cyan text-on-accent',
    chip: 'bg-white text-on-accent border-on-accent',
  },
  panel: {
    container: 'bg-panel text-ink',
    chip: 'bg-paper text-ink border-ink',
  },
  blue: {
    container: 'bg-blue text-on-dark-accent',
    chip: 'bg-white text-on-accent border-on-accent',
  },
  yellow: {
    container: 'bg-yellow text-on-accent',
    chip: 'bg-white text-on-accent border-on-accent',
  },
  pink: {
    container: 'bg-pink text-on-accent',
    chip: 'bg-white text-on-accent border-on-accent',
  },
};

const MySkill: React.FC = () => {
  const { t } = useTranslation();
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <section id='skills' className='flex scroll-mt-20 flex-col gap-4 sm:gap-6'>
      <motion.div
        {...panelRevealMotion(0, reducedMotion)}
        className='flex flex-wrap items-center justify-between gap-3 border-[3px] border-ink bg-panel benday px-4 py-3 shadow-pop-sm sm:px-6 sm:py-4'
      >
        <h2 className='font-display text-[1.75rem] leading-tight tracking-wide uppercase sm:text-4xl'>
          {t('skills_title')}
        </h2>
        <motion.span
          {...stickerInViewMotion(0.1, -1, reducedMotion)}
          className='border-2 border-on-accent bg-pink px-3 py-1 text-xs font-bold text-on-accent uppercase sm:text-sm'
        >
          {t('skills_strip_tag')}
        </motion.span>
      </motion.div>

      <div className='grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3'>
        {SKILL_LAYERS.map((layer, index) => {
          const style = SURFACE_STYLES[layer.surface];
          return (
            <motion.div
              key={layer.id}
              {...panelRevealMotion(index, reducedMotion)}
              className={`panel-pop flex flex-col gap-4 border-[3px] border-ink p-5 shadow-pop sm:p-6 ${style.container} ${layer.colSpan ?? ''}`}
            >
              <h3 className='font-display text-2xl tracking-wide uppercase'>{t(layer.labelKey)}</h3>
              <div className='flex flex-wrap gap-2 sm:gap-2.5'>
                {layer.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`sticker-tilt rounded-full border-2 px-3 py-1 text-sm font-bold sm:px-3.5 sm:py-1.5 ${style.chip}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default MySkill;
