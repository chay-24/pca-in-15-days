{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };

// saved progress (this browser only)
let P = {};
try { P = JSON.parse(localStorage.getItem('pca15') || '{}') || {}; } catch (e) { P = {}; }
P.days = P.days || {}; P.les = P.les || {}; P.known = P.known || {}; P.hist = P.hist || [];
const save = () => { try { localStorage.setItem('pca15', JSON.stringify(P)); } catch (e) {} };

const QS = window.QS.map((q, i) => ({ ...q, id: i }));
const DOM = Object.fromEntries(DOMAINS.map(d => [d.id, d]));
const LES = {};
DOMAINS.forEach(d => (L[d.id] || []).forEach(l => { LES[l.id] = { ...l, d: d.id }; }));
const CASEN = Object.fromEntries(CASES.map(c => [c.id, c.name]));
const views = ['home', 'learn', 'pick', 'cases', 'cards', 'quiz', 'cheat'];

// UI state (kept across page updates)
const U = { view: 'home', dom: 'd1', tree: 'compute', path: ['a'], trail: [], cs: 'altostrat', ci: 0, flip: false, fd: 'all', hideKnown: false, order: null, qf: 'all', qn: '20', Q: null, openDay: null, onlyWrong: false };
const R = {};

// theme
const TH = ['auto', 'light', 'dark'];
function applyTheme() {
  const t = P.theme || 'auto', root = document.documentElement;
  if (t === 'auto') { if (window.vt) root.dataset.theme = window.vt; else delete root.dataset.theme; }
  else root.dataset.theme = t;
  $('#themeBtn').textContent = 'Theme: ' + t;
}

// router
function go(scroll) {
  const h = location.hash.slice(1);
  U.view = views.includes(h) ? h : 'home';
  $$('.view').forEach(v => v.classList.toggle('on', v.id === 'v-' + U.view));
  $$('nav.tabs a').forEach(a => {
    const on = a.dataset.v === U.view;
    a.classList.toggle('on', on);
    if (on) a.parentNode.scrollLeft = Math.max(0, a.offsetLeft - 40);
  });
  if (scroll) window.scrollTo(0, 0);
  R[U.view]();
}
function show(v) { if (location.hash === '#' + v) go(true); else location.hash = '#' + v; }

/* ---------- HOME ---------- */
R.home = () => {
  $('#wbars').innerHTML = DOMAINS.map(d => `<div class="wbar"><div>${d.n}. ${esc(d.name)}<i style="width:${d.w / 25 * 100}%"></i></div><b>${d.w}%</b></div>`).join('');
  const done = PLAN.filter((p, i) => P.days[i]).length;
  $('#dayCount').textContent = `${done} of ${PLAN.length} done`;
  $('#stops').innerHTML = PLAN.map((p, i) => {
    const ls = p.ls.map(id => LES[id]).filter(Boolean);
    const open = U.openDay === i;
    const qlabel = p.q === 'mock' ? 'Start mock exam' : p.q === 'case' ? 'Open case studies' : 'Practise questions';
    return `<li class="stop${P.days[i] ? ' done' : ''}${open ? ' open' : ''}${p.x ? ' x' : ''}" style="--c:${p.c}">
      <span class="st"></span>
      <button class="sb" data-day="${i}" aria-expanded="${open}"><span class="dn">Day ${i + 1}${P.days[i] ? ' · done' : ''}</span><span class="dt">${esc(p.t)}</span></button>
      <div class="dd"><p class="small">${esc(p.tip)}</p>
      ${ls.length ? `<ul>${ls.map(l => `<li><a href="#learn" data-les="${l.id}">${esc(l.t)}</a>${P.les[l.id] ? ' ✓' : ''}</li>`).join('')}</ul>` : ''}
      <div class="row"><button class="btn ghost" data-dq="${i}">${qlabel}</button><button class="btn ${P.days[i] ? 'ghost' : 'ok'}" data-dd="${i}">${P.days[i] ? 'Mark not done' : 'Mark day done'}</button></div></div></li>`;
  }).join('');

  const ids = Object.keys(LES), ul = ids.filter(k => P.les[k]).length;
  const uk = CARDS.filter((c, i) => P.known[i]).length;
  const mocks = P.hist.filter(h => h.m === 'mock');
  const best = mocks.length ? Math.max(...mocks.map(h => Math.round(h.s / h.n * 100))) : null;
  const next = PLAN.findIndex((p, i) => !P.days[i]);
  let left = '';
  if (P.exam) {
    const [y, m, d] = P.exam.split('-').map(Number);
    const t = new Date(); t.setHours(0, 0, 0, 0);
    const n = Math.round((new Date(y, m - 1, d) - t) / 864e5);
    left = n > 0 ? `${n} day${n === 1 ? '' : 's'} left` : n === 0 ? 'Exam is today. You can do this.' : 'Exam date has passed';
  }
  $('#homeStats').innerHTML = `
   <div class="panel"><div class="mute small">Next step</div><div class="big" style="font-size:28px;margin:6px 0">${next < 0 ? 'All 15 days done' : 'Day ' + (next + 1)}</div><p class="small">${next < 0 ? 'Do another mock exam and read the cheat sheet.' : esc(PLAN[next].t)}</p>${next < 0 ? '' : `<button class="btn" data-day="${next}" data-scroll="1">Open day ${next + 1}</button>`}</div>
   <div class="panel"><label class="field" for="examDate">My exam date</label><input type="date" id="examDate" value="${esc(P.exam || '')}" style="min-height:48px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);padding:0 12px;font-size:16px;margin:6px 0;width:100%"><div class="big" style="font-size:26px">${left || 'Set your date'}</div></div>
   <div class="panel"><div class="mute small">Lessons understood</div><div class="big">${ul}<span class="mute" style="font-size:20px"> / ${ids.length}</span></div><div class="pbar" style="margin-top:10px"><i style="width:${ul / ids.length * 100}%"></i></div></div>
   <div class="panel"><div class="mute small">Flashcards known</div><div class="big">${uk}<span class="mute" style="font-size:20px"> / ${CARDS.length}</span></div><div class="pbar" style="margin-top:10px;--c:var(--green)"><i style="width:${uk / CARDS.length * 100}%"></i></div></div>
   <div class="panel"><div class="mute small">Best mock exam</div><div class="big">${best === null ? '–' : best + '%'}</div><p class="small mute" style="margin-top:8px">${best === null ? 'Try one after day 13.' : best >= 85 ? 'Exam-ready level.' : 'Aim for 85% or more.'}</p></div>`;
};

/* ---------- LEARN ---------- */
function learnChips() {
  $('#dchips').innerHTML = DOMAINS.map(d => {
    const ls = L[d.id] || [], k = ls.filter(l => P.les[l.id]).length;
    return `<button class="chip${U.dom === d.id ? ' on' : ''}" data-dom="${d.id}"><span class="dot" style="background:${d.c}"></span>${d.n}. ${esc(d.name)} <span class="small" style="opacity:.7">${k}/${ls.length}</span></button>`;
  }).join('');
}
R.learn = () => {
  learnChips();
  const d = DOM[U.dom] || DOMAINS[0], ls = L[d.id] || [];
  $('#dbody').innerHTML = `<div class="dhead" style="--c:${d.c}"><h2>Section ${d.n}: ${esc(d.name)}</h2><p class="mute">Official name: ${esc(d.full)} · about ${d.w}% of the exam</p><p>${esc(d.intro)}</p></div>
   <details class="official panel"><summary>Official exam guide topics for this section (word for word)</summary>${d.guide.map(([h, b]) => `<h4>${esc(h)}</h4>${b.length ? `<ul>${b.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`).join('')}</details>
   ${ls.map(l => `<details class="les${P.les[l.id] ? ' done' : ''}" id="les-${l.id}" style="--c:${d.c}"><summary><span class="tick"></span>${esc(l.t)}</summary><div class="lb">${l.h}<label class="got"><input type="checkbox" data-got="${l.id}" ${P.les[l.id] ? 'checked' : ''}> I understand this</label></div></details>`).join('')}
   <div class="row" style="margin-top:18px"><button class="btn" data-pq="d${d.n}">Practise Section ${d.n} questions</button>${d.n < 6 ? `<button class="btn ghost" data-dom="d${d.n + 1}" data-top="1">Next section</button>` : ''}</div>`;
  if (U.pendingLes) {
    const el = $('#les-' + U.pendingLes); U.pendingLes = null;
    if (el) { el.open = true; setTimeout(() => el.scrollIntoView({ block: 'start' }), 0); }
  }
};

/* ---------- PICK ---------- */
function outline(T, id) {
  const n = T.n[id];
  if (n.r) return `<span class="or">${esc(n.r)}</span>`;
  return `<span class="oq">${esc(n.q)}</span><ul>${n.o.map(([l, nx]) => `<li><span class="oa">${esc(l)} →</span> ${outline(T, nx)}</li>`).join('')}</ul>`;
}
R.pick = () => {
  $('#tchips').innerHTML = TREES.map(t => `<button class="chip${U.tree === t.id ? ' on' : ''}" data-tree="${t.id}">${esc(t.t)}</button>`).join('');
  const T = TREES.find(t => t.id === U.tree) || TREES[0];
  if (!T.n[U.path[U.path.length - 1]]) { U.path = [T.s]; U.trail = []; }
  const n = T.n[U.path[U.path.length - 1]];
  const box = n.r
    ? `<div class="res"><div class="mute small">Best pick</div><h3>${esc(n.r)}</h3><p>${esc(n.w)}</p><div class="trap"><b>Watch out</b><br>${esc(n.x)}</div></div>`
    : `<div class="pickq">${esc(n.q)}</div><div class="opts">${n.o.map((o, i) => `<button class="opt" data-opt="${i}">${esc(o[0])}</button>`).join('')}</div>`;
  $('#tbody').innerHTML = `<div class="pickbox">${U.trail.length ? `<div class="trail">${U.trail.map(esc).join(' → ')}</div>` : ''}${box}
   ${U.path.length > 1 ? '<div class="row" style="margin-top:14px"><button class="btn ghost" data-back>Back</button><button class="btn ghost" data-restart>Start again</button></div>' : ''}</div>
   <h3>Full map: ${esc(T.t)}</h3><div class="outline"><ul><li>${outline(T, T.s)}</li></ul></div>`;
};

/* ---------- CASES ---------- */
R.cases = () => {
  $('#cchips').innerHTML = CASES.map(c => `<button class="chip${U.cs === c.id ? ' on' : ''}" data-case="${c.id}"><span class="dot" style="background:${c.c}"></span>${esc(c.name)}</button>`).join('');
  const C = CASES.find(c => c.id === U.cs) || CASES[0];
  const nq = QS.filter(q => q.c === C.id).length;
  $('#cbody').innerHTML = `<div class="dhead" style="--c:${C.c}"><h2>${esc(C.name)}</h2><p style="font-size:19px;margin:0">${esc(C.one)}</p></div>
   <div class="grid2"><div><h3>The story</h3><p>${esc(C.story)}</p></div><div class="panel"><h3>What they have today</h3><ul style="margin:0;padding-left:20px">${C.now.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
   <h3 style="margin-top:22px">They need → use this</h3>
   <div class="need"><div class="h">They need</div><div class="h">Use this</div>${C.map.map(([a, b]) => `<div>${esc(a)}</div><div>${esc(b)}</div>`).join('')}</div>
   <div class="key"><b>Exam tips for ${esc(C.name)}</b><ul style="margin:6px 0 0;padding-left:20px">${C.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
   <div class="row"><button class="btn" data-pq="${C.id}">Practise ${nq} ${esc(C.name)} questions</button><a class="btn ghost" style="display:inline-flex;align-items:center;text-decoration:none" href="${esc(C.url)}">Read the official case (PDF)</a></div>`;
};

/* ---------- FLASHCARDS ---------- */
function deck() {
  let dk = CARDS.map((c, i) => i).filter(i => (U.fd === 'all' || String(CARDS[i][0]) === U.fd) && (!U.hideKnown || !P.known[i]));
  if (U.order) { const set = new Set(dk); dk = U.order.filter(i => set.has(i)); }
  return dk;
}
R.cards = () => {
  const dk = deck();
  if (U.ci >= dk.length) U.ci = 0;
  const i = dk[U.ci], c = CARDS[i];
  const known = CARDS.filter((x, j) => P.known[j]).length;
  $('#fbody').innerHTML = `<div class="row">
     <label class="field" for="fd" style="display:flex;gap:8px;align-items:center">Section <select id="fd"><option value="all">All sections</option>${DOMAINS.map(d => `<option value="${d.n}" ${U.fd === String(d.n) ? 'selected' : ''}>${d.n}. ${esc(d.name)}</option>`).join('')}</select></label>
     <label class="chip"><input type="checkbox" id="hk" ${U.hideKnown ? 'checked' : ''} style="width:20px;height:20px"> Hide cards I know</label>
     <button class="chip" data-shuf>${U.order ? 'Unshuffle' : 'Shuffle'}</button>
     <button class="chip" data-resetk>Reset known</button></div>
   <p class="mute small" style="margin-top:10px">${known} of ${CARDS.length} known · card ${dk.length ? U.ci + 1 : 0} of ${dk.length}</p>
   ${c ? `<button class="fc${U.flip ? ' back' : ''}" data-flip style="--c:${DOMAINS[c[0] - 1].c}" aria-label="Flip card"><small>${U.flip ? esc(c[1]) : 'Section ' + c[0] + ' · tap to see the meaning'}</small>${esc(U.flip ? c[2] : c[1])}</button>
   <div class="row" style="justify-content:space-between"><button class="btn ghost" data-prev>Previous</button><div class="row"><button class="btn ghost" data-again>Again</button><button class="btn ok" data-know>${P.known[i] ? 'Known ✓' : 'I know it'}</button></div><button class="btn ghost" data-next>Next</button></div>`
   : '<div class="panel">Every card in this set is marked as known. Untick "Hide cards I know", or reset.</div>'}`;
};
function cardMove(step) { const n = deck().length; if (!n) return; U.ci = (U.ci + step + n) % n; U.flip = false; R.cards(); }

/* ---------- QUIZ ---------- */
function filterIds(f) {
  return QS.filter(q => f === 'all' ? true : f === 'case' ? !!q.c : /^d\d$/.test(f) ? q.d === +f.slice(1) : q.c === f).map(q => q.id);
}
function filterLabel(f) {
  if (f === 'all') return 'All sections';
  if (f === 'case') return 'All case studies';
  if (f === 'mock') return 'Mock exam';
  if (f === 'retry') return 'Wrong answers';
  if (/^d\d$/.test(f)) return 'Section ' + f.slice(1);
  return CASEN[f] || f;
}
function mockIds() {
  const cs = shuffle(CASES.map(c => c.id)).slice(0, 2);
  const caseQ = shuffle(QS.filter(q => cs.includes(q.c)).map(q => q.id)).slice(0, 14);
  const need = 50 - caseQ.length;
  const raw = DOMAINS.map(d => d.w / 100 * need), cnt = raw.map(Math.floor);
  let rest = need - cnt.reduce((a, b) => a + b, 0);
  raw.map((r, i) => [r - Math.floor(r), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (rest > 0) { cnt[i]++; rest--; } });
  let ids = [];
  DOMAINS.forEach((d, i) => { ids = ids.concat(shuffle(QS.filter(q => !q.c && q.d === d.n).map(q => q.id)).slice(0, cnt[i])); });
  return shuffle(ids.concat(caseQ));
}
function startQuiz(mode, f, count, given) {
  let ids;
  if (given) ids = shuffle(given);
  else if (mode === 'mock') ids = mockIds();
  else { ids = shuffle(filterIds(f)); if (count !== 'all') ids = ids.slice(0, +count); }
  const perm = {};
  ids.forEach(id => { perm[id] = shuffle(QS[id].o.map((_, i) => i)); });
  U.Q = { mode, f: mode === 'mock' ? 'mock' : f, ids, i: 0, ans: {}, chk: {}, flag: {}, perm, end: mode === 'mock' ? Date.now() + 120 * 60000 : 0, done: false, ask: false };
  show('quiz');
}
const same = (a, b) => a.length === b.length && a.every(x => b.includes(x));
function finish() {
  const Q = U.Q; let s = 0; const by = {};
  Q.ids.forEach(id => {
    const q = QS[id], ok = same(Q.ans[id] || [], q.a);
    by[q.d] = by[q.d] || [0, 0]; by[q.d][1]++; if (ok) { s++; by[q.d][0]++; }
  });
  Q.done = true; Q.ask = false; Q.res = { s, n: Q.ids.length, by };
  P.hist.push({ t: Date.now(), m: Q.mode, f: Q.f, s, n: Q.ids.length });
  if (P.hist.length > 50) P.hist = P.hist.slice(-50);
  save(); R.quiz(); window.scrollTo(0, 0);
}
function quizSetup() {
  const opts = [['all', 'All sections']].concat(DOMAINS.map(d => ['d' + d.n, `Section ${d.n}: ${d.name}`]), [['case', 'All case studies']], CASES.map(c => [c.id, 'Case: ' + c.name]));
  const hist = P.hist.slice(-8).reverse();
  $('#qbody').innerHTML = `<p class="mute">${QS.length} practice questions written for this site in the style of the real exam. Every answer has an explanation. Answer order is mixed each time.</p>
   <div class="grid2">
    <div class="panel"><h3>Practice</h3><p class="small mute">See the answer and explanation after each question.</p>
     <label class="field" for="qf">Questions from</label><select id="qf" style="width:100%">${opts.map(([v, l]) => `<option value="${v}" ${U.qf === v ? 'selected' : ''}>${esc(l)} (${filterIds(v).length})</option>`).join('')}</select>
     <label class="field" for="qn" style="margin-top:12px">How many</label><select id="qn" style="width:100%">${['10', '20', '40', 'all'].map(v => `<option value="${v}" ${U.qn === v ? 'selected' : ''}>${v === 'all' ? 'All of them' : v}</option>`).join('')}</select>
     <button class="btn" style="margin-top:16px" data-qstart>Start practice</button></div>
    <div class="panel"><h3>Mock exam</h3><p class="small mute">50 questions, a 2-hour timer, and 2 random case studies, mixed like the real exam. You see answers at the end.</p>
     <button class="btn" data-mock>Start mock exam</button>
     <p class="small mute" style="margin-top:14px">Tip: on a computer, press A–D to choose and Enter to go on.</p></div>
   </div>
   ${hist.length ? `<h3 style="margin-top:26px">Your recent results</h3><div class="hbars">${hist.map(h => { const p = Math.round(h.s / h.n * 100); return `<div class="hb"><span>${new Date(h.t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} · ${esc(filterLabel(h.f))}</span><div><i style="width:${p}%;--c:${p >= 85 ? 'var(--green)' : p >= 70 ? 'var(--amber)' : 'var(--red)'}"></i><em>${h.s} of ${h.n} · ${p}%</em></div></div>`; }).join('')}</div>` : ''}`;
}
function quizQuestion() {
  const Q = U.Q, id = Q.ids[Q.i], q = QS[id], pm = Q.perm[id], sel = Q.ans[id] || [];
  const practice = Q.mode === 'practice', checked = practice && Q.chk[id], multi = q.a.length > 1;
  const ok = same(sel, q.a), last = Q.i === Q.ids.length - 1;
  const unanswered = Q.ids.filter(x => !(Q.ans[x] || []).length).length;
  $('#qbody').innerHTML = `<div class="qnav"><div><b>${practice ? 'Practice · ' + esc(filterLabel(Q.f)) : 'Mock exam'}</b><br><span class="mute small">Question ${Q.i + 1} of ${Q.ids.length}</span></div>
     ${practice ? '' : `<div class="timer" id="timer" aria-label="Time left">${fmt(Q.end - Date.now())}</div>`}
     <button class="btn ghost" data-qend>${practice ? 'End practice' : 'Finish exam'}</button></div>
   ${Q.ask ? `<div class="trap" style="margin-top:12px"><b>${practice ? 'End this practice now?' : 'Finish the exam now?'}</b><br>${unanswered ? `${unanswered} question${unanswered === 1 ? ' is' : 's are'} not answered yet. ` : ''}<div class="row" style="margin-top:8px"><button class="btn" data-qfinish>Yes, show results</button><button class="btn ghost" data-qcancel>Keep going</button></div></div>` : ''}
   <div class="grid-n">${Q.ids.map((x, j) => { let c = ''; if (j === Q.i) c += ' cur'; const a = (Q.ans[x] || []).length; if (practice && Q.chk[x]) c += same(Q.ans[x], QS[x].a) ? ' r' : ' w'; else if (a) c += ' a'; if (Q.flag[x]) c += ' f'; return `<button class="${c.trim()}" data-qgo="${j}" aria-label="Question ${j + 1}">${j + 1}</button>`; }).join('')}</div>
   <div class="qcard"><div class="qmeta"><span>Section ${q.d}: ${esc(DOMAINS[q.d - 1].name)}</span>${q.c ? `<span>Case study: ${esc(CASEN[q.c])}</span>` : ''}${multi ? `<span style="color:var(--blue)">Pick ${q.a.length} answers</span>` : ''}</div>
    <div class="qtext">${esc(q.q)}</div>
    ${pm.map((oi, k) => { let c = 'qo'; if (sel.includes(oi)) c += ' sel'; if (checked) { if (q.a.includes(oi)) c += ' right'; else if (sel.includes(oi)) c += ' wrong'; } return `<button class="${c}" data-o="${oi}" ${checked ? 'disabled' : ''} aria-pressed="${sel.includes(oi)}"><span class="l">${'ABCDEF'[k]}</span><span>${esc(q.o[oi])}</span></button>`; }).join('')}
    ${checked ? `<div class="expl" style="border-color:${ok ? 'var(--green)' : 'var(--red)'}"><b>${ok ? 'Correct.' : 'Not quite.'}</b> ${esc(q.e)}</div>` : ''}
   </div>
   <div class="qnav"><button class="btn ghost" data-qprev ${Q.i === 0 ? 'disabled' : ''}>Previous</button>
    ${practice ? '' : `<button class="btn ghost" data-flag>${Q.flag[id] ? 'Remove flag' : 'Flag for review'}</button>`}
    ${practice && !checked ? `<button class="btn" data-check ${sel.length ? '' : 'disabled'}>Check answer</button>` : `<button class="btn" data-qnext>${last ? (practice ? 'See results' : 'Finish exam') : 'Next'}</button>`}</div>`;
}
function quizResults() {
  const Q = U.Q, { s, n, by } = Q.res, pct = Math.round(s / n * 100);
  const wrong = Q.ids.filter(id => !same(Q.ans[id] || [], QS[id].a));
  const msg = pct >= 85 ? 'Great work. This is exam-ready level. Keep it up with another set.' : pct >= 70 ? 'Close. Read the explanations below, then re-read the lessons for your weakest section.' : 'Keep going. Re-read the lessons for the sections with short bars, then try again.';
  const list = (U.onlyWrong ? wrong : Q.ids);
  $('#qbody').innerHTML = `<div class="panel" style="border-left:10px solid ${pct >= 85 ? 'var(--green)' : pct >= 70 ? 'var(--amber)' : 'var(--red)'}"><div class="mute small">${esc(Q.mode === 'mock' ? 'Mock exam' : 'Practice · ' + filterLabel(Q.f))}</div><div class="big" style="margin:6px 0">${pct}%</div><p style="margin:0">${s} of ${n} correct. ${msg}</p></div>
   <h3 style="margin-top:22px">By section</h3>
   <div class="hbars">${DOMAINS.map(d => { const b = by[d.n]; if (!b) return ''; const p = Math.round(b[0] / b[1] * 100); return `<div class="hb"><span>${d.n}. ${esc(d.name)}</span><div><i style="width:${Math.max(p, 2)}%;--c:${d.c}"></i><em>${b[0]} of ${b[1]} · ${p}%</em></div></div>`; }).join('')}</div>
   <div class="row"><button class="btn" data-retry ${wrong.length ? '' : 'disabled'}>Practise the ${wrong.length} I got wrong</button><button class="btn ghost" data-qnew>New quiz</button></div>
   <h3 style="margin-top:26px">Review answers</h3>
   <label class="chip"><input type="checkbox" id="onlyWrong" ${U.onlyWrong ? 'checked' : ''} style="width:20px;height:20px"> Show only wrong answers</label>
   ${list.map(id => { const q = QS[id], a = Q.ans[id] || [], ok = same(a, q.a); return `<div class="qcard"><div class="qmeta"><span style="color:${ok ? 'var(--green)' : 'var(--red)'}">${ok ? 'Correct' : a.length ? 'Wrong' : 'Not answered'}</span><span>Section ${q.d}</span>${q.c ? `<span>${esc(CASEN[q.c])}</span>` : ''}</div><div class="qtext" style="font-size:17px">${esc(q.q)}</div>
     ${a.length && !ok ? `<p class="small"><b>Your answer:</b> ${a.map(i => esc(q.o[i])).join(' + ')}</p>` : ''}<p class="small"><b>Right answer:</b> ${q.a.map(i => esc(q.o[i])).join(' + ')}</p><div class="expl">${esc(q.e)}</div></div>`; }).join('')}`;
}
R.quiz = () => { const Q = U.Q; if (!Q) quizSetup(); else if (Q.done) quizResults(); else quizQuestion(); };
function pickOption(oi) {
  const Q = U.Q, id = Q.ids[Q.i], q = QS[id];
  if (Q.mode === 'practice' && Q.chk[id]) return;
  let sel = (Q.ans[id] || []).slice();
  if (q.a.length > 1) { if (sel.includes(oi)) sel = sel.filter(x => x !== oi); else { sel.push(oi); if (sel.length > q.a.length) sel.shift(); } }
  else sel = [oi];
  Q.ans[id] = sel; quizQuestion();
}
function quizNext() { const Q = U.Q; if (Q.i < Q.ids.length - 1) { Q.i++; quizQuestion(); window.scrollTo(0, $('#qbody').offsetTop - 60); } else finish(); }

setInterval(() => {
  const Q = U.Q;
  if (!Q || Q.mode !== 'mock' || Q.done) return;
  const t = Q.end - Date.now();
  if (t <= 0) { finish(); return; }
  const el = $('#timer'); if (el) el.textContent = fmt(t);
}, 1000);

/* ---------- CHEAT ---------- */
R.cheat = () => { const b = $('#cheatBody'); if (!b.dataset.done) { b.insertAdjacentHTML('beforeend', CHEAT); b.dataset.done = 1; } };

/* ---------- EVENTS ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('button, a[data-les]'); if (!t) return;
  const d = t.dataset;
  if (t.id === 'themeBtn') { P.theme = TH[(TH.indexOf(P.theme || 'auto') + 1) % 3]; save(); applyTheme(); return; }
  // home
  if (d.day !== undefined) { const i = +d.day; U.openDay = U.openDay === i && !d.scroll ? null : i; if (U.view !== 'home') { show('home'); } else R.home(); if (d.scroll) { const li = $$('.stop')[i]; if (li) li.scrollIntoView({ block: 'center' }); } return; }
  if (d.dd !== undefined) { const i = +d.dd; if (P.days[i]) delete P.days[i]; else P.days[i] = 1; save(); R.home(); return; }
  if (d.dq !== undefined) { const p = PLAN[+d.dq]; if (p.q === 'mock') startQuiz('mock'); else if (p.q === 'case') show('cases'); else startQuiz('practice', p.q, '10'); return; }
  if (d.les) { e.preventDefault(); U.dom = LES[d.les].d; U.pendingLes = d.les; show('learn'); return; }
  // learn
  if (d.dom) { U.dom = d.dom; R.learn(); if (d.top) window.scrollTo(0, $('#dchips').offsetTop - 70); return; }
  if (d.pq) { startQuiz('practice', d.pq, 'all'); return; }
  // pick
  if (d.tree) { U.tree = d.tree; const T = TREES.find(x => x.id === d.tree); U.path = [T.s]; U.trail = []; R.pick(); return; }
  if (d.opt !== undefined) { const T = TREES.find(x => x.id === U.tree), n = T.n[U.path[U.path.length - 1]], o = n.o[+d.opt]; U.path.push(o[1]); U.trail.push(o[0]); R.pick(); return; }
  if (d.back !== undefined) { U.path.pop(); U.trail.pop(); R.pick(); return; }
  if (d.restart !== undefined) { U.path = [U.path[0]]; U.trail = []; R.pick(); return; }
  // cases
  if (d.case) { U.cs = d.case; R.cases(); return; }
  // cards
  if (d.flip !== undefined) { U.flip = !U.flip; R.cards(); return; }
  if (d.next !== undefined) { cardMove(1); return; }
  if (d.prev !== undefined) { cardMove(-1); return; }
  if (d.again !== undefined) { const i = deck()[U.ci]; delete P.known[i]; save(); cardMove(1); return; }
  if (d.know !== undefined) { const i = deck()[U.ci]; P.known[i] = 1; save(); if (U.hideKnown) { U.flip = false; R.cards(); } else cardMove(1); return; }
  if (d.shuf !== undefined) { U.order = U.order ? null : shuffle(CARDS.map((c, i) => i)); U.ci = 0; U.flip = false; R.cards(); return; }
  if (d.resetk !== undefined) { P.known = {}; save(); R.cards(); return; }
  // quiz
  if (d.qstart !== undefined) { startQuiz('practice', U.qf, U.qn); return; }
  if (d.mock !== undefined) { startQuiz('mock'); return; }
  if (d.o !== undefined) { pickOption(+d.o); return; }
  if (d.check !== undefined) { U.Q.chk[U.Q.ids[U.Q.i]] = 1; quizQuestion(); return; }
  if (d.qnext !== undefined) { quizNext(); return; }
  if (d.qprev !== undefined) { if (U.Q.i > 0) { U.Q.i--; quizQuestion(); } return; }
  if (d.qgo !== undefined) { U.Q.i = +d.qgo; quizQuestion(); return; }
  if (d.flag !== undefined) { const id = U.Q.ids[U.Q.i]; U.Q.flag[id] = !U.Q.flag[id]; quizQuestion(); return; }
  if (d.qend !== undefined) { U.Q.ask = true; quizQuestion(); return; }
  if (d.qcancel !== undefined) { U.Q.ask = false; quizQuestion(); return; }
  if (d.qfinish !== undefined) { finish(); return; }
  if (d.retry !== undefined) { const Q = U.Q; const wrong = Q.ids.filter(id => !same(Q.ans[id] || [], QS[id].a)); startQuiz('practice', 'retry', 'all', wrong); return; }
  if (d.qnew !== undefined) { U.Q = null; U.onlyWrong = false; R.quiz(); return; }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.got) { const id = t.dataset.got; if (t.checked) P.les[id] = 1; else delete P.les[id]; save(); const el = $('#les-' + id); if (el) el.classList.toggle('done', t.checked); learnChips(); return; }
  if (t.id === 'fd') { U.fd = t.value; U.ci = 0; U.flip = false; R.cards(); return; }
  if (t.id === 'hk') { U.hideKnown = t.checked; U.ci = 0; U.flip = false; R.cards(); return; }
  if (t.id === 'qf') { U.qf = t.value; return; }
  if (t.id === 'qn') { U.qn = t.value; return; }
  if (t.id === 'examDate') { P.exam = t.value; save(); R.home(); return; }
  if (t.id === 'onlyWrong') { U.onlyWrong = t.checked; quizResults(); return; }
});
document.addEventListener('keydown', e => {
  if (e.target.matches('input, select, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
  if (U.view === 'cards') {
    if (e.key === ' ') { e.preventDefault(); U.flip = !U.flip; R.cards(); }
    else if (e.key === 'ArrowRight') cardMove(1);
    else if (e.key === 'ArrowLeft') cardMove(-1);
  } else if (U.view === 'quiz' && U.Q && !U.Q.done) {
    const k = e.key.toLowerCase(), idx = 'abcdef'.indexOf(k);
    const id = U.Q.ids[U.Q.i], pm = U.Q.perm[id];
    if (idx >= 0 && idx < pm.length && k.length === 1) { pickOption(pm[idx]); }
    else if (e.key === 'Enter' && !e.target.matches('button')) {
      if (U.Q.mode === 'practice' && !U.Q.chk[id]) { if ((U.Q.ans[id] || []).length) { U.Q.chk[id] = 1; quizQuestion(); } }
      else quizNext();
    }
  }
});
addEventListener('claude:export', e => {
  const x = e.detail; if (!x || !x.setRows) return;
  x.setRows('#fbody', CARDS.map(c => ({ Section: String(c[0]), Term: c[1], Meaning: c[2] })));
  x.setRows('#qbody', QS.map(q => ({ Section: String(q.d), Case: q.c ? CASEN[q.c] : '', Question: q.q, Options: q.o.join(' | '), Answer: q.a.map(i => q.o[i]).join(' | '), Explanation: q.e })));
});
addEventListener('hashchange', () => go(true));

// boot
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => U);
const boot = data => {
  if (data && typeof data === 'object') Object.keys(U).forEach(k => { if (k in data) U[k] = data[k]; });
  applyTheme(); go(false);
};
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data || {});
}
