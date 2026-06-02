// ───────────────────────────────────────────────────────────────────────────
// Dictionary lookup service.
// Talks to the free Dictionary API (https://dictionaryapi.dev) and normalizes
// the response into a small, UI-friendly shape. Results are cached in-memory
// (per page session) so the same word is never fetched twice and repeated taps
// are instant.
// ───────────────────────────────────────────────────────────────────────────

const API_BASE = 'https://api.dictionaryapi.dev/api/v2/entries/en/'

/** One normalized sense of a word. */
export interface WordSense {
  partOfSpeech: string
  definition: string
  example?: string
}

export type LookupResult =
  | { status: 'found'; word: string; phonetic?: string; senses: WordSense[] }
  | { status: 'not-found'; word: string }
  | { status: 'error'; word: string; message: string }

// Raw response typings (only the fields we use).
interface RawDefinition {
  definition: string
  example?: string
}
interface RawMeaning {
  partOfSpeech: string
  definitions: RawDefinition[]
}
interface RawEntry {
  word: string
  phonetic?: string
  phonetics?: { text?: string }[]
  meanings?: RawMeaning[]
}

/** Reduce a word to a clean lookup key: lowercase, letters/apostrophe/hyphen only. */
export function normalizeWord(raw: string): string {
  return raw.toLowerCase().replace(/[^a-z'’-]/g, '')
}

function pickPhonetic(entries: RawEntry[]): string | undefined {
  for (const entry of entries) {
    if (entry.phonetic) return entry.phonetic
    const fromList = entry.phonetics?.find((p) => p.text)?.text
    if (fromList) return fromList
  }
  return undefined
}

/** Flatten the API response into up to `maxSenses` distinct senses. */
function toSenses(entries: RawEntry[], maxSenses = 3): WordSense[] {
  const senses: WordSense[] = []
  for (const entry of entries) {
    for (const meaning of entry.meanings ?? []) {
      const first = meaning.definitions?.[0]
      if (!first?.definition) continue
      // Prefer an example from any definition under this meaning.
      const example = meaning.definitions.find((d) => d.example)?.example
      senses.push({
        partOfSpeech: meaning.partOfSpeech || '—',
        definition: first.definition,
        example,
      })
      if (senses.length >= maxSenses) return senses
    }
  }
  return senses
}

// Cache keyed by normalized word. We store the in-flight Promise so concurrent
// taps on the same word share one network request.
const cache = new Map<string, Promise<LookupResult>>()

export function lookupWord(rawWord: string): Promise<LookupResult> {
  const word = normalizeWord(rawWord)

  if (!word) {
    return Promise.resolve({ status: 'not-found', word: rawWord })
  }

  const cached = cache.get(word)
  if (cached) return cached

  const request = fetchAndNormalize(word)
  cache.set(word, request)

  // If the request errors (network), evict so a later tap can retry.
  request.catch(() => cache.delete(word))
  // Also evict transient 'error' results so retry is possible; keep found/not-found.
  request.then((result) => {
    if (result.status === 'error') cache.delete(word)
  })

  return request
}

async function fetchAndNormalize(word: string): Promise<LookupResult> {
  try {
    const res = await fetch(API_BASE + encodeURIComponent(word))

    if (res.status === 404) {
      return { status: 'not-found', word }
    }
    if (!res.ok) {
      return { status: 'error', word, message: `Lookup failed (${res.status})` }
    }

    const data = (await res.json()) as RawEntry[]
    if (!Array.isArray(data) || data.length === 0) {
      return { status: 'not-found', word }
    }

    const senses = toSenses(data)
    if (senses.length === 0) {
      return { status: 'not-found', word }
    }

    return {
      status: 'found',
      word: data[0].word || word,
      phonetic: pickPhonetic(data),
      senses,
    }
  } catch {
    return { status: 'error', word, message: 'Network error — check your connection' }
  }
}
