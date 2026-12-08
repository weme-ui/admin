/**
 * Resolve a dotted path to a file path
 *
 * @param id The dotted path
 * @returns The file path
 */
export function resolveDottedPath(id: string): string {
  const parts: string[] = id.split('.').filter(Boolean)
  while (parts[parts.length - 1] === 'index') parts.pop()

  return `/${parts.join('/')}`
}
