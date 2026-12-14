/** The hashed script of the build, e.g. "/assets/index-WEUWA8f4.js"; it changes with every release. */
export const buildScript = (html: string): string | null => html.match(/\/assets\/index-[\w-]+\.js/)?.[0] ?? null
