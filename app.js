/* Mrs. Olivera's 5th Grade — Math Module 9 Review and Test (HMH Into Math Grade 5, Module 9: Understand and Apply
   Multiplication of Mixed Numbers, Lessons 9.1–9.4). Built 12/6/2026 from her Math Module 8 site (g5-math-module-8), itself
   built on her Fractions FIAB site (sbac-5th-add-subtract-fractions-fiab):
   the same first name + PIN sign-in, her sheet "Mrs. Olivera's Corner" (sheet.js), Class Scores, PINs, Fix a name.
   The ladder, like Mr. O's Math Module sites: Warm Up → Practice → Review → Test, 16 questions each in the order of the
   Module 9 Test. 2 takes of Warm Up / Practice / Review (take 2 = new numbers), 1 take of the Test (the retake = her PIN).
   After a miss on Warm Up, Practice or Review: 2 "Try one like it" follow-ups (not scored), never harder. */
(function () {
  'use strict';

  const READ_RATE = 0.82;
  // Only a scramble of her PIN is written here; the sheet checks the real PIN before it gives class scores
  const PIN_HASH = '318447e5';
  const PLACES_KEY = 'oliveraMM9_places_v1'; // each student's unfinished sets on this device, by name
  const SCORES_KEY = 'oliveraMM9_scores_v1';
  const SET_NAMES = { W: 'Warm Up', P: 'Practice', R: 'Review', T: 'Test' };
  // Takes per level and the set each take uses. Take 2 has new numbers and new answers. The Test's second set (U) is
  // the retake: only with her PIN (FREE_TAKES), like Mr. O's Math Module tests.
  const TAKES = { W: ['W', 'W2'], P: ['P', 'P2'], R: ['R', 'R2'], T: ['T', 'U'] };
  const FREE_TAKES = { W: 2, P: 2, R: 2, T: 1 };
  const levelOf = set => Object.keys(TAKES).find(l => TAKES[l].includes(set)) || set;
  const takeNo = set => TAKES[levelOf(set)].indexOf(set) + 1;
  const setLabel = set => `${SET_NAMES[levelOf(set)]}${takeNo(set) > 1 ? (levelOf(set) === 'T' ? ' · retake' : ' · take 2') : ''}`;
  const FOLLOW = window.FOLLOW || {};
  const followsOf = (set, id) => ((FOLLOW[set] || {})[id] || []);
  /* 📘 Warm-Up lessons (Marcos 12/6: "add option 3 to warm up", like his Module 5): before the first Warm-Up question of
     each kind, a worked example (a card that reads itself), then 2–4 step questions (pick 1 of 3; a wrong pick says
     "Look again" and they try again). Never scored, never saved; both takes of the Warm Up show them (data/lessons.js). */
  const LESSONS = window.LESSONS || [];
  const lessonAt = (set, idx) => (levelOf(set) === 'W' ? LESSONS.find(l => l.at === idx) || null : null);
  const QN = set => (SETS[set] || []).length;   // questions in a set (14)

  const SETS = window.SETS;
  const SKILL_NAMES = window.SKILL_NAMES;
  const $ = sel => document.querySelector(sel);

  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private window: nothing is kept */ }
    },
    remove(key) {
      try { localStorage.removeItem(key); } catch (e) { /* same */ }
    }
  };

  /* ------------------------------------------------------------ math markup */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function splitToken(inner) {
    const m = inner.match(/^(?:(\d+) )?([^/ ]+)\/([^/ ]+)$/);
    return m ? { whole: m[1] || '', num: m[2], den: m[3] } : null;
  }
  const opHTML = s => esc(s).replace(/×/g, '<span class="op">×</span>').replace(/\+/g, '<span class="op">+</span>');

  function fracHTML(inner) {
    const t = splitToken(inner);
    if (!t) return esc(inner);
    const f = `<span class="fr"><span class="fn">${opHTML(t.num)}</span><span class="fd">${opHTML(t.den)}</span></span>`;
    return t.whole ? `<span class="mx"><span class="mw">${t.whole}</span>${f}</span>` : f;
  }
  function mathHTML(str) {
    return String(str).split(/(\{[^}]+\})/).map(part =>
      part.startsWith('{') && part.endsWith('}')
        ? fracHTML(part.slice(1, -1))
        : esc(part).replace(/□/g, '<span class="box-sym" aria-label="blank"></span>')
    ).join('');
  }
  const linesHTML = str => String(str).split('\n').map(l => `<div class="line">${mathHTML(l)}</div>`).join('');

  /* ------------------------------------------------------------ speech text */
  const ORD = ['', 'first', 'half', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth',
    'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const TENS_ORD = ['', '', 'twentieth', 'thirtieth', 'fortieth', 'fiftieth', 'sixtieth', 'seventieth', 'eightieth', 'ninetieth'];

  function denName(d) {
    if (d < 20) return ORD[d];
    if (d === 100) return 'hundredth';
    if (d < 100) {
      const t = Math.floor(d / 10), o = d % 10;
      return o ? `${TENS[t]}-${o === 2 ? 'second' : ORD[o]}` : TENS_ORD[t];
    }
    return null;
  }
  const opWords = s => s.replace(/×/g, ' times ').replace(/\+/g, ' plus ');

  function fracWords(inner) {
    const t = splitToken(inner);
    if (!t) return inner;
    const plain = /^\d+$/.test(t.num) && /^\d+$/.test(t.den);
    const name = plain && t.den !== '1' ? denName(Number(t.den)) : null;   // {5/1}: "5, over 1," — "5 firsts" sounds like 5 fifths
    let f;
    if (name) f = `${t.num} ${t.num === '1' ? name : (name === 'half' ? 'halves' : name + 's')}`;
    else f = `${opWords(t.num)}, over ${opWords(t.den)},`;
    return t.whole ? `${t.whole} and ${f}` : f;
  }
  /* ------------------------------------------------------------ what is shown = what is said
     A spoken box is built from word spans. Each span shows a word, a whole fraction or a sign,
     and carries what the voice says for it (data-say: "3 fourths", "plus"). The box's spoken
     text is put together from its spans in order (spokenOf), so the span at the voice's
     charIndex is the word being said and lights up (lightAt): the same for the device's
     voice and for the Kokoro recordings, which report each word's charIndex too. */
  const SIGN_SAY = { '+': 'plus', '−': 'minus', '=': 'equals', '×': 'times', '÷': 'divided by', '□': 'blank', '🔊': 'the speaker button' };
  const wordSpan = (show, say, stop) => `<span class="w" data-say="${esc(say)}"${stop ? ' data-stop' : ''}>${show}</span>`;
  // stop: the piece ends a sentence when read aloud (a pause), as each part, line and bubble did before
  function sayHTML(str, stop = true) {
    const pieces = [];   // [show, say]; say null = a space
    String(str).split(/(\{[^}]+\})/).forEach(part => {
      if (!part) return;
      if (part.startsWith('{') && part.endsWith('}')) { pieces.push([fracHTML(part.slice(1, -1)), fracWords(part.slice(1, -1))]); return; }
      part.split(/(\s+)/).forEach(chunk => {
        if (!chunk) return;
        if (/^\s+$/.test(chunk)) { pieces.push([chunk, null]); return; }
        const last = pieces[pieces.length - 1];
        if (/^[.,;:?!)]+$/.test(chunk) && last && last[1] !== null) { last[0] += esc(chunk); last[1] += chunk; return; }   // "{3/4}." stays one word
        if (chunk === '□') pieces.push(['<span class="box-sym" aria-label="blank"></span>', 'blank']);
        else pieces.push([esc(chunk), SIGN_SAY[chunk] || chunk]);
      });
    });
    let lastSaid = -1;
    pieces.forEach((pc, i) => { if (pc[1] !== null) lastSaid = i; });
    return pieces.map((pc, i) => (pc[1] === null ? pc[0] : wordSpan(pc[0], pc[1], stop && i === lastSaid))).join('');
  }
  // Every explanation step by step, never a paragraph (Marcos 12/6: "all explanations should never be in paragragh form, step
  // by step should be the format"): How to solve it, the notes, lesson feedback, reminders, the answer key, her boxes.
  // "How to solve it" as numbered steps (Marcos 12/6: "the explanation is super long. maybe package it differently. looks too
  // long paragraph"): the SAME words (so Ava's recordings still fit), cut where a new step starts — change a mixed number to an
  // improper fraction, write a whole number over 1, multiply, the mixed number, the answer. A sentence that finishes the step
  // before it stays with it ("Then add the numerator", "So 4 1/5 = 21/5.", "Multiply the denominators", "The product is").
  const STEP_GOES_ON = /^(Multiply the denominator times|Then add the numerator|So \{[^}]+\} = \{[^}]+\}\.$|Multiply the denominators|The product is|In simplest form)/;
  function explainSteps(text) {
    const steps = [];
    String(text).split(/(?<=\.)\s+(?=[A-Z{"])/).forEach(s => { if (steps.length && STEP_GOES_ON.test(s)) steps[steps.length - 1] += ` ${s}`; else steps.push(s); });
    return steps;
  }
  const explainHTML = (text, say = true) => {
    const st = explainSteps(text), one = s => (say ? sayHTML(s) : mathHTML(s));
    // inside a step, each sentence on its own line ("Change …" / "Multiply the denominator times …" / "Then add …" / "So …")
    const lines = s => s.split(/(?<=\.)\s+(?=[A-Z{"])/).map(x => `<span class="step-line">${one(x)}</span>`).join(' ');
    return st.length < 2 ? one(text) : `<ol class="how-steps">${st.map(s => `<li>${lines(s)}</li>`).join('')}</ol>`;
  };
  const linesSayHTML = str => String(str).split('\n').map(l => `<div class="line">${sayHTML(l)}</div>`).join('');

  // The words a box says, in order, and where each span's words start in that text
  function spokenOf(box) {
    let text = '';
    const marks = [];
    box.querySelectorAll('.w').forEach(w => {
      const say = (w.dataset.say || '').trim();
      if (!say) return;
      if (text) text += ' ';
      marks.push([text.length, w]);
      text += say;
      if (w.hasAttribute('data-stop') && !/[.?!:]$/.test(text)) text = `${text.replace(/,$/, '')}.`;
    });
    return { text, marks };
  }

  // Light the span being said: the last one starting at or before the voice's charIndex
  let litWord = null;
  function lightAt(marks, at) {
    let hit = null;
    for (const [start, w] of marks) { if (start <= at) hit = w; else break; }
    if (hit === litWord) return;
    if (litWord) litWord.classList.remove('hl');
    litWord = hit;
    if (hit) hit.classList.add('hl');
    if (hit) keepInView(hit);
  }
  // a word said below (or above) the screen comes into view, so the eyes can follow the voice
  function keepInView(w) {
    const r = w.getBoundingClientRect();
    if (r.height && (r.bottom > window.innerHeight || r.top < 0)) w.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function unlight() {
    if (litWord) litWord.classList.remove('hl');
    litWord = null;
  }

  /* ------------------------------------------------------------ read aloud */
  let readingEl = null;
  function pickVoice() {
    const vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
    return vs.find(v => v.default && /^en/i.test(v.lang)) || vs.find(v => /^en[-_]US/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
  }
  let speaking = null;   // the reading now playing; marked when something stops it
  function stopReading() {
    if (speaking) speaking.stopped = true;
    unlight();
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) { /* no speech on this device */ }
    if (readingEl) readingEl.classList.remove('reading');
    readingEl = null;
  }
  // onHeard runs only if the reading plays to the end (not stopped by another 🔊 or by leaving the page).
  // Returns false when this computer cannot read aloud.
  function readAloud(text, el, onHeard, marks) {
    stopReading();
    if (!window.speechSynthesis) return false;
    const u = new SpeechSynthesisUtterance(text);
    speaking = u;
    if (marks) u.onboundary = e => { if (speaking === u) lightAt(marks, e.charIndex); };
    u.rate = READ_RATE;
    const v = pickVoice();
    if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'en-US'; }
    if (el) { el.classList.add('reading'); readingEl = el; }
    u.onend = u.onerror = e => {
      if (el) el.classList.remove('reading');
      if (readingEl === el) readingEl = null;
      if (speaking === u) { speaking = null; unlight(); }
      if (onHeard && e.type === 'end' && !u.stopped) onHeard();
    };
    speechSynthesis.speak(u);
    return true;
  }
  // Several lines, one after another, 900 ms apart, each its own short reading (Chrome can cut
  // off one long reading partway). onHeard runs after the last line ends, unless it was stopped.
  // onFail (11/23): the voice gave an error partway (not stopped by another 🔊 or by leaving), so a reading that
  // must be heard first can open instead of leaving a student stuck behind a locked button.
  function readLines(lines, el, onHeard, onFail) {   // lines: [{ text, marks }]
    stopReading();
    if (!window.speechSynthesis) return false;
    const run = { stopped: false };
    speaking = run;
    if (el) { el.classList.add('reading'); readingEl = el; }
    const done = ok => {
      if (speaking === run) { speaking = null; unlight(); }
      if (el) el.classList.remove('reading');
      if (readingEl === el) readingEl = null;
      if (ok && !run.stopped && onHeard) onHeard();
    };
    const say = i => {
      if (run.stopped) return;
      const u = new SpeechSynthesisUtterance(lines[i].text);
      if (lines[i].marks) u.onboundary = e => { if (!run.stopped) lightAt(lines[i].marks, e.charIndex); };
      u.rate = READ_RATE;
      const v = pickVoice();
      if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'en-US'; }
      u.onend = () => {
        if (run.stopped) done(false);
        else if (i + 1 < lines.length) setTimeout(() => say(i + 1), 900);
        else done(true);
      };
      u.onerror = () => {
        const voiceFailed = !run.stopped;   // stopReading marks a run stopped before its cancel() errors
        done(false);
        if (voiceFailed && onFail) onFail();
      };
      speechSynthesis.speak(u);
    };
    say(0);
    return run;
  }
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => {};

  // 🔊 buttons read the words in their own box, or in the box data-box points at
  const sayBtn = (label, box) => `<button type="button" class="say"${box ? ` data-box="${box}"` : ''} aria-label="${esc(label || 'Read aloud')}">🔊</button>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('.say');
    if (!b) return;
    e.stopPropagation();
    e.preventDefault();
    const box = b.dataset.box ? document.querySelector(b.dataset.box) : b.closest('[data-read-box]');
    if (!box) return;
    const { text, marks } = spokenOf(box);
    readAloud(text, box, null, marks);
  }, true);

  /* ------------------------------------------------------------ pictures */
  /* The area model (8.5, like the Module 9 Test): a unit square cut into C columns and R rows. The first c columns
     and the first r rows are shaded: shaded twice = dark (the product), shaded once = light. Brackets over the shaded
     columns and beside the shaded rows: "?" on a question, the fractions on a worked example. */
  function areaSVG({ R, C, r, c, labels }) {
    const cell = Math.min(46, Math.floor(260 / Math.max(R, C)));
    const x0 = 46, y0 = 40, W = x0 + C * cell + 6, H = y0 + R * cell + 6;
    let g = '';
    for (let i = 0; i < C; i++) {
      for (let j = 0; j < R; j++) {
        const k = (i < c ? 1 : 0) + (j < r ? 1 : 0);
        g += `<rect x="${x0 + i * cell}" y="${y0 + j * cell}" width="${cell}" height="${cell}" class="cell${k === 2 ? ' on2' : k === 1 ? ' on1' : ''}"/>`;
      }
    }
    const top = labels ? fracSVG(`${c}/${C}`, x0 + (c * cell) / 2, 14) : `<text x="${x0 + (c * cell) / 2}" y="20" class="q-mark">?</text>`;
    const side = labels ? fracSVG(`${r}/${R}`, 18, y0 + (r * cell) / 2) : `<text x="16" y="${y0 + (r * cell) / 2 + 8}" class="q-mark">?</text>`;
    g += `<path d="M${x0} 32 v-6 h${c * cell} v6" class="brace"/><path d="M38 ${y0} h-6 v${r * cell} h6" class="brace"/>${top}${side}`;
    return `<div class="model-wrap"><svg class="model area" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Area model: ${C} columns and ${R} rows, ${c} columns and ${r} rows shaded">${g}</svg></div>`;
  }
  // a small fraction drawn in a picture (centered at x, y)
  function fracSVG(f, x, y) {
    const [n, d] = String(f).split('/');
    return `<g class="svg-frac"><text x="${x}" y="${y - 2}">${esc(n)}</text><line x1="${x - 9}" x2="${x + 9}" y1="${y + 2}" y2="${y + 2}"/><text x="${x}" y="${y + 17}">${esc(d)}</text></g>`;
  }
  /* The number line (8.3): 0 to 1 cut into `den` equal parts. help: 'cut' = the first part also cut into `sub` small
     parts, the first small part shaded (Warm Up); 'part' = the first part bracketed as 1/den (Practice); 'ticks' =
     the parts only (Review, Test). */
  function nlineSVG({ den, sub, help }) {
    const W = 470, x0 = 30, x1 = 440, y = 58;
    const step = (x1 - x0) / den;
    let s = `<line x1="8" y1="${y}" x2="${W - 8}" y2="${y}" class="axis"/>`;
    s += `<path d="M8 ${y} l12 -7 v14 z" class="arrow"/><path d="M${W - 8} ${y} l-12 -7 v14 z" class="arrow"/>`;
    if (help === 'cut') {
      const small = step / sub;
      s += `<rect x="${x0}" y="${y - 9}" width="${small.toFixed(2)}" height="18" class="nl-shade"/>`;
      for (let k = 1; k < sub; k++) s += `<line x1="${(x0 + k * small).toFixed(2)}" y1="${y - 7}" x2="${(x0 + k * small).toFixed(2)}" y2="${y + 7}" class="tick small"/>`;
    }
    for (let i = 0; i <= den; i++) {
      const x = x0 + i * step;
      s += `<line x1="${x.toFixed(2)}" y1="${y - 12}" x2="${x.toFixed(2)}" y2="${y + 12}" class="tick"/>`;
    }
    if (help === 'cut' || help === 'part') {
      s += `<path d="M${x0} ${y - 20} v-6 h${step.toFixed(2)} v6" class="brace"/>` + fracSVG(`1/${den}`, x0 + step / 2, y - 44 + 8);
    }
    s += `<text x="${x0}" y="${y + 38}" class="nl-num">0</text><text x="${x1}" y="${y + 38}" class="nl-num">1</text>`;
    return `<div class="model-wrap"><svg class="model nline" viewBox="0 0 ${W} 104" width="${W}" height="104" role="img" aria-label="Number line from 0 to 1 cut into ${den} equal parts">${s}</svg></div>`;
  }
  // A rectangle with fraction sides (8.5, like the Module 9 Test's window): the width across the top, the length down the right
  function rectSVG({ w, h, wv, hv }) {
    const unit = 120 / Math.max(wv, hv, 1);
    const rw = Math.max(36, wv * unit), rh = Math.max(36, hv * unit);
    const W = rw + 180, H = rh + 50;
    // a side's label: a fraction or a mixed number (MM9: "{3 2/7} in."), then its unit
    const lab = (t, x, y, anchor) => {
      const m = String(t).match(/^\{(?:(\d+) )?(\d+)\/(\d+)\}\s*(.*)$/);
      if (!m) return '';
      const wx = m[1] ? 14 + 10 * m[1].length : 0;
      return `${m[1] ? `<text x="${x - 6}" y="${y + 13}" class="r-whole">${esc(m[1])}</text>` : ''}${fracSVG(`${m[2]}/${m[3]}`, x + wx, y)}<text x="${x + wx + 14}" y="${y + 12}" class="r-unit" text-anchor="${anchor}">${esc(m[4])}</text>`;
    };
    const s = `<rect x="12" y="40" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" class="r-box"/>` + lab(w, 24, 12, 'start') + lab(h, rw + 30, 40 + rh / 2 - 8, 'start');
    return `<div class="model-wrap"><svg class="model rect" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" width="${W.toFixed(0)}" height="${H.toFixed(0)}" role="img" aria-label="A rectangle">${s}</svg></div>`;
  }
  /* 9.1 (Slide Mode): a rectangle on a grid of small squares, each 1/s by 1/s; a thick line every s squares (1 whole) */
  function gridSVG({ W, H, s, wl, hl }) {
    const c = Math.max(12, Math.min(26, Math.floor(300 / Math.max(W, H))));
    const x0 = 12, y0 = 34, w = W * c, h = H * c;
    let g = '';
    for (let i = 0; i <= W; i++) g += `<line x1="${x0 + i * c}" y1="${y0}" x2="${x0 + i * c}" y2="${y0 + h}" class="${i % s && i !== W ? 'g-thin' : 'g-thick'}"/>`;
    for (let j = 0; j <= H; j++) g += `<line x1="${x0}" y1="${y0 + j * c}" x2="${x0 + w}" y2="${y0 + j * c}" class="${j % s && j !== H ? 'g-thin' : 'g-thick'}"/>`;
    const svg = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" class="g-fill"/>${g}`
      + `<text x="${x0 + w / 2}" y="22" class="r-unit" text-anchor="middle">${esc(wl)}</text><text x="${x0 + w + 10}" y="${y0 + h / 2 + 5}" class="r-unit">${esc(hl)}</text>`;
    return `<div class="model-wrap"><svg class="model grid" viewBox="0 0 ${w + 110} ${h + 50}" width="${w + 110}" height="${h + 50}" role="img" aria-label="A rectangle on a grid of small squares">${svg}</svg></div>`;
  }
  /* Mrs. Olivera's way to change a mixed number to an improper fraction (Marcos 12/6: "multiply the denominator times the
     whole number and then add the numerator", "use arrows if need be"): an orange arrow from the denominator to the whole
     number (×), a green arrow from the whole number to the numerator (+), the two steps written out, then the improper
     fraction. Every fraction stacked. One picture per mixed number; the worked examples in the lessons and on the slides. */
  let impN = 0;
  function impSVG(list) {
    const one = ([w, n, d]) => {
      const k = ++impN, dw = d * w, t = dw + n;
      const head = (id, cls) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="${cls}"/></marker>`;
      const fr = (x, a, b, big) => `<g class="imp-frac${big ? ' big' : ''}" transform="translate(${x} 70)"><text y="-8">${esc(a)}</text><line x1="${big ? -22 : -16}" x2="${big ? 22 : 16}"/><text y="27">${esc(b)}</text></g>`;
      const svg = `<defs>${head(`imp-x${k}`, 'imp-hx')}${head(`imp-p${k}`, 'imp-hp')}</defs>
        <text x="44" y="84" class="imp-w">${esc(w)}</text>${fr(86, n, d)}
        <path d="M86 108 Q 64 138 46 98" class="imp-ax" marker-end="url(#imp-x${k})"/><text x="58" y="140" class="imp-lx">×</text>
        <path d="M44 46 Q 60 10 82 36" class="imp-ap" marker-end="url(#imp-p${k})"/><text x="54" y="20" class="imp-lp">+</text>
        <text x="126" y="64" class="imp-sx">${esc(`${d} × ${w} = ${dw}`)}</text><text x="126" y="98" class="imp-sp">${esc(`${dw} + ${n} = ${t}`)}</text>
        <text x="272" y="82" class="imp-to">→</text>${fr(320, t, d, true)}`;
      return `<svg class="model imp" viewBox="0 0 360 150" width="360" height="150" role="img" aria-label="${esc(`Change ${w} and ${n} over ${d} to an improper fraction: ${d} times ${w} is ${dw}, plus ${n} is ${t}. ${t} over ${d}.`)}">${svg}</svg>`;
    };
    return `<div class="model-wrap">${list.map(one).join('')}</div>`;
  }
  /* 9.1 (Slide Mode): the area model broken apart — each mixed number = a whole number + a fraction, 4 smaller rectangles */
  function partsSVG({ a, b }) {
    // the fraction parts at least 72 wide and 38 tall, so "1/4 × 1/2" fits inside (12/6: it ran over a 34-wide part)
    const ws = [a[0] * 80, Math.max(72, (a[1] / a[2]) * 80)], hs = [b[0] * 52, Math.max(38, (b[1] / b[2]) * 52)];
    const x0 = 60, y0 = 34;
    const fr = (n, d) => `${n}/${d}`;
    const top = [String(a[0]), fr(a[1], a[2])], side = [String(b[0]), fr(b[1], b[2])];
    let svg = '';
    let y = y0;
    hs.forEach((h, j) => {
      let x = x0;
      ws.forEach((w, i) => {
        svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="p-cell p${i + 2 * j}"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" class="p-in" text-anchor="middle">${esc(top[i])} × ${esc(side[j])}</text>`;
        if (!j) svg += `<text x="${x + w / 2}" y="${y0 - 10}" class="r-unit" text-anchor="middle">${esc(top[i])}</text>`;
        x += w;
      });
      svg += `<text x="${x0 - 10}" y="${y + h / 2 + 5}" class="r-unit" text-anchor="end">${esc(side[j])}</text>`;
      y += h;
    });
    const W = x0 + ws[0] + ws[1] + 16, H = y + 12;
    return `<div class="model-wrap"><svg class="model parts" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="An area model cut into 4 smaller rectangles">${svg}</svg></div>`;
  }
  // Equal groups of counters (8.1, Slide Mode): n groups of `each`, the first `shade` groups filled in
  function groupsSVG({ n, each, shade }) {
    const per = Math.min(each, 6), rows = Math.ceil(each / per);
    const gw = per * 20 + 14, gh = rows * 20 + 14;
    const across = Math.min(n, 4);
    const W = across * (gw + 10), H = Math.ceil(n / across) * (gh + 10);
    let s = '';
    for (let g = 0; g < n; g++) {
      const gx = (g % across) * (gw + 10) + 2, gy = Math.floor(g / across) * (gh + 10) + 2;
      s += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="10" class="grp${g < shade ? ' on' : ''}"/>`;
      for (let k = 0; k < each; k++) s += `<circle cx="${gx + 17 + (k % per) * 20}" cy="${gy + 17 + Math.floor(k / per) * 20}" r="7" class="dot${g < shade ? ' on' : ''}"/>`;
    }
    return `<div class="model-wrap"><svg class="model groups" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${n} equal groups of ${each}">${s}</svg></div>`;
  }
  // Wholes cut into parts (8.2, Slide Mode): n bars, each cut into b parts, a parts shaded in each
  function wholesSVG({ n, b, a }) {
    const bw = 200, bh = 30, W = bw + 4, H = n * (bh + 10);
    let s = '';
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < b; k++) s += `<rect x="${2 + (k * bw) / b}" y="${2 + i * (bh + 10)}" width="${(bw / b).toFixed(2)}" height="${bh}" class="cell${k < a ? ' on2' : ''}"/>`;
    }
    return `<div class="model-wrap"><svg class="model wholes" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${n} wholes, each cut into ${b} parts">${s}</svg></div>`;
  }

  /* ------------------------------------------------------------ item pieces */
  function partHTML(p) {
    if (p.p) return `<p class="stem-p">${sayHTML(p.p)}</p>`;
    if (p.eq) return `<div class="stem-eq">${sayHTML(p.eq)}</div>`;
    if (p.bullets) return `<ul class="stem-list">${p.bullets.map(b => `<li>${sayHTML(b)}</li>`).join('')}</ul>`;
    if (p.steps) return `<div class="stem-steps">${p.steps.map(st => `<div>${sayHTML(st)}</div>`).join('')}</div>`;
    if (p.bubbles) {
      return `<div class="bubbles">${p.bubbles.map(([n, t]) =>
        `<div class="bubble"><div class="bubble-body"><b>${wordSpan(`${esc(n)}:`, `${n} says:`)}</b> ${sayHTML(t)}</div><span class="puff p1"></span><span class="puff p2"></span></div>`).join('')}</div>`;
    }
    if (p.area) return areaSVG(p.area);
    if (p.nline) return nlineSVG(p.nline);
    if (p.rect) return rectSVG(p.rect);
    if (p.imp) return impSVG(p.imp);
    if (p.groups) return groupsSVG(p.groups);
    if (p.wholes) return wholesSVG(p.wholes);
    if (p.grid) return gridSVG(p.grid);
    if (p.parts) return partsSVG(p.parts);
    return '';
  }
  // the question box: every part, then the question it asks
  const stemHTML = it => `${it.parts.map(partHTML).join('')}${it.ask ? `<p class="ask">${sayHTML(it.ask)}</p>` : ''}`;
  const reminderHTML = it => `${sayBtn('Read the reminder')}<div class="reminder-text"><span aria-hidden="true">💡</span> <b>${wordSpan('Reminder:', 'Reminder:')}</b> ${explainHTML(it.hint)}</div>`;   // 2+ sentences = steps (12/6)

  // the feedback box for one answer: right, a wrong choice, a typed answer that matches a trap, or another wrong answer
  function whyOf(it, ok, picked) {
    if (ok) return '';
    if (it.type === 'mc') return it.choices[picked].why || '';
    if (it.type === 'multi') {   // the first wrong pick's mistake; with no wrong pick, the right choice left out
      // (one line, not every mistake: 6 different lines a question for Ava, not 31; the right answers come next anyway)
      const picks = String(picked).split(',').filter(x => x !== '').map(Number), right = new Set(it.answer);
      const wrong = picks.find(i => !right.has(i) && it.choices[i]);
      if (wrong != null) return it.choices[wrong].why || '';
      const missed = it.answer.filter(i => !picks.includes(i));
      return missed.length ? `${missed.length === 1 ? `Choice ${LETTERS[missed[0]]} is` : `Choices ${missed.map(i => LETTERS[i]).join(' and ')} are`} right too.` : '';
    }
    if (it.type === 'equation') {
      const v = eqParts(picked);
      if (!v) return '';
      if (!eqFactorsRight(it, v)) return `Multiply the two numbers in the problem: ${eqShow(it.eqf[0])} and ${eqShow(it.eqf[1])}.`;
      if (it.eqp == null) return '';
      const trap = (it.traps || []).find(t => { const tv = parseNum(t.v); return tv && sameValue(v[2], tv); });
      return trap ? trap.why : 'Your two numbers are right. Multiply them again to find the product.';
    }
    if (it.type === 'table') {   // which rows were missed; "How to solve it" then says why for every row (said once, not twice)
      const picks = String(picked).split(',').map(Number);
      const missed = it.rows.filter((r, i) => picks[i] !== r.a).map(r => r.t);
      return missed.length ? `Look again at ${missed.length === 1 ? 'the row' : 'the rows'} ${missed.join(' and ')}.` : '';
    }
    const v = parseNum(String(picked));
    const trap = v && (it.traps || []).find(t => { const tv = parseNum(t.v); return tv && sameValue(v, tv); });
    return trap ? trap.why : '';
  }
  const EQ_LABEL = 'Write the equation. Type the two numbers you multiply, then the product. Each box takes a whole number, a fraction, or both.';
  const EQ2_LABEL = 'Type the two numbers you multiply. Each box takes a whole number, a fraction, or both.';
  const ENTRY_LABEL = { frac: 'Type your answer as a fraction.', whole: 'Type your answer.', mixed: 'Type your answer. Use a whole number, a fraction, or both.' };
  // the table's three picks on one line ("✗ 8/5 × 5: Less than 5 · ✓ …"): inline, so it sits inside a sentence or a list
  // line on her screens without breaking the fractions (11/25: a list here drew stretched fraction bars)
  const tablePickHTML = (it, picks) => `<span class="tb-picks">${it.rows.map((r, i) =>
    `<span class="tbp ${picks[i] === r.a ? 'ok' : 'no'}">${picks[i] === r.a ? '✓' : '✗'} ${mathHTML(r.t)}: <b>${esc(it.cols[picks[i]] || '—')}</b></span>`).join('<span class="tbp-sep"> · </span>')}</span>`;
  function feedbackHTML(it, ok, picked) {
    const why = whyOf(it, ok, picked);
    // a <div>, not a <p>: the choice lines are <div>s, and a <div> inside a <p> splits the paragraph
    const answerLine = ok ? '' : it.type === 'multi'
      ? `<div class="fb-answer">${sayHTML(it.answer.length === 1 ? 'The correct answer is' : 'The correct answers are', false)} <b>${it.answer.map((i, k) => wordSpan(`${LETTERS[i]}${k === it.answer.length - 1 ? '.' : ''}`, `${'abcde'[i]}${k === it.answer.length - 1 ? '.' : ''}`, true)).join(` ${sayHTML('and', false)} `)}</b>${it.answer.map(i => `<div class="ans-multi"><b>${wordSpan(`${LETTERS[i]}.`, `${'abcde'[i]}.`, true)}</b> ${linesSayHTML(it.choices[i].t)}</div>`).join('')}</div>`
      : it.type === 'equation'
        ? `<div class="fb-answer">${sayHTML(it.eqp == null ? `The two numbers to multiply are ${it.key.replace(' × ', ' and ')}.` : `One right equation is ${it.key}.`)} ${sayHTML('The same numbers in either order are right too, and so are equal numbers.')}</div>`
      : it.type === 'mc'
      ? `<div class="fb-answer">${sayHTML('The correct answer is', false)} <b>${wordSpan(`${LETTERS[it.answer]}.`, `${'abcde'[it.answer]}.`, true)}</b> <div class="ans-inline">${linesSayHTML(it.choices[it.answer].t)}</div></div>`
      : it.type === 'table'
        ? ''   // the table: "How to solve it" says each row's answer and why
        : it.form === 'whole'
          ? `<div class="fb-answer">${sayHTML(`The answer is ${keyShow(it)}.`)}</div>`
          : `<div class="fb-answer">${sayHTML(`The answer is ${keyShow(it)}.`)} ${sayHTML(it.form === 'frac' ? 'Any fraction equal to it is right too.' : 'An equal fraction is right too.')}</div>`;
    return `
      <div class="fb-head"><span>${ok ? '✅' : '❌'} ${sayHTML(ok ? 'Correct!' : 'Not quite.')}</span>${sayBtn('Read the feedback')}</div>
      ${why ? `<div class="fb-why">${explainHTML(why)}</div>` : ''}
      ${answerLine}
      <div class="fb-explain"><b>${sayHTML('How to solve it:', false)}</b> ${explainHTML(it.explain)}</div>`;
  }

  // a one-line summary for the results list and the answer key
  function itemSummary(it) {
    const eqs = it.parts.filter(p => p.eq).map(p => p.eq);
    const ps = it.parts.filter(p => p.p).map(p => p.p);
    if (it.type === 'table') return `${ps[0]} ${it.rows.map(r => r.t).join(' · ')}`;
    if (it.type === 'entry') return eqs.length ? `${ps[0]} ${eqs[0]}` : it.ask ? `${ps[0]} ${it.ask}` : ps[0] || '';
    if (it.ask && eqs.length) return `${it.ask} (${eqs.join('; ')})`;
    if (it.ask && ps.length) return `${ps[0]} ${it.ask}`;
    return it.ask || ps[0] || '';
  }
  const keyShow = it => (it.type === 'equation' ? it.key : /\//.test(it.key) ? `{${it.key}}` : String(it.key));   // a whole number has no braces
  const keyText = it => (it.type === 'mc' ? it.choices[it.answer].t : it.type === 'multi' ? it.answer.map(i => `${LETTERS[i]}. ${it.choices[i].t}`).join('; ') : it.type === 'table' ? it.rows.map(r => `${r.t}: ${it.cols[r.a]}`).join('; ') : keyShow(it));

  // 📍 Right Now (11/21, from the class dashboard): for a student in the middle of a set — each question ✓ / ✗ / not yet,
  // the questions missed so far in words, and the share right so far (nothing answered yet counts as all right: sorts last)
  function liveShare(r) {
    const answered = Number(r.answered) || 0;
    return answered ? (Number(r.pts) || 0) / answered : 1;
  }
  /* 🔎 TAP A BOX (Marcos 11/23, from Mrs. Wright's copy: "im suppose to be able to click on them"): every box is a
     button; it opens a box right under that student's row — the heat map's "what this student picked" box for a ✓ or ✗
     (the pick, the right answer, what they saw), "has not answered it yet" for an empty box — and the question. One box
     at a time; the 20-second update keeps it open with its student (found by name and set, not by place). */
  const liveKey = w => `${normName(w.name)}|${w.set}`;
  let workingList = [];   // the In progress list on the screen: { name, set, r }
  let liveOpen = null;    // the open box: { key, q } (q = 0-based question)
  /* 📘 a Warm-Up attempt's lessons, from its saved Answers: done / now (which step) / not yet, and the steps missed on the
     first try. null off the Warm Up. */
  function lessonsOf(r) {
    if (levelOf(r.set) !== 'W' || !LESSONS.length) return null;
    const a = answersOf(r), now = Array.isArray(a[`${r.set}-Lnow`]) ? a[`${r.set}-Lnow`] : null;
    return LESSONS.map((L, li) => {
      const tries = L.steps.map((st, k) => a[lessonKey(r.set, L.at, k + 1)]).filter(Array.isArray);
      const misses = tries.filter(x => !x[0]).length;
      const qDone = Array.isArray(a[(SETS[r.set][L.at] || {}).id]);
      const state = now && now[0] === L.at ? 'now' : (qDone || tries.length === L.steps.length) ? 'done' : 'wait';
      return { L, li, state, step: state === 'now' ? now[1] : null, misses };
    });
  }
  const lessonChipHTML = (x, name) => {
    const n = x.L.steps.length;
    const label = x.state === 'now' ? (x.step ? ` ${x.step} of ${n}` : ' ex') : x.state === 'done' ? '✓' : '';   // "2 of 3", not 2/3 (12/6)
    const what = x.state === 'now' ? (x.step ? `on step ${x.step} of ${n}` : 'reading the worked example') : x.state === 'done' ? 'done' : 'not yet';
    return `<span class="ts-lesson ts-l-${x.state}" title="${esc(name)} · Lesson ${x.li + 1}: ${esc(x.L.title)} · ${what}${x.misses ? ` · ${x.misses} ${x.misses === 1 ? 'step' : 'steps'} missed on the first try` : ''}">📘${label}${x.misses ? `<em>${x.misses}✗</em>` : ''}</span>`;
  };
  // the line's words for a student in a lesson now: "📘 in the lesson before question 4 · step 2 of 3"
  function lessonLineHTML(r) {
    const ls = lessonsOf(r);
    if (!ls) return '';
    const now = ls.find(x => x.state === 'now'), done = ls.filter(x => x.state === 'done').length;
    const missed = ls.reduce((m, x) => m + x.misses, 0);
    return `<span class="t-lessons">${now ? `📘 <b>in the lesson before question ${now.L.at + 1}</b> · ${now.step ? `step ${now.step} of ${now.L.steps.length}` : 'the worked example'} · ` : ''}lessons done ${done} of ${ls.length}${missed ? ` · ${missed} ${missed === 1 ? 'step' : 'steps'} missed on the first try` : ''}</span>`;
  }
  function liveStrip(w) {
    const r = w.r, a = answersOf(r), k = esc(liveKey(w));
    const lessons = lessonsOf(r) || [];
    return `<span class="t-strip" role="group" aria-label="${esc(w.name)}: each question so far. Tap one to see it.">${(SETS[r.set] || []).map((it, i) => {
      const x = a[it.id];
      const mark = !x ? '' : x[0] ? '✓' : '✗';
      const chip = lessons.filter(l => l.L.at === i).map(l => lessonChipHTML(l, w.name)).join('');   // 📘 before the question it teaches
      return `${chip}<button type="button" class="ts-q ${!x ? 'ts-wait' : x[0] ? 'ts-ok' : 'ts-miss'}" data-live="${k}" data-q="${i}" aria-expanded="false" title="${esc(w.name)} · question ${i + 1}: ${!x ? 'not answered yet' : x[0] ? 'right' : 'wrong'}"><i>${i + 1}</i>${mark}</button>`;
    }).join('')}</span><div class="t-qbox t-livebox" data-live-box="${k}" hidden></div>`;
  }
  // The box for question i (0-based) of one student working now
  function liveBoxHTML(w, i) {
    const it = SETS[w.r.set][i];
    const answers = answersOf(w.r);
    const x = answers[it.id];
    const who = Array.isArray(x)
      ? studentHTML(i, { name: w.name, r: w.r, answers, missed: new Set(x[0] ? [] : [i + 1]) })
      : `<div class="t-student wait"><p><b>${esc(w.name)}</b> · ${esc(setLabel(w.r.set))} · has not answered it yet.</p></div>`;
    return `<div class="t-qbox-head"><b>Question ${i + 1}</b><span class="kq-skill">${esc(SKILL_NAMES[it.skill])}</span>
        <button type="button" class="t-qbox-x" data-live-close aria-label="Close question ${i + 1}">✕</button></div>
      ${who}
      <div class="t-qbox-q t-qbox-stem t-live-stem">${stemHTML(it)}</div>${Array.isArray(x) ? '' : `<div class="t-qbox-a"><b>Right answer:</b> ${rightHTML(it)}</div>`}`;
  }
  // Open the box for one student's question i, or close it when that one is already open
  function toggleLive(key, i) {
    liveOpen = liveOpen && liveOpen.key === key && liveOpen.q === i ? null : { key, q: i };
    drawLive();
  }
  // Show the open box (if its student is still working) under that student; mark its button
  function drawLive() {
    const w = liveOpen ? workingList.find(x => liveKey(x) === liveOpen.key) : null;
    if (!w || !(SETS[w.r.set] || [])[liveOpen.q]) liveOpen = null;
    document.querySelectorAll('#t-body .t-livebox').forEach(box => {
      const on = !!liveOpen && box.dataset.liveBox === liveOpen.key;
      box.innerHTML = on ? liveBoxHTML(w, liveOpen.q) : '';
      box.hidden = !on;
    });
    document.querySelectorAll('#t-body .ts-q[data-live]').forEach(b => {
      const on = !!liveOpen && b.dataset.live === liveOpen.key && b.dataset.q === String(liveOpen.q);
      b.classList.toggle('on', on);
      b.setAttribute('aria-expanded', String(on));
    });
  }
  /* 📊 SCORE SO FAR (Marcos 11/23: "there's no score so far like a percentage"): right ÷ the questions answered so far,
     not ÷ 15 (his dashboard's rule); colored like the heat map. The list's order (liveShare) uses the same share. */
  function soFarHTML(r) {
    const answered = Math.max(0, Math.floor(Number(r.answered)) || 0), right = Math.max(0, halfOf(r.pts));
    if (!answered) return 'no answers yet';
    const pct = Math.round(right / answered * 100);
    return `${showPts(right)} of ${answered} right so far <span class="t-pill ${heatClass(pct)}" title="Right out of the questions answered so far">${pct}%</span>`;
  }
  // after a miss: how the 2 "Try one like it" went (they ride along with the next answer saved)
  function followLine(it, a, set) {
    const marks = [1, 2].map(k => a[`${it.id}f${k}`]).filter(Array.isArray).map(x => (x[0] ? '✓' : '✗'));
    const back = set && HALF_BACK[levelOf(set)] ? marks.filter(m => m === '✓').length * 0.5 : 0;   // 🎯 the Warm Up's second chance
    return marks.length ? ` <span class="lm-fu">🎯 like it: ${marks.join(' ')}${back ? ` · +${showPts(back)} back` : ''}</span>` : '';
  }
  function liveMissed(r) {
    const a = answersOf(r);
    const missed = (SETS[r.set] || []).map((it, i) => ({ it, i })).filter(({ it }) => a[it.id] && !a[it.id][0]);
    if (!missed.length) return '';
    // the misses so far, easy to read (Marcos 11/23): one question a line; what the student picked and the right answer
    const d = { answers: a };
    return `<div class="t-live-miss"><p class="lm-h">Missed so far:</p><ol class="lm-list">${missed.map(({ it, i }) => {
      const p = pickOf(it, d);
      return `<li><b class="lm-n">${i + 1}.</b><span class="lm-line"><span class="lm-q">${mathHTML(itemSummary(it))}</span>`
        + `${p == null ? '' : ` <span class="lm-pick">✗ picked <b>${pickHTML(it, p)}</b></span>`}`
        + ` <span class="lm-right">✓ right answer <b>${rightHTML(it)}</b></span>${followLine(it, a, r.set)}</span></li>`;
    }).join('')}</ol></div>`;
  }

  /* ------------------------------------------------------------ fractions */
  const parseFrac = s => { const [n, d] = String(s).split('/').map(Number); return [n, d]; };
  const sameValue = (a, b) => a[0] * b[1] === b[0] * a[1];
  /* 🆕 MM9 (12/6): two new kinds of question, like the Module 9 Test.
     "Select all" (type multi): 5 choices A–E; right only when every right choice and no wrong one is picked (one point).
     "Write an equation" (type equation): 3 boxes, number × number = product, each a whole number, a fraction, or both.
     Right when its two numbers are the problem's two numbers (either order, any equal form: 4 1/2 or 9/2) and the
     product is right (any equal form). A saved answer is written "9/2 × 3 = 27/2". */
  const LETTERS = 'ABCDE';
  // "a × b = c", or "a × b" for a Part A that asks only the two numbers (12/6, "Split into 17": eqp is null there)
  function eqParts(t) {
    const m = String(t).split(/\s*[×=]\s*/);
    if (m.length !== 3 && m.length !== 2) return null;
    const v = m.map(x => parseNum(x));
    return v.every(Boolean) ? v : null;
  }
  function eqFactorsRight(it, v) {
    const f = it.eqf.map(parseNum);
    return (sameValue(v[0], f[0]) && sameValue(v[1], f[1])) || (sameValue(v[0], f[1]) && sameValue(v[1], f[0]));
  }
  function eqRight(it, t) {
    const v = eqParts(t);
    if (!v || v.length !== (it.eqp == null ? 2 : 3)) return false;
    return eqFactorsRight(it, v) && (it.eqp == null || sameValue(v[2], parseNum(it.eqp)));
  }
  const multiRight = (it, p) => String(p) === it.answer.join(',');
  /* 🎯 Second chance (Marcos 12/6 "add second chance points", his Module 4–5 rule, HALF_BACK): on the Warm Up, each
     "Try one like it" answered right wins back half a point of the question missed (both right = the whole point).
     The Practice's and the Review's stay practice only. A question's own box stays ✗; the score can end in ½. */
  const HALF_BACK = { W: true };
  const halfOf = v => Math.round((Number(v) || 0) * 2) / 2;
  const showPts = v => { const n = halfOf(v), w = Math.floor(n); return n === w ? String(w) : `${w || ''}½`; };
  // the half points won back on a set so far: each right follow-up of a missed question
  const pointsBack = st => (HALF_BACK[levelOf(st.set)] ? SETS[st.set].slice(0, st.idx).reduce((n, it) =>
    n + ((st.results[it.id] || {}).ok ? 0 : [1, 2].filter(k => ((st.extra || {})[`${it.id}f${k}`] || {}).ok).length * 0.5), 0) : 0);
  const fuBannerText = set => (HALF_BACK[levelOf(set)] ? 'Try one like it. Get it right to win back half a point.' : 'Try one like it. This one does not count in your score.');
  // a written equation with its fractions marked for math display: "9/2 × 3 = 13 1/2" → "{9/2} × 3 = {13 1/2}"
  const eqShow = t => String(t).replace(/(?:\d+ )?\d+\/\d+/g, m => `{${m}}`);
  // "50 6/7", "356/7", "20" → [top, bottom]; null when it is not a number a student could type
  function parseNum(t) {
    const m = String(t).trim().replace(/\s+/g, ' ').match(/^(?:(\d{1,6}) )?(\d{1,6})(?:\/(\d{1,6}))?$/);
    if (!m) return null;
    if (m[3] == null) return m[1] == null ? [Number(m[2]), 1] : null;
    const d = Number(m[3]);
    if (!(d > 0)) return null;
    return [Number(m[1] || 0) * d + Number(m[2]), d];
  }

  /* ------------------------------------------------------------ screens */
  function show(id) {
    stopReading();
    document.querySelectorAll('.screen').forEach(s => { s.hidden = s.id !== id; });
    document.body.dataset.screen = id;
    window.scrollTo(0, 0);
    autoRefresh();   // Class Scores asks her sheet again every 20 seconds while it shows; any other screen stops it
  }

  let state = null;     // { name, set, idx, results: { id: { ok, picked } }, started }
  let selected = null;  // chosen choice index on an MC item
  let locked = false;   // true once the item is checked

  function setBanner() {
    const b = $('#set-banner');
    b.textContent = setLabel(state.set);
    b.className = `set-pill set-${levelOf(state.set)}`;
  }

  /* ------------------------------------------------------------ saved places
     A student's unfinished set is kept under their own name, so two students on one
     Chromebook never erase each other, and it goes to her sheet after every answer,
     so it follows them to any device and she sees it in progress. */
  let chooseName = '';     // the student on the choice page: first and last name, as her sheet keeps it
  let chooseFirst = '';    // their first name, to say hi
  let choosePlaces = {};   // set → their unfinished state
  let chooseDone = {};     // level → { best, tries } of their finished takes (opens the next level)
  let looking = false;     // checking her sheet for this student's work
  // Levels go in order: each one opens when the one before it is finished (Marcos 11/2)
  const ORDER = Object.keys(SET_NAMES);
  const isOpen = set => ORDER.indexOf(set) === 0 || ORDER[ORDER.indexOf(set) - 1] in chooseDone || Boolean(choosePlaces[set]);
  const normName = n => String(n || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const placeKey = (name, set) => `${normName(name)}|${set}`;
  const allPlaces = () => store.get(PLACES_KEY, {});
  const savePlace = st => store.set(PLACES_KEY, { ...allPlaces(), [placeKey(st.name, st.set)]: st });
  function dropPlace(name, set) {
    const rest = { ...allPlaces() };
    delete rest[placeKey(name, set)];
    store.set(PLACES_KEY, rest);
  }
  const unfinished = st => Boolean(st && SETS[st.set] && st.saveId && st.idx > 0 && st.idx < SETS[st.set].length);

  function localPlaces(name) {
    const out = {};
    Object.values(allPlaces()).forEach(st => {
      if (normName(st.name) !== normName(name) || !unfinished(st)) return;
      const l = levelOf(st.set);
      if (!out[l] || (st.updated || 0) > (out[l].updated || 0)) out[l] = st;
    });
    return out;
  }

  // a row from her sheet back into a place this page can keep going from
  function placeFromSheet(p) {
    if (!SETS[p.set]) return null;
    let answers;
    try { answers = JSON.parse(p.answers || '{}'); } catch (e) { return null; }
    const idx = Number(p.answered) || 0;
    const results = {};
    SETS[p.set].slice(0, idx).forEach(it => { const a = answers[it.id]; if (a) results[it.id] = { ok: Boolean(a[0]), picked: a[1] }; });
    const st = { name: p.name, set: p.set, idx, results, started: Date.parse(p.startedAt) || Date.now(),
      saveId: p.saveId, updated: Date.parse(p.updatedAt) || 0 };
    return unfinished(st) && Object.keys(results).length === idx ? st : null;
  }

  // what goes to her sheet: the attempt so far, or finished
  function attemptRecord(st, finished) {
    const items = SETS[st.set];
    const done = items.slice(0, st.idx);
    const right = done.filter(it => (st.results[it.id] || {}).ok).length + pointsBack(st);   // 🎯 + the half points won back (Warm Up)
    const pct = finished ? Math.round((right / items.length) * 100) : (st.idx ? Math.round((right / st.idx) * 100) : 0);
    const answers = {};
    done.forEach(it => { const r = st.results[it.id]; if (r) answers[it.id] = [r.ok ? 1 : 0, r.picked]; });
    Object.entries(st.extra || {}).forEach(([id, r]) => { answers[id] = [r.ok ? 1 : 0, r.picked]; });
    Object.entries(st.lessonLog || {}).forEach(([id, x]) => { answers[id] = x; });   // 📘 each lesson step's first try
    if (st.lesson) answers[`${st.set}-Lnow`] = [st.lesson.at, st.lesson.k];      // 📘 in a lesson now: which one, which step
    return {
      saveId: st.saveId, name: st.name, set: st.set, pts: right, tot: items.length, pct,
      grade: finished ? gradeFor(pct).l : '',
      missed: done.filter(it => !(st.results[it.id] || {}).ok).map(it => it.id).join(', '),
      finishedAt: finished ? new Date().toISOString() : '',
      status: finished ? 'Finished' : 'In progress', answered: st.idx,
      answers: JSON.stringify(answers), startedAt: new Date(st.started).toISOString()
    };
  }

  // The moment the last question is checked, the set counts: kept on this device and sent
  // to her sheet, even if the page closes before "See My Score"
  function recordFinish(st) {
    if (st.recorded) return;
    st.recorded = true;
    const rec = attemptRecord(st, true);
    const now = new Date();
    const scores = store.get(SCORES_KEY, []);
    scores.push({
      name: st.name, set: st.set, pts: rec.pts, tot: rec.tot, pct: rec.pct, grade: rec.grade,
      date: `${now.toLocaleDateString()} at ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      missed: rec.missed ? rec.missed.split(', ') : []
    });
    store.set(SCORES_KEY, scores);
    dropPlace(st.name, st.set);
    OliveraSheet.queue(rec);
    OliveraSheet.flush();
  }

  // finished takes on this device, per level: best score and how many (her sheet adds the other devices)
  function localDone(name) {
    const out = {};
    store.get(SCORES_KEY, []).forEach(sc => {
      if (normName(sc.name) !== normName(name) || !SETS[sc.set]) return;
      const d = out[levelOf(sc.set)] || (out[levelOf(sc.set)] = { best: 0, tries: 0 });
      d.best = Math.max(d.best, sc.pct);
      d.tries += 1;
    });
    return out;
  }

  // A level with a saved place keeps going there. Otherwise the next take: take 1, then take 2
  // with new numbers. Past the last take (and to start over mid-set) needs Mrs. Olivera's PIN
  // (Marcos 11/2: "require a pin for a restart").
  function startSet(level) {
    if (!isOpen(level)) { skipAhead(level); return; }
    if (choosePlaces[level]) { beginSet(choosePlaces[level].set); return; }
    const takes = TAKES[level];
    const tries = (chooseDone[level] || {}).tries || 0;
    if (tries >= FREE_TAKES[level] && !askPin(`let ${chooseName} take ${SET_NAMES[level]} again`)) return;
    beginSet(takes[tries % takes.length]);
  }

  // A locked set (the one before it is not finished): her PIN lets this one student start it now (11/18).
  // Nothing is opened for anyone else, and nothing is kept: once started, the set is this student's saved place.
  function skipAhead(level) {
    if (!SETS[level] || !askPin(`let ${chooseName} start ${SET_NAMES[level]} now`)) return;
    const tries = (chooseDone[level] || {}).tries || 0;
    beginSet(TAKES[level][tries % TAKES[level].length]);
  }

  function startOver(level) {
    const old = choosePlaces[level];
    if (!old || !askPin(`let ${chooseName} start ${setLabel(old.set)} over`)) return;
    dropPlace(old.name, old.set);
    OliveraSheet.queue({ saveId: old.saveId, status: 'Restarted' });
    OliveraSheet.flush();
    delete choosePlaces[level];
    beginSet(old.set);
  }

  function beginSet(set) {
    const place = choosePlaces[levelOf(set)];
    state = place && place.set === set ? { ...place, name: chooseName || place.name }
      : { name: chooseName, set, idx: 0, results: {}, started: Date.now(), saveId: OliveraSheet.newSaveId() };
    state.fu = null;
    state.fuNext = null;
    state.lesson = null;
    renderItem();
  }

  /* ---------- 📘 a lesson: the worked example (k = 0), then step k of n ---------- */
  const lessonBannerText = L => `Lesson: ${L.title}. Watch how it is done. Then you try each step.`;
  const lessonCardHTML = L => `<div class="lesson-card" data-read-box>${sayBtn('Read the example')}
      <div class="stem lesson-ex">${L.card.parts.map(partHTML).join('')}</div>
      <ol class="lesson-lines">${L.card.lines.map(l => `<li>${sayHTML(l)}</li>`).join('')}</ol></div>`;
  const lessonStemHTML = st => `${(st.parts || []).map(partHTML).join('')}<p class="ask">${sayHTML(st.q)}</p>`;
  const lessonFeedbackHTML = (st, i) => (i === st.answer
    ? `<div class="fb-head"><span>✅ ${sayHTML('Yes!')}</span>${sayBtn('Read the feedback')}</div><div class="fb-why">${explainHTML(st.yes)}</div>`
    : `<div class="fb-head"><span>🔁 ${sayHTML('Look again.')}</span>${sayBtn('Read the feedback')}</div><div class="fb-why">${explainHTML(`${st.notes[i]} Try again.`)}</div>`);
  function renderLesson() {
    const L = lessonAt(state.set, state.lesson.at), k = state.lesson.k;
    document.body.dataset.lesson = `${L.at}:${k}`;   // which lesson and step is showing (the site tests read it)
    selected = null;
    locked = false;
    setBanner();
    $('#q-count').textContent = k === 0 ? `📘 Lesson · ${L.title}` : `📘 Lesson · step ${k} of ${L.steps.length}`;
    $('#q-count').classList.add('fu');
    if (k === 0) {
      saveLesson();   // her Right Now sees the lesson start, even before question 1 is answered
      $('#item').innerHTML = `
        <div class="lesson-banner" data-read-box>${sayBtn('Read this')}<span>${sayHTML(lessonBannerText(L))}</span></div>
        ${lessonCardHTML(L)}
        <button type="button" id="check-btn" class="btn fb-next">Next →</button>`;
      $('#check-btn').addEventListener('click', lessonNext);
      setTimeout(() => {   // the worked example reads itself; Next waits for the voice (next-waits.js holds .fb-next)
        const boxes = ['#item .lesson-banner', '#item .lesson-card'].map(q => document.querySelector(q)).filter(Boolean);
        if (state && state.lesson && state.lesson.k === 0 && boxes.length) readLines(boxes.map(spokenOf), boxes[0]);
      }, 400);
    } else {
      const st = L.steps[k - 1];
      $('#item').innerHTML = `
        <div class="item-head"><span class="item-num fu">📘</span>${sayBtn('Read the step', '#item .stem')}</div>
        <div class="stem" data-read-box>${lessonStemHTML(st)}</div>
        <div class="choices" role="radiogroup" aria-label="Answer choices">${st.choices.map((ch, i) =>
          `<div class="choice" role="radio" aria-checked="false" tabindex="0" data-i="${i}" data-read-box>
             <span class="letter">${LETTERS[i]}</span><span class="choice-body">${linesSayHTML(ch)}</span>${sayBtn(`Read choice ${LETTERS[i]}`)}</div>`).join('')}</div>
        <div id="feedback" class="feedback" hidden></div>
        <button type="button" id="check-btn" class="btn" disabled>Check Answer</button>`;
      document.querySelectorAll('#item .choice').forEach(el => {
        const pick = () => {
          if (locked || el.classList.contains('tried')) return;
          selected = Number(el.dataset.i);
          document.querySelectorAll('#item .choice').forEach(c => { c.classList.toggle('picked', c === el); c.setAttribute('aria-checked', String(c === el)); });
          $('#check-btn').disabled = false;
        };
        el.addEventListener('click', pick);
        el.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); pick(); } });
      });
      $('#check-btn').addEventListener('click', () => (locked ? lessonNext() : lessonCheck(st)));
    }
    show('quiz');
    syncTeachBar();
  }
  // a step: right → "Yes!" and Next; wrong → "Look again", that choice crossed out, pick again (nothing is scored or saved)
  // 📍 for her Right Now (Marcos 12/6: "i want to see the progress through the lessons and the questions"): each step's
  // FIRST try ([1 or 0, the choice]) and where the student is now ([lesson index, step]) ride along in Answers, under
  // "<set>-L<n>s<k>" and "<set>-Lnow"; saved when a lesson opens and after each step. Never scored.
  const lessonKey = (set, at, k) => `${set}-L${at + 1}s${k}`;
  function saveLesson() {
    if (preview || !state || !state.saveId) return;
    savePlace(state);
    OliveraSheet.queue({ ...attemptRecord(state, false), lesson: true });   // her sheet takes it at the same count (12/6)
    OliveraSheet.flush();
  }
  function lessonCheck(st) {
    if (selected == null) return;
    const i = selected, fb = $('#feedback'), btn = $('#check-btn');
    const key = lessonKey(state.set, state.lesson.at, state.lesson.k);
    if (!(state.lessonLog || {})[key]) state.lessonLog = { ...(state.lessonLog || {}), [key]: [i === st.answer ? 1 : 0, i] };
    fb.innerHTML = lessonFeedbackHTML(st, i);
    fb.className = `feedback ${i === st.answer ? 'ok' : 'no'}`;
    fb.setAttribute('data-read-box', '');
    fb.hidden = false;
    const el = document.querySelector(`#item .choice[data-i="${i}"]`);
    if (i === st.answer) {
      locked = true;
      document.querySelectorAll('#item .choice').forEach(c => { c.classList.add('locked'); c.setAttribute('aria-disabled', 'true'); });
      el.classList.add('is-right');
      btn.textContent = 'Next →';
      btn.classList.add('fb-next');
    } else {
      el.classList.remove('picked');
      el.classList.add('is-wrong', 'tried');
      el.setAttribute('aria-checked', 'false');
      selected = null;
      btn.disabled = true;
    }
    const { text, marks } = spokenOf(fb);
    readAloud(text, fb, null, marks);
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function lessonNext() {
    const L = lessonAt(state.set, state.lesson.at);
    if (state.lesson.k < L.steps.length) { state.lesson = { ...state.lesson, k: state.lesson.k + 1 }; saveLesson(); renderLesson(); return; }
    state.lessonsSeen = [...(state.lessonsSeen || []), L.at];
    state.lesson = null;
    delete document.body.dataset.lesson;
    saveLesson();
    $('#q-count').classList.remove('fu');
    renderItem();
  }

  // the question showing now: a scored question, or a follow-up after a miss ("Try one like it", not scored)
  const currentItem = () => (state.fu ? followsOf(state.set, state.fu.of)[state.fu.k] : SETS[state.set][state.idx]);
  let tablePicks = [];
  let multiPicks = new Set();   // the picked choices on a "Select all" question
  function renderItem() {
    const items = SETS[state.set];
    if (!state.fu && state.idx >= items.length) { showResults(); return; }
    if (!state.fu && !state.lesson) {   // a lesson comes first, once per take
      const L = lessonAt(state.set, state.idx);
      if (L && !(state.lessonsSeen || []).includes(L.at)) state.lesson = { at: L.at, k: 0 };
    }
    if (state.lesson) { renderLesson(); return; }
    const it = currentItem();
    selected = null;
    tablePicks = [];
    multiPicks = new Set();
    locked = false;
    setBanner();
    $('#q-count').textContent = state.fu ? `Try one like it · ${state.fu.k + 1} of 2` : `Question ${state.idx + 1} of ${items.length}`;
    $('#q-count').classList.toggle('fu', Boolean(state.fu));
    $('#progress-fill').style.width = `${(state.idx / items.length) * 100}%`;

    let answerArea;
    if (it.type === 'mc') {
      answerArea = `<div class="choices" role="radiogroup" aria-label="Answer choices">${it.choices.map((ch, i) =>
        `<div class="choice" role="radio" aria-checked="false" tabindex="0" data-i="${i}" data-read-box>
           <span class="letter">${LETTERS[i]}</span>
           <span class="choice-body">${linesSayHTML(ch.t)}</span>
           ${sayBtn(`Read choice ${LETTERS[i]}`)}
         </div>`).join('')}</div>`;
    } else if (it.type === 'multi') {
      answerArea = `<div class="choices multi" role="group" aria-label="Answer choices: pick every right one">${it.choices.map((ch, i) =>
        `<div class="choice" role="checkbox" aria-checked="false" tabindex="0" data-i="${i}" data-read-box>
           <span class="letter">${LETTERS[i]}</span>
           <span class="choice-body">${linesSayHTML(ch.t)}</span>
           ${sayBtn(`Read choice ${LETTERS[i]}`)}
         </div>`).join('')}</div>`;
    } else if (it.type === 'equation') {
      const numBox = (k, what) => `<div class="num-in eq-num">
            <input id="eq${k}-w" class="w-in" type="text" inputmode="numeric" autocomplete="off" maxlength="3" aria-label="${what}: whole number">
            <div class="frac-in">
              <input id="eq${k}-n" type="text" inputmode="numeric" autocomplete="off" maxlength="4" aria-label="${what}: top number (numerator)">
              <div class="frac-bar"></div>
              <input id="eq${k}-d" type="text" inputmode="numeric" autocomplete="off" maxlength="4" aria-label="${what}: bottom number (denominator)">
            </div></div>`;
      answerArea = `<div class="entry entry-eq">
          <div class="entry-label" data-read-box>${sayBtn('Read how to answer')}<span>${sayHTML(it.eqp == null ? EQ2_LABEL : EQ_LABEL)}</span></div>
          <div class="eq-row">${numBox(0, 'First number')}<span class="eq-sign" aria-hidden="true">×</span>${numBox(1, 'Second number')}${it.eqp == null ? '' : `<span class="eq-sign" aria-hidden="true">=</span>${numBox(2, 'Product')}`}</div>
        </div>`;
    } else if (it.type === 'table') {
      answerArea = `<table class="tb-pick" role="grid"><thead><tr><th></th>${it.cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${it.rows.map((r, i) => `<tr data-row="${i}"><th scope="row" data-read-box>${sayHTML(r.t)}</th>${it.cols.map((c, j) =>
          `<td><button type="button" class="tb-cell" data-row="${i}" data-col="${j}" aria-pressed="false" aria-label="${esc(r.t.replace(/[{}]/g, ''))}: ${esc(c)}"></button></td>`).join('')}</tr>`).join('')}</tbody></table>`;
    } else {
      const whole = it.form !== 'frac', frac = it.form !== 'whole';
      answerArea = `<div class="entry entry-${it.form}">
          <div class="entry-label" data-read-box>${sayBtn('Read how to answer')}<span>${sayHTML(ENTRY_LABEL[it.form])}</span></div>
          <div class="num-in">
            ${whole ? `<input id="ans-w" class="w-in" type="text" inputmode="numeric" autocomplete="off" maxlength="${it.form === 'whole' ? 5 : 3}" aria-label="${it.form === 'whole' ? 'Your answer' : 'Whole number'}">` : ''}
            ${frac ? `<div class="frac-in">
              <input id="ans-n" type="text" inputmode="numeric" autocomplete="off" maxlength="4" aria-label="Top number (numerator)">
              <div class="frac-bar"></div>
              <input id="ans-d" type="text" inputmode="numeric" autocomplete="off" maxlength="4" aria-label="Bottom number (denominator)">
            </div>` : ''}
            ${it.unit ? `<span class="entry-unit">${esc(it.unit)}</span>` : ''}
          </div>
        </div>`;
    }

    // Warm Up: a 💡 Reminder that is open and reads itself (the MM2 Warm-Up pattern), with its own 🔊
    // the 💡 reminder: open and read by itself on the Warm Up and the Practice (Marcos 12/6: "add hints to practice", like his MM sites)
    const remind = ['W', 'P'].includes(levelOf(state.set)) && it.hint;
    const reminder = remind
      ? `<div class="reminder" data-read-box>${reminderHTML(it)}</div>`
      : '';

    $('#item').innerHTML = `
      ${state.fu ? `<div class="fu-banner" data-read-box>${sayBtn('Read this')}<span>${sayHTML(fuBannerText(state.set))}</span></div>` : ''}
      <div class="item-head"><span class="item-num${state.fu ? ' fu' : ''}">${state.fu ? '🎯' : state.idx + 1}</span>${sayBtn('Read the question', '#item .stem')}</div>
      <div class="stem" data-read-box>${stemHTML(it)}</div>
      ${reminder}
      ${answerArea}
      <div id="feedback" class="feedback" hidden></div>
      <button type="button" id="check-btn" class="btn" disabled>Check Answer</button>`;

    // read by itself (the 10/27 standard: a direction inside a step is read right away): on a follow-up its banner
    // ("Try one like it…"), then on the Warm Up the 💡 reminder, one line after the other
    const autoRead = [state.fu ? '#item .fu-banner' : null, remind ? '#item .reminder' : null, (it.type === 'entry' || it.type === 'equation') ? '#item .entry-label' : null].filter(Boolean);
    if (autoRead.length) {
      const shown = it;
      setTimeout(() => {
        const boxes = autoRead.map(sel => document.querySelector(sel)).filter(Boolean);
        if (boxes.length && state && currentItem() === shown && !locked) readLines(boxes.map(spokenOf), boxes[0]);
      }, 400);
    }

    if (it.type === 'mc') {
      document.querySelectorAll('.choice').forEach(el => {
        const pick = () => {
          if (locked) return;
          selected = Number(el.dataset.i);
          document.querySelectorAll('.choice').forEach(c => {
            const on = c === el;
            c.classList.toggle('picked', on);
            c.setAttribute('aria-checked', String(on));
          });
          $('#check-btn').disabled = false;
        };
        el.addEventListener('click', pick);
        el.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); pick(); } });
      });
    } else if (it.type === 'multi') {
      document.querySelectorAll('.choice').forEach(el => {
        const pick = () => {
          if (locked) return;
          const i = Number(el.dataset.i);
          if (multiPicks.has(i)) multiPicks.delete(i); else multiPicks.add(i);
          el.classList.toggle('picked', multiPicks.has(i));
          el.setAttribute('aria-checked', String(multiPicks.has(i)));
          $('#check-btn').disabled = !multiPicks.size;
        };
        el.addEventListener('click', pick);
        el.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); pick(); } });
      });
    } else if (it.type === 'equation') {
      const boxes = (it.eqp == null ? [0, 1] : [0, 1, 2]).flatMap(k => [`#eq${k}-w`, `#eq${k}-n`, `#eq${k}-d`]).map(id => $(id));
      const update = () => {
        boxes.forEach(inp => { inp.value = inp.value.replace(/\D/g, ''); });
        $('#check-btn').disabled = typedEquation() === null;
      };
      boxes.forEach(inp => inp.addEventListener('input', update));
      boxes.forEach((inp, k) => inp.addEventListener('keydown', e => {
        if (e.key === '/' && /-n$/.test(inp.id) && inp.value) { e.preventDefault(); boxes[k + 1].focus(); return; }
        if (e.key === 'Enter' && !$('#check-btn').disabled) { e.preventDefault(); checkAnswer(); return; }
        if (e.key === 'Enter' && boxes[k + 1]) { e.preventDefault(); boxes[k + 1].focus(); }
      }));
    } else if (it.type === 'table') {
      document.querySelectorAll('#item .tb-cell').forEach(b => b.addEventListener('click', () => {
        if (locked) return;
        const row = Number(b.dataset.row), col = Number(b.dataset.col);
        tablePicks[row] = col;
        document.querySelectorAll(`#item .tb-cell[data-row="${row}"]`).forEach(c => {
          const on = Number(c.dataset.col) === col;
          c.classList.toggle('picked', on);
          c.setAttribute('aria-pressed', String(on));
          c.textContent = on ? 'X' : '';
        });
        $('#check-btn').disabled = it.rows.some((r, i) => tablePicks[i] == null);
      }));
    } else {
      const w = $('#ans-w'), n = $('#ans-n'), d = $('#ans-d');
      const boxes = [w, n, d].filter(Boolean);
      const update = () => {
        boxes.forEach(inp => { inp.value = inp.value.replace(/\D/g, ''); });
        $('#check-btn').disabled = typedAnswer() === null;
      };
      boxes.forEach(inp => inp.addEventListener('input', update));
      boxes.forEach((inp, k) => inp.addEventListener('keydown', e => {
        const next = boxes[k + 1];
        if (e.key === 'Enter' && next && !(inp === d)) { e.preventDefault(); next.focus(); return; }
        if (e.key === '/' && inp === n && n.value) { e.preventDefault(); d.focus(); return; }
        if (e.key === 'Enter' && !$('#check-btn').disabled) checkAnswer();
      }));
    }
    $('#check-btn').addEventListener('click', () => (locked ? nextItem() : checkAnswer()));
    show('quiz');
    syncTeachBar();
  }

  /* What the student typed, as one number written the way they typed it ("50 6/7", "356/7", "20"), or null when it is
     not finished: a fraction needs a top and a bottom (not 0); a mixed number may leave out the whole or the fraction. */
  function typedAnswer(pre = '#ans') {
    const v = id => ($(id) ? $(id).value.trim() : '');
    const w = v(`${pre}-w`), n = v(`${pre}-n`), d = v(`${pre}-d`);
    if (n || d) {
      if (!n || !d || !(Number(d) > 0)) return null;
      return w ? `${Number(w)} ${Number(n)}/${Number(d)}` : `${Number(n)}/${Number(d)}`;
    }
    return w ? String(Number(w)) : null;
  }
  // the equation as typed, "9/2 × 3 = 27/2", or null until all three numbers are there
  function typedEquation() {
    const two = !$('#eq2-w');   // a Part A with only the two numbers
    const parts = (two ? [0, 1] : [0, 1, 2]).map(k => typedAnswer(`#eq${k}`));
    if (!parts.every(Boolean)) return null;
    return two ? `${parts[0]} × ${parts[1]}` : `${parts[0]} × ${parts[1]} = ${parts[2]}`;
  }
  function checkAnswer() {
    const it = currentItem();
    let ok, picked;
    if (it.type === 'mc') {
      if (selected == null) return;
      ok = selected === it.answer;
      picked = selected;
    } else if (it.type === 'multi') {
      if (!multiPicks.size) return;
      picked = [...multiPicks].sort((a, b) => a - b).join(',');
      ok = multiRight(it, picked);
    } else if (it.type === 'equation') {
      const t = typedEquation();
      if (!t || !eqParts(t)) return;
      ok = eqRight(it, t);
      picked = t;
    } else if (it.type === 'table') {
      if (it.rows.some((r, i) => tablePicks[i] == null)) return;
      picked = it.rows.map((r, i) => tablePicks[i]).join(',');
      ok = it.rows.every((r, i) => tablePicks[i] === r.a);
    } else {
      const t = typedAnswer();
      const v = t && parseNum(t);
      if (!v) return;
      ok = sameValue(v, parseNum(it.key));
      picked = t;
    }
    locked = true;
    if (state.fu) {   // a follow-up: kept with the attempt (it rides along with the next answer saved), never scored
      state.extra = { ...(state.extra || {}), [it.id]: { ok, picked } };
      showFeedback(it, ok, picked);
      return;
    }
    // a miss on Warm Up, Practice or Review: 2 more like it come next (Marcos 11/22, his standard for math sites)
    state.fuNext = !ok && followsOf(state.set, it.id).length ? it.id : null;
    state.results[it.id] = { ok, picked };
    state.idx += 1; // saved one ahead, so coming back never asks this item again
    state.updated = Date.now();
    if (preview) { showFeedback(it, ok, picked); return; }   // her preview: nothing kept here, nothing sent
    if (state.idx >= SETS[state.set].length && !(state.fuNext && HALF_BACK[levelOf(state.set)])) recordFinish(state);
    else {   // (on the Warm Up, a missed last question finishes after its 2 follow-ups: see showResults)
      savePlace(state);
      OliveraSheet.queue(attemptRecord(state, false));
      OliveraSheet.flush();
    }
    showFeedback(it, ok, picked);
  }

  function showFeedback(it, ok, picked) {
    if (it.type === 'mc') {
      document.querySelectorAll('.choice').forEach(c => {
        const i = Number(c.dataset.i);
        c.classList.add('locked');
        c.setAttribute('aria-disabled', 'true');
        if (i === it.answer) c.classList.add('is-right');
        else if (i === picked) c.classList.add('is-wrong');
      });
    } else if (it.type === 'multi') {
      const right = new Set(it.answer), picks = new Set(String(picked).split(',').map(Number));
      document.querySelectorAll('.choice').forEach(c => {
        const i = Number(c.dataset.i);
        c.classList.add('locked');
        c.setAttribute('aria-disabled', 'true');
        if (right.has(i)) c.classList.add('is-right');
        else if (picks.has(i)) c.classList.add('is-wrong');
      });
    } else if (it.type === 'equation') {
      document.querySelectorAll('#item .eq-row input').forEach(x => { x.disabled = true; });
    } else if (it.type === 'table') {
      document.querySelectorAll('#item .tb-cell').forEach(c => {
        const r = it.rows[Number(c.dataset.row)], col = Number(c.dataset.col);
        c.disabled = true;
        if (col === r.a) c.classList.add('is-right');
        else if (c.classList.contains('picked')) c.classList.add('is-wrong');
      });
    } else {
      ['#ans-w', '#ans-n', '#ans-d'].forEach(id => { if ($(id)) $(id).disabled = true; });
    }
    const fb = $('#feedback');
    fb.className = `feedback ${ok ? 'ok' : 'no'}`;
    fb.setAttribute('data-read-box', '');
    fb.innerHTML = feedbackHTML(it, ok, picked);
    fb.hidden = false;

    const last = state.idx >= SETS[state.set].length;
    const btn = $('#check-btn');
    btn.textContent = state.fuNext ? 'Try one like it →'
      : state.fu && state.fu.k === 0 ? 'Try one more like it →'
      : last ? 'See My Score' : 'Next Question →';
    btn.disabled = false;
    // Warm Up, Practice, Review and their "Try one like it": the feedback reads itself, right or wrong (his 10/28 rule:
    // "explanation should read itself"), and the Next button waits until the voice is done (next-waits.js holds .fb-next;
    // Marcos 11/25 "Yes, add it"). It is the same reading as the feedback's own 🔊, so Ava has every line. The Test as before.
    if (levelOf(state.set) !== 'T') {
      btn.classList.add('fb-next');
      const { text, marks } = spokenOf(fb);
      readAloud(text, fb, null, marks);
    }
    $('#progress-fill').style.width = `${(state.idx / SETS[state.set].length) * 100}%`;
    fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // after a miss: follow-up 1, follow-up 2, then the next scored question
  function nextItem() {
    if (state.fuNext) { state.fu = { of: state.fuNext, k: 0 }; state.fuNext = null; }
    else if (state.fu && state.fu.k === 0) state.fu = { ...state.fu, k: 1 };
    else state.fu = null;
    renderItem();
  }

  /* ------------------------------------------------------------ results */
  function gradeFor(pct) {
    if (pct >= 97) return { l: 'A+', c: 'g-a', m: 'Outstanding! Perfect mastery.' };
    if (pct >= 93) return { l: 'A', c: 'g-a', m: 'Excellent work!' };
    if (pct >= 90) return { l: 'A-', c: 'g-a', m: 'Great job! Very strong understanding.' };
    if (pct >= 87) return { l: 'B+', c: 'g-b', m: 'Very good effort!' };
    if (pct >= 83) return { l: 'B', c: 'g-b', m: 'Good job! You’re getting the hang of it.' };
    if (pct >= 80) return { l: 'B-', c: 'g-b', m: 'Solid work, keep it up!' };
    if (pct >= 70) return { l: 'C', c: 'g-c', m: 'Fair job. A little more review will help.' };
    if (pct >= 60) return { l: 'D', c: 'g-d', m: 'Almost there. Try again!' };
    return { l: 'F', c: 'g-d', m: 'Keep practicing. You can do this!' };
  }

  function pickedHTML(it, picked) {
    if (picked == null) return '—';
    if (it.type === 'table') return tablePickHTML(it, String(picked).split(',').map(Number));
    if (it.type === 'multi') return String(picked).split(',').map(i => `${LETTERS[Number(i)]}. ${linesHTML(it.choices[Number(i)].t)}`).join(' · ');
    if (it.type === 'equation') return mathHTML(eqShow(picked));
    return it.type === 'mc' ? linesHTML(it.choices[picked].t) : mathHTML(/\//.test(String(picked)) ? `{${picked}}` : String(picked));
  }

  // "See My Score": the set was already saved the moment its last question was checked
  function showResults() {
    const items = SETS[state.set];
    if (!preview && !state.recorded) recordFinish(state);   // a Warm Up whose last question's follow-ups came first
    const pts = items.filter(it => state.results[it.id] && state.results[it.id].ok).length + pointsBack(state);
    const pct = Math.round((pts / items.length) * 100);
    const g = gradeFor(pct);

    $('#r-name').textContent = `${state.name} · ${setLabel(state.set)}`;
    $('#r-pts').textContent = `${showPts(pts)}/${items.length}`;
    $('#r-pct').textContent = `${pct}%`;
    const gr = $('#r-grade');
    gr.textContent = g.l;
    gr.className = `stat ${g.c}`;
    $('#r-msg').textContent = g.m;
    $('#reward').hidden = pct < 80;
    $('#reward-msg').textContent = pct >= 90 ? 'Excellent Mastery!' : 'Solid Achievement!';

    // skill by skill
    const bySkill = {};
    items.forEach((it, i) => {
      const s = bySkill[it.skill] || (bySkill[it.skill] = { right: 0, total: 0, missed: [] });
      s.total += 1;
      if ((state.results[it.id] || {}).ok) s.right += 1;
      else {
        s.missed.push({ it, n: i + 1 });
        if (HALF_BACK[levelOf(state.set)]) s.right += [1, 2].filter(k => ((state.extra || {})[`${it.id}f${k}`] || {}).ok).length * 0.5;
      }
    });
    $('#skill-table').innerHTML = Object.keys(bySkill).map(k => {
      const s = bySkill[k];
      const cls = s.right === s.total ? 'all' : (s.right === 0 ? 'none' : 'some');
      return `<tr class="${cls}"><td>${esc(SKILL_NAMES[k])}</td><td>${showPts(s.right)} of ${s.total}</td></tr>`;
    }).join('');

    const missed = Object.keys(bySkill).filter(k => bySkill[k].missed.length);
    $('#missed').innerHTML = missed.length ? `<h3 class="missed-title">Questions to look at again</h3>` + missed.map(k =>
      `<div class="miss-group"><h4>${esc(SKILL_NAMES[k])}</h4>${bySkill[k].missed.map(({ it, n }) => `
        <div class="miss">
          <div class="miss-q"><b>Question ${n}:</b> ${mathHTML(itemSummary(it))}</div>
          <div class="miss-row"><span class="miss-label you">You answered</span><span>${pickedHTML(it, (state.results[it.id] || {}).picked)}</span></div>
          <div class="miss-row"><span class="miss-label key">Answer</span><span>${it.type === 'mc' ? linesHTML(keyText(it)) : mathHTML(keyText(it))}</span></div>
        </div>`).join('')}</div>`).join('')
      : `<p class="all-right">You got every question right! 🎉</p>`;

    $('#progress-fill').style.width = '100%';
    show('results');
    $('#home-btn').textContent = preview ? '← Class Scores' : '📋 Back to My Menu';
    if (preview) $('#r-sent').hidden = true;
    else sendToTeacher(state.saveId);
    if (pct >= 80 && window.confetti) {
      window.confetti(pct >= 90 ? { particleCount: 150, spread: 70, origin: { y: 0.6 } } : { particleCount: 50, spread: 45, origin: { y: 0.7 }, scalar: 0.8 });
    }
    state = null;
  }

  function sendToTeacher(saveId) {
    const note = $('#r-sent');
    note.hidden = !OliveraSheet.connected;
    if (note.hidden) return;
    note.dataset.saveId = saveId;
    note.className = 'sent-note';
    note.textContent = 'Sending your score to Mrs. Olivera…';
    // A pass already under way (say, from page load) picks this save up too
    OliveraSheet.flush()
      .then(() => {
        if (note.dataset.saveId !== saveId) return;
        const sent = !OliveraSheet.isPending(saveId);
        note.className = `sent-note ${sent ? 'sent-ok' : 'sent-wait'}`;
        note.textContent = sent ? '✅ Mrs. Olivera has your score.'
          : 'Your score is saved on this computer. It will go to Mrs. Olivera the next time this page opens.';
      });
  }

  /* ------------------------------------------------------------ teacher: class scores */
  let teacherPin = null;
  let classList = [];
  let heatSet = 'W';
  let heatDone = [];    // the students on the heat map now (the take shown), with what they picked, for the box
  let heatStats = [];   // the heat map's numbers per question, for the box

  const rowTime = r => Date.parse(r.updatedAt || r.finishedAt || r.savedAt) || 0;

  // One entry per student (names matched without case or extra spaces). Per level: every
  // finished take (first, latest, best), "now" = a take still in progress (unless they
  // finished it later), and how many times she let them start over.
  function groupStudents(rows) {
    const students = {};
    rows.forEach(r => {
      const key = normName(r.name);
      if (!key || !SETS[r.set]) return;
      const st = students[key] || (students[key] = { name: '', sets: {} });
      // rows come oldest first, so the newest spelling wins; "maya" shows as "Maya"
      st.name = String(r.name).trim().replace(/\s+/g, ' ').replace(/(^|\s)(\S)/g, (m, sp, c) => sp + c.toUpperCase());
      const lvl = levelOf(r.set);
      const cell = st.sets[lvl] || (st.sets[lvl] = { takes: [], first: null, best: null, latest: null, now: null });
      if (r.status === 'In progress') {
        if (!cell.now || rowTime(r) > rowTime(cell.now)) cell.now = r;
        return;
      }
      if (r.status === 'Restarted') { cell.restarts = (cell.restarts || 0) + 1; return; } // started over, with her PIN
      if (r.status !== 'Finished') return;
      cell.takes.push(r);
      if (!cell.best || r.pct > cell.best.pct) cell.best = r;
      if (!cell.first || rowTime(r) < rowTime(cell.first)) cell.first = r;
      if (!cell.latest || rowTime(r) >= rowTime(cell.latest)) cell.latest = r;
    });
    Object.keys(students).forEach(k => {
      const st = students[k];
      Object.keys(st.sets).forEach(s => {
        const c = st.sets[s];
        if (c.now && c.latest && rowTime(c.latest) >= rowTime(c.now)) c.now = null;
        if (!c.latest && !c.now) delete st.sets[s];
      });
      if (!Object.keys(st.sets).length) delete students[k];
    });
    return Object.values(students).sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
  }

  function ago(iso) {
    const mins = Math.round((Date.now() - (Date.parse(iso) || 0)) / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins} min ago`;
    if (mins < 24 * 60) return `${Math.round(mins / 60)} hr ago`;
    return new Date(iso).toLocaleDateString();
  }

  /* 🔎 A STUDENT'S SCORE (Marcos 11/25: "in the spirit of everything being clickable… their individual scores"): a score
     is a button; it opens a box right under that student's row: each take of that set, 1st take first (its %, right out
     of how many, when, how long) with a ✓ / ✗ box per question (tap one: the question, the pick, the right answer), and a
     set being worked on now with its boxes so far. One box at a time; tap the score again (or ✕) to close it. The
     20-second update keeps it open (found by the student's name and the set, not by place). */
  let scOpen = null;   // { key: the student's normName, set: the set's level, take: a take's index or null, q: a question or null }
  function scCellHTML(st, s, inner) {
    const c = st.sets[s];
    if (!c || (!c.takes.length && !c.now)) return `<td>${inner}</td>`;
    return `<td><button type="button" class="t-cell" data-sc="${esc(normName(st.name))}" data-scset="${s}" aria-expanded="false" title="${esc(st.name)} · ${esc(SET_NAMES[s])}: tap to see each take">${inner}</button></td>`;
  }
  const scTries = c => [...c.takes].sort((a, b) => rowTime(a) - rowTime(b)).concat(c.now ? [c.now] : []);
  const scMissed = r => new Set(String(r.missed || '').split(',').map(x => x.trim()).filter(Boolean).map(slotOf));
  const scWhen = r => { const t = Date.parse(r.finishedAt || r.updatedAt || r.savedAt); return isNaN(t) ? '' : new Date(t).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); };
  // ✓ / ✗ / not yet for question i of one take: its saved answer; a finished take saved before answers were kept: its misses
  function scMark(r, it, i) {
    const x = answersOf(r)[it.id];
    if (Array.isArray(x)) return x[0] ? 'ok' : 'miss';
    if (r.status === 'Finished') return scMissed(r).has(i + 1) ? 'miss' : 'ok';
    return 'wait';
  }
  function scBoxHTML(st, s) {
    const c = st.sets[s];
    const takes = scTries(c).map((r, k) => {
      const now = r === c.now, its = SETS[r.set] || [], when = scWhen(r);
      const line = now
        ? `<b>▶ Working on it now</b> · ${esc(setLabel(r.set))} · ${r.answered} of ${r.tot || its.length} done · ${soFarHTML(r)}`
        : `<b>${k === 0 ? '1st take' : `Take ${k + 1}`}</b> · ${esc(takeNo(r.set) === k + 1 ? SET_NAMES[levelOf(r.set)] : setLabel(r.set))} · <span class="${gradeFor(r.pct).c}">${r.pct}%</span> · ${showPts(r.pts)} of ${r.tot || its.length} right${when ? ` · ${esc(when)}` : ''} · ${takeTime(r)}`;
      const strip = its.map((it, i) => {
        const m = scMark(r, it, i);
        return `<button type="button" class="ts-q sc-qb ts-${m}" data-sctake="${k}" data-q="${i}" aria-expanded="false" title="Question ${i + 1}: ${m === 'ok' ? 'right' : m === 'miss' ? 'wrong' : 'not answered yet'}"><i>${i + 1}</i>${m === 'ok' ? '✓' : m === 'miss' ? '✗' : ''}</button>`;
      }).join('');
      return `<div class="sc-take${now ? ' sc-now' : ''}"><p class="sc-line">${line}</p>
        <span class="t-strip" role="group" aria-label="${esc(st.name)}: each question. Tap one to see it.">${strip}</span>
        <div class="t-qbox sc-q" data-sc-q="${k}" hidden></div></div>`;
    }).join('');
    return `<div class="t-qbox-head"><b>${esc(st.name)}</b><span class="kq-skill">${esc(SET_NAMES[s])}</span>
        <button type="button" class="t-qbox-x" data-scclose aria-label="Close ${esc(st.name)}'s ${esc(SET_NAMES[s])}">✕</button></div>${takes}`;
  }
  // the box for question i of one take: the pick and the right answer (the heat map's box), or "has not answered it yet"
  function scQHTML(name, r, i) {
    const it = SETS[r.set][i], answers = answersOf(r), m = scMark(r, it, i);
    const who = m === 'wait'
      ? `<div class="t-student wait"><p><b>${esc(name)}</b> · ${esc(setLabel(r.set))} · has not answered it yet.</p></div>`
      : studentHTML(i, { name, r, answers, missed: m === 'miss' ? new Set([i + 1]) : new Set() });
    return `<div class="t-qbox-head"><b>Question ${i + 1}</b><span class="kq-skill">${esc(SKILL_NAMES[it.skill])}</span>
        <button type="button" class="t-qbox-x" data-scqclose aria-label="Close question ${i + 1}">✕</button></div>
      ${who}<div class="t-qbox-stem t-qbox-q">${stemHTML(it)}</div>${Array.isArray(answers[it.id]) ? '' : `<div class="t-qbox-a"><b>Right answer:</b> ${rightHTML(it)}</div>`}`;
  }
  function drawSc() {
    const st = scOpen ? classList.find(x => normName(x.name) === scOpen.key) : null;
    const c = st ? st.sets[scOpen.set] : null;
    if (!c || (!c.takes.length && !c.now)) scOpen = null;
    const tries = scOpen ? scTries(c) : [];
    if (scOpen && scOpen.take != null && !(tries[scOpen.take] && (SETS[tries[scOpen.take].set] || [])[scOpen.q])) scOpen = { ...scOpen, take: null, q: null };
    // the box is a row of its own right under the student's row, there only while it is open (the table keeps one row per student)
    document.querySelectorAll('#t-body .t-sc-row').forEach(row => row.remove());
    const under = scOpen ? [...document.querySelectorAll('#t-body .t-cell')].find(b => b.dataset.sc === scOpen.key) : null;
    const tr = under ? under.closest('tr') : null;
    if (tr) {
      const row = document.createElement('tr');
      row.className = 't-sc-row';
      row.dataset.scRow = scOpen.key;
      row.innerHTML = `<td colspan="${tr.children.length}"><div class="t-qbox t-scbox" role="region" aria-live="polite">${scBoxHTML(st, scOpen.set)}</div></td>`;
      tr.after(row);
    }
    document.querySelectorAll('#t-body .t-cell').forEach(b => {
      const on = Boolean(scOpen) && b.dataset.sc === scOpen.key && b.dataset.scset === scOpen.set;
      b.classList.toggle('on', on);
      b.setAttribute('aria-expanded', String(on));
    });
    if (!scOpen || scOpen.take == null) return;
    const box = document.querySelector(`#t-body .sc-q[data-sc-q="${scOpen.take}"]`);
    if (box) { box.innerHTML = scQHTML(st.name, tries[scOpen.take], scOpen.q); box.hidden = false; }
    document.querySelectorAll('#t-body .sc-qb').forEach(b => {
      const on = b.dataset.sctake === String(scOpen.take) && b.dataset.q === String(scOpen.q);
      b.classList.toggle('on', on);
      b.setAttribute('aria-expanded', String(on));
    });
  }
  function toggleSc(key, set) {
    scOpen = scOpen && scOpen.key === key && scOpen.set === set ? null : { key, set, take: null, q: null };
    drawSc();
  }
  function toggleScQ(take, q) {
    if (!scOpen) return;
    const same = scOpen.take === take && scOpen.q === q;
    scOpen = { ...scOpen, take: same ? null : take, q: same ? null : q };
    drawSc();
  }

  function classHTML(rows, list) {
    const sets = Object.keys(SET_NAMES);
    const finished = rows.filter(r => SETS[r.set] && r.status === 'Finished');
    const working = list.flatMap(st => sets.filter(s => st.sets[s] && st.sets[s].now).map(s => ({ name: st.name, set: s, r: st.sets[s].now })))
      .sort((a, b) => liveShare(a.r) - liveShare(b.r) || rowTime(b.r) - rowTime(a.r));   // 📍 the lowest share right first (11/21)
    workingList = working;
    // a save that waited offline arrives late, so take the newest finish time, not the last row
    const times = finished.map(r => Date.parse(r.finishedAt || r.savedAt)).filter(n => !isNaN(n));
    const last = new Date(Math.max(...times));
    const lastText = times.length ? ` · last finished ${last.toLocaleDateString()} at ${last.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : '';

    // one take: its score; two or more: 1st take → latest take, so growth shows
    const pctHTML = r => `<span class="${gradeFor(r.pct).c}">${r.pct}%</span>`;
    const cellHTML = c => {
      if (!c) return '<span class="t-none">—</span>';
      const n = c.takes.length;
      const done = !n ? ''
        : n === 1 ? `<b>${pctHTML(c.first)}</b><span>1 take</span>`
        : `<b>${pctHTML(c.first)} → ${pctHTML(c.latest)}</b><span>${n} takes · best ${c.best.pct}%</span>`;
      const now = c.now ? `<span class="t-now">▶ ${c.now.answered} of ${c.now.tot || QN(c.now.set)} done${takeNo(c.now.set) > 1 ? (levelOf(c.now.set) === 'T' ? ' (retake)' : ' (take 2)') : ''}</span>` : '';
      const again = c.restarts ? `<span class="t-restart">↺ ${c.restarts} ${c.restarts === 1 ? 'restart' : 'restarts'}</span>` : '';
      return done + now + again;
    };
    const table = `<div class="t-wrap"><table class="t-table"><thead><tr><th>Student</th>${sets.map(s => `<th>${SET_NAMES[s]}</th>`).join('')}</tr></thead>
      <tbody>${list.map(st => `<tr><td>${esc(st.name)}</td>${sets.map(s => scCellHTML(st, s, cellHTML(st.sets[s]))).join('')}</tr>`).join('')}</tbody></table></div>`;

    const workingHTML = working.length ? `<h3 class="t-sub">In progress <span>(saved after every answer · lowest share right first · updates by itself every ${AUTO_MS / 1000} seconds)</span></h3>
      <p class="t-hint">🔎 Tap a numbered box to see that question: what the student picked and the right answer.</p>
      <ul class="t-working">${working.map(w => `<li><b>${esc(w.name)}</b> · ${setLabel(w.r.set)} · ${w.r.answered} of ${w.r.tot || QN(w.r.set)} done · ${soFarHTML(w.r)}
        <span class="t-ago">${ago(w.r.updatedAt)}</span>${lessonLineHTML(w.r)}${liveStrip(w)}${liveMissed(w.r)}</li>`).join('')}</ul>` : '';

    return `<p class="t-sum">${list.length} ${list.length === 1 ? 'student' : 'students'} · ${finished.length} finished ${finished.length === 1 ? 'set' : 'sets'} · ${working.length} in progress${lastText}</p>
      ${workingHTML}
      <h3 class="t-sub">Scores <span>(1st take → latest take · ▶ = working on it now)</span></h3>
      ${table}
      <h3 class="t-sub">Question heat map</h3>
      <div class="t-modes" role="group" aria-label="Which take">
        <button type="button" class="key-tab" data-mode="first">1st take</button>
        <button type="button" class="key-tab" data-mode="latest">Latest take</button>
      </div>
      <div class="key-tabs t-tabs">${sets.map(s => `<button type="button" class="key-tab" data-heat="${s}">${SET_NAMES[s]}</button>`).join('')}</div>
      <div id="t-heat"></div>
      <div id="t-skillmap"></div>`;
  }

  const heatClass = pct => (pct >= 80 ? 'h-hi' : pct >= 60 ? 'h-mid' : pct >= 40 ? 'h-low' : 'h-bad');

  // One row per student, one column per question. Take 2 asks the same kind of question in each
  // spot with new numbers, so a column is one skill whichever take a student had.
  let heatMode = 'latest';
  // the rows' order (Marcos 11/25: "the scores on the right should be sortable"): 'name' A–Z, or by score. Tap Score:
  // highest first, tap again: lowest first; tap Student: back to A–Z. Kept through the 20-second updates and the set tabs.
  let heatSort = 'name';
  const SORTS = { 'score-down': (a, b) => b.pct - a.pct, 'score-up': (a, b) => a.pct - b.pct };
  const slotOf = id => Number(String(id).slice(-2));
  const modeText = () => (heatMode === 'first' ? '1st take' : 'latest take');

  // Start to finish on the clock (11/18): "under 1 min", "N min", "H hr M min"; "—" when a time is missing, unreadable or the finish is before the start
  function takeTime(r) {
    const ms = Date.parse(r.finishedAt) - Date.parse(r.startedAt);
    if (!(ms >= 0)) return '—';
    const mins = Math.floor(ms / 60000);
    if (mins < 1) return 'under 1 min';
    if (mins < 60) return `${mins} min`;
    return `${Math.floor(mins / 60)} hr ${mins % 60} min`;
  }

  function heatHTML(level) {
    const base = SETS[level];  // take 1: the example question shown for each spot
    const done = classList.filter(st => st.sets[level] && st.sets[level].takes.length).map(st => {
      const r = heatMode === 'first' ? st.sets[level].first : st.sets[level].latest;
      return { name: st.name, key: normName(st.name), r, pct: r.pct, answers: answersOf(r),
        missed: new Set(String(r.missed).split(',').map(x => x.trim()).filter(Boolean).map(slotOf)) };
    });
    if (SORTS[heatSort]) done.sort(SORTS[heatSort]);   // a new list (classList stays A–Z); equal scores stay A–Z
    heatDone = done;
    heatStats = [];
    if (!done.length) return `<p class="t-msg">No one has finished ${SET_NAMES[level]} yet.</p>`;

    const stats = base.map((it, i) => {
      const right = done.filter(d => !d.missed.has(i + 1)).length;
      return { it, i, right, pct: Math.round((right / done.length) * 100) };
    });
    heatStats = stats;
    // every question number and every ✓ / ✗ is a button: it opens the box under the map (11/18)
    const heads = base.map((it, i) => `<th scope="col"><button type="button" class="h-qbtn" data-q="${i}" aria-expanded="false" aria-controls="t-qbox" title="${esc(SKILL_NAMES[it.skill])} · tap to see what everyone picked">${i + 1}</button></th>`).join('');
    const cell = (d, si, i) => {
      const miss = d.missed.has(i + 1);
      const what = `${esc(d.name)} · question ${i + 1}: ${miss ? 'missed' : 'right'}`;
      return `<td class="${miss ? 'h-miss' : 'h-ok'}"><button type="button" class="h-cell" data-s="${si}" data-q="${i}" aria-expanded="false" aria-controls="t-qbox" aria-label="${what}. Show the answer picked." title="${what} · tap to see the answer picked">${miss ? '✗' : '✓'}</button></td>`;
    };
    const body = done.map((d, si) => `<tr><th scope="row">${esc(d.name)}${takeNo(d.r.set) > 1 ? ` <span class="t-take">${levelOf(d.r.set) === 'T' ? 'retake' : 'take 2'}</span>` : ''}</th>${base.map((it, i) => cell(d, si, i)).join('')}<td class="h-score ${gradeFor(d.pct).c}">${d.pct}%</td><td class="h-time">${takeTime(d.r)}</td></tr>`).join('');
    // the bottom row's % opens the same box as the question number at the top (Marcos 11/25)
    const foot = `<tr><th scope="row">% right</th>${stats.map(s => `<td class="${heatClass(s.pct)}"><button type="button" class="h-pbtn" data-q="${s.i}" aria-expanded="false" aria-controls="t-qbox" aria-label="Question ${s.i + 1}: ${s.pct}% right. Show what everyone picked." title="Question ${s.i + 1} · ${s.right} of ${done.length} right · tap to see what everyone picked">${s.pct}</button></td>`).join('')}<td></td><td></td></tr>`;
    // Student and Score are buttons that set the rows' order; aria-sort says which order is on
    const sortHead = (key, label, on) => `<th scope="col" class="h-sorth"${on ? ` aria-sort="${on}"` : ''}><button type="button" class="h-sort${on ? ' on' : ''}" data-sort="${key}" title="${key === 'name' ? 'Sort by name, A to Z' : 'Sort by score (tap again to flip)'}">${label}<span class="h-arrow" aria-hidden="true">${on === 'descending' ? ' ▼' : on === 'ascending' ? ' ▲' : key === 'name' ? '' : ' ↕'}</span></button></th>`;
    const scoreOn = heatSort === 'score-down' ? 'descending' : heatSort === 'score-up' ? 'ascending' : null;

    // Most right first for the top 3, fewest right first for the bottom 3; ties go to the earlier question
    const top = stats.slice().sort((a, b) => b.right - a.right || a.i - b.i).slice(0, 3);
    const bottom = stats.slice().sort((a, b) => a.right - b.right || a.i - b.i).slice(0, 3);
    const rankHTML = list => `<ol class="t-rank">${list.map(s => `<li><button type="button" class="t-rank-btn" data-q="${s.i}" aria-expanded="false" aria-controls="t-qbox" title="Question ${s.i + 1} · tap to see what everyone picked"><span class="t-rank-head"><b>Question ${s.i + 1}</b>
      <span class="t-pill ${heatClass(s.pct)}">${s.right} of ${done.length} right · ${s.pct}%</span></span>
      <span class="t-q"><i>${esc(SKILL_NAMES[s.it.skill])}:</i> ${mathHTML(itemSummary(s.it))}</span></button></li>`).join('')}</ol>`;
    const twoTakes = TAKES[level].length > 1;

    return `<p class="t-legend">Showing each student's <b>${modeText()}</b> · <span class="h-ok">✓</span> right · <span class="h-miss">✗</span> missed · bottom row = % of the ${done.length} ${done.length === 1 ? 'student' : 'students'} who got that question right · <b>tap a question number or its %</b> to see what everyone picked · <b>tap a ✓ or ✗</b> to see that student's answer · <b>tap Score</b> to sort by score (again to flip; tap Student for A–Z)</p>
      <div class="t-wrap"><table class="t-heat"><thead><tr>${sortHead('name', 'Student', heatSort === 'name' ? 'ascending' : null)}${heads}${sortHead('score', 'Score', scoreOn)}<th scope="col">Time</th></tr></thead>
      <tbody>${body}</tbody><tfoot>${foot}</tfoot></table></div>
      <p class="t-note t-time-note">Time = start to finish on the clock, so a break or a stop in the middle counts too.</p>
      <div id="t-qbox" class="t-qbox" role="region" aria-live="polite" hidden></div>
      <div class="t-rank-grid">
        <div class="t-rank-box"><h4>⭐ Top 3 questions <span>most students right</span></h4>${rankHTML(top)}</div>
        <div class="t-rank-box"><h4>🔁 Bottom 3 questions <span>reteach these first</span></h4>${rankHTML(bottom)}</div>
      </div>
      ${twoTakes ? `<p class="t-note">${level === 'T' ? 'The retake' : 'Take 2'} asks the same kind of question in each spot with new numbers. The example questions shown are from ${level === 'T' ? 'the Test' : 'take 1'}.</p>` : ''}`;
  }

  /* ------------------------------------------------------------ teacher: what each student picked (11/18)
     Her rows keep every pick: answers = { id: [ok, picked] } (attemptRecord). A question number opens a box with what
     everyone picked on the take shown (one group per take: take 2 has its own numbers and choices); a ✓ / ✗ adds that
     student's answer and the note they saw for it. Anything a student's computer sent is checked before it is used. */
  const L = i => LETTERS[i];
  const answersOf = r => {
    try { const a = JSON.parse(r.answers || '{}'); return a && typeof a === 'object' && !Array.isArray(a) ? a : {}; } catch (e) { return {}; }
  };
  // a typed answer written one way ("50 6/7", "356/7", "20"); null when it is not a number a student could type
  function typedKey(picked) {
    if (typeof picked !== 'string' && typeof picked !== 'number') return null;
    const t = String(picked).trim().replace(/\s+/g, ' ');
    if (!parseNum(t)) return null;
    const m = t.match(/^(?:(\d+) )?(\d+)(?:\/(\d+))?$/);
    return m[3] == null ? String(Number(m[2])) : `${m[1] ? `${Number(m[1])} ` : ''}${Number(m[2])}/${Number(m[3])}`;
  }
  // the table's picks, one column number per row ("1,0,2"); null when they don't fit the table
  function tableKey(it, picked) {
    const t = String(picked);
    if (!/^[0-2](,[0-2])*$/.test(t) || t.split(',').length !== it.rows.length) return null;
    return t;
  }
  // one student's pick on one question: a choice number, or a typed fraction; null when nothing usable was saved
  function pickOf(it, d) {
    const a = d.answers[it.id];
    if (!Array.isArray(a)) return null;
    if (it.type === 'mc') return Number.isInteger(a[1]) && it.choices[a[1]] ? a[1] : null;
    if (it.type === 'table') return tableKey(it, a[1]);
    if (it.type === 'multi') {   // "0,4": choice numbers, smallest first, each a real choice
      const t = String(a[1]);
      if (!/^\d(,\d)*$/.test(t)) return null;
      const ns = t.split(',').map(Number);
      return ns.every((n, k) => it.choices[n] && (!k || n > ns[k - 1])) ? t : null;
    }
    if (it.type === 'equation') {   // "9/2 × 3 = 27/2": each number written one way
      const parts = String(a[1]).split(/\s*[×=]\s*/);
      if (parts.length !== (it.eqp == null ? 2 : 3)) return null;
      const keys = parts.map(typedKey);
      if (!keys.every(Boolean)) return null;
      return keys.length === 2 ? `${keys[0]} × ${keys[1]}` : `${keys[0]} × ${keys[1]} = ${keys[2]}`;
    }
    return typedKey(a[1]);
  }
  const typedRight = (it, p) => (it.type === 'multi' ? multiRight(it, p) : it.type === 'equation' ? eqRight(it, p) : it.type === 'table' ? p === it.rows.map(r => r.a).join(',') : (() => { const f = parseNum(p); return Boolean(f) && sameValue(f, parseNum(it.key)); })());
  const numShow = p => (/\//.test(p) ? `{${p}}` : p);
  const pickHTML = (it, p) => (it.type === 'mc' ? `${L(p)}. ${linesHTML(it.choices[p].t)}`
    : it.type === 'multi' ? String(p).split(',').map(i => `${L(Number(i))}. ${linesHTML(it.choices[Number(i)].t)}`).join(' <span class="tbp-sep">·</span> ')
    : it.type === 'equation' ? mathHTML(eqShow(p))
    : it.type === 'table' ? tablePickHTML(it, String(p).split(',').map(Number)) : mathHTML(numShow(p)));
  const rightHTML = it => (it.type === 'mc' ? `${L(it.answer)}. ${linesHTML(it.choices[it.answer].t)}`
    : it.type === 'multi' ? it.answer.map(i => `${L(i)}. ${linesHTML(it.choices[i].t)}`).join(' <span class="tbp-sep">·</span> ')
    : it.type === 'equation' ? `${mathHTML(it.key)} <span class="key-note">(or the same numbers in either order, or equal numbers)</span>`
    : it.type === 'table' ? tablePickHTML(it, it.rows.map(r => r.a))
    : `${mathHTML(keyShow(it))}${it.form === 'whole' ? '' : ' <span class="key-note">(or any equal number)</span>'}`);

  // How many picked each answer, and who: every choice of a choice question; each different typed answer of a type-in.
  // The wrong answer picked most is marked only when 2 or more students picked it (every one on a tie).
  function pickCounts(it, people) {
    const saved = people.map(d => ({ name: d.name, p: pickOf(it, d) })).filter(x => x.p != null);
    const base = it.type === 'mc'
      ? it.choices.map((c, i) => ({ p: i, right: i === it.answer }))
      : [...new Set(saved.map(x => x.p))].map(p => ({ p, right: typedRight(it, p) }));
    const counted = base.map(r => {
      const who = saved.filter(x => x.p === r.p).map(x => x.name);
      return { ...r, who, n: who.length };
    });
    const rows = it.type === 'mc' ? counted
      : counted.slice().sort((a, b) => b.n - a.n || Number(b.right) - Number(a.right) || String(a.p).localeCompare(String(b.p), undefined, { numeric: true }));
    const most = Math.max(0, ...rows.filter(r => !r.right).map(r => r.n));
    return { saved: saved.length, unsaved: people.length - saved.length,
      rows: rows.map(r => ({ ...r, top: most >= 2 && !r.right && r.n === most })) };
  }

  // the takes on the map for this question, take 1 first, each with its students
  const takeGroups = level => TAKES[level].map(set => ({ set, people: heatDone.filter(d => d.r.set === set) })).filter(g => g.people.length);

  function groupHTML(level, i, g) {
    const it = SETS[g.set][i];
    const { saved, unsaved, rows } = pickCounts(it, g.people);
    const tops = rows.filter(r => r.top);
    const n = g.people.length;
    const title = `${setLabel(g.set)} · ${n} ${n === 1 ? 'student' : 'students'}`;
    const rowHTML = r => `<li class="pk-row${r.right ? ' pk-right' : ''}${r.top ? ' pk-top' : ''}">
        <div class="pk-label"><div class="pk-ans">${pickHTML(it, r.p)}</div>${r.right ? '<span class="pk-mark">✓ right</span>' : ''}${r.top ? `<em>${tops.length > 1 ? 'tied for most-picked wrong answer' : 'most-picked wrong answer'}</em>` : ''}${r.n ? `<span class="pk-who">${r.who.map(esc).join(', ')}</span>` : ''}</div>
        <span class="pk-bar" aria-hidden="true"><i style="width:${saved ? Math.round((r.n / saved) * 100) : 0}%"></i></span><b class="pk-n">${r.n}</b></li>`;
    return `<div class="pk-group" data-set="${g.set}">
        <p class="pk-title">${title}</p>
        <div class="t-qbox-q t-qbox-stem">${stemHTML(it)}</div>
        <div class="t-qbox-a"><b>Right answer:</b> ${rightHTML(it)}</div>
        ${rows.length ? `<ul class="pk-list">${rows.map(rowHTML).join('')}</ul>` : '<p class="t-msg pk-none">No answers saved for this question yet.</p>'}
        ${unsaved ? `<p class="pk-unsaved">${unsaved} ${unsaved === 1 ? 'student' : 'students'} with no answer saved</p>` : ''}
      </div>`;
  }

  // one student's answer: what they picked, right or wrong, the right answer, and what they saw after checking it
  function studentHTML(i, d) {
    const it = SETS[d.r.set][i];
    const right = !d.missed.has(i + 1);
    const p = pickOf(it, d);
    const head = `<b>${esc(d.name)}</b> · ${esc(setLabel(d.r.set))} · ${right ? '✓ right' : '✗ missed'}`;
    if (p == null) return `<div class="t-student"><p>${head} · no answer saved for this question.</p></div>`;
    const why = whyOf(it, right, p);
    const saw = right ? 'Correct!' : `Not quite. ${why ? explainHTML(why, false) : 'Then the right answer and how to solve it.'}`;
    return `<div class="t-student ${right ? 'ok' : 'no'}"><p>${head}</p>
      <div class="t-student-pick"><span class="t-tag">Picked:</span> ${pickHTML(it, p)}</div>
      <div class="t-student-key"><span class="t-tag">Right answer:</span> ${rightHTML(it)}</div>
      <div class="t-student-why"><b>What ${esc(d.name.split(' ')[0])} saw:</b> ${saw}</div></div>`;
  }

  // the box under the heat map for question i (0-based); si = a student's row when a ✓ / ✗ was tapped
  function qBoxHTML(i, si) {
    const s = heatStats[i];
    return `<div class="t-qbox-head"><b>Question ${i + 1}</b><span class="kq-skill">${esc(SKILL_NAMES[s.it.skill])}</span>
        <span class="t-pill ${heatClass(s.pct)}">${s.right} of ${heatDone.length} right · ${s.pct}%</span>
        <button type="button" class="t-qbox-x" data-qclose aria-label="Close question ${i + 1}">✕</button></div>
      ${si != null && heatDone[si] ? studentHTML(i, heatDone[si]) : ''}
      <div class="t-picks"><h5>What students picked <span>(${modeText()})</span></h5>${takeGroups(heatSet).map(g => groupHTML(heatSet, i, g)).join('')}</div>`;
  }

  // Open the box for question i (and student si), or close it when that one is already open
  function toggleQ(i, si) {
    const box = $('#t-qbox');
    if (!box || !heatStats[i]) return;
    const who = si == null ? '' : String(si);
    const same = !box.hidden && box.dataset.q === String(i) && (box.dataset.s || '') === who;
    document.querySelectorAll('#t-heat .h-qbtn, #t-heat .h-pbtn, #t-heat .t-rank-btn').forEach(b => {   // the number and its % open the same box
      const on = !same && !who && b.dataset.q === String(i);
      b.classList.toggle('on', on);
      b.setAttribute('aria-expanded', String(on));
    });
    document.querySelectorAll('#t-heat .h-cell').forEach(b => {
      const on = !same && Boolean(who) && b.dataset.q === String(i) && b.dataset.s === who;
      b.classList.toggle('on', on);
      b.setAttribute('aria-expanded', String(on));
    });
    if (same) { box.hidden = true; box.dataset.q = ''; box.dataset.s = ''; box.dataset.who = ''; return; }
    box.innerHTML = qBoxHTML(i, si);
    box.dataset.q = String(i);
    box.dataset.s = who;
    box.dataset.who = who ? heatDone[si].key : '';
    box.hidden = false;
  }
  // which box is open: the question and, for a ✓ / ✗, that student (by name, so a redraw finds them again)
  function openBox() {
    const box = $('#t-qbox');
    return box && !box.hidden ? { q: Number(box.dataset.q), who: box.dataset.who || '' } : null;
  }

  /* ------------------------------------------------------------ teacher: skill / standard heat map (11/18)
     Under the question heat map: one row per student (the take shown), one column per skill, then per standard;
     a cell = right out of that group's questions. The questions carry a skill, not a standard: the standards come
     from the real test's blueprint (5.NF.A.1 + 5.NF.A.2; the tenths and hundredths questions add unlike
     denominators, so 5.NF.1). Take 2 has the same skill in each spot. */
  // What each standard is (Marcos 11/18: "do the standards say what they are" → "Yes, add them"): a short name in its
  // column, and its official words (thecorestandards.org, read 11/18) under the map
  const STD_INFO = {
    '5.NF.4a': ['Interpret a fraction times a number', 'Interpret the product (a/b) × q as a parts of a partition of q into b equal parts; equivalently, as the result of a sequence of operations a × q ÷ b.'],
    '5.NF.4b': ['Area of a rectangle with fraction sides', 'Find the area of a rectangle with fractional side lengths by tiling it with unit squares of the appropriate unit fraction side lengths, and show that the area is the same as would be found by multiplying the side lengths. Multiply fractional side lengths to find areas of rectangles, and represent fraction products as rectangular areas.'],
    '5.NF.6': ['Real-world problems with fractions and mixed numbers', 'Solve real world problems involving multiplication of fractions and mixed numbers, e.g., by using visual fraction models or equations to represent the problem.'],
    '5.NF.5': ['Multiplication as scaling', 'Interpret multiplication as scaling (resizing), by comparing the size of a product to the size of one factor on the basis of the size of the other factor, without performing the indicated multiplication; and explaining why multiplying a given number by a fraction greater than 1 results in a product greater than the given number, and by a fraction less than 1 in a product smaller than the given number.']
  };
  // Module 9 (the district unit plan's priority standards): area → 5.NF.4b; the story problems with mixed numbers → 5.NF.6;
  // a whole number times a mixed number → 5.NF.4a (a × q ÷ b)
  const SKILL_STD = { area: '5.NF.4b', mixmix: '5.NF.6', fracmix: '5.NF.6', wholemix: '5.NF.4a' };
  function skillHTML(level) {
    const base = SETS[level];
    const where = test => base.map((it, i) => (test(it) ? i + 1 : 0)).filter(Boolean);
    const skills = [...new Set(base.map(it => it.skill))];
    const stds = [...new Set(skills.map(k => SKILL_STD[k]))].sort();
    const cols = [...skills.map(k => { const qs = where(it => it.skill === k); return { label: SKILL_NAMES[k], sub: `${SKILL_STD[k]} · Q${qs.join(', ')}`, qs }; }),
      ...stds.map(std => ({ label: std, name: (STD_INFO[std] || [])[0] || '', words: (STD_INFO[std] || [])[1] || '', sub: 'all its questions', qs: where(it => SKILL_STD[it.skill] === std), std: true }))];
    skCols = cols;
    // every box, every skill or standard name and every % is a button: it opens the box under this map (11/25)
    const cell = (d, si, c, ci) => {
      const { right, of, pct } = skScore(d, c.qs);
      const what = `${esc(d.name)} · ${esc(c.label)}: ${right} of ${of} right`;
      return `<td class="${heatClass(pct)}"><button type="button" class="sk-cell" data-c="${ci}" data-s="${si}" aria-expanded="false" aria-controls="t-skbox" aria-label="${what}. Show the answers." title="${what} · tap to see the answers">${right} of ${of}</button></td>`;   // "2 of 3", never 2/3 (Marcos 12/6: every fraction stacked; a count is words)
    };
    const body = heatDone.map((d, si) => `<tr><th scope="row">${esc(d.name)}${takeNo(d.r.set) > 1 ? ` <span class="t-take">${levelOf(d.r.set) === 'T' ? 'retake' : 'take 2'}</span>` : ''}</th>${cols.map((c, ci) => cell(d, si, c, ci)).join('')}</tr>`).join('');
    const foot = cols.map((c, ci) => {
      const { pct } = skGroup(c);
      return `<td class="${heatClass(pct)}"><button type="button" class="sk-pbtn" data-c="${ci}" aria-expanded="false" aria-controls="t-skbox" aria-label="${esc(c.label)}: ${pct}% right. Show its questions." title="${esc(c.label)} · tap to see its questions">${pct}</button></td>`;
    }).join('');
    const head = (c, ci) => `<th scope="col" class="${c.std ? 'sk-std' : ''}"${c.words ? ` title="${esc(c.words)}"` : ''}><button type="button" class="sk-head" data-c="${ci}" aria-expanded="false" aria-controls="t-skbox">${esc(c.label)}${c.name ? `<span class="sk-name">${esc(c.name)}</span>` : ''}<span class="sk-sub">${esc(c.sub)}</span></button></th>`;
    return `<h3 class="t-sub">Skill and standard heat map <span>(${SET_NAMES[level]} · each student's ${modeText()} · right out of that group's questions)</span></h3>
      <p class="t-legend"><b>tap a box</b> to see that student's answers in that skill or standard · <b>tap a skill, a standard or its %</b> to see its questions</p>
      <div class="t-wrap"><table class="t-heat t-skill"><thead><tr><th scope="col">Student</th>${cols.map(head).join('')}</tr></thead>
      <tbody>${body}</tbody><tfoot><tr><th scope="row">% right</th>${foot}</tr></tfoot></table></div>
      <div id="t-skbox" class="t-qbox t-skbox" role="region" aria-live="polite" hidden></div>
      <ul class="t-std-list">${stds.map(std => `<li><b>${esc(std)} · ${esc((STD_INFO[std] || [])[0] || '')}</b> <span class="t-std-words">${esc((STD_INFO[std] || [])[1] || '')}</span></li>`).join('')}</ul>
      <p class="t-note">The questions name a skill (with its lessons), not a standard. The standards' words are from the district's Grade 5 Module 9 unit plan (its priority standards).</p>`;
  }

  /* The skill / standard map's box (Marcos 11/25: "wouldn't it be helpful that all these be clickable?" → "Yes, build it").
     A student's box → that student's answer on each question of that skill or standard (the question, what they picked,
     the right answer, what they saw). A skill or standard name, or its % → its questions, each with its % right and its
     most-picked wrong answer; a question's number opens its box under the heat map (what everyone picked). One box at a
     time; tap the same thing again to close it. Kept through the 20-second updates, the sort and 1st take / latest take. */
  let skCols = [];      // the map's columns as drawn: { label, name, sub, qs: question numbers, std }
  let skOpen = null;    // the open box: { c: column, who: a student's key, or '' for the whole group }
  const skScore = (d, qs) => { const right = qs.filter(q => !d.missed.has(q)).length; return { right, of: qs.length, pct: Math.round((right / qs.length) * 100) }; };
  const skGroup = c => { const right = heatDone.reduce((n, d) => n + skScore(d, c.qs).right, 0), of = heatDone.length * c.qs.length; return { right, of, pct: Math.round((right / of) * 100) }; };

  function skBoxHTML(c, d) {
    const col = skCols[c];
    const title = `<span class="kq-skill">${esc(col.label)}${col.name ? ` · ${esc(col.name)}` : ''}</span>`;
    const x = '<button type="button" class="t-qbox-x" data-skclose aria-label="Close">✕</button>';
    if (d) {
      const s = skScore(d, col.qs);
      return `<div class="t-qbox-head"><b>${esc(d.name)}</b>${title}<span class="t-pill ${heatClass(s.pct)}">${s.right} of ${s.of} right · ${s.pct}%</span>${x}</div>
        ${col.qs.map(q => `<div class="sk-q"><h5>Question ${q}</h5><div class="t-qbox-q t-qbox-stem">${stemHTML(SETS[d.r.set][q - 1])}</div>${studentHTML(q - 1, d)}</div>`).join('')}`;
    }
    const g = skGroup(col);
    const groups = takeGroups(heatSet);
    // the wrong answer 2 or more students picked most, for each take shown (take 2 has its own numbers)
    const topWrong = q => groups.map(t => {
      const it = SETS[t.set][q - 1];
      const tops = pickCounts(it, t.people).rows.filter(r => r.top);
      return tops.length ? `${groups.length > 1 ? `${esc(setLabel(t.set))}: ` : ''}${tops.map(r => pickHTML(it, r.p)).join(' <i>or</i> ')} <span class="sk-n">(${tops[0].n} students${tops.length > 1 ? ' each' : ''})</span>` : '';
    }).filter(Boolean);
    const line = q => {
      const s = heatStats[q - 1];
      const tw = topWrong(q);
      return `<li class="sk-line"><button type="button" class="h-qbtn sk-openq" data-q="${q - 1}" aria-controls="t-qbox" title="Question ${q}: tap to see what everyone picked">${q}</button>
        <div class="sk-line-body"><span class="t-pill ${heatClass(s.pct)}">${s.right} of ${heatDone.length} right · ${s.pct}%</span>
        <span class="sk-sum">${mathHTML(itemSummary(s.it))}</span>
        <span class="sk-top">${tw.length ? `<b>Most-picked wrong answer:</b> ${tw.join(' · ')}` : 'No wrong answer was picked by 2 or more students.'}</span></div></li>`;
    };
    return `<div class="t-qbox-head"><b>${col.std ? 'Standard' : 'Skill'}</b>${title}<span class="t-pill ${heatClass(g.pct)}">${g.right} of ${g.of} answers right · ${g.pct}%</span>${x}</div>
      <p class="t-note sk-hint">Tap a question's number to see what everyone picked.</p>
      <ul class="sk-lines">${col.qs.map(line).join('')}</ul>`;
  }
  // draw the box for skOpen (or close it), and mark what is open
  function drawSk() {
    const box = $('#t-skbox');
    if (!box) return;
    const d = skOpen && skOpen.who ? heatDone.find(x => x.key === skOpen.who) : null;
    if (skOpen && (!skCols[skOpen.c] || (skOpen.who && !d))) skOpen = null;   // that column or student is not on the map now
    document.querySelectorAll('#t-skillmap .sk-cell, #t-skillmap .sk-head, #t-skillmap .sk-pbtn').forEach(b => {
      const cell = b.classList.contains('sk-cell');
      const on = Boolean(skOpen) && Number(b.dataset.c) === skOpen.c && (cell ? Boolean(d) && heatDone[Number(b.dataset.s)] === d : !skOpen.who);
      b.classList.toggle('on', on);
      b.setAttribute('aria-expanded', String(on));
    });
    box.innerHTML = skOpen ? skBoxHTML(skOpen.c, d) : '';
    box.hidden = !skOpen;
  }
  // a box (si = a student's row) or a name / % (si = null): open it, or close it when that one is open
  function toggleSk(c, si) {
    const who = si == null ? '' : heatDone[si].key;
    skOpen = skOpen && skOpen.c === c && skOpen.who === who ? null : { c, who };
    drawSk();
  }
  // a question's number in the skill box: open that question's box under the heat map (never close it) and go there
  function openQ(i) {
    const box = $('#t-qbox');
    if (!box || !heatStats[i]) return;
    if (box.hidden || box.dataset.q !== String(i) || box.dataset.s) toggleQ(i);
    box.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  // keepBox: the box to open again after drawing (undefined = the one open now, when the set stays the same)
  function showHeat(set, keepBox) {
    const keep = keepBox !== undefined ? keepBox : (set === heatSet ? openBox() : null);
    if (set !== heatSet) skOpen = null;   // another set: its skills are other columns
    heatSet = set;
    document.querySelectorAll('[data-heat]').forEach(t => t.classList.toggle('on', t.dataset.heat === set));
    document.querySelectorAll('[data-mode]').forEach(t => t.classList.toggle('on', t.dataset.mode === heatMode));
    $('#t-heat').innerHTML = heatHTML(set);
    $('#t-skillmap').innerHTML = heatDone.length ? skillHTML(set) : '';
    drawSk();
    if (!keep || !heatStats[keep.q]) return;
    const si = keep.who ? heatDone.findIndex(d => d.key === keep.who) : -1;
    if (!keep.who) toggleQ(keep.q);
    else if (si >= 0) toggleQ(keep.q, si);
  }

  /* ------------------------------------------------------------ teacher: Class Scores, updating by itself (11/18)
     While Class Scores shows and the tab is visible, her sheet is asked again every 20 seconds and the screen is
     drawn again with her open box, her set, her take and her scroll place kept. Any other screen stops it. */
  const AUTO_MS = 20000;
  let autoTimer = null;
  let loadSeq = 0;
  function autoRefresh() {
    clearTimeout(autoTimer);
    autoTimer = null;
    if (!teacherPin || document.body.dataset.screen !== 'teacher') return;
    autoTimer = setTimeout(async () => {
      autoTimer = null;
      if (!document.hidden) await loadClass(true);
      autoRefresh();   // only while Class Scores still shows (leaving it already cleared this timer)
    }, AUTO_MS);
  }
  function stampUpdated(problem) {
    const el = $('#t-updated');
    const time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' });
    el.hidden = false;
    el.classList.toggle('t-err', Boolean(problem));
    el.textContent = problem ? `${problem} at ${time}. Trying again in ${AUTO_MS / 1000} seconds.`
      : `Updated ${time} · updates by itself every ${AUTO_MS / 1000} seconds`;
  }

  // her sheet's rows, safe to draw: only this site's sets, the counts as numbers, the text as text (names are escaped where drawn)
  // her own class with no work yet (asked 11/25: "Until her 1st score"): sample students with the yellow bar, until her
  // students' first saved answer comes in on an update; then her real class, and the sample is gone. Made up the same way
  // each time from the questions themselves; nothing here comes from, or goes to, a real class.
  let tWaiting = false;
  function sampleRows() {
    const plan = [
      ['Ava Sample', 0.95, ['W', 'W2', 'P', 'R', 'T']],
      ['Ben Sample', 0.88, ['W', 'P', 'P2', 'R', 'T']],
      ['Cora Sample', 0.8, ['W', 'P', 'R', 'R2', 'T']],
      ['Dev Sample', 0.72, ['W', 'W2', 'P', 'R', 'T:7']],
      ['Eli Sample', 0.64, ['W', 'P', 'R']],
      ['Fay Sample', 0.56, ['W', 'P', 'R:4']],
      ['Gus Sample', 0.48, ['W', 'W2', 'P:6']],
      ['Hana Sample', 0.4, ['W', 'W2']],
      // a teacher let these take a set again (1st take → latest take)
      ['Dev Sample', 0.9, ['W']],
      ['Gus Sample', 0.25, ['W']],
      ['Fay Sample', 0.75, ['P']]
    ];
    const TOOK = [14, 22, 9, 31, 18, 0.5, 26, 12, 85, 7, 41];   // minutes each sample take took (85: stopped and came back)
    const harder = { W: 0, W2: 0.02, P: 0.04, P2: 0.05, R: 0.08, R2: 0.1, T: 0.16, U: 0.16 };
    const spot = [0, 0.1, 0.04, 0, 0.14, 0.12, 0.16, 0.06, 0.22, 0.04, 0, 0.2, 0.04, 0.18];   // one per question
    let seed = 20261125;
    const rnd = () => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return seed / 4294967296; };
    const oneOf = list => list[Math.floor(rnd() * list.length)];
    const rightPick = it => (it.type === 'mc' ? it.answer : it.type === 'table' ? it.rows.map(r => r.a).join(',')
      : it.type === 'multi' ? it.answer.join(',') : it.type === 'equation' ? `${it.eqf[0]} × ${it.eqf[1]}${it.eqp == null ? '' : ` = ${it.eqp}`}` : it.key);
    // a wrong answer, not always the same one (so "what students picked" has something to count): another choice; one row
    // of a table picked wrong; a typed answer that is one of the question's common mistakes (or one more on top)
    const wrongPick = it => {
      if (it.type === 'mc') return oneOf(it.choices.map((c, i) => i).filter(i => i !== it.answer));
      if (it.type === 'multi') return [it.answer[0], oneOf(it.choices.map((c, i) => i).filter(i => !it.answer.includes(i)))].sort((a, b) => a - b).join(',');
      if (it.type === 'equation' && it.eqp == null) {   // a Part A: a mixed number's whole part only, or a fraction's top only
        const off = x => (/^\d+ \d+\/\d+$/.test(x) ? x.split(' ')[0] : /^\d+\/\d+$/.test(x) ? x.split('/')[0] : String(Number(x) + 1));
        return `${off(it.eqf[0])} × ${it.eqf[1]}`;
      }
      if (it.type === 'equation') return `${it.eqf[0]} × ${it.eqf[1]} = ${(it.traps || []).length ? oneOf(it.traps.map(t => t.v)) : `${parseNum(it.eqp)[0] + 1}/${parseNum(it.eqp)[1]}`}`;
      if (it.type === 'table') { const bad = Math.floor(rnd() * it.rows.length); return it.rows.map((r, k) => (k === bad ? (r.a + 1) % it.cols.length : r.a)).join(','); }
      const traps = (it.traps || []).map(t => t.v);
      if (traps.length && rnd() < 0.8) return oneOf(traps);
      const k = String(it.key), mixed = k.match(/^(\d+) (\d+)\/(\d+)$/);
      if (mixed) return `${Number(mixed[1]) + 1} ${mixed[2]}/${mixed[3]}`;
      if (/^\d+\/\d+$/.test(k)) { const [n, d] = parseFrac(k); return `${n + 1}/${d}`; }
      return String((Number(k) || 0) + 1);
    };
    const start = Date.now() - 4 * 864e5;
    let tick = 0;
    const rows = [];
    plan.forEach(([name, skill, sets]) => sets.forEach(entry => {
      const [set, upTo] = entry.split(':');
      const items = SETS[set];
      const answered = upTo ? Number(upTo) : items.length;
      const answers = {};
      const missed = [];
      items.slice(0, answered).forEach((it, i) => {
        const ok = rnd() < skill - harder[set] - spot[i % spot.length];
        answers[it.id] = [ok ? 1 : 0, ok ? rightPick(it) : wrongPick(it)];
        if (!ok) missed.push(it.id);
      });
      const pts = answered - missed.length;
      const finished = answered === items.length;
      const pct = Math.round((pts / (finished ? items.length : answered)) * 100);
      tick += 1;
      const at = new Date(start + tick * 37 * 60000 + (finished ? 0 : 3 * 864e5)).toISOString();
      rows.push({
        savedAt: at, saveId: `S-sample-${rows.length + 1}`, name, set, pts, tot: items.length, pct,
        grade: finished ? gradeFor(pct).l : '', missed: missed.join(', '), finishedAt: finished ? at : '',
        status: finished ? 'Finished' : 'In progress', answered, answers: JSON.stringify(answers),
        startedAt: new Date(Date.parse(at) - TOOK[tick % TOOK.length] * 60000).toISOString(), updatedAt: at
      });
    }));
    // one started over (with the teacher's PIN): the scores show "↺ 1 restart"
    rows.push({ savedAt: new Date(start).toISOString(), saveId: 'S-sample-restart', name: 'Eli Sample', set: 'R', pts: 2, tot: 16, pct: 67,
      grade: '', missed: '', finishedAt: '', status: 'Restarted', answered: 3, answers: '{}', startedAt: new Date(start).toISOString(),
      updatedAt: new Date(start + 60000).toISOString() });
    return rows;
  }
  const cleanRows = rows => (Array.isArray(rows) ? rows : [])
    .filter(r => r && typeof r === 'object' && Object.prototype.hasOwnProperty.call(SETS, r.set))
    .map(r => ({ ...r, name: String(r.name == null ? '' : r.name), status: String(r.status || ''), missed: String(r.missed == null ? '' : r.missed),
      pts: Number(r.pts) || 0, tot: Number(r.tot) || 0, pct: Number(r.pct) || 0, answered: Number(r.answered) || 0 }));

  async function showTeacher() {
    show('teacher');
    await loadClass(false);
  }

  // quiet: drawn again in place (no "Loading…"; a problem shows on the Updated line, the screen stays)
  async function loadClass(quiet) {
    const body = $('#t-body');
    if (!OliveraSheet.connected) {
      body.innerHTML = `<p class="t-msg">Class scores are not connected to the Google Sheet yet.</p>`;
      return;
    }
    const seq = ++loadSeq;
    if (!quiet) body.innerHTML = `<p class="t-msg">Loading class scores…</p>`;
    let r;
    try {
      r = await OliveraSheet.loadScores(teacherPin);
    } catch (e) {
      if (seq !== loadSeq) return;
      if (quiet) stampUpdated("Couldn't reach the score sheet");
      else body.innerHTML = `<p class="t-msg t-err">Couldn't reach the score sheet. Check the internet, then press Refresh.</p>`;
      return;
    }
    if (seq !== loadSeq) return;   // a newer ask is on its way
    if (!r || !r.ok) {
      const said = r && r.error === 'Wrong PIN' ? 'The score sheet did not accept that PIN' : `The score sheet answered: ${String(r && r.error)}`;
      if (quiet) stampUpdated(said);
      else body.innerHTML = `<p class="t-msg t-err">${esc(said)}.</p>`;
      return;
    }
    const keep = quiet ? { box: openBox(), y: window.scrollY } : null;
    if (!quiet) skOpen = null;   // ↻ Refresh draws anew, like the heat map's box
    const rows = cleanRows(r.rows);
    classList = groupStudents(rows);
    tWaiting = !classList.length;
    const shown = tWaiting ? cleanRows(sampleRows()) : rows;
    if (tWaiting) classList = groupStudents(shown);
    $('#t-sample').hidden = !tWaiting;
    fillFix();
    fillPins(r.students);
    stampUpdated();
    if (!classList.length) {
      body.innerHTML = `<p class="t-msg">No finished sets yet. Scores show up here as soon as students finish a set.</p>`;
      return;
    }
    if (!quiet) liveOpen = null;
    if (!quiet) scOpen = null;   // ↻ Refresh starts closed; the 20-second update keeps a score's box open
    body.innerHTML = classHTML(shown, classList);
    drawLive();
    drawSc();
    // stay on the set she was looking at; otherwise the first set anyone has finished
    const hasFinished = s => classList.some(st => st.sets[s] && st.sets[s].takes.length);
    if (!hasFinished(heatSet)) heatSet = Object.keys(SET_NAMES).find(hasFinished) || heatSet;
    showHeat(heatSet, keep ? keep.box : null);
    if (keep && document.body.dataset.screen === 'teacher') window.scrollTo(0, keep.y);
  }

  /* ------------------------------------------------------------ teacher: fix a misspelled name (11/18)
     A student who typed a name wrong shows up as a new student. She picks that name, types the right first and last
     name (tidied as the sign-in tidies one, letters only), says OK, and her sheet moves every row of that name. The
     panel is outside the part that is drawn again, so her typing stays. An older sheet script says 'Unknown action'. */
  const NAME_PART = /^\p{L}+(?:['’-]\p{L}+)*$/u;
  const tidyTyped = v => String(v).trim().replace(/\s+/g, ' ');
  function fillFix() {
    const sel = $('#fix-from');
    const names = classList.map(st => st.name);
    const list = JSON.stringify(names);
    if (sel.dataset.names !== list) {   // only when the class changed, so a list she has open is not closed under her
      const keep = sel.value;
      sel.innerHTML = names.map(n => `<option>${esc(n)}</option>`).join('');
      if (names.includes(keep)) sel.value = keep;
      sel.dataset.names = list;
    }
    $('#t-fix').hidden = tWaiting || !names.length;
  }
  const FIX_ERRORS = {
    'Unknown action': "Your score sheet can't fix names yet. It needs an update first. Nothing was changed.",
    'Wrong PIN': 'The score sheet did not accept your PIN. Nothing was changed.',
    'Bad name': 'The score sheet did not take that name. Use letters only: a first and a last name. Nothing was changed.'
  };
  async function fixName() {
    const msg = text => { $('#fix-msg').textContent = text; };
    const from = $('#fix-from').value;
    const first = tidyTyped($('#fix-first').value), last = tidyTyped($('#fix-last').value);
    if (!from) { msg('Pick the name to fix.'); return; }
    if (!last || !first) { msg('Type the right first name and last name.'); return; }
    if (![...first.split(' '), ...last.split(' ')].every(w => NAME_PART.test(w))) { msg('Use letters only in the name.'); return; }
    const to = `${first} ${last}`.slice(0, 30).trim();   // her sheet keeps 30 letters of a name, as the sign-in does
    if (normName(to) === normName(from)) { msg('That is the same name.'); return; }
    if (!window.confirm(`Move all of ${from}'s work to ${to}?`)) { msg('Nothing was changed.'); return; }
    msg('Moving…');
    try {
      const r = await OliveraSheet.renameStudent(teacherPin, from, to);
      if (!r || !r.ok) { msg(FIX_ERRORS[r && r.error] || `The score sheet answered: ${String(r && r.error)}. Nothing was changed.`); return; }
      const moved = Number(r.moved) || 0;
      msg(`Moved ${moved} ${moved === 1 ? 'row' : 'rows'} from ${from} to ${to}.`);
      $('#fix-first').value = '';
      $('#fix-last').value = '';
      await loadClass(true);
    } catch (e) {
      msg("Couldn't reach the score sheet. Check the internet, then try again.");
    }
  }

  /* ------------------------------------------------------------ teacher: each student's PIN (11/24)
     Her class list comes with Class Scores (behind her PIN): one table per room, folded so it is not on the board, and
     Print PIN cards — a titled page of cards to cut apart, one per student, with the first name they type and the PIN. */
  let pinList = [];
  const roomsOf = list => [...new Set(list.map(s => s.room))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const byName = (a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
  function fillPins(students) {
    const list = (Array.isArray(students) ? students : [])
      .filter(st => st && st.name && /^\d{4}$/.test(String(st.pin)))
      .map(st => ({ name: String(st.name), first: String(st.first || st.name.split(' ')[0]), room: String(st.room || ''), pin: String(st.pin) }));
    const sig = JSON.stringify(list);
    $('#t-pins').hidden = !list.length;
    if ($('#pins-body').dataset.sig === sig) return;   // the 20-second update: same list, leave it (and her place) alone
    $('#pins-body').dataset.sig = sig;
    pinList = list;
    $('#pins-body').innerHTML = roomsOf(list).map(room => `<h4 class="t-pins-room">${room ? `Room ${esc(room)}` : 'No room'}</h4>` +
      `<table class="t-pins-table"><thead><tr><th>Student</th><th>First name to type</th><th>PIN</th></tr></thead><tbody>` +
      list.filter(st => st.room === room).sort(byName).map(st =>
        `<tr><td>${esc(st.name)}</td><td>${esc(st.first)}</td><td class="pin">${esc(st.pin)}</td></tr>`).join('') +
      '</tbody></table>').join('');
  }
  function printPins() {
    if (!pinList.length) return;
    $('#pin-cards').innerHTML = `<div class="pin-cards-head"><h1>Student PIN cards — Math Module 9</h1>` +
      `<p>Mrs. Olivera's 5th Grade · ${pinList.length} students · cut on the dashed lines</p></div>` +
      roomsOf(pinList).map(room => `<div class="pin-card-grid">${pinList.filter(st => st.room === room).sort(byName).map(st =>
        `<div class="pin-card"><div class="pin-card-site">Mrs. Olivera's Math Module 9${room ? ` · Room ${esc(room)}` : ''}</div>` +
        `<div class="pin-card-name">${esc(st.name)}</div><div class="pin-card-pin">${esc(st.pin)}</div>` +
        `<div class="pin-card-how">Type your first name, ${esc(st.first)}, and this PIN.</div></div>`).join('')}</div>`).join('');
    document.body.classList.add('printing-pins');
    window.print();
  }
  window.addEventListener('afterprint', () => document.body.classList.remove('printing-pins'));

  /* ------------------------------------------------------------ home */
  // Page 1: welcome. The name box always starts empty, so nobody starts as the last student.
  function renderHome() {
    $('#student-name').value = '';
    $('#student-pin').value = '';
    $('#name-hint').hidden = true;
    signSeq += 1;   // an answer still on its way is for the student before
    signMisses = 0;
    checking(false);
    chooseName = '';
    chooseFirst = '';
    choosePlaces = {};
    chooseDone = {};
    lookupSeq += 1;
    show('home');
  }

  /* Page 2: directions. Opening directions follow Marcos's standard: their own 🔊, and
     "I'm ready" stays locked until they are heard to the end. Once a student has heard
     them on this computer, they stay open there (the 🔊 is still there). */
  const HEARD_KEY = 'oliveraMM9_heard_v1';
  const DIRECTIONS = [
    'Go in order. First the Warm Up. Then the Practice. Then the Review. Then the Test.',
    'Each one opens when you finish the one before it.',
    'You get 2 takes of the Warm Up, the Practice, and the Review. Take 2 has new numbers. You get 1 take of the Test.',
    'For each question, pick an answer, type a number, or write an equation. "Select all" means pick every right answer. Then press Check Answer.',
    'Read why your answer is right or wrong. Then press Next Question.',
    'Did you miss one? You get 2 more like it to practice. On the Warm Up, each one you get right wins back half a point.',
    'Press 🔊 to hear a question or an answer read to you.',
    'Your work saves after every question. You can stop and keep going later, on any computer.'
  ];
  const DIR_ICONS = ['🪜', '🔓', '🔁', '✏️', '💡', '🎯', '👂', '💻'];
  const DIR_DONE = "When you are done listening, press I'm ready.";
  const setReady = open => {
    $('#dir-go').setAttribute('aria-disabled', String(!open));
    if (open) $('#dir-note').hidden = true;
  };

  // Each step is a card: number, picture, words. Key words get the look of what they name
  // (each level in its card's color, a button as a small button); the words said stay the same.
  const DIR_KEYS = [
    ['Warm Up', 'k-W'], ['Practice', 'k-P'], ['Review', 'k-R'], ['Test', 'k-T'],
    ['Check Answer', 'k-btn'], ['Next Question', 'k-btn'], ['2 takes', 'k-em'], ['1 take', 'k-em'], ['new numbers', 'k-em'], ['2 more like it', 'k-em'], ['any computer', 'k-em']
  ];
  const dirStepHTML = (d, i) => `<li class="dir-step"><span class="dir-num" aria-hidden="true">${i + 1}</span>` +
    `<span class="dir-icon" aria-hidden="true">${DIR_ICONS[i]}</span><span class="dir-text">${sayHTML(d)}</span></li>`;
  function markKeys(box) {
    const words = [...box.querySelectorAll('.w')];
    const bare = w => (w.dataset.say || '').replace(/[.,]$/, '');
    for (let i = 0; i < words.length; i += 1) {
      const hit = DIR_KEYS.find(([k]) => k.split(' ').every((part, j) => words[i + j] && bare(words[i + j]) === part));
      if (!hit) continue;
      const last = words[i + hit[0].split(' ').length - 1];
      const range = document.createRange();
      range.setStartBefore(words[i]);
      range.setEndAfter(last);
      const key = document.createElement('b');
      key.className = `key ${hit[1]}`;
      range.surroundContents(key);
      // a period after a key word sits outside its color (it is still said: data-say keeps it)
      const end = last.textContent.match(/[.,]$/);
      if (end) { last.textContent = last.textContent.slice(0, -1); key.after(end[0]); }
      i = words.indexOf(last);
    }
  }

  function renderDirections(name) {
    chooseName = name;
    $('#dir-steps').innerHTML = DIRECTIONS.map(dirStepHTML).join('');
    document.querySelectorAll('#dir-steps .dir-text').forEach(markKeys);
    setReady(Boolean(store.get(HEARD_KEY, {})[normName(name)]));
    $('#dir-note').hidden = true;
    show('directions');
  }

  function hearDirections() {
    // each step is its own line, and its words light up as they are said
    const lines = [{ text: 'Directions.' }, ...[...document.querySelectorAll('#dir-steps li')].map(spokenOf), { text: DIR_DONE }];
    const heard = () => {
      store.set(HEARD_KEY, { ...store.get(HEARD_KEY, {}), [normName(chooseName)]: true });
      setReady(true);
    };
    // the voice gave an error: open, so nobody is stuck (11/23: a student on a Chromebook whose voice fails)
    const voiceFailed = () => {
      if (document.body.dataset.screen !== 'directions') return;
      setReady(true);
      $('#dir-note').textContent = "If you couldn't hear it, read the directions above.";
      $('#dir-note').hidden = false;
    };
    const run = readLines(lines, $('#dir-head'), heard, voiceFailed);
    if (run === false) {
      // this computer cannot read aloud: give time to read, then open
      $('#dir-note').textContent = "This computer can't read aloud. Read the directions, then press I'm ready.";
      $('#dir-note').hidden = false;
      setTimeout(() => { if (document.body.dataset.screen === 'directions') setReady(true); }, 15000);
      return;
    }
    // if the voice hangs (no end ever comes), don't leave the student stuck: open well after
    // the reading should have finished, as long as it wasn't stopped or restarted
    const chars = lines.map(l => l.text).join(' ').length;
    setTimeout(() => {
      if (!run.stopped && speaking === run && document.body.dataset.screen === 'directions') {
        setReady(true);
        $('#dir-note').textContent = "If you couldn't hear it, read the directions above.";
        $('#dir-note').hidden = false;
      }
    }, chars * 90 + lines.length * 900 + 15000);
  }

  // Page 3: hello + where to start, with this student's saved place and finished sets
  // (this device first, then her sheet, so it all follows them to any Chromebook)
  let lookupSeq = 0;
  function renderChoose(name) {
    chooseName = name;
    $('#hello').textContent = `Hi, ${chooseFirst || name.split(' ')[0]}!`;
    choosePlaces = localPlaces(name);
    chooseDone = localDone(name);
    looking = OliveraSheet.connected;
    drawChoose();
    show('choose');
    if (!looking) return;
    const seq = ++lookupSeq;
    OliveraSheet.loadPlaces(name).then(r => {
      if (seq !== lookupSeq || !r || !r.ok) return;
      r.places.map(placeFromSheet).filter(Boolean).forEach(st => {
        const here = choosePlaces[levelOf(st.set)];
        if (!here || st.idx > here.idx) choosePlaces[levelOf(st.set)] = st;  // whichever got further
      });
      // finished takes per set → per level (an older script sent just a best score)
      const fromSheet = {};
      Object.entries(r.finished || {}).forEach(([set, v]) => {
        if (!SETS[set]) return;
        const d = typeof v === 'number' ? { best: v, tries: 1 } : v;
        const agg = fromSheet[levelOf(set)] || (fromSheet[levelOf(set)] = { best: 0, tries: 0 });
        agg.best = Math.max(agg.best, Number(d.best) || 0);
        agg.tries += Number(d.tries) || 0;
      });
      Object.entries(fromSheet).forEach(([l, d]) => {
        const here = chooseDone[l] || { best: 0, tries: 0 };
        chooseDone[l] = { best: Math.max(here.best, d.best), tries: Math.max(here.tries, d.tries) };
      });
    }).catch(() => { /* offline: this device's work only */ }).finally(() => {
      if (seq !== lookupSeq) return;
      looking = false;
      drawChoose();
    });
  }

  function drawChoose() {
    $('#looking').hidden = !looking;
    document.querySelectorAll('#choose .set-btn').forEach(b => {
      const set = b.dataset.set;
      const open = isOpen(set);
      b.disabled = looking;   // a locked set stays tappable: her PIN can let this student start it now
      b.classList.toggle('locked', !open);
      const prev = ORDER[ORDER.indexOf(set) - 1];
      const place = choosePlaces[set], done = chooseDone[set];
      const text = place ? `▶ Keep going${takeNo(place.set) > 1 ? (set === 'T' ? ' (retake)' : ' (take 2)') : ''}: question ${place.idx + 1}`
        : !open ? `🔒 Finish ${SET_NAMES[prev]} first`
        : !done ? ''
        : done.tries < FREE_TAKES[set] ? `✓ Take 1: ${done.best}% · take 2 is open`
        : `✓ Done · best ${done.best}%`;
      let badge = b.querySelector('.place-badge');
      if (text && !badge) {
        badge = document.createElement('b');
        badge.className = 'place-badge';
        b.appendChild(badge);
      }
      if (text) badge.textContent = text;
      else if (badge) badge.remove();
    });
    const top = Object.values(choosePlaces).sort((x, y) => (y.updated || 0) - (x.updated || 0))[0];
    $('#resume').hidden = !top;
    document.querySelectorAll('#resume button').forEach(btn => { btn.disabled = looking; });
    if (top) {
      $('#resume-text').textContent = `You started ${setLabel(top.set)}. You are on question ${top.idx + 1} of ${SETS[top.set].length}.`;
      $('#resume').dataset.set = levelOf(top.set);
    }
  }

  function openScores() {
    const scores = store.get(SCORES_KEY, []).slice().reverse();
    $('#score-list').innerHTML = scores.length ? scores.map(s => {
      const badge = s.grade.startsWith('A') ? 'badge-A' : s.grade.startsWith('B') ? 'badge-B' : s.grade.startsWith('C') ? 'badge-C' : 'badge-D';
      return `<div class="score-item"><div class="score-details"><span class="score-name">${esc(s.name)} · ${SETS[s.set] ? setLabel(s.set) : esc(s.set)}</span>
        <span class="score-date">${esc(s.date)}</span><span class="score-pts">${showPts(s.pts)} / ${s.tot} points</span></div>
        <div class="score-badge ${badge}">${s.pct}% | ${esc(s.grade)}</div></div>`;
    }).join('') : `<div class="empty-scores">No scores saved yet. Finish a set to see your score here!</div>`;
    $('#score-modal').hidden = false;
  }

  function pinHash(pin) {
    let h = 0x811c9dc5;
    for (const ch of `olivera-fiab:${pin}`) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16);
  }

  // The PIN she typed when it is right, otherwise null
  function askPin(what) {
    const typed = window.prompt(`Teacher PIN to ${what}:`);
    if (typed === null) return null;
    const pin = typed.trim();
    if (pinHash(pin) === PIN_HASH) return pin;
    window.alert('Incorrect PIN.');
    return null;
  }

  // The whole question as students see it, every choice (the right one in green, each wrong one with the mistake it shows)
  function keyItemHTML(it, i) {
    const isRight = c => (it.type === 'multi' ? it.answer.includes(c) : c === it.answer);
    const answer = it.type === 'mc' || it.type === 'multi'
      ? `<div class="kq-choices">${it.choices.map((ch, c) => `<div class="kq-choice${isRight(c) ? ' right' : ''}">
          <span class="letter">${LETTERS[c]}</span>
          <div class="kq-body">${linesHTML(ch.t)}${isRight(c)
            ? '<div class="kq-note ok">✓ Correct answer</div>'
            : (ch.why ? `<div class="kq-note"><b>Why it's wrong:</b> ${explainHTML(ch.why, false)}</div>` : '')}</div>
        </div>`).join('')}</div>`
      : it.type === 'table'
        ? `<div class="kq-entry"><span class="kq-entry-label">Answer</span> ${tablePickHTML(it, it.rows.map(r => r.a))}</div>`
        : `<div class="kq-entry"><span class="kq-entry-label">Answer</span> ${mathHTML(keyText(it))}${it.form === 'whole' ? '' : it.type === 'equation' ? ' <span class="key-note">(the same numbers in either order, or equal numbers, count)</span>' : ' <span class="key-note">(any equal number counts)</span>'}</div>
        ${(it.traps || []).map(t => `<div class="kq-note"><b>Common wrong answer</b> ${mathHTML(numShow(t.v))}: ${explainHTML(t.why, false)}</div>`).join('')}`;
    return `<article class="kq">
      <header class="kq-head"><span class="item-num">${i + 1}</span><span class="kq-skill">${esc(SKILL_NAMES[it.skill])}</span>
        <span class="kq-type">${it.type === 'mc' ? 'Multiple choice' : it.type === 'multi' ? 'Select all' : it.type === 'equation' ? 'Write an equation' : it.type === 'table' ? 'Table: more, less, or equal' : 'Type-in'}</span></header>
      <div class="stem">${it.parts.map(partHTML).join('')}${it.ask ? `<p class="ask">${mathHTML(it.ask)}</p>` : ''}</div>
      ${it.hint ? `<div class="kq-reminder"><span aria-hidden="true">💡</span> <b>Reminder students hear:</b> ${explainHTML(it.hint, false)}</div>` : ''}
      ${answer}
      <div class="kq-explain"><b>How to solve it:</b> ${explainHTML(it.explain, false)}</div>
      ${followKeyHTML(it)}
    </article>`;
  }
  // the 2 follow-ups after a miss, short: the question and its answer (Warm Up, Practice, Review)
  function followKeyHTML(it) {
    const set = Object.keys(SETS).find(s => SETS[s].includes(it));
    const fs = set ? followsOf(set, it.id) : [];
    if (!fs.length) return '';
    return `<div class="kq-follow"><b>🎯 After a miss, 2 like it (not scored):</b><ol>${fs.map(f => `<li>${mathHTML(itemSummary(f))} <span class="kq-fans">→ ${f.type === 'table' ? mathHTML(keyText(f)) : f.type === 'multi' ? f.answer.map(i => `${L(i)}. ${mathHTML(f.choices[i].t)}`).join(' · ') : f.type === 'mc' ? `${L(f.answer)}. ${mathHTML(f.choices[f.answer].t)}` : mathHTML(keyShow(f))}</span></li>`).join('')}</ol></div>`;
  }

  function renderKey(set) {
    document.querySelectorAll('.key-tab').forEach(t => t.classList.toggle('on', t.dataset.set === set));
    // the printed key's title (Marcos 11/3: titles on the printed versions, like Dollars and Sense): Print
    // hides the tabs, so the paper says which set it is
    const n = SETS[set].length, mc = SETS[set].filter(it => it.type === 'mc').length;
    const tb = SETS[set].filter(it => it.type === 'table').length;
    $('#key-print-head').innerHTML = `<h1>Math Module 9: Multiply Mixed Numbers — ${esc(setLabel(set))} Answer Key</h1>` +
      `<p>Mrs. Olivera's 5th Grade · ${n} questions: ${mc} multiple choice, ${n - mc - tb} type-in, ${tb} table · the right answer is marked ✓</p>`;
    $('#key-body').innerHTML = SETS[set].map(keyItemHTML).join('');
  }

  /* ------------------------------------------------------------ teacher: try it as a student
     Any set, any question, nothing locked: what a student sees and hears, but no row goes to
     her sheet and no place or score is kept on this computer (Marcos 11/2: "teacher mode where
     she can go through it like a student"). Her bar at the bottom moves around the set. */
  let preview = false;
  // Her bar goes in the order a student meets the set (Marcos 12/6: "it should go in perfect chronological order"):
  // on the Warm Up, each lesson's example and each of its steps, then the question it teaches. A question keeps its
  // number as its value ("0" = Question 1); a lesson screen is "L<question index>-<step>" (step 0 = the example).
  let screens = [];
  const previewScreens = set => SETS[set].flatMap((it, i) => {
    const L = lessonAt(set, i), n = LESSONS.indexOf(L) + 1;
    const lesson = L ? [{ v: `L${i}-0`, t: `📘 Lesson ${n} · example`, lesson: { at: i, k: 0 } },
      ...L.steps.map((st, k) => ({ v: `L${i}-${k + 1}`, t: `📘 Lesson ${n} · step ${k + 1} of ${L.steps.length}`, lesson: { at: i, k: k + 1 } }))] : [];
    return [...lesson, { v: String(i), t: `Question ${i + 1}`, q: i }];
  });
  function tryAsStudent(set) {
    preview = true;
    state = { name: 'Teacher preview', set, idx: 0, results: {}, started: Date.now(), saveId: null, fu: null, fuNext: null };
    screens = previewScreens(set);
    $('#tb-jump').innerHTML = screens.map(s => `<option value="${s.v}">${esc(s.t)}</option>`).join('');
    renderItem();
  }
  // the screen showing: a lesson's example or step, else the question (a "Try one like it" stays with its question)
  const screenNow = () => (state.lesson ? `L${state.lesson.at}-${state.lesson.k}`
    : String(state.fu ? SETS[state.set].findIndex(x => x.id === state.fu.of) : state.idx));
  function syncTeachBar() {
    $('#teach-bar').hidden = !preview;
    document.body.classList.toggle('previewing', preview);
    if (!preview) return;
    const at = screens.findIndex(s => s.v === screenNow());
    $('#tb-jump').selectedIndex = at;
    $('#tb-prev').disabled = at <= 0;
    $('#tb-next').disabled = at < 0 || at + 1 >= screens.length;
  }
  function previewGo(j) {
    const s = screens[j];
    if (!preview || !state || !s) return;
    const at = s.lesson ? s.lesson.at : s.q;
    state.idx = at;
    state.fu = null;
    state.fuNext = null;
    state.lesson = s.lesson ? { ...s.lesson } : null;
    // the lessons before this screen count as seen, so the page's own Next goes on from here in the same order
    state.lessonsSeen = LESSONS.filter(L => (s.lesson ? L.at < at : L.at <= at)).map(L => L.at);
    renderItem();
  }
  function leavePreview() {
    preview = false;
    state = null;
    syncTeachBar();
    show('teacher');
  }

  /* ------------------------------------------------------------ teacher: Slide Mode
     Worked examples only (data/slides.js), never a question students are scored on (his
     standard 10/30). Big, for her desk or the board. The steps come one at a time, the answer
     last; ▶ / PageDown / → show the next step, then the next slide; ◀ / PageUp / ← go back. */
  const SLIDES = window.SLIDES || [];
  let slideAt = 0;
  let stepsShown = 0;   // steps showing on this slide; one more than the steps = the answer too
  function openSlides() {
    $('#sl-jump').innerHTML = SLIDES.map((sl, i) => `<option value="${i}">${i + 1}. ${esc(sl.title)}</option>`).join('');
    show('slides');
    goSlide(0);
  }
  function goSlide(i) {
    if (i < 0 || i >= SLIDES.length) return;
    slideAt = i;
    stepsShown = 0;
    const sl = SLIDES[i];
    // the problem on the left stays in view while the steps fill in on the right
    $('#sl-body').innerHTML = `
      <div class="sl-left">
        <div class="sl-skill">${esc(SKILL_NAMES[sl.skill])}</div>
        <h2 class="sl-title">${esc(sl.title)}</h2>
        <div class="sl-problem stem">${sl.problem.map(partHTML).join('')}</div>
      </div>
      <div class="sl-right">
        <ol class="sl-steps">${sl.steps.map(st => `<li hidden><span>${mathHTML(st)}</span></li>`).join('')}</ol>
        <div class="sl-answer" hidden><span aria-hidden="true">✅</span> <span>${mathHTML(sl.answer)}</span></div>
      </div>`;
    $('#sl-count').textContent = `Slide ${i + 1} of ${SLIDES.length}`;
    $('#sl-jump').value = String(i);
    $('#sl-prev').disabled = i === 0;
    $('#sl-next').disabled = i + 1 >= SLIDES.length;
    window.scrollTo(0, 0);
    syncSlide();
  }
  function syncSlide() {
    const sl = SLIDES[slideAt];
    const steps = [...document.querySelectorAll('#sl-body .sl-steps li')];
    steps.forEach((li, k) => { li.hidden = k >= stepsShown; });
    const answer = $('#sl-body .sl-answer');
    answer.hidden = stepsShown <= steps.length;
    const btn = $('#sl-step');
    const last = slideAt + 1 >= SLIDES.length;
    btn.textContent = stepsShown < steps.length ? `Show step ${stepsShown + 1} ▶`
      : stepsShown === steps.length ? 'Show the answer ▶' : (last ? '🏁 Last slide' : 'Next slide ▶');
    btn.disabled = stepsShown > sl.steps.length && last;
    const newest = stepsShown > steps.length ? answer : steps[stepsShown - 1];
    if (newest) newest.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function slideForward() {
    if (stepsShown <= SLIDES[slideAt].steps.length) { stepsShown += 1; syncSlide(); }
    else goSlide(slideAt + 1);
  }

  /* ------------------------------------------------------------ wiring */
  document.querySelectorAll('.set-btn').forEach(b => b.addEventListener('click', () => startSet(b.dataset.set)));
  // First name + PIN (Marcos 11/24: "4 digit pins for each student" → "first name and pin"). Anything missing or
  // wrong gets a note that is read to them right away; a second wrong pair sends them to Mrs. Olivera.
  const NAME_HINTS = {
    both: 'Type your first name and your PIN.',
    first: 'Type your first name.',
    pin: 'Type your PIN. It has 4 numbers.',
    wrong: 'That first name and PIN do not go together. Check both. Then press Start.',
    wrong2: 'That first name and PIN do not go together. Ask Mrs. Olivera for help.',
    offline: "Your PIN can't be checked right now. Check the internet. Then press Start.",
    nolist: "Mrs. Olivera's class list is not ready yet. Tell Mrs. Olivera."
  };
  function nameHint(which) {
    const box = $('#name-hint');
    $('#name-hint-words').innerHTML = sayHTML(NAME_HINTS[which]);
    box.hidden = false;
    const { text, marks } = spokenOf(box);
    readAloud(text, box, null, marks);
  }
  const typed = id => $(id).value.trim().replace(/\s+/g, ' ');
  ['#student-name', '#student-pin'].forEach(id => $(id).addEventListener('input', () => { $('#name-hint').hidden = true; }));
  // the PIN box keeps digits only (a letter typed there just doesn't go in)
  $('#student-pin').addEventListener('input', e => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (digits !== e.target.value) e.target.value = digits;
  });
  /* Her sheet checks the pair against her class list and answers with the name ON the list, so every save of a
     student is spelled the same way, however they typed their first name. No internet: a student who signed in
     on this computer before (same first name, same PIN) can still start; anyone else is asked to check it. */
  const SIGNINS_KEY = 'oliveraMM9_signins_v1';
  const signKey = (first, pin) => `${normName(first)}|${pin}`;
  let signSeq = 0;
  let signMisses = 0;
  function checking(on) {
    $('#home-looking').hidden = !on;
    $('#start-btn').disabled = on;
  }
  function signedIn(name, first) {
    signMisses = 0;
    chooseFirst = first;
    renderDirections(String(name).slice(0, 30).trim());   // her sheet keeps 30 letters of a name: the same 30 find their saved work
  }
  const goDirections = async () => {
    const first = typed('#student-name'), pin = typed('#student-pin');
    if (!first || !/^\d{4}$/.test(pin)) {
      nameHint(!first && !pin ? 'both' : !first ? 'first' : 'pin');
      $(!first ? '#student-name' : '#student-pin').focus();
      return;
    }
    if (!$('#home-looking').hidden) return;   // already checking
    const seq = ++signSeq;
    checking(true);
    let r = null;
    let reached = true;
    try { r = await OliveraSheet.signIn(first, pin); } catch (e) { reached = false; }
    if (seq !== signSeq || document.body.dataset.screen !== 'home') return;   // they left, or another student is here
    checking(false);
    const here = store.get(SIGNINS_KEY, {});
    if (reached && r && r.ok) {
      store.set(SIGNINS_KEY, { ...here, [signKey(first, pin)]: { name: r.name, first: r.first } });
      signedIn(r.name, r.first);
    } else if (!reached && here[signKey(first, pin)]) {
      signedIn(here[signKey(first, pin)].name, here[signKey(first, pin)].first);
    } else if (reached && r && r.error === 'No match') {
      signMisses += 1;
      nameHint(signMisses > 1 ? 'wrong2' : 'wrong');
      $('#student-pin').focus();
      $('#student-pin').select();
    } else if (reached && r && (r.error === 'No class list' || r.error === 'Unknown action')) {
      nameHint('nolist');
    } else {
      nameHint('offline');
    }
  };
  $('#start-btn').addEventListener('click', goDirections);
  $('#student-name').addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    if (typed('#student-pin')) goDirections(); else $('#student-pin').focus();
  });
  $('#student-pin').addEventListener('keydown', e => { if (e.key === 'Enter') goDirections(); });
  $('#dir-say').addEventListener('click', hearDirections);
  $('#dir-go').addEventListener('click', () => {
    if ($('#dir-go').getAttribute('aria-disabled') === 'true') {
      $('#dir-note').textContent = 'Tap 🔊 to hear the directions first.';
      $('#dir-note').hidden = false;
      return;
    }
    renderChoose(chooseName);
  });
  $('#dir-back').addEventListener('click', e => { e.preventDefault(); renderHome(); });
  $('#change-name').addEventListener('click', e => { e.preventDefault(); renderHome(); });
  $('#resume-go').addEventListener('click', () => startSet($('#resume').dataset.set));
  $('#resume-new').addEventListener('click', () => startOver($('#resume').dataset.set));
  // Exit goes back to the welcome page, so the next student never lands on this one's page
  $('#exit-btn').addEventListener('click', () => { if (preview) { leavePreview(); return; } state = null; renderHome(); });
  $('#home-btn').addEventListener('click', () => (preview ? leavePreview() : chooseName ? renderChoose(chooseName) : renderHome()));
  $('#scores-btn').addEventListener('click', openScores);
  $('#close-scores').addEventListener('click', () => { $('#score-modal').hidden = true; });
  $('#score-modal').addEventListener('click', e => { if (e.target.id === 'score-modal') $('#score-modal').hidden = true; });
  $('#clear-scores').addEventListener('click', () => {
    if (!askPin('clear all saved scores')) return;
    store.remove(SCORES_KEY);
    openScores();
  });
  $('#teacher-link').addEventListener('click', e => {
    e.preventDefault();
    const pin = askPin('open teacher access');
    if (!pin) return;
    teacherPin = pin;
    showTeacher();
  });
  $('#t-refresh').addEventListener('click', showTeacher);
  $('#t-body').addEventListener('click', e => {
    // a student's score (11/25): its box of takes; a ✓ / ✗ in it opens that question; ✕ closes
    const scb = e.target.closest('.t-cell');
    if (scb) { toggleSc(scb.dataset.sc, scb.dataset.scset); return; }
    const scq = e.target.closest('.sc-qb');
    if (scq) { toggleScQ(Number(scq.dataset.sctake), Number(scq.dataset.q)); return; }
    if (e.target.closest('[data-scqclose]')) { scOpen = scOpen && { ...scOpen, take: null, q: null }; drawSc(); return; }
    if (e.target.closest('[data-scclose]')) { scOpen = null; drawSc(); return; }
    // a Top 3 / Bottom 3 question (11/25): the same box as its number on the heat map, brought into view
    const rk = e.target.closest('.t-rank-btn');
    if (rk) {
      toggleQ(Number(rk.dataset.q));
      const box = $('#t-qbox');
      if (box && !box.hidden && box.scrollIntoView) box.scrollIntoView({ block: 'nearest' });
      return;
    }
    const sq = e.target.closest('.ts-q[data-live]');
    if (sq) { toggleLive(sq.dataset.live, Number(sq.dataset.q)); return; }
    if (e.target.closest('[data-live-close]')) { liveOpen = null; drawLive(); return; }
    const t = e.target.closest('[data-heat]');
    if (t) { showHeat(t.dataset.heat); return; }
    const m = e.target.closest('[data-mode]');
    if (m) { heatMode = m.dataset.mode; showHeat(heatSet); return; }
    if (e.target.closest('[data-qclose]')) {
      const box = $('#t-qbox');
      toggleQ(Number(box.dataset.q), box.dataset.s ? Number(box.dataset.s) : undefined);
      return;
    }
    const so = e.target.closest('#t-heat [data-sort]');
    if (so) {   // Score: highest first, then lowest first, then highest again; Student: A–Z. The open box stays open.
      heatSort = so.dataset.sort === 'name' ? 'name' : heatSort === 'score-down' ? 'score-up' : 'score-down';
      showHeat(heatSet);
      return;
    }
    // the skill / standard map (11/25): a box, a name or a % opens its box; a question's number in it opens that question
    if (e.target.closest('[data-skclose]')) { skOpen = null; drawSk(); return; }
    const sk = e.target.closest('.sk-cell, .sk-head, .sk-pbtn');
    if (sk) { toggleSk(Number(sk.dataset.c), sk.classList.contains('sk-cell') ? Number(sk.dataset.s) : null); return; }
    const oq = e.target.closest('.sk-openq');
    if (oq) { openQ(Number(oq.dataset.q)); return; }
    const c = e.target.closest('.h-cell');
    if (c) { toggleQ(Number(c.dataset.q), Number(c.dataset.s)); return; }
    const q = e.target.closest('.h-qbtn, .h-pbtn');
    if (q) toggleQ(Number(q.dataset.q));
  });
  $('#fix-go').addEventListener('click', fixName);
  $('#pins-print').addEventListener('click', printPins);
  $('#t-key').addEventListener('click', () => { renderKey('W'); show('key'); });
  $('#t-home').addEventListener('click', () => { teacherPin = null; renderHome(); });
  document.querySelectorAll('.key-tab').forEach(t => t.addEventListener('click', () => renderKey(t.dataset.set)));
  $('#key-print').addEventListener('click', () => window.print());
  $('#key-home').addEventListener('click', () => show('teacher'));
  $('#t-try').addEventListener('click', () => show('try'));
  document.querySelectorAll('.try-btn').forEach(b => b.addEventListener('click', () => tryAsStudent(b.dataset.set)));
  $('#try-back').addEventListener('click', e => { e.preventDefault(); show('teacher'); });
  // ◀ ▶ = one screen back or ahead from the one showing (the list is set when a screen opens, so after an answer
  // ▶ goes to the next screen, never past it)
  $('#tb-prev').addEventListener('click', () => previewGo($('#tb-jump').selectedIndex - 1));
  $('#tb-next').addEventListener('click', () => previewGo($('#tb-jump').selectedIndex + 1));
  $('#tb-jump').addEventListener('change', e => { previewGo(e.target.selectedIndex); e.target.blur(); });
  $('#tb-back').addEventListener('click', leavePreview);
  $('#t-slides').addEventListener('click', openSlides);
  $('#sl-step').addEventListener('click', slideForward);
  $('#sl-prev').addEventListener('click', () => goSlide(slideAt - 1));
  $('#sl-next').addEventListener('click', () => goSlide(slideAt + 1));
  $('#sl-jump').addEventListener('change', e => { goSlide(Number(e.target.value)); e.target.blur(); });
  $('#sl-back').addEventListener('click', () => show('teacher'));
  // a slide clicker or the keyboard: forward shows the next step, then the next slide
  document.addEventListener('keydown', e => {
    if (document.body.dataset.screen !== 'slides' || e.target.closest('select')) return;
    if (['ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.target.closest('button'))) { e.preventDefault(); slideForward(); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); goSlide(slideAt - 1); }
  });
  // Page read-alouds hold no student's name, so every line can have a Kokoro recording
  // the cover's one line, said word for word as it is shown, each word lighting up (Marcos 11/2: the cover "too busy")
  const homeLeadHTML = () => sayHTML('Type your first name and your PIN. Then press Start.');
  $('#home-lead-words').innerHTML = homeLeadHTML();
  const CHOOSE_SAY = 'Go in order. Start with the Warm Up. Then do the Practice, then the Review, then the Test. The Test is just like the real Module 9 Test. Each one opens when you finish the one before it. You get 2 takes of the Warm Up, the Practice, and the Review, and 1 take of the Test.';
  const sayLabel = set => (takeNo(set) > 1 ? (levelOf(set) === 'T' ? 'the Test retake' : `take 2 of the ${SET_NAMES[levelOf(set)]}`) : `the ${SET_NAMES[levelOf(set)]}`);
  const resumeSay = (set, n) => `You started ${sayLabel(set)}. You are on question ${n} of ${SETS[set].length}. Press Keep going.`;
  $('#home-say').addEventListener('click', () => {
    const { text, marks } = spokenOf($('#home-lead'));
    readAloud(text, $('#home-lead'), null, marks);
  });
  $('#choose-say').addEventListener('click', () => {
    const top = $('#resume').hidden ? null : Object.values(choosePlaces).find(st => levelOf(st.set) === $('#resume').dataset.set);
    readAloud(top ? resumeSay(top.set, top.idx + 1) : CHOOSE_SAY, $('#choose-say'));
  });

  // Every line this site can say, built by the same code that draws the screens: the list the
  // Kokoro recordings are made from, and what the tests check has a recording
  window.__oliveraSpeech = {
    lines() {
      const out = new Set();
      const box = document.createElement('div');
      const add = html => { box.innerHTML = html; const t = spokenOf(box).text; if (t) out.add(t); };
      const say = it => {
        add(stemHTML(it));
        if (it.type === 'mc' || it.type === 'multi') it.choices.forEach(ch => add(linesSayHTML(ch.t)));
        if (it.type === 'table') it.rows.forEach(r => add(sayHTML(r.t)));
        if (it.hint) add(reminderHTML(it));
        let answers;
        if (it.type === 'mc') answers = it.choices.map((c, i) => [i === it.answer, i]);
        else if (it.type === 'multi') {   // every way to pick: the feedback line changes with the picks
          answers = [];
          for (let k = 1; k < (1 << it.choices.length); k++) {
            const picks = it.choices.map((c, i) => i).filter(i => k & (1 << i)).join(',');
            answers.push([multiRight(it, picks), picks]);
          }
        } else if (it.type === 'equation') {
          const [a, b] = it.eqf;
          answers = it.eqp == null ? [[true, `${a} × ${b}`], [false, `${a} × 999`]]
            : [[true, `${a} × ${b} = ${it.eqp}`], [false, `${a} × 999 = 1`], ...(it.traps || []).map(t => [false, `${a} × ${b} = ${t.v}`]), [false, `${a} × ${b} = 1/999`]];
        }
        else if (it.type === 'table') {   // every way to pick the three rows: the "why" lines change with the picks
          answers = [];
          for (let k = 0; k < 27; k++) {
            const picks = [Math.floor(k / 9), Math.floor(k / 3) % 3, k % 3];
            answers.push([it.rows.every((r, i) => picks[i] === r.a), picks.join(',')]);
          }
        } else answers = [[true, it.key], ...(it.traps || []).map(t => [false, t.v]), [false, '1/999']];
        answers.forEach(([ok, picked]) => add(feedbackHTML(it, ok, picked)));
      };
      Object.keys(SETS).forEach(set => SETS[set].forEach(it => {
        say(it);
        followsOf(set, it.id).forEach(say);
        if (it === SETS[set][0]) for (let n = 2; n <= SETS[set].length; n++) out.add(resumeSay(set, n));
      }));
      add(`${sayBtn('Read this')}<span>${sayHTML(fuBannerText('P'))}</span>`);
      add(`${sayBtn('Read this')}<span>${sayHTML(fuBannerText('W'))}</span>`);
      LESSONS.forEach(L => {   // the lessons: the banner, the worked example, each step, each choice, each answer
        add(`${sayBtn('Read this')}<span>${sayHTML(lessonBannerText(L))}</span>`);
        add(lessonCardHTML(L));
        L.steps.forEach(st => { add(lessonStemHTML(st)); st.choices.forEach(ch => add(linesSayHTML(ch))); st.choices.forEach((ch, i) => add(lessonFeedbackHTML(st, i))); });
      });
      Object.values(ENTRY_LABEL).forEach(t => add(sayHTML(t)));
      add(sayHTML(EQ_LABEL));
      add(sayHTML(EQ2_LABEL));
      DIRECTIONS.forEach((d, i) => { box.innerHTML = dirStepHTML(d, i); markKeys(box); add(box.innerHTML); });
      add(homeLeadHTML());
      Object.values(NAME_HINTS).forEach(t => add(sayHTML(t)));
      ['Directions.', DIR_DONE, CHOOSE_SAY].forEach(t => out.add(t));
      return [...out];
    }
  };

  window.addEventListener('pagehide', stopReading);
  // Anything a lost connection left in this device's outbox goes now, or when the internet comes back
  window.addEventListener('online', () => OliveraSheet.flush());
  renderHome();
  OliveraSheet.flush();
})();
