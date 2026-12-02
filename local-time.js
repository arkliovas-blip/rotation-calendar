(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LocalTime = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function nextClockChange(now) {
    const minute = 60000, step = 6 * 60 * minute;
    const start = Math.floor(now.getTime() / minute) * minute;
    if (!Number.isFinite(start)) throw new Error('Invalid date for clock change.');
    const end = start + 732 * 24 * 60 * minute;
    const offsetAt = time => new Date(time).getTimezoneOffset();
    const initialOffset = offsetAt(start);
    for (let previous = start, current = start + step; previous < end; previous = current, current += step) {
      current = Math.min(current, end);
      if (offsetAt(current) !== initialOffset) {
        let low = previous, high = current;
        while (high - low > minute) {
          const middle = low + Math.floor((high - low) / (2 * minute)) * minute;
          if (offsetAt(middle) === initialOffset) low = middle;
          else high = middle;
        }
        return { at: new Date(high), from: initialOffset, to: offsetAt(high) };
      }
    }
    return null;
  }

  function formatOffset(offset) {
    const minutes = -offset, sign = minutes < 0 ? '-' : '+', absolute = Math.abs(minutes);
    return 'UTC' + sign + String(Math.floor(absolute / 60)).padStart(2, '0') + ':' + String(absolute % 60).padStart(2, '0');
  }

  return { nextClockChange, formatOffset };
});
