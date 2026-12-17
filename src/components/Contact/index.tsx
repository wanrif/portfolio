import React from 'react';
import { useTranslation } from 'react-i18next';

import { CONTACT_ITEMS, type ContactItem } from '@content/contact';
import { panelRevealMotion, stickerInViewMotion } from '@utils/motion';

import { motion, useReducedMotion } from 'framer-motion';
import { LuCode, LuExternalLink, LuFileText, LuMail } from 'react-icons/lu';

const CONTACT_ICONS: Record<ContactItem['id'], React.ReactNode> = {
  email: <LuMail className='h-5 w-5 shrink-0' aria-hidden='true' />,
  linkedin: <LuExternalLink className='h-5 w-5 shrink-0' aria-hidden='true' />,
  github: <LuCode className='h-5 w-5 shrink-0' aria-hidden='true' />,
  cv: <LuFileText className='h-5 w-5 shrink-0' aria-hidden='true' />,
};

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <motion.section
      id='contact'
      {...panelRevealMotion(0, reducedMotion)}
      className='relative scroll-mt-20 overflow-hidden border-[3px] border-ink bg-yellow p-5 text-on-accent shadow-pop sm:p-8'
    >
      <div className='pointer-events-none absolute inset-0 benday opacity-45' aria-hidden='true' />

      <div className='relative z-10 flex flex-col gap-6'>
        <div className='flex flex-wrap items-end justify-between gap-4'>
          <div>
            <motion.span
              {...stickerInViewMotion(0.08, -2, reducedMotion)}
              className='mb-2 inline-block border-2 border-on-accent bg-red px-2.5 py-0.5 text-xs font-bold text-on-dark-accent uppercase sm:px-3 sm:py-1 sm:text-sm'
            >
              {t('contact_back_cover')}
            </motion.span>
            <h2 className='font-display text-4xl leading-none tracking-wide text-on-accent uppercase sm:text-6xl'>
              {t('contact_title')}
            </h2>
          </div>
          <p className='max-w-md text-base leading-relaxed font-semibold'>
            {t('contact_subtitle')}
          </p>
        </div>

        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4'>
          {CONTACT_ITEMS.map((item, index) => (
            <motion.a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              {...panelRevealMotion(index, reducedMotion)}
              className={`btn-pop flex items-center justify-between gap-3 border-[3px] border-on-accent p-4 text-on-accent shadow-pop-sm sm:p-5 ${
                item.highlight ? 'bg-cyan' : 'bg-white'
              }`}
            >
              <div className='min-w-0'>
                <span className='block text-sm font-bold uppercase'>{t(item.labelKey)}</span>
                <span className='block truncate font-mono text-sm font-medium'>
                  {item.displayValue}
                </span>
              </div>
              {CONTACT_ICONS[item.id]}
            </motion.a>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
