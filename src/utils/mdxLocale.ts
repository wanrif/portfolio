type Locale = 'en' | 'id';

const isLocalizedFile = (path: string): boolean =>
  path.endsWith('.en.mdx') || path.endsWith('.id.mdx');

export const getLocalizedModules = <TModule>(
  modules: Record<string, TModule>,
  locale: Locale,
): TModule[] => {
  const moduleEntries = Object.entries(modules);

  const localized = moduleEntries
    .filter(([path]) => path.endsWith(`.${locale}.mdx`))
    .map(([, module]) => module);

  if (localized.length > 0) {
    return localized;
  }

  return moduleEntries.filter(([path]) => !isLocalizedFile(path)).map(([, module]) => module);
};

export const stableSortByName = <TModule extends { meta: { name: string } }>(
  modules: TModule[],
): TModule[] => [...modules].sort((a, b) => a.meta.name.localeCompare(b.meta.name));
