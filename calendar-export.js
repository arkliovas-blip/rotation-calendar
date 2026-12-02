(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.CalendarExport = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function collect(first, end, describeDay, describeTravel) {
    if (!Number.isInteger(first) || !Number.isInteger(end) || end <= first) throw new Error('Invalid export range.');
    const entries = [];
    let active = null;
    for (let day = first; day < end; day++) {
      const current = describeDay(day);
      if (!current) active = null;
      else if (active && active.end === day && active.summary === current.summary && active.color === current.color && active.colorId === current.colorId) active.end++;
      else {
        active = { ...current, start: day, end: day + 1 };
        entries.push(active);
      }
      const travel = describeTravel(day);
      if (travel) entries.push({ ...travel, start: day, end: day + 1 });
    }
    return entries;
  }

  function identity(entry) {
    const value = JSON.stringify([entry.start, entry.end, entry.summary, entry.colorId]);
    let a = 2166136261, b = 2246822519;
    for (const char of value) {
      const code = char.codePointAt(0);
      a = Math.imul(a ^ code, 16777619);
      b = Math.imul(b ^ code, 3266489917);
    }
    return (a >>> 0).toString(16).padStart(8, '0') + (b >>> 0).toString(16).padStart(8, '0');
  }

  function escapeText(text) {
    return String(text).replace(/\\/g, '\\\\').replace(/\r\n|\r|\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  }

  function fold(line) {
    const encoder = new TextEncoder();
    const lines = [];
    let part = '', size = 0;
    for (const char of line) {
      const bytes = encoder.encode(char).length;
      if (size + bytes > 75) { lines.push(part); part = ' '; size = 1; }
      part += char;
      size += bytes;
    }
    lines.push(part);
    return lines.join('\r\n');
  }

  function ics(entries, iso, now) {
    const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Shift Calendar//Rotation//EN', 'CALSCALE:GREGORIAN'];
    for (const entry of entries) {
      lines.push('BEGIN:VEVENT', 'UID:shift-' + identity(entry) + '@shift-calendar.local', 'DTSTAMP:' + stamp,
        'DTSTART;VALUE=DATE:' + iso(entry.start).replace(/-/g, ''), 'DTEND;VALUE=DATE:' + iso(entry.end).replace(/-/g, ''),
        'SUMMARY:' + escapeText(entry.summary), 'COLOR:' + entry.color, 'END:VEVENT');
    }
    lines.push('END:VCALENDAR');
    return lines.map(fold).join('\r\n') + '\r\n';
  }

  function shareData(state, view, viewed) {
    const r = state.rotation;
    const rotation = {
      unit: r.unit, blocks: r.blocks.map(block => ({ duration: block.duration, status: block.status, label: block.label || '' })),
      anchor: r.anchor, shift: r.shift, workLocation: r.workLocation, workLabel: r.workLabel,
      crew: '', transport: r.transport, travelNotes: ''
    };
    const overrides = {};
    for (const [date, override] of Object.entries(state.overrides)) overrides[date] = { status: override.status };
    return { version: 1, rotation, colors: { ...state.colors }, overrides, view, viewed };
  }

  async function shareFile(file, title, shareApi) {
    if (!shareApi.share || !shareApi.canShare || !shareApi.canShare({ files: [file] })) return false;
    await shareApi.share({ files: [file], title });
    return true;
  }

  return { collect, identity, ics, shareData, shareFile };
});
