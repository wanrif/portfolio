import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';

import { selectLocale, useAppStore } from '@stores/app/store';
import { modalPopMotion } from '@utils/motion';
import scrollToSection from '@utils/scrollToSection';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LuX } from 'react-icons/lu';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  keywords: string;
  action: () => void;
}

const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onToggle }) => {
  const { t, i18n } = useTranslation();
  const locale = useAppStore(selectLocale);
  const setLocale = useAppStore((state) => state.setLocale);
  const toggleTheme = useAppStore((state) => state.toggleTheme);
  const reducedMotion = Boolean(useReducedMotion());

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const switchLocale = useCallback(() => {
    const nextLocale = locale === 'en' ? 'id' : 'en';
    setLocale(nextLocale);
    void i18n.changeLanguage(nextLocale);
  }, [i18n, locale, setLocale]);

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: 'hero',
        label: t('palette_cover'),
        keywords: 'hero cover home top sampul',
        action: () => scrollToSection('hero'),
      },
      {
        id: 'experience',
        label: t('palette_experience'),
        keywords: 'experience work career pengalaman kerja',
        action: () => scrollToSection('experience'),
      },
      {
        id: 'projects',
        label: t('palette_projects'),
        keywords: 'projects case study oharatools vuetreez telkomsel proyek',
        action: () => scrollToSection('projects'),
      },
      {
        id: 'skills',
        label: t('palette_skills'),
        keywords: 'skills tech stack frontend backend keahlian',
        action: () => scrollToSection('skills'),
      },
      {
        id: 'contact',
        label: t('palette_contact'),
        keywords: 'contact email linkedin github cv kontak',
        action: () => scrollToSection('contact'),
      },
      {
        id: 'theme',
        label: t('palette_theme'),
        keywords: 'theme dark light mode tema gelap terang',
        action: () => toggleTheme(),
      },
      {
        id: 'lang',
        label: t('palette_lang'),
        keywords: 'language locale english indonesia bahasa en id',
        action: () => switchLocale(),
      },
    ],
    [switchLocale, t, toggleTheme],
  );

  const filteredCommands = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(normalized) ||
        cmd.keywords.toLowerCase().includes(normalized),
    );
  }, [commands, query]);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onToggle();
      } else if (event.key === 'Escape' && isOpen) {
        event.preventDefault();
        onClose();
      }
    };

    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => document.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen, onClose, onToggle]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveIndex(0);
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const runCommand = useCallback(
    (cmd: CommandItem) => {
      onClose();
      cmd.action();
    },
    [onClose],
  );

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!filteredCommands.length) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = filteredCommands[activeIndex];
      if (target) runCommand(target);
    }
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          role='dialog'
          aria-modal='true'
          aria-labelledby='cmd-palette-title'
          className='fixed inset-0 z-50 flex items-start justify-center bg-on-accent/72 px-4 pt-16 sm:pt-24'
          onClick={onClose}
        >
          <motion.div
            {...modalPopMotion(reducedMotion)}
            className='w-full max-w-lg border-[3px] border-ink bg-panel text-ink shadow-pop'
            onClick={(event) => event.stopPropagation()}
          >
            <header className='flex items-center justify-between gap-3 border-b-[3px] border-ink bg-cyan px-4 py-3 text-on-accent'>
              <h2 id='cmd-palette-title' className='font-display text-2xl tracking-wide uppercase'>
                {t('palette_title')}
              </h2>
              <button
                type='button'
                onClick={onClose}
                aria-label={t('nav_close_menu')}
                className='btn-pop inline-flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-on-accent bg-white text-on-accent'
              >
                <LuX className='h-4.5 w-4.5' aria-hidden='true' />
              </button>
            </header>

            <div className='flex flex-col gap-3 p-4'>
              <input
                ref={inputRef}
                type='text'
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={t('palette_placeholder')}
                className='w-full border-[3px] border-ink bg-paper px-3 py-2 text-base text-ink placeholder:text-ink/60'
              />
              <p className='font-mono text-xs opacity-80'>{t('palette_hint')}</p>

              <ul className='flex max-h-64 flex-col gap-2 overflow-y-auto'>
                {filteredCommands.length > 0 ? (
                  filteredCommands.map((cmd, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <li key={cmd.id}>
                        <button
                          type='button'
                          onClick={() => runCommand(cmd)}
                          onMouseEnter={() => setActiveIndex(index)}
                          className={`w-full cursor-pointer border-2 border-ink px-3 py-2 text-left text-sm font-bold uppercase transition-colors ${
                            isActive
                              ? 'bg-yellow text-on-accent'
                              : 'bg-paper text-ink hover:bg-yellow hover:text-on-accent'
                          }`}
                        >
                          {cmd.label}
                        </button>
                      </li>
                    );
                  })
                ) : (
                  <li className='border-2 border-ink bg-paper px-3 py-2.5 text-sm'>
                    {t('palette_empty')}
                  </li>
                )}
              </ul>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default CommandPalette;
