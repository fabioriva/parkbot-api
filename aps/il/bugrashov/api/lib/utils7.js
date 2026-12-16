/**
 * Parameters:
 * days - number of days since 1990-1-1
 * msec - number of milliseconds since 00:00 (midnight)
 * Return value:
 * The number of milliseconds between 1 January 1970 00:00:00 UTC and the given date
 */

export const getPlcDateTime = function getPlcDateTime (days, msec) {
  const h = Math.floor(msec / 3600000)
  const m = Math.floor((msec % 3600000) / 60000)
  const s = Math.floor(((msec % 3600000) % 60000) / 1000)
  const ms = Math.floor(((msec % 3600000) % 60000) % 1000)
  const d = new Date(1990, 0, 1, h, m, s, ms)
  return d.setDate(d.getDate() + days)
}
