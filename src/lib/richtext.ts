/** Converts {em}...{/em} markers from CMS text fields into <em> tags for set:html. */
export function emText(input: string): string {
  return input.replace(/\{em\}/g, '<em>').replace(/\{\/em\}/g, '</em>');
}
