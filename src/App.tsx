import glossaryData from './data/glossary.json';
import { I18nProvider } from './i18n/I18nContext';
import { modules, lessons } from './lessons';
import { scenes } from './scenes';
import type { GlossaryTerm } from './types/types';
import { Shell } from './ui/Shell';

const glossary = glossaryData as GlossaryTerm[];

export default function App() {
  return (
    <I18nProvider>
      <Shell
        modules={modules}
        lessons={lessons}
        scenes={scenes}
        glossary={glossary}
      />
    </I18nProvider>
  );
}
