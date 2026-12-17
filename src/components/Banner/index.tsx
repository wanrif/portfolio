import React from 'react';
import { useTranslation } from 'react-i18next';

import { CV_URL, GITHUB_URL } from '@content/contact';
import { coverPrintMotion, speechBubbleMotion, stickerPopMotion } from '@utils/motion';
import scrollToSection from '@utils/scrollToSection';

import { motion, useReducedMotion } from 'framer-motion';
import { LuBookOpen } from 'react-icons/lu';

const Banner: React.FC = () => {
  const { t } = useTranslation();
  const reducedMotion = Boolean(useReducedMotion());

  const handlePhotoError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    if (img.dataset.fallbackApplied === 'true') return;
    img.dataset.fallbackApplied = 'true';
    img.src = '/personal_photo_pop_art.jpg';
  };

  return (
    <section id='hero' className='flex flex-col gap-4 sm:gap-6'>
      <motion.div
        {...coverPrintMotion(0, reducedMotion)}
        className='relative overflow-hidden border-[3px] border-ink bg-yellow p-5 text-on-accent shadow-pop sm:p-8'
      >
        <div
          className='pointer-events-none absolute inset-0 benday opacity-55'
          aria-hidden='true'
        />

        <div className='relative z-10 grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-8'>
          <div className='flex flex-col gap-4 sm:gap-5 lg:col-span-7'>
            <div className='flex flex-wrap items-center justify-between gap-2 sm:justify-start sm:gap-3'>
              <motion.span
                {...stickerPopMotion(0.08, 0, reducedMotion)}
                className='border-2 border-on-accent bg-red px-2.5 py-0.5 text-xs font-bold text-on-dark-accent uppercase sm:px-3 sm:py-1 sm:text-sm'
              >
                <span className='sm:hidden'>{t('hero_vol_mobile')}</span>
                <span className='hidden sm:inline'>
                  {t('hero_vol', { year: new Date().getFullYear() })}
                </span>
              </motion.span>
              <motion.span
                {...stickerPopMotion(0.16, -2, reducedMotion)}
                className='sticker-tilt rounded-full border-2 border-on-accent bg-pink px-2.5 py-0.5 text-xs font-bold text-on-accent uppercase shadow-pop-sm sm:px-3 sm:py-1 sm:text-sm'
              >
                {t('hero_open')}
              </motion.span>
            </div>

            {/* Mobile compact row with portrait; Desktop large cover headline */}
            <motion.div
              {...coverPrintMotion(0.06, reducedMotion)}
              className='flex items-center gap-4 lg:block'
            >
              <img
                src='/personal_photo_pop_art.webp'
                alt={t('hero_photo_alt')}
                loading='eager'
                onError={handlePhotoError}
                className='h-20 w-20 shrink-0 border-[3px] border-on-accent object-cover lg:hidden'
              />
              <div>
                <h1 className='font-display text-[2.25rem] leading-[0.95] tracking-wide text-on-accent uppercase sm:text-[3.75rem] lg:text-[4.5rem]'>
                  REDWAN SARIF
                </h1>
                <p className='mt-1 font-display text-2xl leading-tight tracking-wide text-on-accent sm:text-4xl'>
                  {t('hero_role')}
                </p>
              </div>
            </motion.div>

            <motion.div
              {...speechBubbleMotion(0.14, reducedMotion)}
              className='speech-bubble speech-bubble-on-accent max-w-prose border-[3px] border-on-accent bg-white p-3.5 text-on-accent shadow-pop-sm sm:p-5'
            >
              <p className='text-base leading-relaxed sm:text-lg'>{t('hero_statement')}</p>
            </motion.div>

            <motion.div
              {...coverPrintMotion(0.2, reducedMotion)}
              className='flex flex-wrap items-center gap-2.5 pt-2 sm:gap-4 sm:pt-3'
            >
              <button
                type='button'
                onClick={() => scrollToSection('projects')}
                className='btn-pop inline-flex flex-1 cursor-pointer items-center justify-center gap-2 border-[3px] border-on-accent bg-white px-4 py-2.5 text-sm font-bold tracking-wide text-on-accent uppercase shadow-pop-sm sm:flex-initial sm:px-5 sm:py-3'
              >
                <LuBookOpen className='h-4.5 w-4.5' aria-hidden='true' />
                <span>{t('hero_primary_cta')}</span>
              </button>
              <a
                href={GITHUB_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='btn-pop inline-flex items-center justify-center gap-2 border-[3px] border-on-accent bg-cyan px-4 py-2.5 text-sm font-bold tracking-wide text-on-accent uppercase shadow-pop-sm sm:px-5 sm:py-3'
              >
                <span>{t('hero_secondary_cta')}</span>
              </a>
              <a
                href={CV_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='btn-pop inline-flex items-center justify-center gap-2 border-[3px] border-on-accent bg-white px-4 py-2.5 text-sm font-bold tracking-wide text-on-accent uppercase shadow-pop-sm sm:px-5 sm:py-3'
              >
                <span>{t('hero_cv_cta')}</span>
              </a>
            </motion.div>
          </div>

          <div className='hidden flex-col items-end lg:col-span-5 lg:flex'>
            <div className='relative w-full max-w-85'>
              {/* Infinite Pop Art Splash Offset Borders (Cyan + Pink print-register plates) */}
              <motion.div
                aria-hidden='true'
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        x: [6, 13, 6],
                        y: [6, 13, 6],
                        rotate: [1, 3, 1],
                      }
                }
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: [0.2, 0, 0, 1],
                }}
                className='pointer-events-none absolute inset-0 border-[3px] border-on-accent bg-pink'
              />
              <motion.div
                aria-hidden='true'
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        x: [-5, -11, -5],
                        y: [-5, -11, -5],
                        rotate: [-1, -3, -1],
                      }
                }
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: 1.1,
                  ease: [0.2, 0, 0, 1],
                }}
                className='pointer-events-none absolute inset-0 border-[3px] border-on-accent bg-cyan'
              />

              {/* Infinite Corner Comic Splash Bursts */}
              <motion.svg
                viewBox='0 0 80 80'
                aria-hidden='true'
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        scale: [0.88, 1.15, 0.88],
                        rotate: [-12, 4, -12],
                      }
                }
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: [0.2, 0, 0, 1],
                }}
                className='pointer-events-none absolute -top-9 -left-9 z-20 h-20 w-20'
              >
                <polygon
                  points='40,3 49,24 72,15 57,36 76,51 52,52 54,75 35,58 15,71 22,47 4,35 27,28'
                  fill='#D7141A'
                  stroke='#141414'
                  strokeWidth='3.5'
                  strokeLinejoin='miter'
                />
                <text
                  x='40'
                  y='45'
                  textAnchor='middle'
                  fill='#FFFFFF'
                  stroke='#141414'
                  strokeWidth='1.2'
                  paintOrder='stroke'
                  className='font-display text-[17px] tracking-wider'
                >
                  BANG!
                </text>
              </motion.svg>

              <motion.svg
                viewBox='0 0 80 80'
                aria-hidden='true'
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        scale: [1.12, 0.86, 1.12],
                        rotate: [10, -6, 10],
                      }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: [0.2, 0, 0, 1],
                }}
                className='pointer-events-none absolute -right-8 -bottom-8 z-20 h-18 w-18'
              >
                <polygon
                  points='40,4 48,25 71,19 56,38 74,55 50,53 46,75 33,56 12,64 23,43 6,29 29,27'
                  fill='#00B8F0'
                  stroke='#141414'
                  strokeWidth='3.5'
                  strokeLinejoin='miter'
                />
                <text
                  x='40'
                  y='46'
                  textAnchor='middle'
                  fill='#141414'
                  className='font-display text-[18px] tracking-wider'
                >
                  POW!
                </text>
              </motion.svg>

              {/* Top-Right & Bottom-Left Ink Action Lines */}
              <motion.svg
                viewBox='0 0 40 40'
                aria-hidden='true'
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        x: [0, 5, 0],
                        y: [0, -5, 0],
                        opacity: [0.85, 1, 0.85],
                      }
                }
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  ease: [0.2, 0, 0, 1],
                }}
                className='pointer-events-none absolute -top-5 -right-5 z-20 h-9 w-9'
              >
                <path
                  d='M6 34 L18 22 M14 36 L34 16 M4 22 L14 6'
                  stroke='#141414'
                  strokeWidth='4'
                  strokeLinecap='square'
                />
              </motion.svg>

              <motion.div
                {...stickerPopMotion(0.14, 1, reducedMotion)}
                className='panel-pop relative z-10 w-full border-[3px] border-on-accent bg-white p-3 text-on-accent shadow-pop'
              >
                <div className='overflow-hidden border-2 border-on-accent'>
                  <img
                    src='/personal_photo_pop_art.webp'
                    alt={t('hero_photo_alt')}
                    loading='eager'
                    onError={handlePhotoError}
                    className='aspect-square w-full object-cover'
                  />
                </div>
                <div className='flex items-center justify-between gap-2 pt-3'>
                  <span className='font-mono text-sm font-medium text-on-accent'>@wanrif</span>
                  <span className='sticker-tilt border-2 border-on-accent bg-yellow px-2 py-0.5 text-sm font-bold text-on-accent uppercase'>
                    {t('hero_exp_badge')}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom 3-Panel Cover Strip */}
      <div className='grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6'>
        <motion.article
          {...coverPrintMotion(0.16, reducedMotion)}
          className='panel-pop border-[3px] border-ink bg-panel p-4 shadow-pop sm:p-5'
        >
          <span className='mb-2 inline-block border-2 border-on-accent bg-cyan px-2.5 py-0.5 text-sm font-bold text-on-accent uppercase'>
            {t('hero_current_role_label')}
          </span>
          <p className='text-base font-bold'>{t('hero_current_role_value')}</p>
        </motion.article>
        <motion.article
          {...coverPrintMotion(0.22, reducedMotion)}
          className='panel-pop border-[3px] border-ink bg-panel p-4 shadow-pop sm:p-5'
        >
          <span className='mb-2 inline-block border-2 border-on-accent bg-pink px-2.5 py-0.5 text-sm font-bold text-on-accent uppercase'>
            {t('hero_focus_label')}
          </span>
          <p className='text-base'>{t('hero_focus_value')}</p>
        </motion.article>
        <motion.article
          {...coverPrintMotion(0.28, reducedMotion)}
          className='panel-pop border-[3px] border-ink bg-panel p-4 shadow-pop sm:p-5'
        >
          <span className='mb-2 inline-block border-2 border-on-accent bg-yellow px-2.5 py-0.5 text-sm font-bold text-on-accent uppercase'>
            {t('hero_open_to_label')}
          </span>
          <p className='text-base'>{t('hero_open_to_value')}</p>
        </motion.article>
      </div>
    </section>
  );
};

export default Banner;
