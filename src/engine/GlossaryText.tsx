import React from 'react';
import type { GlossaryTerm } from '../types/types';

interface GlossaryTextProps {
  text: string;
  glossaryMap: Record<string, GlossaryTerm>;
  onOpenGlossary: (termId: string) => void;
}

const TOKEN_RE = /\{\{([a-z0-9-]+)\}\}/gi;

export const GlossaryText: React.FC<GlossaryTextProps> = ({
  text,
  glossaryMap,
  onOpenGlossary,
}) => {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  TOKEN_RE.lastIndex = 0;
  while ((match = TOKEN_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const id = match[1].toLowerCase();
    const entry = glossaryMap[id];
    if (entry) {
      parts.push(
        <button
          key={`${id}-${match.index}`}
          type="button"
          className="glossary-link"
          onClick={() => onOpenGlossary(entry.id)}
          title={`${entry.transliteration}: ${entry.gloss}`}
        >
          {entry.term}
        </button>
      );
    } else {
      parts.push(match[1]);
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
};
