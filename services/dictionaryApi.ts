import axios, { AxiosError } from 'axios';

import type {
  DictionaryDefinition,
  DictionaryEntry,
  DictionaryMeaning,
  DictionaryPhonetic,
} from '@/types/dictionary';

const BASE_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parsePhonetic(raw: unknown): DictionaryPhonetic | null {
  if (!isRecord(raw)) return null;
  const text = typeof raw.text === 'string' ? raw.text : undefined;
  const audio = typeof raw.audio === 'string' ? raw.audio : undefined;
  if (!text && !audio) return null;
  return { text, audio };
}

function parseDefinition(raw: unknown): DictionaryDefinition | null {
  if (!isRecord(raw) || typeof raw.definition !== 'string' || !raw.definition.trim()) {
    return null;
  }
  return {
    definition: raw.definition.trim(),
    example: typeof raw.example === 'string' ? raw.example : undefined,
    synonyms: Array.isArray(raw.synonyms)
      ? raw.synonyms.filter((s): s is string => typeof s === 'string')
      : undefined,
    antonyms: Array.isArray(raw.antonyms)
      ? raw.antonyms.filter((s): s is string => typeof s === 'string')
      : undefined,
  };
}

function parseMeaning(raw: unknown): DictionaryMeaning | null {
  if (!isRecord(raw) || typeof raw.partOfSpeech !== 'string' || !raw.partOfSpeech.trim()) {
    return null;
  }

  const definitions = Array.isArray(raw.definitions)
    ? raw.definitions.map(parseDefinition).filter((d): d is DictionaryDefinition => d !== null)
    : [];

  if (!definitions.length) return null;

  return {
    partOfSpeech: raw.partOfSpeech.trim(),
    definitions,
    synonyms: Array.isArray(raw.synonyms)
      ? raw.synonyms.filter((s): s is string => typeof s === 'string')
      : undefined,
    antonyms: Array.isArray(raw.antonyms)
      ? raw.antonyms.filter((s): s is string => typeof s === 'string')
      : undefined,
  };
}

function parseEntry(raw: unknown): DictionaryEntry | null {
  if (!isRecord(raw) || typeof raw.word !== 'string' || !raw.word.trim()) {
    return null;
  }

  const meanings = Array.isArray(raw.meanings)
    ? raw.meanings.map(parseMeaning).filter((m): m is DictionaryMeaning => m !== null)
    : [];

  if (!meanings.length) return null;

  const phonetics = Array.isArray(raw.phonetics)
    ? raw.phonetics.map(parsePhonetic).filter((p): p is DictionaryPhonetic => p !== null)
    : [];

  return {
    word: raw.word.trim(),
    phonetic: typeof raw.phonetic === 'string' ? raw.phonetic : undefined,
    phonetics,
    meanings,
    sourceUrls: Array.isArray(raw.sourceUrls)
      ? raw.sourceUrls.filter((u): u is string => typeof u === 'string')
      : undefined,
  };
}

/** Validates and normalizes API JSON so malformed payloads cannot crash the UI. */
export function validateDictionaryResponse(data: unknown): DictionaryEntry[] {
  if (!Array.isArray(data)) {
    throw new DictionaryApiError(
      'unknown',
      'Received invalid data from the dictionary. Please try again.'
    );
  }

  if (data.length === 0) {
    throw new DictionaryApiError('not_found', 'Word not found. No definitions are available.');
  }

  const entries = data
    .map(parseEntry)
    .filter((entry): entry is DictionaryEntry => entry !== null);

  if (!entries.length) {
    throw new DictionaryApiError(
      'unknown',
      'Received invalid data from the dictionary. Please try again.'
    );
  }

  return entries;
}

/** English words: letters with optional hyphens or apostrophes (e.g. don't, mother-in-law). */
const WORD_PATTERN = /^[a-zA-Z]+(?:[-'][a-zA-Z]+)*$/;

export function getSearchValidationError(word: string): string | null {
  const trimmed = word.trim();
  if (!trimmed) return 'Please enter a word before searching.';
  if (trimmed.length > 45) return 'That search is too long. Please enter a single English word.';
  if (!WORD_PATTERN.test(trimmed)) {
    return 'Please enter a valid English word (letters only — no numbers or symbols).';
  }
  return null;
}

export class DictionaryApiError extends Error {
  type: 'not_found' | 'network' | 'invalid' | 'unknown';

  constructor(type: 'not_found' | 'network' | 'invalid' | 'unknown', message: string) {
    super(message);
    this.type = type;
  }
}

export async function fetchWord(word: string): Promise<DictionaryEntry[]> {
  const trimmed = word.trim().toLowerCase();
  const validationError = getSearchValidationError(word);

  if (validationError) {
    throw new DictionaryApiError(
      validationError.includes('valid English') ? 'invalid' : 'unknown',
      validationError
    );
  }

  try {
    const response = await axios.get<unknown>(
      `${BASE_URL}/${encodeURIComponent(trimmed)}`,
      { timeout: 10000 }
    );
    return validateDictionaryResponse(response.data);
  } catch (error) {
    if (error instanceof DictionaryApiError) {
      throw error;
    }

    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;

      if (axiosError.response?.status === 404) {
        throw new DictionaryApiError('not_found', `Word not found. "${trimmed}" is not in the dictionary.`);
      }

      if (axiosError.code === 'ECONNABORTED') {
        throw new DictionaryApiError(
          'network',
          'Request timed out. Check your internet connection and try again.'
        );
      }

      if (!axiosError.response) {
        throw new DictionaryApiError(
          'network',
          'Network error. Please check your internet connection and try again.'
        );
      }

      throw new DictionaryApiError('unknown', 'Something went wrong. Please try again.');
    }

    throw new DictionaryApiError('unknown', 'An unexpected error occurred.');
  }
}

export type AudioItem = { text?: string; audio: string };

export function getAudioUrls(phonetics: DictionaryEntry['phonetics'] = []): AudioItem[] {
  const seen = new Set<string>();
  return (phonetics ?? [])
    .filter((p) => p.audio && p.audio.trim().length > 0)
    .map((p) => ({ text: p.text, audio: p.audio! }))
    .filter((item) => {
      if (seen.has(item.audio)) return false;
      seen.add(item.audio);
      return true;
    });
}

/** Human-readable label for a pronunciation variant (US/UK/phonetic). */
export function getAudioLabel(item: AudioItem, index: number): string {
  const url = item.audio.toLowerCase();
  if (url.includes('-uk') || url.includes('_uk')) {
    return item.text ? `${item.text} · UK` : 'UK';
  }
  if (url.includes('-us') || url.includes('_us')) {
    return item.text ? `${item.text} · US` : 'US';
  }
  if (url.includes('-au') || url.includes('_au')) {
    return item.text ? `${item.text} · AU` : 'AU';
  }
  if (item.text) return item.text;
  return `Pronunciation ${index + 1}`;
}
