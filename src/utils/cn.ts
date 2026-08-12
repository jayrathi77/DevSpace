export type ClassValue = string | false | null | undefined

/**
 * Join a list of class names into a single string, ignoring falsy values.
 * A tiny dependency-free replacement for `clsx` / `classnames`.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ')
}
