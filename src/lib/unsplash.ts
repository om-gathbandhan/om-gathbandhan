/**
 * Placeholder photography helper.
 *
 * The design mock sourced every photo from Unsplash by photo id. Keeping the
 * helper here means swapping in real store photography later is a one-line
 * change inside `src/constants/*` — replace `unsplashPhoto("...")` with the
 * path of a local asset (e.g. `/photos/sherwani.jpg`).
 */
export function unsplashPhoto(id: string, width = 900, quality = 70): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}
