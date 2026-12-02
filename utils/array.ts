/**
 * Checks if a list is available (not null/undefined and has at least one element)
 * @param list - The list to check (array or array-like object)
 * @returns true if list is available (not null/undefined and has length > 0), false otherwise
 */
export const isListAvailable = (list: any): boolean =>
  list != null && Array.isArray(list) && list.length > 0;
