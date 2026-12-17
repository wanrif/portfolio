import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { POP_EASE } from '@utils/motion';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const STARBURST_POINTS =
  '120,8 142,54 192,28 176,78 232,84 188,118 228,162 174,160 184,214 136,182 112,232 94,180 42,208 62,158 10,152 54,116 18,72 72,76 62,22 106,56';

const SplashScreen: React.FC = () => {
  const { t } = useTranslation();
  const reducedMotion = Boolean(useReducedMotion());
  const [visible, setVisible] = useState(() => !reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    const dismissTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1050);

    const handleSkip = () => setVisible(false);
    window.addEventListener('keydown', handleSkip, { once: true });

    return () => {
      window.clearTimeout(dismissTimer);
      window.removeEventListener('keydown', handleSkip);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role='status'
          aria-live='polite'
          aria-label='Loading portfolio'
          onClick={() => setVisible(false)}
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.36, ease: POP_EASE },
          }}
          className='fixed inset-0 z-50 flex cursor-pointer items-center justify-center overflow-hidden border-b-[4px] border-on-accent bg-yellow px-4 text-on-accent select-none'
        >
          {/* Halftone Ben-Day backdrop */}
          <div
            className='pointer-events-none absolute inset-0 benday opacity-65'
            aria-hidden='true'
          />

          {/* Corner comic ink stripes */}
          <motion.div
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.25, ease: POP_EASE }}
            aria-hidden='true'
            className='pointer-events-none absolute top-6 left-6 hidden border-[3px] border-on-accent bg-cyan px-3 py-1 font-mono text-sm font-bold text-on-accent uppercase shadow-pop-sm sm:block'
          >
            {t('nav_issue', { year: new Date().getFullYear() })}
          </motion.div>

          <motion.div
            initial={{ x: 80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.25, ease: POP_EASE }}
            aria-hidden='true'
            className='pointer-events-none absolute right-6 bottom-6 hidden border-[3px] border-on-accent bg-red px-3 py-1 text-sm font-bold text-on-dark-accent uppercase shadow-pop-sm sm:block'
          >
            {t('hero_role')}
          </motion.div>

          {/* Center Starburst + Comic Title Stamp */}
          <div className='relative flex items-center justify-center'>
            <motion.svg
              viewBox='0 0 240 240'
              aria-hidden='true'
              initial={{ scale: 0.3, rotate: -18, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 20 }}
              className='h-64 w-64 sm:h-80 sm:w-80'
            >
              <polygon points={STARBURST_POINTS} fill='#141414' transform='translate(6 6)' />
              <polygon
                points={STARBURST_POINTS}
                fill='#FF5FA8'
                stroke='#141414'
                strokeWidth='5'
                strokeLinejoin='miter'
              />
            </motion.svg>

            <motion.div
              initial={{ scale: 0.5, rotate: -8, opacity: 0 }}
              animate={{ scale: 1, rotate: -3, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 22, delay: 0.1 }}
              className='absolute flex flex-col items-center gap-2'
            >
              <div className='border-[4px] border-on-accent bg-white px-6 py-2.5 text-on-accent shadow-[6px_6px_0_#141414]'>
                <span className='font-display text-5xl leading-none tracking-wider uppercase sm:text-7xl'>
                  WANRIF
                </span>
              </div>
              <motion.span
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.2, delay: 0.24, ease: POP_EASE }}
                className='border-2 border-on-accent bg-blue px-3 py-0.5 font-mono text-xs font-bold tracking-widest text-on-dark-accent uppercase shadow-[3px_3px_0_#141414] sm:text-sm'
              >
                REDWAN SARIF
              </motion.span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
