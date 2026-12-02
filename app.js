(function () {
  'use strict';
  const E = RotationEngine;
  const KEY = 'borelytics.open-calendar.v1';
  const PREFERENCES_KEY = 'borelytics.open-calendar.preferences.v1';
  const languages = ['en', 'nb', 'lt', 'es', 'pt', 'da', 'nl', 'sv'];
  const locales = { en: 'en-GB', nb: 'nb-NO', lt: 'lt-LT', es: 'es-ES', pt: 'pt-PT', da: 'da-DK', nl: 'nl-NL', sv: 'sv-SE' };
  const $ = id => document.getElementById(id);
  const palettes = ['classic', 'ocean', 'forest', 'sunset', 'violet'];
  const appRoot = new URL('./', document.currentScript.src);
  const TRANSFER_KEY = 'borelytics.open-calendar.language-transfer.v1';
  let language = document.documentElement.lang, theme = 'dark', palette = 'classic', backgroundImage = '', companyLogo = '', animateEvents = true;
  const t = (key, values) => SkiftkalenderI18n.translate(language, key, values);
  const staticText = [];
  const staticAttributes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.nodeValue.trim() && !node.parentElement.closest('[data-localized-content]')) staticText.push([node, node.nodeValue]);
  }
  document.querySelectorAll('[aria-label], [placeholder], [alt]').forEach(element => {
    ['aria-label', 'placeholder', 'alt'].forEach(attribute => {
      if (element.hasAttribute(attribute)) staticAttributes.push([element, attribute, element.getAttribute(attribute)]);
    });
  });
  function translateStatic() {
    document.documentElement.lang = language;
    staticText.forEach(([node, original]) => {
      const key = node.parentElement.getAttribute('data-i18n-key');
      node.nodeValue = key ? t(key) : original.replace(original.trim(), t(original.trim()));
    });
    staticAttributes.forEach(([element, attribute, original]) => element.setAttribute(attribute, t(original)));
  }
  function applyPreferences() {
    $('dark-theme').disabled = theme !== 'dark';
    document.documentElement.style.colorScheme = theme;
    document.documentElement.dataset.mode = theme;
    document.documentElement.dataset.palette = palette;
    document.documentElement.classList.toggle('has-custom-background', !!backgroundImage);
    if (backgroundImage) document.documentElement.style.setProperty('--custom-background', 'url("' + backgroundImage + '")');
    else document.documentElement.style.removeProperty('--custom-background');
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#091522' : '#f3f5f6';
    $('language').value = language;
    $('theme').value = theme;
    $('palette').value = palette;
    $('remove-background').hidden = !backgroundImage;
    $('default-print-logo').toggleAttribute('hidden', !!companyLogo);
    $('company-print-logo').hidden = !companyLogo;
    if (companyLogo) $('company-print-logo').src = companyLogo;
    else $('company-print-logo').removeAttribute('src');
    $('remove-company-logo').hidden = !companyLogo;
    $('animate-events').checked = animateEvents;
    document.documentElement.classList.toggle('animate-events', animateEvents);
    translateStatic();
  }
  function savePreferences() {
    try { sessionStorage.setItem(PREFERENCES_KEY, JSON.stringify({ language, theme, palette, backgroundImage, companyLogo, animateEvents })); }
    catch (error) { console.error('Unable to save preferences:', error); notify(t('Preferences could not be saved.')); }
  }
  try {
    const raw = sessionStorage.getItem(PREFERENCES_KEY);
    if (raw) {
      const preferences = JSON.parse(raw);
      if (!preferences || !languages.includes(preferences.language) || !['dark', 'light'].includes(preferences.theme) || (preferences.animateEvents !== undefined && typeof preferences.animateEvents !== 'boolean') || (preferences.palette !== undefined && !palettes.includes(preferences.palette)) || (preferences.backgroundImage !== undefined && (typeof preferences.backgroundImage !== 'string' || (preferences.backgroundImage !== '' && !/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(preferences.backgroundImage)) || preferences.backgroundImage.length > 2800000))) throw new Error('Invalid preferences.');
      if (preferences.companyLogo !== undefined && (typeof preferences.companyLogo !== 'string' || (preferences.companyLogo !== '' && !/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(preferences.companyLogo)) || preferences.companyLogo.length > 2800000)) throw new Error('Invalid company logo.');
      theme = preferences.theme;
      palette = preferences.palette || 'classic';
      backgroundImage = preferences.backgroundImage || '';
      companyLogo = preferences.companyLogo || '';
      animateEvents = preferences.animateEvents !== false;
    }
  } catch (error) {
    console.error('Unable to read preferences:', error);
    $('storage-warning').hidden = false;
    $('storage-warning').textContent = t('Preferences could not be loaded. Defaults are being used.');
  }
  applyPreferences();
  function localDay(date) { return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / E.DAY); }
  let today = localDay(new Date());
  const colorsDefault = { work: '#7c2937', home: '#0f6247', travel: '#efa934', training: '#67458f', leave: '#e5c149', sick: '#a44a70', day: '#ffe095', night: '#b5d8ff' };
  const labels = { work: 'Offshore', home: 'Home', day: 'Day shift', night: 'Night shift', 'travel-out': 'Travel offshore', 'travel-home': 'Travel home', mobilization: 'Mobilization', demobilization: 'Demobilization', training: 'Training', standby: 'Standby', 'on-call': 'On call', leave: 'Leave', sick: 'Sick', custom: 'Custom' };
  const icons = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    repeat: '<path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.6 2.8-.2-.1a1.7 1.7 0 0 0-2 .5l-.1.2h-3.2l-.1-.2a1.7 1.7 0 0 0-2-.5l-.2.1-1.6-2.8.1-.1a1.7 1.7 0 0 0 .3-1.9l-.2-.2v-3.2l.2-.2a1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.6-2.8.2.1a1.7 1.7 0 0 0 2-.5l.1-.2h3.2l.1.2a1.7 1.7 0 0 0 2 .5l.2-.1 1.6 2.8-.1.1a1.7 1.7 0 0 0-.3 1.9l.2.2v3.2z" transform="translate(-1 -2)"/>',
    activity: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    'arrow-right': '<path d="M5 12h14M14 7l5 5-5 5"/>',
    'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    moon: '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13z"/>',
    home: '<path d="m3 11 9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
    plane: '<path d="M22 2 9.5 14.5M22 2l-7 20-5.5-7.5L2 9z"/>',
    helicopter: '<path d="M3 5h18M12 5v3M5 13h12l3 3-2 2H8l-3-3H2M8 20h10M10 18v2M16 18v2M7 13l2-4h5l3 4"/>',
    car: '<path d="m5 17 1-6 2-4h8l2 4 1 6M5 17h14M4 13h16M7 17v2M17 17v2"/><circle cx="8" cy="14" r=".5"/><circle cx="16" cy="14" r=".5"/>',
    vessel: '<path d="M3 15 12 12l9 3-2 4H5zM7 13V6h10v7M10 6V3h4v3M3 21c2-1 4-1 6 0 2-1 4-1 6 0 2-1 4-1 6 0"/>',
    bus: '<rect x="5" y="3" width="14" height="15" rx="2"/><path d="M5 11h14M8 18v2m8-2v2M8 15h.01M16 15h.01"/>',
    train: '<rect x="6" y="3" width="12" height="15" rx="3"/><path d="M6 11h12M9 18l-2 3m8-3 2 3M9 15h.01M15 15h.01"/>'
  };
  function icon(name) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] || icons.info) + '</svg>'; }
  function esc(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
  function formatted(day, options) { return new Intl.DateTimeFormat(locales[language], { timeZone: 'UTC', ...(options || { day: 'numeric', month: 'short', year: 'numeric' }) }).format(new Date(day * E.DAY)); }
  function defaultData() {
    return { version: 1, rotation: { unit: 'weeks', blocks: [{ duration: 2, status: 'work', label: '' }, { duration: 4, status: 'home', label: '' }], anchor: E.iso(today - 5), shift: 'day', workLocation: 'offshore', workLabel: '', crew: '', transport: 'none', travelNotes: '' }, colors: { ...colorsDefault }, events: [], overrides: {}, partner: null };
  }
  let state = defaultData(), demo = true, viewed = new Date(today * E.DAY), view = 'month', selectedDay = today, draftBlocks = [], lastPdf = null, calendarRevision = 0;
  let storageAvailable = true;
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) { state = validateData(JSON.parse(raw)); demo = false; }
  } catch (error) {
    storageAvailable = false;
    $('storage-warning').hidden = false;
    $('storage-warning').textContent = t('Saved data could not be read. Changes cannot be saved until browser storage is available. Export any unsaved data before leaving.');
    console.error('Unable to read calendar data:', error);
  }
  function validateData(value) {
    if (!value || value.version !== 1 || !value.rotation || !value.colors || !Array.isArray(value.events) || !value.overrides || typeof value.overrides !== 'object') throw new Error('Unsupported or invalid calendar file.');
    if (value.rotation.workLocation == null) value.rotation.workLocation = 'offshore';
    if (value.rotation.workLabel == null) value.rotation.workLabel = '';
    if (!['offshore', 'onshore', 'custom'].includes(value.rotation.workLocation) || typeof value.rotation.workLabel !== 'string' || value.rotation.workLabel.length > 60) throw new Error('Invalid work location.');
    value.rotation.workLabel = value.rotation.workLabel.trim();
    if (value.rotation.workLocation === 'custom' && !value.rotation.workLabel) throw new Error('Invalid work location.');
    E.validate(value.rotation);
    if (value.rotation.blocks.some(block => block.label != null && (typeof block.label !== 'string' || block.label.length > 60))) throw new Error('Invalid rotation block.');
    if (value.partner) E.validate(value.partner);
    if (!['none', 'helicopter', 'plane', 'car', 'vessel', 'bus', 'train'].includes(value.rotation.transport) || typeof value.rotation.crew !== 'string' || typeof value.rotation.travelNotes !== 'string') throw new Error('Invalid travel or crew information.');
    for (const [key, color] of Object.entries(colorsDefault)) if (!/^#[0-9a-f]{6}$/i.test(value.colors[key] || '')) value.colors[key] = color;
    value.events.forEach(event => { if (!event || typeof event.id !== 'string' || typeof event.name !== 'string') throw new Error('Invalid event.'); E.parseDate(event.date); });
    for (const [date, override] of Object.entries(value.overrides)) { E.parseDate(date); if (!override || !E.statuses.includes(override.status) || (override.note != null && typeof override.note !== 'string')) throw new Error('Invalid day exception.'); }
    return value;
  }
  const sharedSchedule = new URLSearchParams(location.search).get('schedule');
  let transferred = false;
  try {
    const raw = sessionStorage.getItem(TRANSFER_KEY);
    if (raw) {
      sessionStorage.removeItem(TRANSFER_KEY);
      const transfer = JSON.parse(raw);
      if (transfer.search === location.search) {
        state = validateData(transfer.state);
        if (!['month', 'two-months', 'six-months', 'year'].includes(transfer.view) || typeof transfer.demo !== 'boolean') throw new Error('Invalid language transfer.');
        viewed = new Date(E.parseDate(transfer.viewed) * E.DAY);
        view = transfer.view;
        demo = transfer.demo;
        transferred = true;
      }
    }
  } catch (error) {
    console.error('Unable to transfer calendar between languages:', error);
    $('storage-warning').hidden = false;
    $('storage-warning').textContent = t('Saved data could not be read. Changes cannot be saved until browser storage is available. Export any unsaved data before leaving.');
  }
  if (sharedSchedule && !transferred) {
    try {
      if (sharedSchedule.length > 16000) throw new Error('Shared schedule is too large.');
      const shared = JSON.parse(sharedSchedule);
      if (!shared || !['month', 'two-months', 'six-months', 'year'].includes(shared.view)) throw new Error('Invalid shared view.');
      const date = E.parseDate(shared.viewed);
      state = validateData({ version: shared.version, rotation: shared.rotation, colors: shared.colors, overrides: shared.overrides, events: [], partner: null });
      viewed = new Date(date * E.DAY);
      view = shared.view;
      demo = false;
    } catch (error) {
      console.error('Unable to load shared schedule:', error);
      $('storage-warning').hidden = false;
      $('storage-warning').textContent = t('The shared schedule could not be loaded.');
    }
  }
  function persist() {
    if (demo) return true;
    if (!storageAvailable) { notify(t('Browser storage is unavailable. Changes are not saved.')); return false; }
    try { sessionStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (error) { console.error('Unable to save calendar:', error); $('storage-warning').hidden = false; $('storage-warning').textContent = t('Could not save your calendar. Export your data before leaving.'); notify(t('Save failed. Export your data.')); return false; }
  }
  let toastTimer;
  function notify(message) { $('toast').textContent = message; $('toast').classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').classList.remove('show'), 3500); }
  function isWork(status) { return ['work', 'day', 'night'].includes(status); }
  function colorKey(status) { return isWork(status) ? 'work' : status === 'home' ? 'home' : ['travel-out', 'travel-home', 'mobilization', 'demobilization'].includes(status) ? 'travel' : ['training', 'leave', 'sick'].includes(status) ? status : 'travel'; }
  function statusLabel(result, rotation) {
    if (result.label) return result.label;
    if (result.status === 'work') {
      const workRotation = rotation || state.rotation;
      if (workRotation.workLocation === 'custom') return workRotation.workLabel;
      return t(workRotation.workLocation === 'onshore' ? 'Onshore / office' : 'Offshore');
    }
    return t(labels[result.status] || result.status);
  }
  function dayInfo(day) {
    const base = E.resolve(state.rotation, day), override = state.overrides[E.iso(day)];
    return override ? { ...base, status: override.status, label: '', shift: override.status === 'day' ? 'day' : override.status === 'night' ? 'night' : base.shift, note: override.note, overridden: true } : base;
  }
  function isShiftChange(day, info) {
    const previous = dayInfo(day - 1);
    return isWork(info.status) && isWork(previous.status) && ['day', 'night'].includes(info.shift) && ['day', 'night'].includes(previous.shift) && info.shift !== previous.shift;
  }
  function transitionFor(day) {
    if (state.rotation.transport === 'none') return null;
    const now = E.resolve(state.rotation, day), previous = E.resolve(state.rotation, day - 1);
    if (now.dayOfBlock !== 1 || (isWork(now.status) === isWork(previous.status)) || (!isWork(now.status) && now.status !== 'home') || (!isWork(previous.status) && previous.status !== 'home')) return null;
    return isWork(now.status) ? 'out' : 'home';
  }
  function contrast(hex) { const rgb = hex.slice(1).match(/../g).map(x => parseInt(x, 16) / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2] > .179 ? '#172331' : '#ffffff'; }
  function iconColor(foreground, background) {
    function luminance(hex) { const rgb = hex.slice(1).match(/../g).map(x => parseInt(x, 16) / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2]; }
    const a = luminance(foreground), b = luminance(background);
    return (Math.max(a, b) + .05) / (Math.min(a, b) + .05) >= 3 ? foreground : contrast(background);
  }
  function nextOf(type) {
    let cursor = today;
    for (let i = 0; i < state.rotation.blocks.length * 2 + 1; i++) {
      const current = E.resolve(state.rotation, cursor);
      cursor = current.end;
      const next = E.resolve(state.rotation, cursor);
      if (type === 'work' ? isWork(next.status) && !isWork(current.status) : next.status === type && current.status !== type) return cursor;
    }
    return null;
  }
  function nextChange() {
    let cursor = today;
    for (let i = 0; i < state.rotation.blocks.length + 1; i++) {
      const current = E.resolve(state.rotation, cursor);
      cursor = current.end;
      const next = E.resolve(state.rotation, cursor);
      if (next.status !== current.status || next.shift !== current.shift || next.label !== current.label) return { day: cursor, ...next };
    }
    return null;
  }
  function renderOverview() {
    const current = dayInfo(today), next = nextChange(), work = nextOf('work'), home = nextOf('home');
    $('today-date').textContent = formatted(today, { day: 'numeric', month: 'long', year: 'numeric' });
    $('today-weekday').textContent = formatted(today, { weekday: 'long' }).toUpperCase();
    $('demo-notice').hidden = !demo;
    $('status-title').innerHTML = '<i class="dot" style="background:' + state.colors[colorKey(current.status)] + '"></i>' + esc(statusLabel(current).toUpperCase());
    $('status-shift').innerHTML = isWork(current.status) ? icon(current.shift === 'night' ? 'moon' : 'sun') + esc(t('{shift} SHIFT', { shift: t(current.shift).toUpperCase() })) : esc(t('Currently {status}', { status: statusLabel(current).toLowerCase() }));
    $('status-progress').textContent = t(current.overridden ? 'Day exception · base block {day} of {total}' : 'Day {day} of {total}', { day: current.dayOfBlock, total: current.duration });
    $('status-percent').textContent = Math.round(current.dayOfBlock / current.duration * 100) + '%';
    $('progress-bar').style.width = current.dayOfBlock / current.duration * 100 + '%';
    $('progress-bar').style.background = state.colors[colorKey(current.status)];
    $('next-label').textContent = next ? statusLabel(next).toUpperCase() + (isWork(next.status) ? ' · ' + t('{shift} shift', { shift: t(next.shift) }).toUpperCase() : '') : t('NO CHANGE');
    $('next-date').textContent = next ? formatted(next.day, { day: 'numeric', month: 'long' }) : '—';
    $('next-count').textContent = next ? t('{count} days remaining · base rotation', { count: next.day - today }) : t('Base rotation repeats the same status');
    $('rotation-name').textContent = state.rotation.blocks.map(b => b.duration).join(' - ') + ' ' + t(state.rotation.unit);
    $('crew-name').textContent = state.rotation.crew || t('No crew specified');
    $('next-work').textContent = work === null ? t('Not in rotation') : formatted(work, { day: 'numeric', month: 'short' });
    $('next-home').textContent = home === null ? t('Not in rotation') : formatted(home, { day: 'numeric', month: 'short' });
    const transportName = { helicopter: 'Helicopter', plane: 'Airplane', car: 'Car', vessel: 'Vessel', bus: 'Bus', train: 'Train' };
    $('travel-name').textContent = state.rotation.transport === 'none' ? t('Travel not specified') : t(transportName[state.rotation.transport]);
    $('travel-detail').textContent = state.rotation.travelNotes || t(state.rotation.transport === 'none' ? 'Add transport in rotation setup' : 'On work / home changeovers');
    const events = state.events.filter(e => E.parseDate(e.date) >= today).sort((a, b) => a.date.localeCompare(b.date));
    $('next-event').textContent = events.length ? events[0].name + ' · ' + formatted(E.parseDate(events[0].date), { day: 'numeric', month: 'short' }) : t('No upcoming events');
    const blocks = state.rotation.blocks;
    const total = blocks.reduce((sum, block) => sum + block.duration, 0);
    $('rotation-timeline').innerHTML = blocks.map(block => {
      const color = state.colors[colorKey(block.status)];
      const title = statusLabel(block) + ': ' + block.duration + ' ' + t(state.rotation.unit);
      return '<span class="timeline-block" role="img" aria-label="' + esc(title) + '" title="' + esc(title) + '" style="flex:' + block.duration + ' 1 0;background:' + color + ';color:' + contrast(color) + '">' + (block.duration / total >= .08 ? block.duration : '') + '</span>';
    }).join('');
    $('timeline-summary').textContent = t('{blocks} blocks · {days} days per cycle', { blocks: blocks.length, days: total * (state.rotation.unit === 'weeks' ? 7 : 1) });
    const upcoming = E.transitions(state.rotation, today, 4);
    $('upcoming-list').innerHTML = upcoming.map(item => '<div class="upcoming-item"><i class="dot" style="background:' + state.colors[colorKey(item.status)] + '"></i><div><strong>' + esc(statusLabel(item)) + (isWork(item.status) ? ' · ' + t('{shift} shift', { shift: t(item.shift) }) : '') + '</strong><small>' + formatted(item.day, { day: 'numeric', month: 'short' }) + ' – ' + formatted(item.end - 1, { day: 'numeric', month: 'short' }) + ' · ' + t('{count} days', { count: item.end - item.day }) + (transitionFor(item.day) ? '<br>' + esc(t(state.rotation.transport)) + ' · ' + esc(t(transitionFor(item.day) === 'out' ? 'travel out' : 'travel home')) : '') + '</small></div></div>').join('');
  }
  function renderMonth(year, month, compact) {
    const first = Math.floor(Date.UTC(year, month, 1) / E.DAY), last = Math.floor(Date.UTC(year, month + 1, 1) / E.DAY);
    const pad = (new Date(first * E.DAY).getUTCDay() + 6) % 7;
    const weekdayNames = Array.from({ length: 7 }, (_, index) => {
      const name = formatted(E.parseDate('2024-01-01') + index, { weekday: 'short' });
      return language === 'pt' ? name.slice(0, 3) : name;
    });
    let html = '<div class="calendar-month">' + (compact ? '<h3>' + formatted(first, { month: 'long' }) + '</h3>' : '') + '<div class="weekdays">' + weekdayNames.map(d => '<span>' + esc(d) + '</span>').join('') + '</div><div class="days">';
    for (let i = 0; i < pad; i++) html += '<span class="day empty" aria-hidden="true"></span>';
    for (let day = first; day < last; day++) {
      const info = dayInfo(day), key = colorKey(info.status), background = state.colors[key], travel = transitionFor(day), event = state.events.some(e => e.date === E.iso(day)), shiftChanged = isShiftChange(day, info);
      const shiftIcon = isWork(info.status) ? '<span style="color:' + (shiftChanged ? '#ffffff' : iconColor(state.colors[info.shift === 'night' ? 'night' : 'day'], background)) + '">' + icon(info.shift === 'night' ? 'moon' : 'sun') + '</span>' : '';
      const transportIcon = travel ? icon(state.rotation.transport) + '<span class="travel-indicator">' + (travel === 'out' ? '↗' : '↙') + '</span>' : '';
      const partner = state.partner ? E.resolve(state.partner, day) : null;
      const description = formatted(day) + ', ' + statusLabel(info) + (isWork(info.status) ? ', ' + t('{shift} shift', { shift: t(info.shift) }) : '') + (shiftChanged ? ', ' + t('Shift change') : '') + (travel ? ', ' + t(travel === 'out' ? 'travel out' : 'travel home') + ' · ' + t('by {transport}', { transport: t(state.rotation.transport) }) : '') + (event ? ', ' + t('personal event') : '') + (partner ? ', ' + t('partner') + ': ' + statusLabel(partner, state.partner) : '');
      const abbreviation = isWork(info.status) ? t(info.shift).charAt(0).toUpperCase() : statusLabel(info).charAt(0).toUpperCase();
      html += '<button type="button" class="day' + (day === today ? ' today' : '') + (shiftChanged ? ' shift-change' : '') + '" data-day="' + E.iso(day) + '" style="--cell:' + background + ';--cell-text:' + contrast(background) + '" aria-label="' + esc(description) + '" title="' + esc(description) + '"><span>' + new Date(day * E.DAY).getUTCDate() + (partner ? '<span class="partner-marker">' + (partner.status === 'home' ? 'PH' : 'PW') + '</span>' : '') + '</span><span class="day-icons">' + shiftIcon + transportIcon + '<span class="day-abbr">' + esc(abbreviation) + '</span>' + (event ? '<i class="event-mark"></i>' : '') + '</span></button>';
    }
    return html + '</div></div>';
  }
  function renderCalendar() {
    calendarRevision++;
    lastPdf = null;
    $('share-link-area').hidden = true;
    $('share-link').value = '';
    const year = viewed.getUTCFullYear(), month = viewed.getUTCMonth();
    $('calendar-body').dataset.view = view;
    const monthCount = view === 'year' ? 12 : view === 'six-months' ? 6 : view === 'two-months' ? 2 : 1;
    const firstMonth = view === 'year' ? 0 : month;
    const periodStart = Math.floor(Date.UTC(year, firstMonth, 1) / E.DAY), periodEnd = Math.floor(Date.UTC(year, firstMonth + monthCount - 1, 1) / E.DAY);
    $('calendar-title').textContent = view === 'year' ? year : monthCount === 1 ? formatted(periodStart, { month: 'long', year: 'numeric' }) : formatted(periodStart, { month: 'short', year: 'numeric' }) + ' – ' + formatted(periodEnd, { month: 'short', year: 'numeric' });
    ['month', 'two-months', 'six-months', 'year'].forEach(period => $(period + '-view').classList.toggle('selected', view === period));
    $('calendar-body').innerHTML = monthCount === 1 ? renderMonth(year, firstMonth, false) : '<div class="' + (view === 'two-months' ? 'two-month-grid' : 'year-grid') + '">' + Array.from({ length: monthCount }, (_, i) => renderMonth(year, firstMonth + i, true)).join('') + '</div>';
    $('legend').innerHTML = '<span><i class="dot" style="background:' + state.colors.work + '"></i> ' + esc(statusLabel({ status: 'work' })) + '</span><span><i class="dot" style="background:' + state.colors.home + '"></i> ' + esc(t('Home')) + '</span><span>' + icon('sun') + ' ' + esc(t('Day')) + '</span><span>' + icon('moon') + ' ' + esc(t('Night')) + '</span>' + (state.rotation.transport !== 'none' ? '<span>' + icon(state.rotation.transport) + ' ' + esc(t('Travel ↗ out / ↙ home')) + '</span>' : '') + (state.partner ? '<span>' + esc(t('PH / PW = partner home / work')) + '</span>' : '') + (state.events.length ? '<span>' + esc(t('• Personal event')) + '</span>' : '');
    let work = 0, home = 0;
    const first = Math.floor(Date.UTC(year, 0, 1) / E.DAY), end = Math.floor(Date.UTC(year + 1, 0, 1) / E.DAY);
    for (let day = first; day < end; day++) { const status = dayInfo(day).status; if (isWork(status)) work++; else if (status === 'home') home++; }
    $('stats-title').textContent = t('{year} at a glance', { year }); $('work-days').textContent = t('{count} days', { count: work }); $('home-days').textContent = t('{count} days', { count: home });
    $('work-bar').style.width = (work / (end - first) * 100) + '%';
    $('work-bar').style.background = state.colors.work; document.documentElement.style.setProperty('--home-color', state.colors.home); document.documentElement.style.setProperty('--work-color', state.colors.work);
  }
  function renderExtras() {
    $('event-list').innerHTML = state.events.slice().sort((a, b) => a.date.localeCompare(b.date)).map(e => '<div class="item"><span>' + esc(e.name) + ' · ' + esc(e.date) + '</span><button class="text-button danger" data-remove-event="' + esc(e.id) + '">' + esc(t('Remove')) + '</button></div>').join('');
    $('partner-summary').textContent = state.partner ? t('Saved: {pattern}. {summary}', { pattern: state.partner.blocks.map(b => b.duration).join('-') + ' ' + t(state.partner.unit), summary: sharedHome() }) : t('No partner schedule saved.');
    $('remove-partner').hidden = !state.partner;
    $('colors').innerHTML = Object.keys(colorsDefault).map(key => '<label><input type="color" data-color="' + key + '" value="' + state.colors[key] + '"> ' + esc(t(key.charAt(0).toUpperCase() + key.slice(1))) + '</label>').join('');
  }
  function sharedHome() {
    let start = null, length = 0;
    for (let day = today; day < today + 730; day++) {
      if (dayInfo(day).status === 'home' && E.resolve(state.partner, day).status === 'home') { if (start === null) start = day; length++; }
      else if (start !== null) break;
    }
    return start === null ? t('No shared home days in the next two years.') : t('Next shared home: {date} · {count} days.', { date: formatted(start, { day: 'numeric', month: 'short', year: 'numeric' }), count: length });
  }
  function render() {
    renderOverview(); renderCalendar(); renderExtras();
  }
  const presets = {
    days: ['7-7','7-14','7-21','7-28','14-7','14-14','14-21','14-28','14-35','14-42','21-7','21-14','21-21','21-28','21-35','21-42','28-7','28-14','28-21','28-28','28-35','28-42','28-56','35-14','35-21','35-28','35-35','35-42','35-56','42-14','42-21','42-28','42-35','42-42','42-56','56-28','56-42','56-56','7-7-7-7','14-14-14-14','14-21-14-28','14-28-14-28','21-21-21-21','28-28-28-28'],
    weeks: ['1-1','1-2','1-3','1-4','2-1','2-2','2-3','2-4','2-5','2-6','3-1','3-2','3-3','3-4','3-5','3-6','4-1','4-2','4-3','4-4','4-5','4-6','5-2','5-3','5-4','5-5','5-6','6-2','6-3','6-4','6-5','6-6','1-1-1-1','1-2-1-2','1-2-1-3','2-2-2-2','2-3-2-3','2-3-2-4','2-4-2-4','2-4-2-5','2-4-2-6','2-3-2-5-6','3-3-3-3','3-4-3-4','3-5-3-5','4-4-4-4','4-5-4-5','4-6-4-6']
  };
  function refreshPresets() { $('preset').innerHTML = '<option value="">' + esc(t('Custom rotation')) + '</option>' + presets[$('unit').value].map(p => '<option value="' + p + '">' + p + '</option>').join(''); $('preset').value = $('pattern').value; }
  function refreshWorkLocation() { $('work-label-field').hidden = $('work-location').value !== 'custom'; }
  function renderBlocks() {
    $('block-list').innerHTML = draftBlocks.map((b, i) => '<div class="block-row"><span>' + (i + 1) + '</span><input aria-label="' + esc(t('Block {number} duration', { number: i + 1 })) + '" type="number" min="1" max="10000" data-duration="' + i + '" value="' + b.duration + '"><select aria-label="' + esc(t('Block {number} status', { number: i + 1 })) + '" data-status="' + i + '">' + E.statuses.map(s => '<option value="' + s + '"' + (b.status === s ? ' selected' : '') + '>' + esc(t(labels[s])) + '</option>').join('') + '</select><input class="block-label" aria-label="' + esc(t('Block {number} label', { number: i + 1 })) + '" data-label="' + i + '" maxlength="60" placeholder="' + esc(t('Optional label')) + '" value="' + esc(b.label || '') + '"></div>').join('');
  }
  function syncPattern() {
    try { const values = E.parsePattern($('pattern').value); draftBlocks = values.map((n, i) => ({ duration: n, status: draftBlocks[i] ? draftBlocks[i].status : i % 2 ? 'home' : 'work', label: draftBlocks[i] ? draftBlocks[i].label : '' })); $('pattern').value = values.join('-'); $('setup-error').textContent = ''; renderBlocks(); refreshPresets(); return true; }
    catch (error) { $('setup-error').textContent = t(error.message); return false; }
  }
  function openSetup() {
    const r = state.rotation; $('unit').value = r.unit; $('pattern').value = r.blocks.map(b => b.duration).join('-'); $('anchor').value = r.anchor; $('shift').value = r.shift; $('work-location').value = r.workLocation || 'offshore'; $('work-label').value = r.workLabel || ''; $('crew').value = r.crew || ''; $('transport').value = r.transport || 'none'; $('travel-notes').value = r.travelNotes || '';
    draftBlocks = r.blocks.map(b => ({ ...b })); $('setup-error').textContent = ''; refreshPresets(); refreshWorkLocation(); renderBlocks(); $('setup-dialog').showModal();
  }
  function openDay(day) {
    selectedDay = day;
    const info = dayInfo(day), base = E.resolve(state.rotation, day), travel = transitionFor(day), events = state.events.filter(e => e.date === E.iso(day));
    $('day-title').textContent = formatted(day); $('day-description').textContent = statusLabel(info) + (info.overridden ? ' · ' + t('day exception') : '');
    $('day-details').textContent = t('Base rotation') + ': ' + statusLabel(base) + ', ' + t('Day {day} of {total}', { day: base.dayOfBlock, total: base.duration }) + (isWork(info.status) ? '. ' + t('Shift') + ': ' + t(info.shift) : '') + (travel ? '. ' + t(travel === 'out' ? 'Travel out' : 'Travel home') + ': ' + t(state.rotation.transport) + (state.rotation.travelNotes ? ' — ' + state.rotation.travelNotes : '') : '') + (events.length ? '. ' + t('Personal') + ': ' + events.map(e => e.name).join(', ') : '') + (state.partner ? '. ' + t('Partner') + ': ' + statusLabel(E.resolve(state.partner, day), state.partner) : '');
    const override = state.overrides[E.iso(day)]; $('override').value = override ? override.status : ''; $('override-note').value = override ? override.note || '' : ''; $('day-dialog').showModal();
  }
  function download(name, text, type) { const link = document.createElement('a'); const url = URL.createObjectURL(new Blob([text], { type })); link.href = url; link.download = name; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
  function eventId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
  document.querySelectorAll('[data-icon]').forEach(element => { element.innerHTML = icon(element.dataset.icon); });
  $('language').addEventListener('change', event => {
    const nextLanguage = event.target.value;
    if (!languages.includes(nextLanguage)) return;
    try {
      sessionStorage.setItem(TRANSFER_KEY, JSON.stringify({ state, demo, view, viewed: E.iso(Math.floor(viewed.getTime() / E.DAY)), search: location.search }));
    } catch (error) {
      console.error('Unable to transfer calendar between languages:', error);
      $('language').value = language;
      notify(t('Could not save your calendar. Export your data before leaving.'));
      return;
    }
    language = nextLanguage;
    savePreferences();
    const target = new URL(nextLanguage === 'nb' ? (location.protocol === 'file:' ? 'index.html' : './') : nextLanguage + (location.protocol === 'file:' ? '/index.html' : '/'), appRoot);
    target.search = location.search;
    target.hash = location.hash;
    location.assign(target.href);
  });
  $('theme').addEventListener('change', event => { theme = event.target.value; applyPreferences(); savePreferences(); });
  $('palette').addEventListener('change', event => { palette = event.target.value; applyPreferences(); savePreferences(); });
  $('animate-events').addEventListener('change', event => { animateEvents = event.target.checked; applyPreferences(); savePreferences(); });
  function loadImage(file, isCurrent, useImage) {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      notify(t('Choose a PNG, JPEG or WebP image up to 2 MB.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => { console.error('Unable to read image:', reader.error); notify(t('Could not load image.')); };
    reader.onload = () => {
      if (!isCurrent()) return;
      const image = new Image();
      image.onerror = () => { if (isCurrent()) notify(t('Could not load image.')); };
      image.onload = () => {
        if (!isCurrent()) return;
        if (image.width * image.height > 24000000) { notify(t('Image dimensions are too large.')); return; }
        useImage(reader.result);
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  }
  let backgroundRequest = 0, logoRequest = 0;
  $('background-file').addEventListener('change', event => {
    const file = event.target.files[0], request = ++backgroundRequest;
    event.target.value = '';
    loadImage(file, () => request === backgroundRequest, data => { backgroundImage = data; applyPreferences(); savePreferences(); });
  });
  $('remove-background').addEventListener('click', () => { backgroundRequest++; backgroundImage = ''; applyPreferences(); savePreferences(); });
  $('company-logo-file').addEventListener('change', event => {
    const file = event.target.files[0], request = ++logoRequest;
    event.target.value = '';
    loadImage(file, () => request === logoRequest, data => { companyLogo = data; applyPreferences(); savePreferences(); renderCalendar(); });
  });
  $('remove-company-logo').addEventListener('click', () => { logoRequest++; companyLogo = ''; applyPreferences(); savePreferences(); renderCalendar(); });
  $('open-help').addEventListener('click', () => $('help-dialog').showModal());
  $('open-setup').addEventListener('click', openSetup); $('demo-setup').addEventListener('click', openSetup);
  $('hero-setup').addEventListener('click', openSetup);
  $('more-options').addEventListener('click', event => {
    const button = event.currentTarget;
    button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
  });
  $('rotation-nav').addEventListener('click', event => { event.preventDefault(); openSetup(); });
  document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => $(button.dataset.close).close()));
  $('unit').addEventListener('change', refreshPresets);
  $('work-location').addEventListener('change', refreshWorkLocation);
  $('preset').addEventListener('change', () => { if ($('preset').value) { $('pattern').value = $('preset').value; draftBlocks = []; syncPattern(); } });
  $('sync-pattern').addEventListener('click', syncPattern);
  $('block-list').addEventListener('input', event => {
    const target = event.target;
    if (target.dataset.duration != null) { draftBlocks[Number(target.dataset.duration)].duration = Number(target.value); $('pattern').value = draftBlocks.map(b => b.duration).join('-'); }
    if (target.dataset.status != null) draftBlocks[Number(target.dataset.status)].status = target.value;
    if (target.dataset.label != null) draftBlocks[Number(target.dataset.label)].label = target.value;
  });
  $('setup-form').addEventListener('submit', event => {
    event.preventDefault();
    if (!syncPattern()) return;
    const workLocation = $('work-location').value, workLabel = $('work-label').value.trim();
    if (workLocation === 'custom' && !workLabel) { $('setup-error').textContent = t('Enter a work label.'); return; }
    const rotation = { unit: $('unit').value, blocks: draftBlocks.map(b => ({ ...b })), anchor: $('anchor').value, shift: $('shift').value, workLocation, workLabel, crew: $('crew').value.trim(), transport: $('transport').value, travelNotes: $('travel-notes').value.trim() };
    try { E.validate(rotation); } catch (error) { $('setup-error').textContent = t(error.message); return; }
    if (demo) { state = defaultData(); state.events = []; state.overrides = {}; state.partner = null; state.rotation = rotation; demo = false; } else state.rotation = rotation;
    const saved = persist(); $('setup-dialog').close(); render(); notify(t(saved ? 'Rotation saved for this tab.' : 'Rotation is not saved.'));
  });
  $('month-view').addEventListener('click', () => { view = 'month'; renderCalendar(); });
  $('two-months-view').addEventListener('click', () => { view = 'two-months'; renderCalendar(); });
  $('six-months-view').addEventListener('click', () => { view = 'six-months'; renderCalendar(); });
  $('year-view').addEventListener('click', () => { view = 'year'; renderCalendar(); });
  function move(delta) {
    const step = view === 'year' ? 12 : view === 'six-months' ? 6 : view === 'two-months' ? 2 : 1;
    viewed = new Date(Date.UTC(viewed.getUTCFullYear(), viewed.getUTCMonth() + delta * step, 1)); renderCalendar();
  }
  $('previous').addEventListener('click', () => move(-1)); $('next').addEventListener('click', () => move(1));
  function goToday() { today = localDay(new Date()); viewed = new Date(today * E.DAY); render(); }
  let clockInterval, clockTimeout, clockDrag;
  const clockButton = $('today-button');
  const clockPanel = $('clock-panel'), clockSlot = $('clock-slot'), clockHandle = $('clock-drag');
  clockButton.setAttribute('aria-controls', 'clock-panel');
  clockButton.setAttribute('aria-expanded', 'false');
  function scheduleClockHide() {
    clearTimeout(clockTimeout);
    clockTimeout = setTimeout(hideClock, 8000);
  }
  function positionClock(left, top) {
    const rect = clockPanel.getBoundingClientRect();
    const maxLeft = Math.max(0, document.documentElement.clientWidth - rect.width);
    const maxTop = Math.max(0, window.innerHeight - rect.height);
    clockPanel.style.left = Math.max(0, Math.min(left, maxLeft)) + 'px';
    clockPanel.style.top = Math.max(0, Math.min(top, maxTop)) + 'px';
  }
  function floatClock() {
    if (clockPanel.classList.contains('is-floating')) return;
    const rect = clockPanel.getBoundingClientRect();
    clockSlot.style.minHeight = clockSlot.getBoundingClientRect().height + 'px';
    clockPanel.style.width = rect.width + 'px';
    clockPanel.classList.add('is-floating');
    positionClock(rect.left, rect.top);
  }
  function hideClock() {
    clearInterval(clockInterval); clearTimeout(clockTimeout);
    clockDrag = null;
    if (clockPanel.contains(document.activeElement)) clockButton.focus();
    clockPanel.hidden = true;
    clockSlot.hidden = true;
    clockPanel.classList.remove('is-floating');
    clockPanel.style.removeProperty('left');
    clockPanel.style.removeProperty('top');
    clockPanel.style.removeProperty('width');
    clockSlot.style.removeProperty('min-height');
    clockButton.setAttribute('aria-expanded', 'false');
    $('clock-announcement').textContent = '';
  }
  function showClock() {
    const now = new Date();
    let zone, offset, change, message, dateFormat, changeFormat;
    function updateClock() {
      const current = new Date();
      if (localDay(current) !== today) goToday();
      const currentZone = Intl.DateTimeFormat().resolvedOptions().timeZone || t('Device time zone');
      if (currentZone !== zone) {
        dateFormat = new Intl.DateTimeFormat(locales[language], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        changeFormat = new Intl.DateTimeFormat(locales[language], { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
      }
      if (currentZone !== zone || current.getTimezoneOffset() !== offset || (change && current >= change.at)) {
        zone = currentZone;
        offset = current.getTimezoneOffset();
        change = LocalTime.nextClockChange(current);
        message = change
          ? t('Next clock change (local time after change): {date} · {from} → {to}', { date: changeFormat.format(change.at), from: LocalTime.formatOffset(change.from), to: LocalTime.formatOffset(change.to) })
          : t('No local clock change found in the next two years.');
        $('clock-zone').textContent = t('Time zone: {zone}', { zone });
        $('clock-change').textContent = message;
      }
      $('clock-date').textContent = dateFormat.format(current);
      $('clock-time').dateTime = current.toISOString();
      $('clock-time').textContent = LocalTime.formatClock(current, locales[language]);
    }
    hideClock();
    updateClock();
    clockSlot.hidden = false;
    clockPanel.hidden = false;
    clockButton.setAttribute('aria-expanded', 'true');
    $('clock-announcement').textContent = t('Local date and time') + ': ' + dateFormat.format(now) + ', ' + LocalTime.formatClock(now, locales[language]) + '. ' + message;
    clockInterval = setInterval(updateClock, 1000);
    scheduleClockHide();
  }
  clockButton.addEventListener('click', () => { goToday(); showClock(); });
  $('clock-close').addEventListener('click', hideClock);
  clockHandle.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    clearTimeout(clockTimeout);
    const rect = clockPanel.getBoundingClientRect();
    clockDrag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top, moved: false };
    clockHandle.setPointerCapture(event.pointerId);
  });
  clockHandle.addEventListener('pointermove', event => {
    if (!clockDrag || clockDrag.id !== event.pointerId) return;
    const dx = event.clientX - clockDrag.x, dy = event.clientY - clockDrag.y;
    if (!clockDrag.moved && Math.hypot(dx, dy) < 3) return;
    if (!clockDrag.moved) { floatClock(); clockDrag.moved = true; }
    positionClock(clockDrag.left + dx, clockDrag.top + dy);
  });
  function finishClockDrag(event) {
    if (!clockDrag || clockDrag.id !== event.pointerId) return;
    clockDrag = null;
    scheduleClockHide();
  }
  clockHandle.addEventListener('pointerup', finishClockDrag);
  clockHandle.addEventListener('pointercancel', finishClockDrag);
  clockHandle.addEventListener('lostpointercapture', finishClockDrag);
  clockHandle.addEventListener('keydown', event => {
    const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    floatClock();
    const rect = clockPanel.getBoundingClientRect();
    const step = event.shiftKey ? 40 : 10;
    positionClock(rect.left + direction[0] * step, rect.top + direction[1] * step);
    scheduleClockHide();
  });
  window.addEventListener('resize', () => {
    if (!clockPanel.hidden && clockPanel.classList.contains('is-floating')) {
      const rect = clockPanel.getBoundingClientRect();
      positionClock(rect.left, rect.top);
    }
  });
  $('calendar-today').addEventListener('click', goToday);
  $('save-calendar').addEventListener('click', () => {
    if (demo) { openSetup(); return; }
    if (persist()) notify(t('Calendar saved for this tab.'));
  });
  $('print-orientation').addEventListener('change', event => {
    calendarRevision++;
    lastPdf = null;
    const portrait = event.target.value === 'portrait';
    document.documentElement.classList.toggle('print-portrait', portrait);
    $('print-page-size').textContent = '@page { size: A4 ' + (portrait ? 'portrait' : 'landscape') + '; margin: 8mm; }';
  });
  $('export-pdf-section').addEventListener('click', () => $('export-pdf').click());
  $('print-calendar-section').addEventListener('click', () => $('print-calendar').click());
  new MutationObserver(() => { $('export-pdf-section').disabled = $('export-pdf').disabled; })
    .observe($('export-pdf'), { attributes: true, attributeFilter: ['disabled'] });
  $('print-calendar').addEventListener('click', () => window.print());
  $('export-pdf').addEventListener('click', async () => {
    const button = $('export-pdf');
    const orientation = $('print-orientation').value;
    const revision = calendarRevision;
    const rawName = $('pdf-filename').value.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '_');
    let filename = rawName || 'Skiftkalender_' + viewed.getUTCFullYear();
    if (!/\.pdf$/i.test(filename)) filename += '.pdf';
    lastPdf = null;
    button.disabled = true;
    const sheet = document.createElement('div');
    sheet.className = 'pdf-sheet' + (orientation === 'portrait' ? ' portrait' : '');
    sheet.setAttribute('aria-hidden', 'true');
    sheet.appendChild($('calendar').cloneNode(true));
    const generated = document.createElement('span');
    generated.textContent = t('Generated {date}', { date: formatted(today) });
    sheet.querySelector('.print-brand').appendChild(generated);
    document.body.appendChild(sheet);
    try {
      if (typeof html2canvas !== 'function' || !window.jspdf || !window.jspdf.jsPDF) throw new Error('PDF libraries are unavailable.');
      const canvas = await html2canvas(sheet, { backgroundColor: '#ffffff', scale: 3, windowWidth: 1200, logging: false });
      if (!canvas.width || !canvas.height) throw new Error('The calendar could not be rendered.');
      const pdf = new window.jspdf.jsPDF({ orientation, unit: 'mm', format: 'a4', compress: true });
      const pageWidth = pdf.internal.pageSize.getWidth(), pageHeight = pdf.internal.pageSize.getHeight(), margin = 8;
      const scale = Math.min((pageWidth - margin * 2) / canvas.width, (pageHeight - margin * 2) / canvas.height);
      pdf.addImage(canvas, 'PNG', margin, margin, canvas.width * scale, canvas.height * scale);
      pdf.save(filename);
      if (revision === calendarRevision) {
        lastPdf = new File([pdf.output('blob')], filename, { type: 'application/pdf' });
      }
    } catch (error) {
      console.error('Unable to generate PDF:', error);
      notify(t('Could not generate the PDF. Please use Print instead.'));
    } finally {
      sheet.remove();
      button.disabled = false;
    }
  });
  $('calendar-body').addEventListener('click', event => { const button = event.target.closest('[data-day]'); if (button) openDay(E.parseDate(button.dataset.day)); });
  $('day-form').addEventListener('submit', event => { event.preventDefault(); const date = E.iso(selectedDay), status = $('override').value; if (status) state.overrides[date] = { status, note: $('override-note').value.trim() }; else delete state.overrides[date]; const saved = persist(); $('day-dialog').close(); render(); notify(t(demo ? 'Demo change only; not saved.' : saved ? 'Day saved.' : 'Day is not saved.')); });
  $('event-form').addEventListener('submit', event => { event.preventDefault(); try { E.parseDate($('event-date').value); } catch (error) { notify(t(error.message)); return; } state.events.push({ id: eventId(), name: $('event-name').value.trim(), date: $('event-date').value }); $('event-form').reset(); const saved = persist(); render(); notify(t(demo ? 'Demo event only; not saved.' : saved ? 'Personal event saved.' : 'Event is not saved.')); });
  $('event-list').addEventListener('click', event => { const button = event.target.closest('[data-remove-event]'); if (!button) return; state.events = state.events.filter(e => e.id !== button.dataset.removeEvent); const saved = persist(); render(); notify(t(demo ? 'Demo event removed.' : saved ? 'Event removed.' : 'Removal is not saved.')); });
  $('partner-form').addEventListener('submit', event => { event.preventDefault(); try { const blocks = E.parsePattern($('partner-pattern').value).map((duration, i) => ({ duration, status: i % 2 ? 'home' : 'work' })); const partner = { unit: $('partner-unit').value, anchor: $('partner-anchor').value, blocks, shift: 'day' }; E.validate(partner); state.partner = partner; const saved = persist(); render(); notify(t(demo ? 'Demo partner only; not saved.' : saved ? 'Partner schedule saved.' : 'Partner schedule is not saved.')); } catch (error) { notify(t(error.message)); } });
  $('remove-partner').addEventListener('click', () => { if (!confirm(t('Remove the partner schedule from this browser?'))) return; state.partner = null; const saved = persist(); render(); notify(t(demo ? 'Demo partner removed.' : saved ? 'Partner schedule removed.' : 'Removal is not saved.')); });
  $('remove-family').addEventListener('click', () => { if (!confirm(t('Remove all personal events from this browser?'))) return; state.events = []; const saved = persist(); render(); notify(t(demo ? 'Demo events removed.' : saved ? 'Personal events removed.' : 'Removal is not saved.')); });
  $('colors').addEventListener('input', event => { if (!event.target.dataset.color) return; state.colors[event.target.dataset.color] = event.target.value; persist(); renderOverview(); renderCalendar(); });
  $('export-data').addEventListener('click', () => download('shift-calendar.json', JSON.stringify(state, null, 2), 'application/json'));
  $('import-data').addEventListener('click', () => $('import-file').click());
  $('empty-import').addEventListener('click', () => $('import-file').click());
  $('import-file').addEventListener('change', async event => {
    const file = event.target.files[0]; if (!file) return;
    try { const loaded = validateData(JSON.parse(await file.text())); if (!confirm(t('Replace the current calendar with this file?'))) return; state = loaded; demo = false; const saved = persist(); render(); notify(t(saved ? 'Calendar imported and saved.' : 'Imported calendar is not saved.')); }
    catch (error) { notify(t('Import failed: {error}', { error: t(error.message) })); }
    finally { event.target.value = ''; }
  });
  $('delete-data').addEventListener('click', () => { if (!confirm(t('Delete this tab’s calendar data? This cannot be undone.'))) return; try { sessionStorage.removeItem(KEY); state = defaultData(); demo = true; storageAvailable = true; $('storage-warning').hidden = true; render(); notify(t('Saved data deleted.')); } catch (error) { console.error(error); notify(t('Could not delete saved data.')); } });
  function exportEntries(years, includeHome) {
    if (!Number.isInteger(years) || years < 1 || years > 5) throw new Error('Invalid export range.');
    const year = viewed.getUTCFullYear();
    const first = Math.floor(Date.UTC(year, 0, 1) / E.DAY), end = Math.floor(Date.UTC(year + years, 0, 1) / E.DAY);
    return CalendarExport.collect(first, end, day => {
      const info = dayInfo(day);
      if (info.status === 'home' && !includeHome) return null;
      const name = statusLabel(info) + (isWork(info.status) ? ' — ' + t('{shift} shift', { shift: t(info.shift) }) : '');
      const night = info.shift === 'night', onshore = state.rotation.workLocation === 'onshore';
      const color = info.status === 'home' ? ['darkgreen', '10'] : isWork(info.status)
        ? night ? (onshore ? ['royalblue', '9'] : ['darkred', '11']) : (onshore ? ['teal', '7'] : ['goldenrod', '5'])
        : info.status === 'sick' ? ['purple', '3'] : ['darkorange', '6'];
      return { summary: name, color: color[0], colorId: color[1] };
    }, day => {
      const travel = transitionFor(day);
      return travel ? { summary: t(travel === 'out' ? 'Travel out' : 'Travel home') + ' · ' + t(state.rotation.transport), color: 'orange', colorId: '6' } : null;
    });
  }
  function calendarFile(years, includeHome) {
    const entries = exportEntries(years, includeHome);
    const content = CalendarExport.ics(entries, E.iso, new Date());
    return new File([content], 'Skiftkalender_' + viewed.getUTCFullYear() + '.ics', { type: 'text/calendar;charset=utf-8' });
  }
  function downloadCalendar(years, includeHome) {
    const file = calendarFile(years, includeHome);
    download(file.name, file, file.type);
  }
  $('export-ics').addEventListener('click', () => {
    downloadCalendar(1, false);
    notify(t('Exported {year} work and exceptions; home days excluded.', { year: viewed.getUTCFullYear() }));
  });
  $('download-ics').addEventListener('click', () => downloadCalendar(Number($('export-years').value), $('include-home').checked));

  function exportStatus(message) { $('export-status').textContent = t(message); }
  $('generate-link').addEventListener('click', () => {
    if (!['https:', 'http:'].includes(location.protocol)) { exportStatus('Publish the site using HTTPS before sharing a link.'); return; }
    const url = new URL(location.href);
    url.search = '';
    url.hash = '';
    url.searchParams.set('schedule', JSON.stringify(CalendarExport.shareData(state, view, E.iso(Math.floor(viewed.getTime() / E.DAY)))));
    if (url.href.length > 16000) { exportStatus('The schedule is too large for a share link. Export a backup instead.'); return; }
    $('share-link').value = url.href;
    $('share-link-area').hidden = false;
    $('export-status').textContent = '';
  });
  $('copy-link').addEventListener('click', async () => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard API unavailable.');
      await navigator.clipboard.writeText($('share-link').value);
      exportStatus('Link copied.');
    } catch (error) {
      console.error('Unable to copy share link:', error);
      exportStatus('Copy the link manually from the field above.');
    }
  });
  async function shareFile(file) {
    try {
      if (!await CalendarExport.shareFile(file, t('Shift calendar'), navigator)) {
        download(file.name, file, file.type);
        exportStatus('File downloaded. Attach it in your email or messaging app.');
        notify(t('File downloaded. Attach it in your email or messaging app.'));
      }
    }
    catch (error) {
      if (error.name !== 'AbortError') { console.error('Unable to share file:', error); exportStatus('Could not share the file.'); }
    }
  }
  $('share-calendar').addEventListener('click', () => shareFile(calendarFile(Number($('export-years').value), $('include-home').checked)));
  $('share-pdf').addEventListener('click', () => {
    if (!lastPdf) {
      exportStatus('Generate a new PDF before sharing.');
      notify(t('Generate a new PDF before sharing.'));
      return;
    }
    shareFile(lastPdf);
  });
  $('share-link-button').addEventListener('click', async () => {
    if (!navigator.share) { exportStatus('Copy the link manually from the field above.'); return; }
    try { await navigator.share({ title: t('Shift calendar'), url: $('share-link').value }); }
    catch (error) {
      if (error.name !== 'AbortError') { console.error('Unable to share link:', error); exportStatus('Copy the link manually from the field above.'); }
    }
  });
  let googleLibrary;
  $('google-calendar').addEventListener('click', async () => {
    if (!window.GOOGLE_CALENDAR_CLIENT_ID) {
      $('google-import-guide').open = true;
      exportStatus('Direct Google Calendar export is not configured. Use the ICS import instructions.');
      return;
    }
    if (!googleLibrary) {
      googleLibrary = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.onload = resolve;
        script.onerror = () => { script.remove(); reject(new Error('Google Identity Services could not be loaded.')); };
        document.head.appendChild(script);
      });
    }
    $('google-calendar').disabled = true;
    try {
      await googleLibrary;
      $('google-dialog').showModal();
    } catch (error) {
      googleLibrary = null;
      console.error('Unable to load Google sign-in:', error);
      exportStatus('Could not load Google sign-in.');
    } finally { $('google-calendar').disabled = false; }
  });
  $('google-connect').addEventListener('click', () => {
    const scope = 'https://www.googleapis.com/auth/calendar.events.owned';
    const entries = exportEntries(Number($('export-years').value), $('include-home').checked);
    $('google-dialog').close();
    $('google-calendar').disabled = true;
    function failure(error) {
      console.error('Google Calendar authorization failed:', error);
      exportStatus('Google Calendar access was not granted.');
      $('google-calendar').disabled = false;
    }
    try {
      const client = window.google.accounts.oauth2.initTokenClient({
        client_id: window.GOOGLE_CALENDAR_CLIENT_ID, scope,
        error_callback: failure,
        callback: async response => {
          if (response.error || !response.access_token || !window.google.accounts.oauth2.hasGrantedAllScopes(response, scope)) { failure(new Error('Authorization denied.')); return; }
          let count = 0, existing = 0;
          try {
            for (const entry of entries) {
              const event = {
                id: 'sk' + CalendarExport.identity(entry), summary: entry.summary, colorId: entry.colorId,
                start: { date: E.iso(entry.start) }, end: { date: E.iso(entry.end) }
              };
              let result;
              for (let attempt = 0; attempt < 4; attempt++) {
                result = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
                  method: 'POST', headers: { Authorization: 'Bearer ' + response.access_token, 'Content-Type': 'application/json' },
                  body: JSON.stringify(event)
                });
                if (result.status !== 429 && result.status < 500) break;
                if (attempt < 3) await new Promise(resolve => setTimeout(resolve, 1000 * 2 ** attempt));
              }
              if (result.status === 409) existing++;
              else if (result.ok) count++;
              else throw new Error('Google Calendar returned HTTP ' + result.status);
            }
            $('export-status').textContent = t('Added {count} events; {existing} already existed. This is a one-time export, not live sync.', { count, existing });
          } catch (error) {
            console.error('Google Calendar export failed:', error);
            $('export-status').textContent = t('Google export stopped after {count} events. Check Google Calendar before retrying.', { count });
          } finally { $('google-calendar').disabled = false; }
        }
      });
      client.requestAccessToken();
    } catch (error) { failure(error); }
  });
  render();
})();
