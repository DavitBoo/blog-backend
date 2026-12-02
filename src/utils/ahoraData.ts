type FieldType = 'text' | 'url' | 'list' | 'percent';
type FieldValue = string | string[] | number;
type AhoraData = Record<string, Record<string, FieldValue>>;

const MAX_TEXT_LENGTH = 1000;
const MAX_LIST_ITEMS = 20;

// Únicos campos que se guardan; cualquier otro que llegue se descarta
const SECTIONS: Record<string, Record<string, FieldType>> = {
  reading: { title: 'text', author: 'text', cover: 'url' },
  language: { name: 'text', level: 'text', platform: 'text' },
  music: { song: 'text', artist: 'text', youtubeUrl: 'url' },
  project: { name: 'text', description: 'text', skills: 'list', progress: 'percent' },
  learning: { currentFocus: 'text', technologies: 'list' },
  fitness: { focus: 'list' },
  hiking: { lastMountain: 'text', location: 'text', elevation: 'text', date: 'text' },
  experiments: { focus: 'text', current: 'list', recent: 'text' },
};

export class AhoraDataError extends Error {}

const parseText = (value: unknown) => {
  const text = typeof value === 'string' ? value.trim() : '';
  if (text.length > MAX_TEXT_LENGTH) {
    throw new AhoraDataError(`Un texto supera los ${MAX_TEXT_LENGTH} caracteres.`);
  }
  return text;
};

// Solo http(s): la web usa estas direcciones como enlace y como imagen
const parseUrl = (value: unknown) => {
  const url = parseText(value);
  if (url && !/^https?:\/\/\S+$/i.test(url)) {
    throw new AhoraDataError('Las direcciones deben empezar por http:// o https://');
  }
  return url;
};

const parseList = (value: unknown) => {
  const items = (Array.isArray(value) ? value : []).map(parseText).filter(Boolean);
  const list = Array.from(new Set(items));
  if (list.length > MAX_LIST_ITEMS) {
    throw new AhoraDataError(`Una lista tiene más de ${MAX_LIST_ITEMS} elementos.`);
  }
  return list;
};

const parsePercent = (value: unknown) => {
  const percent = Math.round(Number(value ?? 0));
  if (!(percent >= 0 && percent <= 100)) {
    throw new AhoraDataError('El progreso debe estar entre 0 y 100.');
  }
  return percent;
};

const PARSERS: Record<FieldType, (value: unknown) => FieldValue> = {
  text: parseText,
  url: parseUrl,
  list: parseList,
  percent: parsePercent,
};

const asObject = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' ? (value as Record<string, unknown>) : {};

// Devuelve siempre todas las secciones y campos, vacíos si no hay dato
export const parseAhora = (input: unknown): AhoraData => {
  const source = asObject(input);
  return Object.fromEntries(
    Object.entries(SECTIONS).map(([section, fields]) => {
      const values = asObject(source[section]);
      const parsed = Object.entries(fields).map(([field, type]) => [
        field,
        PARSERS[type](values[field]),
      ]);
      return [section, Object.fromEntries(parsed)];
    }),
  );
};
