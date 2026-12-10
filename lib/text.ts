/** Folds case and accents for matching, so "Natschlager" finds "Natschläger". */
export const fold = (text: string) => text.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
