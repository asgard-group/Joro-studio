// Dictionnaire bilingue du site : tous les fichiers locales/*.yml, fusionnés et aplatis en clés « a.b.c ».
// Chaque texte est une paire { fr, en } ; une valeur peut contenir du HTML simple (<br>, <strong>, <em>, <a>).
// Les fichiers sont découverts automatiquement (require.context) : ajouter un .yml dans locales/ suffit.

export type Lang = "fr" | "en";
export type Entry = { fr: string; en: string };

declare const require: {
  context(dir: string, deep: boolean, filter: RegExp): { keys(): string[]; (key: string): { default?: unknown } | unknown };
};

const isEntry = (v: unknown): v is Entry =>
  !!v && typeof v === "object" && "fr" in (v as object) && typeof (v as Entry).fr === "string";

function flatten(obj: unknown, prefix: string, out: Record<string, Entry>) {
  if (isEntry(obj)) {
    const fr = obj.fr;
    const en = typeof obj.en === "string" && obj.en.trim() !== "" ? obj.en : fr; // anglais manquant : on garde le français
    out[prefix] = { fr, en };
    return;
  }
  if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  }
}

const ctx = require.context("../../locales", false, /\.ya?ml$/);
export const dict: Record<string, Entry> = {};
for (const key of ctx.keys()) {
  const mod = ctx(key) as { default?: unknown };
  flatten(mod && typeof mod === "object" && "default" in mod ? mod.default : mod, "", dict);
}

/** Texte d'une clé dans une langue ; `fallback` (ou la clé elle-même) si la clé n'existe pas. */
export function tr(key: string, lang: Lang = "fr", fallback?: string): string {
  const e = dict[key];
  if (!e) {
    if (process.env.NODE_ENV !== "production" && fallback === undefined) console.warn(`[i18n] clé manquante : ${key}`);
    return fallback ?? key;
  }
  return e[lang];
}
