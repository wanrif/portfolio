import { useCallback, useEffect, useState } from 'react';

import Banner from '@components/Banner';
import CommandPalette from '@components/CommandPalette';
import Contact from '@components/Contact';
import Experiences from '@components/Experiences';
import MySkill from '@components/MySkill';
import Navbar from '@components/Navbar';
import Projects from '@components/Projects';
import SplashScreen from '@components/SplashScreen';
import { selectLocale, selectTheme, useAppStore } from '@stores/app/store';

function App() {
  const theme = useAppStore(selectTheme);
  const locale = useAppStore(selectLocale);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const handleOpenPalette = useCallback(() => setIsPaletteOpen(true), []);
  const handleClosePalette = useCallback(() => setIsPaletteOpen(false), []);
  const handleTogglePalette = useCallback(() => setIsPaletteOpen((prev) => !prev), []);

  return (
    <div className='min-h-dvh bg-paper text-ink'>
      <SplashScreen />
      <Navbar onOpenPalette={handleOpenPalette} />
      <main className='mx-auto flex max-w-6xl flex-col gap-6 px-4 py-4 pb-12 sm:gap-12 sm:px-6 sm:py-8 sm:pb-16'>
        <Banner />
        <Experiences />
        <Projects />
        <MySkill />
        <Contact />
      </main>
      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={handleClosePalette}
        onToggle={handleTogglePalette}
      />
    </div>
  );
}

export default App;
