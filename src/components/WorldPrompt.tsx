import React from 'react';
import { pickLoc } from '../game/data/i18n';
import type { LanguageCode, RaceHudSnapshot } from '../game/types';

interface WorldPromptProps {
  prompt: RaceHudSnapshot['worldPrompt'];
  language: LanguageCode;
}

export const WorldPrompt: React.FC<WorldPromptProps> = ({ prompt, language }) => {
  if (!prompt) return null;

  return (
    <div className="flux-panel-subtle rounded px-2.5 py-1 flex items-center gap-2 border border-amber-400/60 pointer-events-none max-w-[230px]">
      <span className="text-[10px] font-display font-semibold text-amber-100 truncate flux-text-shadow">
        {pickLoc(language, prompt.textEn, prompt.textRu)}
      </span>
    </div>
  );
};
