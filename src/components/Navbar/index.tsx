import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';

import { selectLocale, selectTheme, useAppStore } from '@stores/app/store';
import { modalPopMotion } from '@utils/motion';
import scrollToSection from '@utils/scrollToSection';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LuMenu, LuMoon, LuSearch, LuSun, LuX } from 'react-icons/lu';

interface NavbarProps {
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { id: 'experience', labelKey: 'nav_experience' },
  { id: 'projects', labelKey: 'nav_projects' },
  { id: 'skills', labelKey: 'nav_skills' },
  { id: 'contact', labelKey: 'nav_contact' },
] as const;

const Navbar: React.FC<NavbarProps> = ({ onOpenPalette }) => {
  const { t, i18n } = useTranslation();
  const locale = useAppStore(selectLocale);
  const setLocale = useAppStore((state) => state.setLocale);
  const theme = useAppStore(selectTheme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);
  const reducedMotion = Boolean(useReducedMotion());

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleToggleLocale = useCallback(() => {
    const nextLocale = locale === 'en' ? 'id' : 'en';
    setLocale(nextLocale);
    void i18n.changeLanguage(nextLocale);
  }, [i18n, locale, setLocale]);

  const handleNavClick = useCallback((sectionId: string) => {
    setIsMobileMenuOpen(false);
    scrollToSection(sectionId);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header id='header' className='sticky top-0 z-40 border-b-[3px] border-ink bg-panel'>
        <div className='mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:h-16 sm:gap-4 sm:px-6'>
          <a
            href='#hero'
            onClick={(event) => {
              event.preventDefault();
              scrollToSection('hero');
            }}
            className='flex items-center gap-2.5'
          >
            <span className='brand-stamp border-2 border-on-accent bg-yellow px-2.5 py-0.5 font-display text-2xl leading-none tracking-wide text-on-accent'>
              WANRIF
            </span>
            <span className='hidden font-mono text-sm font-medium sm:inline'>
              {t('nav_issue', { year: new Date().getFullYear() })}
            </span>
          </a>

          <nav aria-label='Primary' className='hidden items-center gap-6 md:flex'>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection(item.id);
                }}
                className='text-sm font-bold tracking-wide uppercase underline-offset-4 hover:underline'
              >
                {t(item.labelKey)}
              </a>
            ))}
          </nav>

          <div className='flex items-center gap-2 sm:gap-2.5'>
            <button
              type='button'
              onClick={onOpenPalette}
              aria-label={t('nav_open_palette')}
              className='btn-pop hidden cursor-pointer items-center gap-1.5 border-2 border-ink bg-paper px-3 py-1.5 font-mono text-sm font-medium text-ink shadow-pop-sm sm:inline-flex'
            >
              <LuSearch className='h-4 w-4' aria-hidden='true' />
              <span>⌘K</span>
            </button>

            <button
              type='button'
              onClick={handleToggleLocale}
              aria-label={t('nav_toggle_lang')}
              data-testid='locale-toggle'
              className='btn-pop cursor-pointer border-2 border-on-accent bg-cyan px-2.5 py-1 text-sm font-bold text-on-accent uppercase shadow-pop-sm sm:px-3 sm:py-1.5'
            >
              {locale.toUpperCase()}
            </button>

            <button
              type='button'
              onClick={toggleTheme}
              aria-label={t('nav_toggle_theme')}
              className='btn-pop inline-flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-ink bg-panel text-ink shadow-pop-sm sm:w-10'
            >
              {theme === 'dark' ? (
                <LuSun className='h-4.5 w-4.5' aria-hidden='true' />
              ) : (
                <LuMoon className='h-4.5 w-4.5' aria-hidden='true' />
              )}
            </button>

            <button
              type='button'
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label={t('nav_open_menu')}
              aria-expanded={isMobileMenuOpen}
              className='btn-pop inline-flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-on-accent bg-yellow text-on-accent shadow-pop-sm md:hidden'
            >
              <LuMenu className='h-5 w-5' aria-hidden='true' />
            </button>
          </div>
        </div>
      </header>

      {createPortal(
        <AnimatePresence>
          {isMobileMenuOpen && (
            <div
              role='dialog'
              aria-modal='true'
              aria-label={t('nav_menu_title')}
              className='fixed inset-0 z-50 flex items-center justify-center bg-on-accent/72 p-4'
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <motion.div
                {...modalPopMotion(reducedMotion)}
                className='w-[88vw] max-w-sm border-[3px] border-ink bg-panel text-ink shadow-pop'
                onClick={(event) => event.stopPropagation()}
              >
                <div className='flex items-center justify-between border-b-[3px] border-ink bg-yellow px-4 py-3 text-on-accent'>
                  <span className='font-display text-2xl tracking-wide uppercase'>
                    {t('nav_menu_title')}
                  </span>
                  <button
                    type='button'
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-label={t('nav_close_menu')}
                    className='btn-pop inline-flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-on-accent bg-white text-on-accent'
                  >
                    <LuX className='h-4.5 w-4.5' aria-hidden='true' />
                  </button>
                </div>

                <nav aria-label='Mobile' className='flex flex-col gap-2.5 p-4'>
                  <button
                    type='button'
                    onClick={() => handleNavClick('hero')}
                    className='btn-pop cursor-pointer border-2 border-ink bg-paper px-3.5 py-2.5 text-left text-sm font-bold uppercase shadow-pop-sm hover:bg-yellow hover:text-on-accent'
                  >
                    {t('nav_cover')}
                  </button>
                  {NAV_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type='button'
                      onClick={() => handleNavClick(item.id)}
                      className='btn-pop cursor-pointer border-2 border-ink bg-paper px-3.5 py-2.5 text-left text-sm font-bold uppercase shadow-pop-sm hover:bg-yellow hover:text-on-accent'
                    >
                      {t(item.labelKey)}
                    </button>
                  ))}
                  <button
                    type='button'
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenPalette();
                    }}
                    className='btn-pop mt-1 flex cursor-pointer items-center justify-between border-2 border-on-accent bg-cyan px-3.5 py-2.5 text-left text-sm font-bold text-on-accent uppercase shadow-pop-sm'
                  >
                    <span>{t('palette_title')}</span>
                    <span className='font-mono text-xs'>⌘K</span>
                  </button>
                </nav>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
};

export default Navbar;
