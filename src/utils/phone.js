export const isValidRussianPhone = (value) => {
  const normalized = value.replace(/[\s()-]/g, '')
  return /^\+7\d{10}$/.test(normalized)
}
