export type Merged<S, T> = S extends readonly (infer A)[]
  ? T extends readonly (infer B)[]
    ? Merged<A, B>[]
    : S
  : S extends object
    ? Omit<S, keyof T> & { [K in keyof T]: K extends keyof S ? Merged<S[K], T[K]> : T[K] }
    : T;

const isObject = (value: unknown): value is object => typeof value === "object" && value !== null;

export const mergeText = <S, T>(structure: S, text: T): Merged<S, T> => {
  if (Array.isArray(structure) && Array.isArray(text)) {
    return structure.map((item, index) => mergeText(item, text[index])) as Merged<S, T>;
  }
  if (!isObject(structure) || !isObject(text)) return (text ?? structure) as Merged<S, T>;

  const merged = Object.entries(text).map(([key, value]) => [
    key,
    key in structure ? mergeText(structure[key as keyof S & object], value) : value,
  ]);
  return { ...structure, ...Object.fromEntries(merged) };
};
