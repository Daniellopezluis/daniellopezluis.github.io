import { META, UI, ESSAY, NOTES, TIMELINE, CREDENTIALS, PRINT_CV } from './data/essay.js';

const STORAGE_LANG_KEY = 'lifesheet:lang';
const MOBILE_BREAKPOINT = 920;

const state = {
  lang: loadInitialLang(),
  activeNoteId: window.innerWidth > MOBILE_BREAKPOINT ? 'deel' : null,
  expandedTimelineId: null,
  copied: false,
  route: parseHash(),
};

let copyTimer = null;

function loadInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // Ignore storage errors
  }
  return (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en';
}

function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { view: 'home' };
  if (NOTES[raw]) return { view: 'home', noteId: raw };
  return { view: '404' };
}

function t(val) {
  if (typeof val === 'string') return val;
  return val[state.lang] ?? val.en;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setLang(lang) {
  if (lang !== 'en' && lang !== 'es') return;
  state.lang = lang;
  document.documentElement.lang = lang;
  try {
    localStorage.setItem(STORAGE_LANG_KEY, lang);
  } catch {
    // Ignore storage errors
  }
  render();
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(META.email);
  } catch {
    const el = document.createElement('textarea');
    el.value = META.email;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
  }
  state.copied = true;
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    state.copied = false;
    render();
  }, 2000);
  render();
}

function parseParagraph(rawText) {
  return escapeHtml(rawText).replace(
    /\{([a-z0-9_-]+):([^}]+)\}/gi,
    (_, id, text) => {
      const note = NOTES[id];
      if (!note) return text;
      const isActive = state.activeNoteId === id;
      return `<button type="button" class="note-ref ${isActive ? 'active' : ''}" data-note="${id}" aria-expanded="${isActive}">${text}<span class="note-num">${note.label}</span></button>`;
    }
  );
}

function renderNoteInner(note) {
  return `
    <div class="note-head">
      <span class="note-title">${escapeHtml(t(note.title))}</span>
      <span class="note-period">${escapeHtml(t(note.period))}</span>
    </div>
    ${note.role ? `<p class="note-role">${escapeHtml(t(note.role))}</p>` : ''}
    <p class="note-text">${escapeHtml(t(note.body))}</p>
    <p class="note-meta">${escapeHtml(note.meta)}</p>
  `;
}

function syncActiveNote() {
  const ui = UI[state.lang];
  const note = state.activeNoteId ? NOTES[state.activeNoteId] : null;

  document.querySelectorAll('.note-ref').forEach((el) => {
    const isActive = el.dataset.note === state.activeNoteId;
    el.classList.toggle('active', isActive);
    el.setAttribute('aria-expanded', String(isActive));
  });

  const marginEl = document.getElementById('margin-note');
  const stageEl = document.getElementById('essay-stage');
  if (marginEl && stageEl) {
    if (!note) {
      marginEl.classList.remove('visible');
    } else {
      marginEl.innerHTML = renderNoteInner(note);
      marginEl.classList.add('visible');

      const refEl = stageEl.querySelector(`.note-ref[data-note="${state.activeNoteId}"]`);
      if (refEl) {
        const stageRect = stageEl.getBoundingClientRect();
        const refRect = refEl.getBoundingClientRect();
        const rawTop = refRect.top - stageRect.top - 2;
        const maxTop = Math.max(0, stageEl.offsetHeight - marginEl.offsetHeight);
        const clampedTop = Math.max(0, Math.min(rawTop, maxTop));
        marginEl.style.transform = `translateY(${Math.round(clampedTop)}px)`;
      }
    }
  }

  const sheetEl = document.getElementById('mobile-note-sheet');
  if (sheetEl) {
    if (!note) {
      sheetEl.classList.remove('visible');
      sheetEl.setAttribute('aria-hidden', 'true');
    } else {
      sheetEl.innerHTML = `
        <div class="mobile-note-top">
          <span class="note-title">${escapeHtml(t(note.title))}</span>
          <button type="button" class="mobile-note-close" data-action="close-note">${escapeHtml(ui.closeNote)} ×</button>
        </div>
        <p class="note-role">${note.role ? `${escapeHtml(t(note.role))} · ` : ''}${escapeHtml(t(note.period))}</p>
        <p class="note-text">${escapeHtml(t(note.body))}</p>
        <p class="note-meta">${escapeHtml(note.meta)}</p>
      `;
      sheetEl.classList.add('visible');
      sheetEl.setAttribute('aria-hidden', 'false');
    }
  }
}

function renderTopbar(ui) {
  return `
    <header class="topbar">
      <div class="topbar-id">
        <a href="#" class="site-name" data-action="home">${escapeHtml(META.name)}</a>
        <span class="site-role">${escapeHtml(ui.role)}</span>
      </div>
      <div class="topbar-controls">
        <a href="${META.cvPdf[state.lang]}" target="_blank" rel="noopener noreferrer" class="ctrl-btn">${ui.cvPdf} ↗</a>
        <div class="lang-switch" role="group" aria-label="Language">
          <button type="button" class="lang-btn ${state.lang === 'en' ? 'active' : ''}" data-lang="en">en</button>
          <span class="sep">/</span>
          <button type="button" class="lang-btn ${state.lang === 'es' ? 'active' : ''}" data-lang="es">es</button>
        </div>
      </div>
    </header>
  `;
}

function renderHome(ui) {
  const essay = ESSAY[state.lang];
  const paragraphsHtml = essay.paragraphs
    .map((p) => `<p class="essay-paragraph">${parseParagraph(p)}</p>`)
    .join('');

  const timelineHtml = TIMELINE.map((item) => {
    const isExpanded = state.expandedTimelineId === item.noteId;
    const note = NOTES[item.noteId];
    return `
      <li class="timeline-row">
        <button type="button" class="timeline-btn ${isExpanded ? 'active' : ''}" data-timeline="${item.noteId}" aria-expanded="${isExpanded}">
          <span class="timeline-years">${escapeHtml(t(item.years))}</span>
          <span class="timeline-info">
            <span class="timeline-org">${escapeHtml(item.org)}</span>
            <span class="timeline-role">${escapeHtml(t(item.role))}</span>
          </span>
        </button>
        ${
          isExpanded && note
            ? `<div class="timeline-detail">
                <p>${escapeHtml(t(note.body))}</p>
                <p class="note-meta">${escapeHtml(note.meta)}</p>
              </div>`
            : ''
        }
      </li>
    `;
  }).join('');

  return `
    <main>
      <section class="essay-header">
        <h1 class="essay-greeting">${escapeHtml(essay.greeting)}</h1>
        <p class="essay-lead">${escapeHtml(essay.lead)}</p>
      </section>

      <section id="essay-stage" class="essay-stage" aria-label="Introduction">
        <div class="essay-prose">${paragraphsHtml}</div>
        <div class="margin-rail" aria-live="polite">
          <aside id="margin-note" class="margin-note"></aside>
        </div>
      </section>

      <section class="index-section" aria-label="${escapeHtml(ui.indexHeading)}">
        <h2 class="section-label">${escapeHtml(ui.indexHeading)}</h2>
        <ul class="timeline-list">${timelineHtml}</ul>
      </section>
    </main>

    <footer class="footer">
      <div class="footer-links">
        <button type="button" class="footer-action ${state.copied ? 'copied' : ''}" data-action="copy-email">
          ${state.copied ? `${ui.copied} — ${META.email}` : META.email}
        </button>
        <a href="${META.linkedin}" target="_blank" rel="noopener noreferrer" class="footer-action">linkedin ↗</a>
        <a href="${META.cvPdf[state.lang]}" target="_blank" rel="noopener noreferrer" class="footer-action">${ui.cvPdf} ↗</a>
      </div>
      <span class="footer-meta">${escapeHtml(t(META.location))}</span>
    </footer>

    <aside id="mobile-note-sheet" class="mobile-note-sheet" aria-live="polite" aria-hidden="true"></aside>
  `;
}

function renderNotFound(ui) {
  return `
    <main class="notfound">
      <h1>${escapeHtml(ui.notFoundTitle)}</h1>
      <p>${escapeHtml(ui.notFoundBody)}</p>
      <button type="button" class="footer-action" data-action="home">${escapeHtml(ui.notFoundBack)} →</button>
    </main>
  `;
}

function renderPrintCv() {
  const h = PRINT_CV.headings[state.lang];

  const experienceHtml = PRINT_CV.experience
    .map(
      (job) => `
      <article class="print-job">
        <div class="print-job-head">
          <div>
            <span class="print-job-company">${escapeHtml(job.company)}</span>
            <span class="print-job-sep"> — </span>
            <span class="print-job-role">${escapeHtml(t(job.role))}</span>
          </div>
          <span class="print-job-meta">${escapeHtml(t(job.period))} · ${escapeHtml(t(job.location))}</span>
        </div>
        <ul class="print-bullets">
          ${t(job.bullets)
            .map((b) => `<li>${escapeHtml(b)}</li>`)
            .join('')}
        </ul>
        <p class="print-stack">${escapeHtml(job.stack)}</p>
      </article>
    `
    )
    .join('');

  const skillsHtml = PRINT_CV.skills
    .map(
      (s) => `
      <div class="print-skill-row">
        <span class="print-skill-key">${escapeHtml(t(s.label))}</span>
        <span class="print-skill-val">${escapeHtml(s.value)}</span>
      </div>
    `
    )
    .join('');

  const edu = PRINT_CV.education;

  return `
    <section class="print-cv" aria-hidden="true">
      <header class="print-head">
        <div>
          <h1 class="print-name">${escapeHtml(META.name)}</h1>
          <p class="print-title">${escapeHtml(t(PRINT_CV.roleTitle))}</p>
        </div>
        <div class="print-contact">
          <div>${escapeHtml(META.email)}</div>
          <div>linkedin.com/in/daniellopezl</div>
          <div>${escapeHtml(t(META.location))}</div>
        </div>
      </header>

      <p class="print-summary">${escapeHtml(t(PRINT_CV.summary))}</p>

      <h2 class="print-section">${escapeHtml(h.experience)}</h2>
      ${experienceHtml}

      <h2 class="print-section">${escapeHtml(h.education)}</h2>
      <article class="print-job">
        <div class="print-job-head">
          <div>
            <span class="print-job-company">${escapeHtml(edu.institution)}</span>
            <span class="print-job-sep"> — </span>
            <span class="print-job-role">${escapeHtml(t(edu.degree))}</span>
          </div>
          <span class="print-job-meta">${escapeHtml(edu.period)} · ${escapeHtml(edu.location)}</span>
        </div>
        <p class="print-edu-detail">${escapeHtml(t(edu.detail))}</p>
      </article>

      <h2 class="print-section">${escapeHtml(h.skills)}</h2>
      <div class="print-skills-grid">${skillsHtml}</div>

      <h2 class="print-section">${escapeHtml(h.credentials)}</h2>
      <p class="print-cred-line">${escapeHtml(CREDENTIALS.certifications.join(' · '))}</p>
      <p class="print-stack">${escapeHtml(t(CREDENTIALS.languages))}</p>
    </section>
  `;
}

function render() {
  const app = document.getElementById('app');
  const ui = UI[state.lang];
  document.documentElement.lang = state.lang;

  app.innerHTML = `
    <div class="sheet">
      ${renderTopbar(ui)}
      ${state.route.view === '404' ? renderNotFound(ui) : renderHome(ui)}
    </div>
    ${renderPrintCv()}
  `;

  if (state.route.view === 'home') {
    requestAnimationFrame(() => syncActiveNote());
  }
}

/* ---------- Events ---------- */

document.addEventListener('click', (e) => {
  const langBtn = e.target.closest('[data-lang]');
  if (langBtn) {
    setLang(langBtn.dataset.lang);
    return;
  }

  const noteRef = e.target.closest('[data-note]');
  if (noteRef) {
    const id = noteRef.dataset.note;
    state.activeNoteId = state.activeNoteId === id ? null : id;
    syncActiveNote();
    return;
  }

  const timelineBtn = e.target.closest('[data-timeline]');
  if (timelineBtn) {
    const id = timelineBtn.dataset.timeline;
    state.expandedTimelineId = state.expandedTimelineId === id ? null : id;
    render();
    return;
  }

  const actionEl = e.target.closest('[data-action]');
  if (actionEl) {
    const action = actionEl.dataset.action;
    if (action === 'close-note') {
      state.activeNoteId = null;
      syncActiveNote();
    } else if (action === 'copy-email') {
      copyEmail();
    } else if (action === 'print') {
      window.print();
    } else if (action === 'home') {
      e.preventDefault();
      state.route = { view: 'home' };
      history.replaceState(null, '', window.location.pathname + window.location.search);
      render();
    }
    return;
  }

  if (
    window.innerWidth <= MOBILE_BREAKPOINT &&
    state.activeNoteId &&
    !e.target.closest('#mobile-note-sheet')
  ) {
    state.activeNoteId = null;
    syncActiveNote();
  }
});

document.addEventListener('mouseover', (e) => {
  if (window.innerWidth <= MOBILE_BREAKPOINT) return;
  const noteRef = e.target.closest('[data-note]');
  if (noteRef && noteRef.dataset.note !== state.activeNoteId) {
    state.activeNoteId = noteRef.dataset.note;
    syncActiveNote();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.activeNoteId) {
    state.activeNoteId = null;
    syncActiveNote();
  }
});

window.addEventListener('resize', () => {
  if (state.route.view === 'home') {
    syncActiveNote();
  }
});

window.addEventListener('hashchange', () => {
  state.route = parseHash();
  if (state.route.noteId) {
    state.activeNoteId = state.route.noteId;
  }
  render();
});

if (state.route.noteId) {
  state.activeNoteId = state.route.noteId;
}
render();

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    if (state.route.view === 'home') syncActiveNote();
  });
}
