export interface WordOfTheDayEntry {
  word: string;
  hint: string;
}

export const WORD_OF_THE_DAY_LIST: WordOfTheDayEntry[] = [
  { word: 'serendipity', hint: 'A pleasant surprise or lucky discovery' },
  { word: 'eloquent', hint: 'Fluent and persuasive in speaking or writing' },
  { word: 'resilient', hint: 'Able to recover quickly from difficulties' },
  { word: 'curious', hint: 'Eager to know or learn something' },
  { word: 'harmony', hint: 'A pleasing arrangement or agreement' },
  { word: 'luminous', hint: 'Bright or shining, especially in the dark' },
  { word: 'perseverance', hint: 'Continued effort despite challenges' },
  { word: 'wisdom', hint: 'Deep understanding and good judgment' },
  { word: 'gratitude', hint: 'The quality of being thankful' },
  { word: 'inspire', hint: 'To fill someone with the urge to do something' },
  { word: 'magnificent', hint: 'Extremely beautiful or impressive' },
  { word: 'journey', hint: 'An act of traveling from one place to another' },
];

/** Same word for everyone on the same calendar day. */
export function getWordOfTheDay(date = new Date()): WordOfTheDayEntry {
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date.getTime() - start.getTime()) / 86_400_000);
  return WORD_OF_THE_DAY_LIST[dayOfYear % WORD_OF_THE_DAY_LIST.length];
}
