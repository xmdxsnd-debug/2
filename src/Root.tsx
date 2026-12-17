import React from 'react';
import {Composition, Still} from 'remotion';
import {CharacterSheet} from './sheets/CharacterSheet';
import {LineUp} from './sheets/LineUp';
import {ALLIES, CAST, EXTRAS, FAMILY, ROAD} from './rig/cast';
import {Film, filmLength, type SentenceRow, type ShotRow, type WordRow} from './film/Film';
import wordsV2Json from '../episodes/joel-miller/v2-words.json'; // every word on the edited voice timeline
import {PART1} from './film/joel/part1';
import shotsJson from '../episodes/joel-miller/shots.json';
import sentencesJson from '../episodes/joel-miller/sentences.json';

const LINEUPS = [
  ['LineUp', 'JOEL MILLER · FAMILY', FAMILY],
  ['LineUp2', 'JOEL MILLER · TOMMY, TESS, MARLENE, MARIA', ALLIES],
  ['LineUp3', 'JOEL MILLER · THE ROAD', ROAD],
  ['LineUp4', 'JOEL MILLER · SOLDIERS, EXTRAS, INFECTED', EXTRAS],
] as const;

import shotsV2Json from '../episodes/joel-miller/storyboard-v2-shots.json';
import sentencesV2Json from '../episodes/joel-miller/v2-snapped.json'; // sentence starts snapped to the real voice onsets
import {V2A} from './film/joel/v2a';
import {V2B} from './film/joel/v2b';
import zukoShotsJson from '../episodes/zuko/shots.json';
import zukoSentencesJson from '../episodes/zuko/sentences_film.json';
import zukoWordsJson from '../episodes/zuko/words.json';
import {ZUKO_SHOTS} from './film/zuko/episode';
const SHOTS_V2 = shotsV2Json as unknown as ShotRow[];
const SENT_V2 = sentencesV2Json as unknown as SentenceRow[];
const FNS_V2 = [...V2A, ...V2B];
const WORDS_V2 = wordsV2Json as unknown as WordRow[];
const JoelV2: React.FC = () => <Film shots={SHOTS_V2} sentences={SENT_V2} words={WORDS_V2} fns={FNS_V2} />;
const SHOTS = shotsJson as unknown as ShotRow[];
const SENTENCES = sentencesJson as unknown as SentenceRow[];
// shot functions can't go through props (Remotion serialises props), so the wrapper holds them
const JoelPreview: React.FC = () => <Film shots={SHOTS} sentences={SENTENCES} fns={PART1} />;

const ZUKO_SHOT_ROWS = zukoShotsJson as unknown as ShotRow[];
const ZUKO_SENT_ROWS = zukoSentencesJson as unknown as SentenceRow[];
const ZUKO_WORD_ROWS = zukoWordsJson as unknown as WordRow[];
const ZukoFull: React.FC = () => <Film shots={ZUKO_SHOT_ROWS} sentences={ZUKO_SENT_ROWS} words={ZUKO_WORD_ROWS} fns={ZUKO_SHOTS} />;

export const Root: React.FC = () => (
  <>
    <Composition id="Zuko-Full" component={ZukoFull} width={1920} height={1080} fps={30}
      durationInFrames={22680} />
    <Composition id="Zuko-Preview" component={ZukoFull} width={1920} height={1080} fps={30}
      durationInFrames={1800} />
    <Composition id="Joel-V2" component={JoelV2} width={1920} height={1080} fps={30}
      durationInFrames={filmLength(SHOTS_V2, FNS_V2.length)} />
    <Composition id="Joel-Preview" component={JoelPreview} width={1920} height={1080} fps={30}
      durationInFrames={filmLength(SHOTS, PART1.length)} />
    {CAST.map((c) => (
      <Still key={c.id} id={`Sheet-${c.id}`} component={CharacterSheet} width={3840} height={2160} defaultProps={{look: c}} />
    ))}
    {LINEUPS.map(([id, title, cast]) => (
      <Still key={id} id={id} component={LineUp} width={3840} height={2160} defaultProps={{title, cast: [...cast]}} />
    ))}
  </>
);
