import type { CaseTranslation } from '../../i18n/caseText';
import suspects from './he/suspects.json' with { type: 'json' };
import evidence from './he/evidence.json' with { type: 'json' };
import places from './he/places.json' with { type: 'json' };
import story from './he/story.json' with { type: 'json' };
import answers from './he/answers.json' with { type: 'json' };

/** Hebrew translation (see CASE_FORMAT.md, "Translations"). */
const he: CaseTranslation = {
  strings: { ...story, ...places, ...evidence, ...suspects } as Record<string, string>,
  answers: answers as Record<string, string[]>,
};
export default he;
