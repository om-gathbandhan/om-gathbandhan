type ClassValue = string | false | null | undefined;

/** Tiny class-name joiner — keeps conditional CSS Module classes readable. */
export function cx(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
