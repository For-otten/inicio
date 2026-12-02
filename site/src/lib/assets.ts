/** Both languages live beside the public assets, including on project subpaths. */
export function asset(path: string): string {
  return `./${path.replace(/^\/+/, '')}`
}
