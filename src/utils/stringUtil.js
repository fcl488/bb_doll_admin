export function isEmptyArray(arr) {
  return !Array.isArray(arr) || arr.length === 0
}

export function isEmptyString(str) {
  return typeof str !== 'string' || str.trim().length === 0
}

export function hasText(str) {
    return !isEmptyString(str)
}