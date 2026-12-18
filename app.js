(function() {
  if (!document.fonts) {
    document.documentElement.classList.remove("fonts-pending");
    return;
  }
  var root = document.documentElement;
  root.classList.add('fonts-pending');
  var done = false;
  function reveal(fallback) {
    if (done)return;
    done = true;
    if (fallback)root.classList.add('fonts-fallback');
    root.classList.remove('fonts-pending');
  }
  var timeout = setTimeout(function() {
    reveal(true)
  }, 1200);
  document.addEventListener('DOMContentLoaded', function() {
    var specs = [400, 500, 600, 700, 800].map(function(w) {
      return w + ' 16px "DM Sans"'
    }).concat([500, 600, 700].map(function(w) {
      return w + ' 16px "Space Grotesk"'
    }));
    Promise.all(specs.map(function(f) {
      return document.fonts.load(f, 'Matematická úroveň příklady 123 čřž');
    })).then(function(results) {
      clearTimeout(timeout);
      reveal(results.some(function(r) {
        return !r.length
      }));
    }, function() {
      clearTimeout(timeout);
      reveal(true);
    });
  }, {once: true});
})();
const $ = id => document.getElementById(id);
function fillExercise(pattern, ...values) {
  return pattern.replace(/\{(\d+)\}/g, (_, i) => String(values[Number(i)]));
}
document.querySelectorAll('[data-show-page]').forEach(button => button.addEventListener('click', () => showPage(button.dataset.showPage)));
function extraQuestion(t) {
  const g = t.grades[0], lim = [0, 20, 100, 1000, 1000000, 1000000][g] || 1000, max = Math.max(5, Math.floor(lim *( level === 'easy' ? .5 : level === 'medium' ? .75 : 1))), a = rand(1, max - 1), b = rand(1, max - a), c = rand(2, 10), d = rand(2, 10);
  let text, ans, hint;
  const set = (x, y, z) => {
    text = x;
    ans = y;
    hint = z
  };
  const svg = (body) => `<svg class="visual-math" viewBox="0 0 240 120" role="img" aria-label="Obrázek k úloze">${body}</svg>`;
  switch (t.kind) {
    case 'add':
    case 'written':
    if (sub === 'Násobení')set(`${a} × ${c}`, a * c, exerciseTexts.written_hint_1); else if (sub === 'Dělení')set(`${a*c} ÷ ${c}`, a, exerciseTexts.written_hint_2); else if (sub === 'Odčítání')set(`${a+b} − ${b}`, a, exerciseTexts.written_hint_3); else if (sub === 'Chybějící číslo')set(rand(0, 1) ? `${a} + ? = ${a+b}` : `? + ${a} = ${a+b}`, b, exerciseTexts.written_hint_4); else set(`${a} + ${b}`, a + b, exerciseTexts.written_hint_5);
    break;
    case 'compare':
    if (sub === 'Číselná osa') {
      let x = rand(0, lim - 2);
      set(`${x} → ? → ${x+2}`, x + 1, exerciseTexts.compare_hint_1)
    } else {
      let x = rand(0, max), y = rand(0, 4) === 0 ? x : rand(0, max);
      set(fillExercise(exerciseTexts.compare_question_1, x, y), x > y ? '>' : x < y ? '<' : '=', exerciseTexts.compare_hint_2);
    }
    break;
    case 'sequence':
    {
      let k = g === 1 ?( level === 'easy' ? 1 : rand(1, 2) ): rand(1, Math.min(10, Math.floor(max / 4))), x = rand(0, Math.max(0, max - 4 * k)), v = Array.from({length: 5}, (_, i) => x + i * k);
      if (rand(0, 1))v.reverse();
      let missing = rand(1, 3), answer = v[missing];
      v[missing] = '?';
      set(v.join(', '), answer, fillExercise(exerciseTexts.sequence_hint_1, k));
      break;
    }
    case 'money':
    set(sub === 'Nákup' ? fillExercise(exerciseTexts.money_question_1, a, b) : fillExercise(exerciseTexts.money_question_2, a + b, b), sub === 'Nákup' ? a + b : a, exerciseTexts.money_hint_1);
    break;
    case 'clock':
    {
      let h = rand(1, 12), m = g === 1 ? 0 : g === 2 ? rand(0, 11) * 5 : rand(0, 59);
      if (sub === 'Časový rozdíl') {
        let delta = g === 1 ? [15, 30, 45, 60][rand(0, 3)] : rand(1, 12) * 5;
        set(fillExercise(exerciseTexts.clock_question_1, h, h + Math.floor(delta / 60), String(delta % 60).padStart(2, '0')), delta, exerciseTexts.clock_hint_1);
        break;
      }
      let hand = (ang, len) => `<line x1="120" y1="60" x2="${120+Math.sin(ang)*len}" y2="${60-Math.cos(ang)*len}" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`;
      set(exerciseTexts.clock_question_2 + svg(`<circle cx="120" cy="60" r="53" fill="none" stroke="currentColor"/>${Array.from({length:12},(_,i)=>`<text x="${120+Math.sin(i*Math.PI/6)*43}" y="${64-Math.cos(i*Math.PI/6)*43}" text-anchor="middle" fill="currentColor" font-size="10">${i||12}</text>`).join('')}${hand((h+m/60)*Math.PI/6,24)}${hand(m*Math.PI/30,36)}`), `${h}:${String(m).padStart(2,'0')}`, exerciseTexts.clock_hint_2);
      break;
    }
    case 'shapes':
    {
      let n = rand(3, 6);
      set(exerciseTexts.shapes_question_1 +( rand(0, 1) ? exerciseTexts.shapes_question_2 : exerciseTexts.shapes_question_3) + exerciseTexts.shapes_question_4 + svg(`<polygon points="${Array.from({length:n},(_,i)=>`${120+48*Math.sin(i*2*Math.PI/n)},${60-48*Math.cos(i*2*Math.PI/n)}`).join(' ')}" fill="#8debdc55" stroke="currentColor" stroke-width="2"/>`), n, exerciseTexts.shapes_hint_1);
      break;
    }
    case 'multiply':
    {
      let x = g === 2 ? [2, 3, 4, 5, 10][rand(0, 4)] : c;
      set(sub === 'Dělení' ? `${x*d} ÷ ${x}` : `${x} × ${d}`, sub === 'Dělení' ? d : x * d, exerciseTexts.multiply_hint_1);
      break;
    }
    case 'symmetry':
    {
      let n = rand(3, 8);
      if (sub === 'Středová souměrnost')set(fillExercise(exerciseTexts.symmetry_question_1, c), -c, exerciseTexts.symmetry_hint_1); else set(fillExercise(exerciseTexts.symmetry_question_2, n), n, exerciseTexts.symmetry_hint_2);
      break;
    }
    case 'blocks':
    set(fillExercise(exerciseTexts.blocks_question_1, c, d), c * d, exerciseTexts.blocks_hint_1);
    break;
    case 'order':
    set(sub === 'Závorky' ? `(${c} + ${d}) × 2` : `${c} × ${d%2?10:100}`, sub === 'Závorky' ? (c + d )* 2 : c *( d % 2 ? 10 : 100), exerciseTexts.order_hint_1);
    break;
    case 'round':
    {
      let k = sub === 'Stovky' ? 100 : 10;
      set(fillExercise(exerciseTexts.round_question_1, a, sub.toLowerCase()), Math.round(a / k) * k, exerciseTexts.round_hint_1);
      break;
    }
    case 'measure':
    case 'areaunit':
    {
      let pair = t.kind === 'areaunit' ? ['m²', 'dm²', 100] : sub === 'Hmotnost' ? ['kg', 'g', 1000] : sub === 'Čas' ? ['h', 'min', 60] : ['m', 'cm', 100];
      set(fillExercise(exerciseTexts.areaunit_question_1, c, pair[0], pair[1]), c * pair[2], `1 ${pair[0]} = ${pair[2]} ${pair[1]}.`);
      break;
    }
    case 'parts':
    set(exerciseTexts.parts_question_1 + svg(Array.from({length: c}, (_, i) => `<rect x="${10+i*220/c}" y="35" width="${220/c-2}" height="50" fill="${i===0?'#8debdc':'#ffffff20'}" stroke="currentColor"/>`).join('')), `1/${c}`, exerciseTexts.parts_hint_1);
    break;
    case 'graph':
    set(exerciseTexts.graph_question_1 + svg(`<rect x="55" y="${100-(c+d)*4}" width="45" height="${(c+d)*4}" fill="#8debdc"/><rect x="140" y="${100-c*4}" width="45" height="${c*4}" fill="#b9a5ff"/><g fill="currentColor" text-anchor="middle"><text x="77" y="${95-(c+d)*4}">${c+d}</text><text x="162" y="${95-c*4}">${c}</text><text x="77" y="115">A</text><text x="162" y="115">B</text></g>`), d, exerciseTexts.graph_hint_1);
    break;
    case 'word':
    set(fillExercise(exerciseTexts.word_question_1, c, d), c * d, exerciseTexts.word_hint_1);
    break;
    case 'area':
    set(fillExercise(exerciseTexts.area_question_1, c, d, sub.toLowerCase()), sub === 'Obvod' ? 2 *( c + d) : c * d, exerciseTexts.area_hint_1);
    break;
    case 'roman':
    {
      let n = rand(1, 99), v = n, r = '';
      for (const [k, l] of [[90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']])while (v >= k) {
        r += l;
        v -= k;
      }
      set(fillExercise(exerciseTexts.roman_question_1, r), n, exerciseTexts.roman_hint_1);
      break;
    }
    case 'average':
    if (sub === 'Kombinace')set(fillExercise(exerciseTexts.average_question_1, c, d), c * d, exerciseTexts.average_hint_1); else set(fillExercise(exerciseTexts.average_question_2, sub, a, a + c, a + 2 * c), a + c, exerciseTexts.average_hint_2);
    break;
    case 'divisible':
    if (sub === 'NSD')set(fillExercise(exerciseTexts.divisible_question_1, c * d, c *( d + 1)), c, exerciseTexts.divisible_hint_1); else if (sub === 'Prvočísla') {
      let n = rand(2, 99);
      set(fillExercise(exerciseTexts.divisible_question_2, n), Array.from({length: Math.max(0, Math.floor(Math.sqrt(n)) - 1)}, (_, i) => i + 2).some(k => n % k === 0) ? 'ne' : 'ano', exerciseTexts.divisible_hint_2);
    } else set(fillExercise(exerciseTexts.divisible_question_3, a, c), a % c === 0 ? 'ano' : 'ne', exerciseTexts.divisible_hint_3);
    break;
    case 'angles':
    set(fillExercise(exerciseTexts.angles_question_1, c * 5, d * 5), 180 - c * 5 - d * 5, exerciseTexts.angles_hint_1);
    break;
    case 'similar':
    set(sub === 'Shodnost' ? fillExercise(exerciseTexts.similar_question_1, c) : fillExercise(exerciseTexts.similar_question_2, c, d), sub === 'Shodnost' ? c : c * d, exerciseTexts.similar_hint_1);
    break;
    case 'pyth':
    set(sub === 'Přepona' ? fillExercise(exerciseTexts.pyth_question_1, 3 * c, 4 * c) : fillExercise(exerciseTexts.pyth_question_2, 5 * c, 3 * c), sub === 'Přepona' ? 5 * c : 4 * c, 'a² + b² = c².');
    break;
    case 'algebra':
    set(sub === 'Dosazování' ? fillExercise(exerciseTexts.algebra_question_1, c, d, a) : fillExercise(exerciseTexts.algebra_question_2, c, d), sub === 'Dosazování' ? c * a + d : c + d, exerciseTexts.algebra_hint_1);
    break;
    case 'circle':
    if (sub === 'Tečna')set(exerciseTexts.circle_question_1, 90, exerciseTexts.circle_hint_1); else set(fillExercise(exerciseTexts.circle_question_2, c, sub === 'Objem' ? `, výška ${d} cm` : '', sub.toLowerCase()), sub === 'Obvod' ? 2 * c : sub === 'Obsah' ? c * c : c * c * d, 'O=2πr, S=πr², V=πr²h.');
    break;
    case 'systems':
    set(fillExercise(exerciseTexts.systems_question_1, c + d, c - d), c, exerciseTexts.systems_hint_1);
    break;
    case 'functions':
    set(sub === 'Nulový bod' ? fillExercise(exerciseTexts.functions_question_1, c, c * d) : fillExercise(exerciseTexts.functions_question_2, c, d, a), sub === 'Nulový bod' ? d : c * a + d, exerciseTexts.functions_hint_1);
    break;
    case 'rational':
    set(sub === 'Podmínka' ? fillExercise(exerciseTexts.rational_question_1, c) : fillExercise(exerciseTexts.rational_question_2, c * d, d - 1), c, exerciseTexts.rational_hint_1);
    break;
    case 'trig':
    set(fillExercise(exerciseTexts.trig_question_1, 3 * c, 4 * c, 5 * c, sub.toLowerCase()), sub === 'Sinus' ? .6 : sub === 'Kosinus' ? .8 : .75, exerciseTexts.trig_hint_1);
    break;
    case 'finance':
    set(fillExercise(exerciseTexts.finance_question_1, a * 100, c), a * c, exerciseTexts.finance_hint_1);
    break;
  }
  return {display: text, ans: String(ans), hint, type: sub};
}
let topic = 'fractions', sub = 'Všechny druhy', level = 'easy', q = null, attempts = 0, session = 0, sessionCorrect = 0, locked = false, retryUsed = false;
let stats = JSON.parse(localStorage.getItem('matikLabStats') || '{"xp":0,"correct":0,"attempts":0,"streak":0,"best":0}');
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const frac = (a, b) => {
  if (b < 0) {
    a = -a;
    b = -b
  }
  let g = gcd(a, b) || 1;
  return [a / g, b / g]
};
const F = (a, b) => `<span class="frac"><sup>${a}</sup><sub>${b}</sub></span>`;
const rand = (a, b) => Math.floor(Math.random() *( b - a + 1)) + a;
function save() {
  localStorage.setItem('matikLabStats', JSON.stringify(stats));
  renderStats()
}
function dayKey(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function recordDaily() {
  stats.days = stats.days || {};
  const k = dayKey();
  stats.days[k] = (stats.days[k] || 0 )+ 1;
}
function setMarkupIfChanged(el, markup) {
  if (el._matikMarkup !== markup) {
    el.innerHTML = markup;
    el._matikMarkup = markup;
  }
}
function updateFlame(n, days) {
  const el = $('dailyFlame');
  if (!el)return;
  let best = 0, run = 0, prev = null;
  for (const k of Object.keys(days).filter(k => days[k] > 0 && /^\d{4}-\d{2}-\d{2}$/.test(k)).sort()) {
    const t = Date.parse(k);
    run = prev !== null && t - prev === 86400000 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = t;
  }
  $('flameCount').textContent = n;
  $('flameUnit').textContent = n === 1 ? 'den' : n >= 2 && n <= 4 ? 'dny' : 'dní';
  $('flameBest').textContent = best;
  el.classList.toggle('active', n > 0);
  $('streakStatus').textContent = days[dayKey()] ? 'Dnes máš splněno.' : 'Dnes zatím bez vyřešené úlohy.';
  setMarkupIfChanged($('flameWeek'), Array.from({length: 7}, (_, j) => {
    const off = j - 6, d = new Date();
    d.setDate(d.getDate() + off);
    return `<div class="week-day ${days[dayKey(off)]?'done':''}"><b>${days[dayKey(off)]?'✓':'·'}</b><small>${['Ne','Po','Út','St','Čt','Pá','So'][d.getDay()]}</small></div>`
  }).join(''));
}
let lastDailyKey = '';
function renderDaily() {
  const days = stats.days || {};
  const today = dayKey(), key = today + '|' + $('grade').value + '|' +( days[today] || 0) + '|' + Boolean(stats.days);
  if (key === lastDailyKey)return;
  lastDailyKey = key;
  let n = 0, i = days[dayKey()] ? 0 : -1;
  while (days[dayKey(i)]) {
    n++;
    i--;
  }
  $('dailyCorrect').textContent = days[dayKey()] || 0;
  $('dayStreak').textContent = n;
  updateFlame(n, days);
  $('dashboardGrade').textContent = $('grade').value + '. ROČNÍK';
  setMarkupIfChanged($('weekActivity'), Array.from({length: 7}, (_, j) => {
    const off = j - 6, d = new Date();
    d.setDate(d.getDate() + off);
    const count = days[dayKey(off)] || 0;
    return `<div class="week-day ${count?'done':''}" title="${count} správně"><b>${count?'✓':'·'}</b><small>${['Ne','Po','Út','St','Čt','Pá','So'][d.getDay()]}</small></div>`
  }).join(''));
}
function setProgress(el, value) {
  const fraction = Math.max(0, Math.min(1, parseFloat(value) / 100 || 0));
  el.style.transform = 'scaleX(' + fraction + ')';
}
let lastStatsKey = '';
function renderStats() {
  renderDaily();
  const state = [stats.xp, stats.correct, stats.streak, stats.attempts].join('|');
  if (lastStatsKey === state)return;
  lastStatsKey = state; ['homeXP', 'pXP'].forEach(id => $(id).textContent = stats.xp); ['homeCorrect', 'pCorrect'].forEach(id => $(id).textContent = stats.correct);
  $('homeStreak').textContent = stats.streak;
  $('pAttempts').textContent = stats.attempts;
  let lv = Math.floor(stats.xp / 100) + 1, prog = stats.xp % 100;
  const nextXP = lv * 100, hXP = stats.xp + ' / ' + nextXP + ' XP';
  $('headerLevel').textContent = 'Level ' + lv;
  $('headerXP').textContent = hXP;
  $('headerProgress').setAttribute('aria-label', 'Pokrok, level ' + lv + ', ' + stats.xp + ' z ' + nextXP + ' XP, zbývá ' +( nextXP - stats.xp) + ' XP');
  $('headerProgress').title = 'Do levelu ' +( lv + 1) + ' zbývá ' +( nextXP - stats.xp) + ' XP';
  $('level').textContent = lv;
  $('homeLevel').textContent = String(lv).padStart(2, '0');
  $('rankName').textContent = ['Objevitel', 'Badatel', 'Analytik', 'Matematik', 'Mistr'][Math.min(4, Math.floor((lv - 1 )/ 5))];
  setProgress($('homeLevelBar'), prog + '%');
  $('homeLevelText').textContent = prog + ' / 100 XP';
  setProgress($('levelBar'), prog + '%');
  $('levelText').textContent = `${prog}/100 XP do další úrovně`;
}
function showPage(name) {
  const next = $(name + 'Page');
  const previous = document.querySelector('.page:not(.hidden)');
  if (name === 'geometryLab')initGeometryLab();
  if (name === 'practice')initScratchPaper();
  if (previous?.id === 'guidePage' && previous !== next)stopSketch();
  const gradeNow = $('grade').value;
  if (name === 'guide' && guideFor !== gradeNow) {
    renderGradeLessons();
    guideFor = gradeNow
  }
  if (name === 'training' && topicsFor !== gradeNow) {
    drawTopics();
    topicsFor = gradeNow
  }
  clearPageMotion();
  window.dispatchEvent(new Event('matik-page-change'));
  if (name !== 'practice')cancelFinale();
  if (name !== 'practice' && window.stopPracticeClock)window.stopPracticeClock();
  if (previous !== next) {
    previous?.classList.add('hidden');
    next.classList.remove('hidden')
  }
  document.querySelectorAll('.nav button').forEach(b => b.classList.toggle('active', b.dataset.page ===( name === 'topic' || name === 'practice' ? 'training' : name)));
  if (name === 'progress')renderStats();
  if (previous !== next && document.documentElement.dataset.motion) {
    matikAnimate(next, 'mat-enter');
  }
}
document.querySelectorAll('.nav button').forEach(b => b.onclick = () => showPage(b.dataset.page));
$('headerProgress').onclick = () => showPage('progress');
function drawTopics() {
  let html = topics.filter(t => t.grades.includes(+$('grade').value)).map(t => `<button class="topic" data-topic="${t.id}"><span class="tilt-face" aria-hidden="true"></span><span class="emoji">${t.e}</span><b>${t.n}</b><small>${t.d}</small></button>`).join('');
  $('homeTopics').innerHTML = html;
  document.querySelectorAll('[data-topic]').forEach(b => b.onclick = () => openTopic(b.dataset.topic))
}
$('grade').onchange = () => {
  const wasHome = !$('homePage').classList.contains('hidden');
  stopSketch();
  guideFor = topicsFor = '';
  renderStats();
  showPage('home');
  window.scrollTo({top: 0, behavior: 'instant'});
  if (wasHome)matikAnimate($('homePage'), 'mat-enter');
};
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function motionAllowed() {
  const d = document.documentElement.dataset;
  return d.motion !== 'off' && d.eco !== 'on' && !reducedMotion.matches;
}
const pageMotion = new Set();
window.addEventListener('matik-settings', () => {
  if (!motionAllowed())clearPageMotion();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden)clearPageMotion();
});
function clearPageMotion() {
  for (const a of pageMotion)a.cancel();
  pageMotion.clear();
}
// Release temporary entrance layers as soon as the user starts scrolling.
function finishPageEntrance() {
  if (!pageMotion.size) return;
  clearPageMotion();
}
window.addEventListener('wheel', finishPageEntrance, {passive: true, capture: true});
window.addEventListener('touchmove', finishPageEntrance, {passive: true, capture: true});
window.addEventListener('scroll', finishPageEntrance, {passive: true, capture: true});
function animateOnce(el, frames, duration = 360, delay = 0, group = pageMotion) {
  if (!motionAllowed() || !el || !el.animate)return null;
  const a = el.animate(frames, {duration, delay, easing: 'cubic-bezier(.22,.75,.25,1)', fill: 'backwards'});
  group.add(a);
  const done = () => group.delete(a);
  a.onfinish = done;
  a.oncancel = done;
  return a;
}
function matikAnimate(el, cls) {
  clearPageMotion();
  if (!motionAllowed())return;
  // Animate bounded visible regions, never a whole scrolling page.
  const heightLimit = innerHeight * .85;
  const areaLimit = innerWidth * innerHeight * .72;
  const targets = [];
  const visit = node => {
    if (targets.length >= 8 || node.hidden || node.classList.contains('hidden'))return;
    const r = node.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight + 30 || !r.width || !r.height)return;
    if (r.height <= heightLimit && r.width * r.height <= areaLimit) {
      targets.push(node);
    } else if (node instanceof HTMLElement && !node.matches('button,svg,canvas')) {
      for (const child of node.children) {
        if (targets.length >= 8)break;
        visit(child);
      }
    }
  };
  for (const child of el.children) {
    if (targets.length >= 8)break;
    visit(child);
  }
  targets.forEach((node, i) => animateOnce(node, [{opacity: .18, transform: 'translate3d(0,7px,0)'}, {opacity: 1, transform: 'none'}], 460, Math.min(i * 18, 72)));
}
function openTopic(id) {
  topic = id;
  let t = topics.find(x => x.id === id);
  $('topicScreenTitle').textContent = t.n;
  $('topicScreenDesc').textContent = t.d + ' — vyber si konkrétní část, kterou chceš procvičit.';
  $('topicScreenEmoji').textContent = t.e;
  $('skillGrid').innerHTML = t.subs.map((name, i) => `<button class="skill-card" data-skill="${i}"><span class="tilt-face" aria-hidden="true"></span><span class="skill-icon" aria-hidden="true">${skillMarks[name]||'ƒ'}</span><b>${name}</b><small>${descriptions[name]||'Procvič si tuto dovednost na nových příkladech.'}</small></button>`).join('');
  document.querySelectorAll('[data-skill]').forEach((b, i) => b.onclick = () => startPractice(t.subs[i]));
  showPage('topic');
}
$('backTopics').onclick = () => showPage('training');
function startPractice(skill) {
  let t = topics.find(x => x.id === topic);
  sub = skill;
  $('practiceTitle').textContent = t.n;
  $('crumb').textContent = t.n.toUpperCase() + ' / ' + skill.toUpperCase();
  session = 0;
  sessionCorrect = 0;
  showPage('practice');
  prepareSession();
}
document.querySelectorAll('[data-level]').forEach(b => b.onclick = () => {
  level = b.dataset.level;
  document.querySelectorAll('[data-level]').forEach(x => x.classList.toggle('active', x === b));
});
function makeFraction() {
  let n, d;
  if (level === 'easy') {
    d = rand(2, 16);
    n = rand(1, d - 1)
  } else if (level === 'medium') {
    d = rand(3, 25);
    n = rand(1, 35)
  } else {
    d = rand(7, 45);
    n = rand(2, 65)
  }
  return frac(n, d)
}
function fractionQuestion() {
  let a, b, c, d, op, ans, hint, display, type;
  let chosen = sub === 'Všechny druhy' ? topics[0].subs[rand(1, topics[0].subs.length - 1)] : sub;
  if (chosen === 'Rozšiřování') {[a, b] = makeFraction();
    c = rand(2, level === 'easy' ? 4 : 9);
    ans = `${a*c}/${b*c}`;
    display = fillExercise(exerciseTexts.fractionQuestion_question_1, F(a, b), c);
    hint = exerciseTexts.fractionQuestion_hint_1;
    type = chosen
  }
  else if (chosen === 'Zkracování') {
    let x = rand(2, level === 'easy' ? 5 : 12), y = rand(2, level === 'easy' ? 6 : 15); [a, b] = frac(rand(1, 8) * x, rand(1, 8) * y);
    let k = rand(2, 9);
    a *= k;
    b *= k; [a, b] = frac(a, b);
    ans = `${a}/${b}`;
    let mult = rand(2, 5);
    a *= mult;
    b *= mult;
    display = fillExercise(exerciseTexts.fractionQuestion_question_2, F(a, b));
    hint = exerciseTexts.fractionQuestion_hint_2;
    type = chosen
  }
  else if (chosen === 'Porovnávání') {[a, b] = makeFraction(); [c, d] = makeFraction();
    let x = a * d, y = c * b;
    ans = x > y ? '>' : x < y ? '<' : '=';
    display = fillExercise(exerciseTexts.fractionQuestion_question_3, F(a, b), F(c, d));
    hint = exerciseTexts.fractionQuestion_hint_3;
    type = chosen
  }
  else if (chosen === 'Převod na smíšené číslo') {
    b = rand(2, 9);
    a = rand(b + 1, b * 4);
    let whole = Math.floor(a / b), r = a % b;
    let [rn, rd] = frac(r, b);
    ans = r ? `${whole} ${rn}/${rd}` : `${whole}`;
    display = fillExercise(exerciseTexts.fractionQuestion_question_4, F(a, b));
    hint = exerciseTexts.fractionQuestion_hint_4;
    type = chosen
  }
  else if (chosen === 'Převod na nepravý zlomek') {
    let w = rand(1, 5), r = rand(1, 6);
    b = rand(r + 1, 9);
    ans = `${w*b+r}/${b}`;
    display = fillExercise(exerciseTexts.fractionQuestion_question_5, w, F(r, b));
    hint = exerciseTexts.fractionQuestion_hint_5;
    type = chosen
  }
  else if (chosen === 'Doplňování') {[a, b] = makeFraction();
    let k = rand(2, 12);
    if (rand(0, 1)) {
      ans = String(a * k);
      display = fillExercise(exerciseTexts.fractionQuestion_question_6, F(a, b), F('?', b * k))
    } else {
      ans = String(b * k);
      display = fillExercise(exerciseTexts.fractionQuestion_question_6, F(a, b), F(a * k, '?'))
    }
    hint = exerciseTexts.fractionQuestion_hint_6;
    type = chosen
  }
  else if (chosen === 'Část z celku') {
    b = rand(2, 10);
    a = rand(1, b - 1);
    let num = b * rand(2, 12);
    ans = String(num * a / b);
    display = fillExercise(exerciseTexts.fractionQuestion_question_7, F(a, b), num);
    hint = exerciseTexts.fractionQuestion_hint_7;
    type = chosen
  }
  else {[a, b] = makeFraction(); [c, d] = makeFraction();
    op = chosen === 'Sčítání' ? '+' : chosen === 'Odčítání' ? '−' : chosen === 'Násobení' ? '×' : '÷';
    let n, den;
    if (op === '+') {
      n = a * d + c * b;
      den = b * d
    } else if (op === '−') {
      n = a * d - c * b;
      den = b * d
    } else if (op === '×') {
      n = a * c;
      den = b * d
    } else {
      n = a * d;
      den = b * c
    }
    let z = frac(n, den);
    ans = z[1] === 1 ? String(z[0]) : `${z[0]}/${z[1]}`;
    display = `${F(a,b)} ${op} ${F(c,d)} = ?`;
    hint = op === '+' || op === '−' ? exerciseTexts.fractionQuestion_hint_8 : op === '×' ? exerciseTexts.fractionQuestion_hint_9 : exerciseTexts.fractionQuestion_hint_10;
    type = chosen
  }
  return {display, ans, hint, type};
}
function generateBase() {
  if (topic === 'fractions')return fractionQuestion();
  let a = rand(2, level === 'easy' ? 10 : level === 'medium' ? 30 : 90), b = rand(2, level === 'easy' ? 10 : level === 'medium' ? 30 : 90), ans, display, hint, type = sub;
  if (topic === 'decimals') {
    let x = rand(10, level === 'easy' ? 99 : level === 'medium' ? 999 : 9999) / 10, y = rand(10, level === 'easy' ? 99 : level === 'medium' ? 999 : 9999) / 10;
    let op = sub === 'Sčítání' ? '+' : sub === 'Odčítání' ? '−' : sub === 'Násobení' ? '×' : '÷';
    if (op === '÷') {
      y = rand(2, 9);
      x = rand(2, 15) * y / 10
    }
    let val = op === '+' ? x + y : op === '−' ? x - y : op === '×' ? x * y : x / y;
    ans = String(Number(val.toFixed(2))).replace('.', ',');
    display = `${x.toFixed(1).replace('.',',')} ${op} ${y.toFixed(1).replace('.',',')} = ?`;
    hint = exerciseTexts.generateBase_hint_1;
    if (sub === 'Zaokrouhlování') {
      let n = rand(100, 9999) / 100;
      ans = (Math.round(n * 10) / 10).toFixed(1).replace('.', ',');
      display = fillExercise(exerciseTexts.generateBase_question_1, n.toFixed(2).replace('.', ','));
      hint = exerciseTexts.generateBase_hint_2
    }
  } else if (topic === 'percent') {
    let p = rand(5, level === 'easy' ? 50 : 90), base = rand(2, level === 'easy' ? 10 : 40) * 10;
    if (sub === 'Základ') {
      p = rand(2, 90);
      let part = p * rand(1, 30);
      ans = String(part * 100 / p);
      display = fillExercise(exerciseTexts.generateBase_question_2, part, p);
      hint = exerciseTexts.generateBase_hint_3
    }
    else if (sub === 'Počet procent') {
      base = rand(2, 20) * 10;
      p = rand(1, base - 1);
      ans = String(Number((p / base * 100).toFixed(1))).replace('.', ',');
      display = fillExercise(exerciseTexts.generateBase_question_3, p, base);
      hint = exerciseTexts.generateBase_hint_4
    }
    else if (sub === 'Slevy a navýšení') {
      let up = rand(0, 1);
      ans = String(base *( 100 +( up ? p : -p)) / 100);
      display = fillExercise(exerciseTexts.generateBase_question_4, base, up ? 'zvýší' : 'sníží', p);
      hint = exerciseTexts.generateBase_hint_5
    }
    else {
      let part = base * p / 100;
      ans = String(part);
      display = fillExercise(exerciseTexts.generateBase_question_5, p, base);
      hint = exerciseTexts.generateBase_hint_6
    }
  } else if (topic === 'integers') {
    let op = sub === 'Sčítání' ? '+' : sub === 'Odčítání' ? '−' : sub === 'Násobení' ? '×' : '÷';
    let limit = level === 'easy' ? 25 : level === 'medium' ? 100 : 500;
    a = rand(-limit, limit);
    b = rand(-limit, limit) || 1;
    if (op === '÷')a *= b;
    ans = String(op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b);
    display = `${a} ${op} ${b} = ?`;
    hint = exerciseTexts.generateBase_hint_7
  } else if (topic === 'equations') {
    let x = rand(1, level === 'easy' ? 15 : level === 'medium' ? 35 : 80), m = rand(2, level === 'easy' ? 9 : 20), c = rand(1, 30);
    if (sub === 'Se závorkami') {
      ans = String(x);
      display = fillExercise(exerciseTexts.generateBase_question_6, m, c, m *( x + c));
      hint = exerciseTexts.generateBase_hint_8
    }
    else if (sub === 'S neznámou na obou stranách') {
      let k = rand(1, m - 1);
      ans = String(x);
      display = `${m}x + ${c} = ${k}x + ${m*x+c-k*x}`;
      hint = exerciseTexts.generateBase_hint_9
    }
    else {
      ans = String(x);
      display = fillExercise(exerciseTexts.generateBase_question_7, m, c, m * x + c);
      hint = exerciseTexts.generateBase_hint_10
    }
  } else if (topic === 'powers') {
    let n = rand(2, level === 'easy' ? 12 : level === 'medium' ? 30 : 70);
    if (sub === 'Odmocniny') {
      ans = String(n);
      display = `√${n*n} = ?`;
      hint = exerciseTexts.generateBase_hint_11
    }
    else if (sub === 'Pravidla mocnin') {
      let x = rand(2, 9), u = rand(1, 4), v = rand(1, 4);
      ans = String(x **( u + v));
      display = `${x}^${u} · ${x}^${v} = ?`;
      hint = exerciseTexts.generateBase_hint_12
    }
    else {
      ans = String(n * n);
      display = fillExercise(exerciseTexts.generateBase_question_8, n);
      hint = exerciseTexts.generateBase_hint_13
    }
  } else if (topic === 'geometry') {
    let x = rand(3, level === 'easy' ? 12 : 30), y = rand(3, level === 'easy' ? 12 : 30), z = rand(2, 8);
    if (sub === 'Trojúhelník') {
      ans = String(x * y / 2);
      display = fillExercise(exerciseTexts.generateBase_question_9, x, y);
      hint = exerciseTexts.generateBase_hint_14
    }
    else if (sub === 'Kruh') {
      ans = (2 * Math.PI * x).toFixed(1).replace('.', ',');
      display = fillExercise(exerciseTexts.generateBase_question_10, x);
      hint = exerciseTexts.generateBase_hint_15
    }
    else if (sub === 'Objem') {
      ans = String(x * y * z);
      display = fillExercise(exerciseTexts.generateBase_question_11, x, y, z);
      hint = exerciseTexts.generateBase_hint_16
    }
    else if (sub === 'Obsah' ||( sub === 'Obdélník a čtverec' && rand(0, 1))) {
      ans = String(x * y);
      display = fillExercise(exerciseTexts.generateBase_question_12, x, y);
      hint = exerciseTexts.generateBase_hint_17
    }
    else {
      ans = String(2 *( x + y));
      display = fillExercise(exerciseTexts.generateBase_question_13, x, y);
      hint = exerciseTexts.generateBase_hint_18
    }
  } else if (topic === 'ratio') {
    let x = rand(2, 25), y = rand(2, 25), k = rand(2, 12); [x, y] = frac(x, y);
    if (sub === 'Měřítko mapy') {
      let cm = rand(2, 9), scale = rand(1, 9) * 10000;
      ans = String(cm * scale / 100000);
      display = fillExercise(exerciseTexts.generateBase_question_14, scale, cm);
      hint = exerciseTexts.generateBase_hint_19
    }
    else {
      ans = `${x*k}:${y*k}`;
      display = fillExercise(exerciseTexts.generateBase_question_15, x, y, k);
      hint = exerciseTexts.generateBase_hint_20;
      if (sub === 'Krácení poměru') {
        ans = `${x}:${y}`;
        display = fillExercise(exerciseTexts.generateBase_question_16, x * k, y * k);
        hint = exerciseTexts.generateBase_hint_21
      }
    }
  } else {
    if (sub === 'Délka') {
      let m = rand(2, 15);
      ans = String(m * 100);
      display = fillExercise(exerciseTexts.generateBase_question_17, m);
      hint = exerciseTexts.generateBase_hint_22
    }
    else if (sub === 'Obsah') {
      let m = rand(1, 8);
      ans = String(m * 10000);
      display = fillExercise(exerciseTexts.generateBase_question_18, m);
      hint = exerciseTexts.generateBase_hint_23
    }
    else if (sub === 'Objem') {
      let m = rand(1, 8);
      ans = String(m * 1000);
      display = fillExercise(exerciseTexts.generateBase_question_19, m);
      hint = exerciseTexts.generateBase_hint_24
    }
    else {
      let m = rand(2, 20);
      ans = String(m * 1000);
      display = fillExercise(exerciseTexts.generateBase_question_20, m);
      hint = exerciseTexts.generateBase_hint_25
    }
  }
  return {display, ans, hint, type: type || sub || topics.find(t => t.id === topic).n};
}
const recentQuestions = new Map();
function generate() {
  const key = $('grade').value + '|' + topic + '|' + sub + '|' + level;
  let history = recentQuestions.get(key);
  if (!history) {
    history = new Set();
    recentQuestions.set(key, history);
  }
  let candidate, valid;
  for (let i = 0; i < 100; i++) {
    candidate = topic.startsWith("extra_") ? extraQuestion(topics.find(t => t.id === topic)) : generateBase();
    if (topic === 'units') {
      const pairs = {
        Délka: [['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['m', 'mm', 1000]],
        Obsah: [['m²', 'cm²', 10000], ['dm²', 'cm²', 100], ['cm²', 'mm²', 100], ['ha', 'm²', 10000]],
        Objem: [['l', 'ml', 1000], ['m³', 'l', 1000], ['dl', 'ml', 100], ['l', 'dl', 10]],
        Hmotnost: [['kg', 'g', 1000], ['t', 'kg', 1000], ['g', 'mg', 1000], ['kg', 'dag', 100]]
      };
      let options = pairs[sub] || pairs.Délka;
      let [a, b, f] = options[rand(0, options.length - 1)], n = rand(1, level === 'easy' ? 30 : level === 'medium' ? 100 : 500), reverse = rand(0, 1);
      candidate = {
        display: fillExercise(exerciseTexts.areaunit_question_1, reverse ? n * f : n, reverse ? b : a, reverse ? a : b),
        ans: String(reverse ? n : n * f),
        hint: `1 ${a} = ${f} ${b}.`,
        type: sub
      };
    }
    if (/(?:^|[\s/:;])[-−]\s*\d/.test(String(candidate.ans).trim()))continue;
    valid = candidate;
    if (!history.has(candidate.display))break;
  }
  candidate = valid || {display: exerciseTexts.generate_question_1, ans: "5", hint: exerciseTexts.written_hint_5, type: sub};
  if (history.has(candidate.display)) {
    history.delete(history.values().next().value);
  }
  history.add(candidate.display);
  if (history.size > 500)history.delete(history.values().next().value);
  return candidate;
}
function newQuestion() {
  window.resetScratchPaper?.();
  document.querySelectorAll('.answer-wave').forEach(el => el.remove());
  locked = false;
  retryUsed = false;
  $('answer').readOnly = false;
  $('check').innerHTML = "Zkontrolovat <span class=\"mat-arrow right\" aria-hidden=\"true\"></span>";
  $('skip').hidden = false;
  document.querySelector('.question-card').classList.remove('reward-hit', 'inline-correct');
  $('feedback').textContent = '';
  $('feedback').className = 'feedback';
  $('hint').textContent = '';
  $('answer').value = '';
  $('next').hidden = true;
  $('check').hidden = false;
  q = generate();
  const mixed = q.type === 'Převod na smíšené číslo';
  $('mixedFormat').hidden = !mixed;
  $('answer').placeholder = mixed ? 'Např. 2 3/4' : 'Napiš výsledek (např. 3/4)';
  $('question').innerHTML = q.display;
  $('questionType').textContent = q.type.toUpperCase();
  $('questionCount').textContent = 'Příklad ' +( session + 1) + ' / ' + sessionLimit;
  setProgress($('sessionBar'), (session / sessionLimit * 100 )+ '%');
  $('completedCount').textContent = session + ' / ' + sessionLimit;
  $('answer').placeholder = isComparison() ? 'Zadej <, > nebo =' : 'Napiš výsledek (např. 3/4)';
  $('answer').setAttribute('inputmode', 'text');
  $('answer').focus()
}
function normalize(s) {
  return String(s).trim().toLowerCase().replace(/^0(?=\d:)/, '').replace(/\s+/g, ' ').replace(',', '.').replace(/−/g, '-').replace(/\s*\/\s*/g, '/')
}
function check() {
  if (locked)return;
  let val = normalize($('answer').value), correct = normalize(q.ans);
  if (topic === 'fractions' && !['Rozšiřování', 'Zkracování'].includes(q.type) && /^-?\d+\s*\/\s*-?\d+$/.test(val) && /^-?\d+\s*\/\s*-?\d+$/.test(correct)) {
    let [vn, vd] = val.split('/').map(Number), [cn, cd] = correct.split('/').map(Number);
    if (vd !== 0 && cd !== 0 && vn * cd === cn * vd)val = correct;
  }
  if (val && Number.isFinite(Number(val)) && Number.isFinite(Number(correct)) && Math.abs(Number(val) - Number(correct)) < 0.000001)val = correct;
  if (!val) {
    $('feedback').textContent = 'Nejdřív napiš odpověď.';
    return
  }
  if (val !== correct && !retryUsed) {
    retryUsed = true;
    wrongAttempts++;
    stats.streak = 0;
    save();
    answerLight('retry', pickFeedback('retry') + ' Zbývá 1 pokus.');
    $('check').innerHTML = "Zkusit znovu <span class=\"mat-arrow right\" aria-hidden=\"true\"></span>";
    $('answer').focus();
    $('answer').select();
    return
  }
  stats.attempts++;
  attempts++;
  session++;
  if (val === correct) {
    locked = true;
    stats.correct++;
    recordDaily();
    stats.xp += level === 'easy' ? 5 : level === 'medium' ? 10 : 15;
    stats.streak++;
    stats.best = Math.max(stats.best, stats.streak);
    sessionCorrect++;
    showReward(level === 'easy' ? 5 : level === 'medium' ? 10 : 15);
  } else {
    wrongAttempts++;
    locked = true;
    stats.streak = 0;
    answerLight('miss', 'Správný výsledek: ' + q.ans);
  }
  save();
  $('sessionScore').textContent = sessionCorrect + ' správně v této sérii';
  setProgress($('sessionProgress'), Math.min(100, sessionCorrect / Math.max(1, session) * 100) + '%');
  $('answer').readOnly = true;
  $('skip').hidden = true;
  $('check').hidden = true;
  $('next').hidden = false;
  $('next').innerHTML = session >= sessionLimit ? "Zobrazit výsledky <span class=\"mat-arrow right\" aria-hidden=\"true\"></span>" : "Další příklad <span class=\"mat-arrow right\" aria-hidden=\"true\"></span>";
  setProgress($('sessionBar'), (session / sessionLimit * 100 )+ '%');
  $('completedCount').textContent = session + ' / ' + sessionLimit;
  if (session >= sessionLimit) {
    stopClock();
    if (val === correct) {
      playFinale();
      if (finaleTimer === null)finishSession();
    }
  }
}
let sessionLimit = 10, startedAt = 0, elapsed = 0, clockTimer = null, wrongAttempts = 0, skipped = 0;
const exerciseCard = document.querySelector('#practicePage .question-card');
function formatTime(ms) {
  const sec = Math.floor(ms / 1000);
  return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0')
}
function tickClock() {
  const ms = Date.now() - startedAt;
  $('sessionClock').textContent = formatTime(ms);
  clockTimer = setTimeout(tickClock, 1000 - ms % 1000)
}
function stopClock() {
  if (clockTimer !== null) {
    elapsed = Date.now() - startedAt;
    clearTimeout(clockTimer);
    clockTimer = null;
    $('sessionClock').textContent = formatTime(elapsed)
  }
}
window.stopPracticeClock = stopClock;
let setupStartToken = 0;
function prepareSession() {
  setupStartToken++;
  $('sessionSetup').classList.remove('training-leave');
  cancelFinale();
  stopClock();
  $('sessionSetup').hidden = false;
  $('sessionResults').hidden = true;
  exerciseCard.hidden = true;
  $('sessionStats').hidden = true;
}
$('setupBack').onclick = () => {
  if ($('sessionSetup').classList.contains('training-leave'))return;
  openTopic(topic);
};
$('sessionStart').onclick = () => {
  const setup = $('sessionSetup');
  if (setup.classList.contains('training-leave'))return;
  const root = document.documentElement;
  const motion = root.dataset.motion !== 'off' && root.dataset.eco !== 'on' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const token = ++setupStartToken;
  const begin = () => {
    if (token !== setupStartToken)return;
    setup.classList.remove('training-leave');
    if (setup.hidden || $('practicePage').classList.contains('hidden'))return;
    sessionLimit = Math.max(5, Math.min(50, Math.floor(Number.isFinite($('sessionLimit').valueAsNumber) ? $('sessionLimit').valueAsNumber : 10)));
    $('sessionLimit').value = sessionLimit;
    session = 0;
    sessionCorrect = 0;
    wrongAttempts = 0;
    skipped = 0;
    elapsed = 0;
    $('sessionSetup').hidden = true;
    exerciseCard.hidden = false;
    $('sessionStats').hidden = true;
    $('sessionScore').textContent = '0 správně v této sérii';
    setProgress($('sessionProgress'), '0%');
    startedAt = Date.now();
    $('sessionClock').textContent = '00:00';
    clockTimer = setTimeout(tickClock, 1000);
    newQuestion();
    if (motion) {
      clearPageMotion();
      animateOnce(exerciseCard, [{opacity: 0, transform: 'translate3d(0,14px,0) scale(.99)'}, {opacity: 1, transform: 'none'}], 460);
    }
  };
  if (motion) {
    setup.classList.add('training-leave');
    setTimeout(begin, 180)
  } else begin()
};
var finaleTimer = null;
function cancelFinale() {
  if (finaleTimer != null)clearTimeout(finaleTimer);
  finaleTimer = null;
  document.querySelectorAll('.finale-overlay').forEach(e => {
    e._finaleObserver?.disconnect();
    e.remove()
  });
  document.querySelectorAll('.finale-running').forEach(e => e.classList.remove('finale-running'));
}
function playFinale() {
  const root = document.documentElement;
  if (root.dataset.motion === 'off' || root.dataset.eco === 'on' || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  cancelFinale();
  exerciseCard.querySelectorAll('.answer-wave').forEach(el => el.remove());
  exerciseCard.classList.add('finale-running');
  const layer = document.createElement('div');
  layer.className = 'finale-overlay';
  layer.setAttribute('role', 'status');
  layer.innerHTML = '<div class="finale-ring"></div><div class="finale-center"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#ffe4a314" stroke="#ffe4a3" stroke-width="2"/><path d="M27 51 L43 67 L74 33" fill="none" stroke="#fff0c8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><strong>Trénink dokončen!</strong><small>HOTOVO · 100 % PŘÍKLADŮ</small></div>';
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI * 2 / 16, d = 140 + (i % 4 )* 48;
    const spark = document.createElement('i');
    spark.className = 'finale-spark';
    spark.setAttribute('aria-hidden', 'true');
    spark.style.cssText = `--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;--r:${i*37}deg;--spark:${['#ffe4a3','#9ff4ce','#ffffff'][i%3]}`;
    layer.append(spark)
  }
  exerciseCard.append(layer);
  const diameter = Math.ceil(Math.hypot(exerciseCard.clientWidth, exerciseCard.clientHeight) + 8);
  layer.style.setProperty('--finale-diameter', diameter + 'px');
  finaleTimer = setTimeout(() => {
    if (!$('practicePage').classList.contains('hidden') && !exerciseCard.hidden) {
      finishSession();
    } else cancelFinale();
  }, 1550);
}
function finishSession() {
  cancelFinale();
  stopClock();
  const ratio = sessionCorrect / Math.max(1, sessionLimit) * 100, percent = Math.round(ratio * 10) / 10;
  const grade = ratio >= 90 ? 1 : ratio >= 75 ? 2 : ratio >= 50 ? 3 : ratio >= 25 ? 4 : 5;
  const name = ['', 'Výborný', 'Chvalitebný', 'Dobrý', 'Dostatečný', 'Nedostatečný'][grade];
  const unsolved = Math.max(0, sessionLimit - sessionCorrect - skipped), r = $('sessionResults');
  r.innerHTML = `<div class="result-heading"><span>PROCVIČOVÁNÍ DOKONČENO</span><h2>Výsledky tréninku</h2><p><span class="result-context"></span> · Celkem ${sessionLimit} příkladů</p></div><div class="result-main"><div class="result-grade" data-grade="${grade}"><span>Výsledná známka</span><strong>${grade}</strong><b>${name}</b></div><div class="result-rate"><span>Úspěšnost</span><strong>${String(percent).replace('.',',')} %</strong><div class="result-track"><span style="width:${ratio}%"></span></div><p>${sessionCorrect} z ${sessionLimit} správně</p></div></div><h3 class="result-subheading">Přehled příkladů</h3><div class="result-counts"><div><strong>${sessionCorrect}</strong><span>Správně</span></div><div><strong>${unsolved}</strong><span>Nevyřešeno</span></div><div><strong>${skipped}</strong><span>Přeskočeno</span></div></div><div class="result-details"><div><span>Celkový čas</span><b>${formatTime(elapsed)}</b></div><div><span>Chybné pokusy</span><b>${wrongAttempts}</b></div></div><p class="result-note">Správná odpověď na druhý pokus se počítá jako správně vyřešený příklad.</p><div class="result-buttons"><button class="btn secondary" id="resultHome">Zpět do učebny</button><button class="btn primary" id="repeatSession">Nové procvičování <span class="mat-arrow right" aria-hidden="true"></span></button></div>`;
  r.querySelector('.result-context').textContent = $('crumb').textContent;
  exerciseCard.hidden = true;
  r.hidden = false;
  $('sessionStats').hidden = true;
  $('sessionSetup').hidden = true;
  $('repeatSession').onclick = prepareSession;
  $('resultHome').onclick = () => showPage('home');
  $('practicePage').scrollTop = 0;
  window.scrollTo({top: 0, behavior: 'instant'});
  clearPageMotion();
  animateOnce(r, [{opacity: 0, transform: 'translate3d(0,8px,0) scale(.985)'}, {opacity: 1, transform: 'none'}], 430);
}
function advanceSession() {
  if (finaleTimer !== null)return;
  if (session >= sessionLimit)finishSession(); else {
    clearPageMotion();
    newQuestion();
    animateOnce($('question'), [{opacity: .25, transform: 'translate3d(0,5px,0)'}, {opacity: 1, transform: 'none'}], 330);
  }
}
$('leavePractice').onclick = () => {
  if (!exerciseCard.hidden && finaleTimer === null)$('leavePracticeDialog').showModal();
};
$('stayPractice').onclick = () => $('leavePracticeDialog').close();
$('confirmLeavePractice').onclick = () => {
  $('leavePracticeDialog').close();
  prepareSession();
  matikAnimate($('sessionSetup'), 'mat-enter');
};
$('check').onclick = check;
$('answer').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    if (locked)advanceSession(); else check()
  }
});
$('next').onclick = advanceSession;
$('skip').onclick = () => {
  if (!locked) {
    stats.attempts++;
    stats.streak = 0;
    session++;
    skipped++;
    save();
    advanceSession()
  }
};
$('showHint').onclick = () => {
  $('hint').textContent = '💡 ' + q.hint
};
function isComparison() {
  return !!q && ['<', '>', '='].includes(String(q.ans));
}
function comparisonSymbol(k) {
  return ({',': '<', '.': '>', '<': '<', '>': '>', '=': '='})[k] || '';
}
$('answer').addEventListener('keydown', e => {
  if (!isComparison() || e.key === 'Enter' || e.key === 'Tab' || e.key === 'Escape')return;
  if (e.key === 'Shift' || e.key === 'Control' || e.key === 'Alt' || e.key === 'Meta')return;
  e.preventDefault();
  if (locked)return;
  const symbol = comparisonSymbol(e.key);
  if (symbol)$('answer').value = symbol; else if (e.key === 'Backspace' || e.key === 'Delete')$('answer').value = '';
});
$('answer').addEventListener('beforeinput', e => {
  if (!isComparison())return;
  e.preventDefault();
  if (locked)return;
  const symbol = comparisonSymbol(e.data);
  if (symbol)$('answer').value = symbol; else if (e.inputType.startsWith('delete'))$('answer').value = '';
});
$('answer').addEventListener('input', () => {
  if (isComparison())$('answer').value = comparisonSymbol($('answer').value.slice(-1));
});
const lastFeedback = {};
function pickFeedback(kind) {
  const options = feedbackPhrases[kind].filter(x => x !== lastFeedback[kind]);
  return lastFeedback[kind] = options[Math.floor(Math.random() * options.length)];
}
function answerLight(kind, message, xp) {
  const f = $('feedback'), card = f.closest('.question-card'), ok = kind === 'ok';
  card.querySelectorAll('.answer-wave').forEach(el => el.remove());
  card.classList.toggle('inline-correct', ok);
  f.className = ok ? 'feedback good inline-result' : 'feedback bad';
  const label = document.createElement('span');
  label.className = 'verdict';
  const path = ok ? 'M7 12l3.3 3.3L17 8.7' : kind === 'retry' ? 'M8 9H5V6M5 9a7 7 0 1 1 1 8' : 'M8 8l8 8M16 8l-8 8';
  label.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor" fill-opacity=".14"/><path d="${path}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const copy = document.createElement('span');
  copy.textContent = message;
  label.append(copy);
  if (ok) {
    const badge = document.createElement('strong');
    badge.textContent = '+' + xp + ' XP';
    label.append(badge)
  }
  f.replaceChildren(label);
  if (document.documentElement.matches('[data-motion=off],[data-eco=on]') || matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const wave = document.createElement('span');
  wave.className = 'answer-wave light-pulse' +( ok ? '' : ' error-wave');
  wave.setAttribute('aria-hidden', 'true');
  card.append(wave);
  wave.addEventListener('animationend', e => {
    if (!e.pseudoElement && e.target === wave)wave.remove()
  });
  setTimeout(() => wave.remove(), 1100);
}
function showReward(xp) {
  answerLight('ok', pickFeedback('correct'), xp)
}
let sketchTimer;
function drawLesson(k) {
  const steps = sketches[k];
  if (!steps)return '';
  return `<figure class="sketch" data-index="0" data-lesson="${k}"><svg viewBox="0 0 320 166" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="${steps.map(v=>v[0]).join(' ')}">${steps.map((v,j)=>(j?'<g style="display:none">':'<g>')+v[1]+'</g>').join('')}</svg><figcaption aria-live="polite">${steps[0][0]}</figcaption><nav aria-label="Postup"><button type="button">Přehrát postup</button><button type="button" aria-label="Předchozí krok" disabled><span class="mat-arrow left" aria-hidden="true"></span></button><output>1 / ${steps.length}</output><button type="button" aria-label="Další krok"><span class="mat-arrow right" aria-hidden="true"></span></button></nav></figure>`
}
function stopSketch() {
  clearTimeout(sketchTimer);
  document.querySelectorAll('.sketch .playing').forEach(el => {
    el.classList.remove('playing');
    el.textContent = 'Pokračovat'
  })
}
$('lessons').addEventListener('click', e => {
  const f = e.target.closest('.sketch');
  if (!f || !e.target.matches('button'))return;
  const [play, prev, next] = f.querySelectorAll('button'), steps = sketches[f.dataset.lesson], groups = f.querySelectorAll('svg>g'), end = steps.length - 1;
  let i = Number(f.dataset.index ?? 0), running = play.classList.contains('playing');
  stopSketch();
  function show(n) {
    i = n;
    f.dataset.index = n;
    prev.disabled = !n;
    next.disabled = n === end;
    groups.forEach((g, j) => g.style.display = j <= n ? '' : 'none');
    f.querySelector('output').textContent = (n + 1 )+ ' / ' + steps.length;
    f.querySelector('figcaption').textContent = steps[n][0];
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !document.documentElement.matches('[data-motion=off],[data-eco=on]')) {
      groups[n].animate([{opacity: 0}, {opacity: 1}], {duration: 380});
      groups[n].querySelectorAll('path').forEach(path => {
        const len = path.getTotalLength();
        path.animate([{strokeDasharray: len + 'px', strokeDashoffset: len + 'px'}, {strokeDasharray: len + 'px', strokeDashoffset: '0px'}], {duration: 680, easing: 'ease-out'})
      })
    }
    play.textContent = n === end ? 'Přehrát znovu' : 'Pokračovat'
  }
  if (e.target !== play) {
    show(i +( e.target === prev ? -1 : 1));
    return
  }
  if (running)return;
  function step() {
    if (!f.isConnected || !f.getClientRects().length) {
      stopSketch();
      return
    }
    show(i === end ? 0 : i + 1);
    if (i < end) {
      play.classList.add('playing');
      play.textContent = 'Pozastavit';
      sketchTimer = setTimeout(step, 2900)
    } else play.classList.remove('playing')
  }
  if (i === 0) {
    show(0);
    play.classList.add('playing');
    play.textContent = 'Pozastavit';
    sketchTimer = setTimeout(step, 2900)
  } else step()
});
function renderGradeLessons() {
  stopSketch();
  const g = Number($('grade').value);
  $('guideGrade').textContent = `Co se naučit – ${g}. ročník`;
  const selected = topics.filter(t => t.grades.includes(g));
  const list = selected.flatMap(t => {
    if (t.id === 'fractions')return lessonData.slice(0, 8);
    if (t.id === 'percent' || t.id === 'percentages')return lessonData.slice(8);
    const v = gradeLessonInfo[t.kind || t.id];
    return v ? [{diagram: t.kind || t.id, title: v[0], simple: v[1], steps: v[2].split('|'), example: v[3], tip: v[4]}] : [];
  });
  $('lessons').innerHTML = list.map((x, i) => `<article class="lesson"><div class="lesson-number">LEKCE ${i+1}</div><h4>${x.title}</h4><p class="lesson-simple">${x.simple}</p>${drawLesson(x.diagram||("f"+lessonData.indexOf(x)))}<div class="lesson-steps">${x.steps.map((s,j)=>`<div><b>${j+1}</b><span>${s}</span></div>`).join('')}</div><div class="lesson-example"><small>PŘÍKLAD</small><strong>${x.example}</strong></div><p class="lesson-tip">💡 ${x.tip}</p></article>`).join('');
}
let guideFor = '', topicsFor = '';
$('reset').onclick = () => {
  if (confirm('Opravdu chceš vynulovat všechny statistiky?')) {
    stats = {xp: 0, correct: 0, attempts: 0, streak: 0, best: 0};
    save();
    toast('Statistiky byly vynulovány.')
  }
};
function toast(s) {
  let el = document.createElement('div');
  el.className = 'toast';
  el.textContent = s;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600)
}
renderStats();
showPage('home');
(() => {
  const root = document.documentElement, media = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  const selector = '.topic,.skill-card';
  let frame = 0, active = null, previous = null, pending = null, quiet = 0;
  const enabled = () => media.matches && root.dataset.tilt !== 'off' && root.dataset.motion !== 'off' && root.dataset.eco !== 'on';
  function stop(a) {
    if (a) {
      a.face.style.removeProperty('transform');
      a.el.style.removeProperty('transform')
    }
  }
  function reset() {
    if (frame)cancelAnimationFrame(frame);
    frame = 0;
    lastFrameTime = 0;
    stop(active);
    stop(previous);
    active = previous = pending = null;
  }
  function schedule() {
    if (!frame)frame = requestAnimationFrame(tick);
  }
  let lastFrameTime = 0;
  function tick(now) {
    const dt = lastFrameTime ? Math.min(40, Math.max(1, now - lastFrameTime)) : 1000 / 120;
    lastFrameTime = now;
    const alpha = 1 - Math.pow(.77, dt /( 1000 / 60));
    frame = 0;
    if (!enabled()) {
      reset();
      return;
    }
    if (pending) {
      const {x, y, target} = pending;
      pending = null;
      const el = target;
      if (el !== (active?.el ?? null)) {
        if (previous?.el === el) {
          const old = active;
          active = previous;
          previous = old;
        } else {
          stop(previous);
          previous = active;
          active = null;
          if (el && el.isConnected) {
            const r = el.getBoundingClientRect();
            active = {el, r, face: el.querySelector('.tilt-face'), rx: 0, ry: 0, tx: 0, ty: 0};
          }
        }
      }
      if (active) {
        const r = active.r, p = 7;
        active.tx = -Math.max(-.5, Math.min(.5, (y - r.top )/ Math.max(1, r.height) - .5)) * p;
        active.ty = Math.max(-.5, Math.min(.5, (x - r.left )/ Math.max(1, r.width) - .5)) * p;
      }
    }
    let moving = false;
    for (let index = 0; index < 2; index++) {
      const a = index ? previous : active;
      if (!a)continue;
      if (!a.el.isConnected) {
        stop(a);
        if (a === active)active = null; else previous = null;
        continue;
      }
      if (a === previous)a.tx = a.ty = 0;
      a.rx += (a.tx - a.rx )* alpha;
      a.ry += (a.ty - a.ry )* alpha;
      const d = Math.abs(a.tx - a.rx) + Math.abs(a.ty - a.ry);
      if (d < .025) {
        a.rx = a.tx;
        a.ry = a.ty;
      } else moving = true;
      const angle = Math.hypot(a.rx, a.ry);
      const tr = angle > .001 ? `perspective(1000px) rotateX(${a.rx}deg) rotateY(${a.ry}deg)` : 'none';
      if (a.lastTransform !== tr) {
        a.face.style.transform = tr;
        const roll = Math.max(-1, Math.min(1, -a.ry * .25 - a.rx * .14));
        a.el.style.setProperty('transform', angle > .001 ? `rotate(${roll.toFixed(3)}deg) skewX(${(a.rx*.16).toFixed(3)}deg)` : 'none', 'important');
        a.lastTransform = tr;
      }
      if (a === previous && d < .025) {
        stop(a);
        previous = null;
      }
    }
    if (moving || pending)schedule();
  }
  for (const grid of [$('homeTopics'), $('skillGrid')]) {
    grid.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || !enabled() || performance.now() < quiet)return;
      const el = e.target instanceof Element ? e.target.closest(selector) : null;
      if (!el && !active && !pending)return;
      if (el && pageMotion.size)finishPageEntrance();
      pending = {x: e.clientX, y: e.clientY, target: el};
      schedule();
    }, {passive: true});
    grid.addEventListener('pointerleave', () => {
      if (!active && !pending)return;
      pending = {x: 0, y: 0, target: null};
      schedule();
    }, {passive: true});
  }
  function suspend() {
    quiet = performance.now() + 160;
    if (frame || active || previous || pending)reset();
  }
  window.addEventListener('wheel', suspend, {passive: true, capture: true});
  window.addEventListener('touchmove', suspend, {passive: true, capture: true});
  window.addEventListener('scroll', suspend, {passive: true, capture: true});
  window.addEventListener('matik-page-change', suspend);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden)reset();
  });
  window.addEventListener('resize', reset);
  window.addEventListener('blur', reset);
  window.addEventListener('matik-settings', reset);
  document.addEventListener('click', suspend, true);
  media.addEventListener('change', reset);
})();
for (const type of ['copy', 'cut', 'contextmenu', 'dragstart'])document.addEventListener(type, e => {
  if (!e.target.closest('input,textarea'))e.preventDefault();
});
(() => {
  const select = document.getElementById('grade');
  const buttons = [...document.querySelectorAll('.grade-option')];
  function sync() {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.grade === select.value)))
  }
  buttons.forEach(b => b.addEventListener('click', () => {
    if (select.value === b.dataset.grade) {
      showPage('home');
      window.scrollTo({top: 0, behavior: 'instant'});
      return;
    }
    select.value = b.dataset.grade;
    select.dispatchEvent(new Event('change', {bubbles: true}));
    sync()
  }));
  select.addEventListener('change', sync);
  sync()
})();
(() => {
  const defaults = {theme: 'aurora', glass: true, tilt: true, motion: true, eco: false};
  let prefs = {...defaults};
  try {
    const saved = JSON.parse(localStorage.getItem('matik-ui-settings-v1') || '{}');
    if (saved && ['aurora', 'ocean', 'sunset', 'forest', 'mono', 'custom'].includes(saved.theme))prefs.theme = saved.theme;
    for (const k of ['glass', 'tilt', 'motion', 'eco'])if (typeof saved?.[k] === 'boolean')prefs[k] = saved[k]
  } catch (e) {}
  const root = document.documentElement;
  const bgDefaults = {c1: '#51418c', c2: '#185965', c3: '#392953', base: '#0a1020', angle: '135', strength: '100'};
  let bg = {...bgDefaults};
  try {
    const v = JSON.parse(localStorage.getItem('matik-custom-bg') || '{}');
    for (const k of ['c1', 'c2', 'c3', 'base'])if (/^#[0-9a-f]{6}$/i.test(v[k]))bg[k] = v[k];
    for (const k of ['angle', 'strength'])if (v[k] != null && Number.isFinite(Number(v[k])))bg[k] = String(Math.max(0, Math.min(k === 'angle' ? 360 : 100, Number(v[k]))))
  } catch (e) {}
  let appliedBg = {...bg};
  const bgVars = {c1: '--gl1', c2: '--gl2', c3: '--gl3', base: '--bg', angle: '--bg-angle', strength: '--bg-strength'};
  let previewSignature = '';
  function paintBg(previewOnly = false) {
    if (!previewOnly)for (const [k, v] of Object.entries(bgVars)) {
      const value = prefs.theme === 'custom' ? appliedBg[k] +( k === 'angle' ? 'deg' : k === 'strength' ? '%' : '') : '';
      if (root.style.getPropertyValue(v) !== value) {
        if (value)root.style.setProperty(v, value); else root.style.removeProperty(v)
      }
    }
    const key = JSON.stringify(bg);
    if (previewSignature === key)return;
    previewSignature = key;
    document.getElementById('bg-preview').style.background = `radial-gradient(ellipse at 5% 0%,color-mix(in srgb,${bg.c1} ${bg.strength}%,transparent),transparent 58%),radial-gradient(ellipse at 95% 35%,color-mix(in srgb,${bg.c2} ${bg.strength}%,transparent),transparent 58%),linear-gradient(${bg.angle}deg,${bg.base},color-mix(in srgb,${bg.c3} ${bg.strength}%,${bg.base}))`;
    document.getElementById('bg-angle-value').textContent = bg.angle + '°';
    document.getElementById('bg-strength-value').textContent = bg.strength + ' %'
  }
  function syncBg() {
    for (const k of Object.keys(bg))document.getElementById('bg-' + k).value = bg[k];
    paintBg(true)
  }
  function saveBg() {
    try {
      localStorage.setItem('matik-custom-bg', JSON.stringify(appliedBg))
    } catch (e) {}
  }
  let bgPreviewFrame = 0;
  document.querySelectorAll('.bg-preset').forEach(btn => btn.addEventListener('click', () => {
    if (!motionAllowed())return;
    const box = document.getElementById('bg-preview'), old = document.createElement('span');
    old.className = 'preview-fade';
    old.style.background = box.style.background;
    box.prepend(old);
    const fade = old.animate([{opacity: 1}, {opacity: 0}], {duration: 420, easing: 'ease-in-out', fill: 'both'});
    fade.onfinish = fade.oncancel = () => old.remove()
  }, true));
  function queueBgPreview() {
    if (!bgPreviewFrame)bgPreviewFrame = requestAnimationFrame(() => {
      bgPreviewFrame = 0;
      paintBg(true)
    });
  }
  for (const k of Object.keys(bg))document.getElementById('bg-' + k).addEventListener('input', e => {
    bg[k] = e.target.value;
    queueBgPreview();
    if (status.textContent !== 'Změny pozadí zatím nejsou uložené.')status.textContent = 'Změny pozadí zatím nejsou uložené.'
  });
  document.getElementById('bg-use').onclick = () => {
    appliedBg = {...bg};
    prefs.theme = 'custom';
    prefs.glass = true;
    saveBg();
    apply(true)
  };
  syncBg();
  const keys = ['glass', 'tilt', 'motion', 'eco'];
  const status = document.getElementById('pref-status');
  let themeInitialized = false, changing = null, queued = false, signature = '';
  window.addEventListener('matik-page-change', () => changing?.skipTransition());
  window.addEventListener('pagehide', () => {
    if (queued) {
      queued = false;
      commit(true, false)
    }
  });
  function apply(save = false) {
    const key = JSON.stringify([prefs.theme, prefs.glass, prefs.theme === 'custom' ? appliedBg : null]);
    const canBlend = themeInitialized && save && prefs.motion && !prefs.eco && motionAllowed() && !document.hidden;
    if (!canBlend) {
      queued = false;
      changing?.skipTransition();
      signature = key;
      commit(save, false);
      return
    }
    if (changing) {
      queued = true;
      return
    }
    if (key === signature) {
      commit(save, false);
      return
    }
    if (!document.startViewTransition) {
      signature = key;
      commit(save, true);
      return
    }
    let updated = false;
    const update = () => {
      if (updated)return;
      updated = true;
      signature = JSON.stringify([prefs.theme, prefs.glass, prefs.theme === 'custom' ? appliedBg : null]);
      commit(true, false)
    };
    try {
      const vt = document.startViewTransition(update);
      changing = vt;
      vt.ready.catch (() => {});
      const done = () => {
        if (changing !== vt)return;
        changing = null;
        if (!updated)update();
        if (queued) {
          queued = false;
          apply(true)
        }
      };
      vt.finished.then(done, done);
    } catch {
      changing = null;
      if (!updated) {
        signature = key;
        commit(true, true)
      }
    }
  }
  function commit(save, blend) {
    let prev, prevColor;
    const fading = blend && themeInitialized && motionAllowed();
    if (fading) {
      const previousStyle = getComputedStyle(document.body, '::before');
      prev = previousStyle.backgroundImage;
      prevColor = previousStyle.backgroundColor;
    }
    if (root.dataset.theme !== prefs.theme)root.dataset.theme = prefs.theme;
    paintBg();
    for (const k of keys) {
      const value = prefs[k] ? 'on' : 'off';
      if (root.dataset[k] !== value)root.dataset[k] = value;
      const el = document.getElementById('pref-' + k);
      el.checked = prefs[k];
      el.disabled = (k === 'tilt' || k === 'motion' )&& prefs.eco;
    }
    document.querySelectorAll('[data-color]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.color === prefs.theme)));
    window.dispatchEvent(new Event('matik-settings'));
    const allowMotion = motionAllowed();
    if (!allowMotion)document.querySelectorAll('.theme-crossfade,.preview-fade').forEach(x => x.remove());
    const nextStyle = fading && allowMotion ? getComputedStyle(document.body, '::before') : null;
    if (nextStyle && (prev !== nextStyle.backgroundImage || prevColor !== nextStyle.backgroundColor)) {
      const layer = document.createElement('div');
      layer.className = 'theme-crossfade';
      layer.setAttribute('aria-hidden', 'true');
      layer.style.backgroundImage = prev;
      layer.style.backgroundColor = prevColor;
      document.body.prepend(layer);
      const anim = layer.animate([{opacity: 1}, {opacity: 0}], {duration: 570, easing: 'cubic-bezier(.36,.03,.19,1)', fill: 'both'});
      anim.onfinish = anim.oncancel = () => layer.remove();
    }
    themeInitialized = true;
    if (save) {
      try {
        localStorage.setItem('matik-ui-settings-v1', JSON.stringify(prefs));
        status.textContent = '✓ Nastavení uloženo v tomto prohlížeči.'
      } catch (e) {
        status.textContent = 'Nastavení platí do zavření stránky; úložiště není dostupné.'
      }
    }
  }
  for (const k of keys)document.getElementById('pref-' + k).addEventListener('change', e => {
    prefs[k] = e.target.checked;
    apply(true)
  });
  document.querySelectorAll('[data-color]').forEach(b => b.addEventListener('click', () => {
    prefs.theme = b.dataset.color;
    apply(true)
  }));
  document.getElementById('pref-reset').addEventListener('click', () => {
    prefs = {...defaults};
    bg = {...bgDefaults};
    appliedBg = {...bg};
    syncBg();
    saveBg();
    apply(true)
  });
  apply()
})();
function initGeometryLab() {
  if (initGeometryLab.ready)return;
  initGeometryLab.ready = true;
  const paper = $('geoPaper'), ink = $('geoInk'), preview = $('geoPreview'), help = $('geoHelp'), measure = $('geoMeasure'), ns = 'http://www.w3.org/2000/svg';
  const tools = geometryTools;
  let mode = 'segment', points = [], stroke = null, history = [], future = [], objects = [];
  const CM = 40, MM = CM / 10;
  const fmt = new Intl.NumberFormat('cs-CZ', {minimumFractionDigits: 1, maximumFractionDigits: 2}).format;
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), lengthText = d => fmt(d / CM) + ' cm (' + fmt(d / MM) + ' mm)';
  function el(tag, attrs, parent) {
    let e = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs))e.setAttribute(k, v);
    parent.append(e);
    return e
  }
  function line(g, a, b, c, w = 2) {
    return el('line', {x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: c, 'stroke-width': w, 'stroke-linecap': 'round'}, g)
  }
  function label(g, p, t, c) {
    let e = el('text', {
      x: p.x,
      y: p.y,
      fill: c,
      'font-size': 13,
      'font-family': 'system-ui',
      'paint-order': 'stroke',
      stroke: '#f8fbff',
      'stroke-width': 3
    }, g);
    e.textContent = t
  }
  function draw(g, o, live = false) {
    let [a, b, c] = o.p, col = o.color;
    let d = b ? dist(a, b) : 0;
    switch (o.type) {
      case 'point':
      el('circle', {cx: a.x, cy: a.y, r: 4, fill: col}, g);
      label(g, {x: a.x + 8, y: a.y - 8}, o.name || '•', col);
      break;
      case 'circle':
      el('circle', {cx: a.x, cy: a.y, r: d, fill: 'none', stroke: col, 'stroke-width': 2}, g);
      if (live)line(g, a, b, col, 1);
      label(g, {x: a.x + 8, y: a.y - 8}, 'r = ' + lengthText(d), col);
      break;
      case 'pencil':
      el('polyline', {
        points: o.p.map(p => p.x + ',' + p.y).join(' '),
        fill: 'none',
        stroke: col,
        'stroke-width': 2.5,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      }, g);
      break;
      case 'angle':
      if (!c) {
        line(g, a, b, col); [a, b].forEach((p, i) => {
          el('circle', {cx: p.x, cy: p.y, r: 3, fill: col}, g);
          label(g, {x: p.x + 7, y: p.y - 7}, 'AB'[i], col)
        });
        break
      }
      line(g, b, a, col);
      line(g, b, c, col);
      [a, b, c].forEach((p, i) => {
        el('circle', {cx: p.x, cy: p.y, r: 3, fill: col}, g);
        label(g, {x: p.x + 7, y: p.y - 7}, 'ABC'[i], col)
      });
      let u = Math.atan2(a.y - b.y, a.x - b.x), v = Math.atan2(c.y - b.y, c.x - b.x), delta = Math.atan2(Math.sin(v - u), Math.cos(v - u)), r = Math.min(45, dist(a, b) * .7, dist(b, c) * .7);
      let x = b.x + r * Math.cos(u), y = b.y + r * Math.sin(u), xx = b.x + r * Math.cos(u + delta), yy = b.y + r * Math.sin(u + delta);
      el('path', {d: `M${x} ${y} A${r} ${r} 0 0 ${delta>0?1:0} ${xx} ${yy}`, fill: 'none', stroke: col, 'stroke-width': 2}, g);
      label(g, {x: b.x + (r + 12 )* Math.cos(u + delta / 2), y: b.y + (r + 12 )* Math.sin(u + delta / 2)}, fmt(Math.abs(delta) * 180 / Math.PI) + '°', col);
      if (false) {
        for (let i = 0; i <= 180; i += 5) {
          let t = u + i * Math.PI / 180 *( delta < 0 ? -1 : 1);
          line(g, {x: b.x + 65 * Math.cos(t), y: b.y + 65 * Math.sin(t)}, {x: b.x + (i % 10 ? 69 : 74 )* Math.cos(t), y: b.y + (i % 10 ? 69 : 74 )* Math.sin(t)}, '#718096', 1)
        }
      }
      break;
      default:
      if (!d)return;
      let dx = (b.x - a.x )/ d, dy = (b.y - a.y )/ d;
      line(g, o.type === 'line' ? {x: a.x - dx * 1500, y: a.y - dy * 1500} : a, ['line', 'ray'].includes(o.type) ? {x: a.x + dx * 1500, y: a.y + dy * 1500} : b, col);
      if (['ruler', 'segment'].includes(o.type)) {
        label(g, {x: (a.x + b.x )/ 2 + 5, y: (a.y + b.y )/ 2 - 8}, lengthText(d), col);
        if (live) {
          let n = Math.min(200, Math.floor(d / MM));
          let ticks = '';
          for (let i = 0; i <= n; i++) {
            const x = a.x + dx * i * MM, y = a.y + dy * i * MM;
            const h = i % 10 ? 5 : 12;
            ticks += `M${x} ${y}L${x-dy*h} ${y+dx*h}`;
          }
          el('path', {d: ticks, fill: 'none', stroke: '#718096', 'stroke-width': 1, 'stroke-linecap': 'round'}, g);
        }
      }
    }
  }
  let renderedObjects = [];
  function render() {
    let common = 0;
    while (common < renderedObjects.length && common < objects.length && renderedObjects[common] === objects[common])common++;
    while (ink.children.length > common)ink.lastElementChild.remove();
    for (let i = common; i < objects.length; i++) {
      const g = el('g', {'data-object': i}, ink);
      draw(g, objects[i]);
    }
    renderedObjects = objects;
    $('geoUndo').disabled = !history.length;
    $('geoRedo').disabled = !future.length
  }
  function change(next) {
    history.push(objects);
    future = [];
    objects = next;
    render()
  }
  let geoFrame = 0, geoPending = null, lastGeoPoint = null;
  function cancel() {
    lastGeoPoint = null;
    if (geoFrame)cancelAnimationFrame(geoFrame);
    geoFrame = 0;
    geoPending = null;
    points = [];
    stroke = null;
    preview.replaceChildren();
    instrument({x: 400, y: 260});
    measure.textContent = '0 cm (0 mm)';
    help.textContent = tools[mode][1]
  }
  function select(t) {
    mode = t;
    cancel();
    document.querySelectorAll('#geoTools button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tool === t)))
  }
  function toolArt(t, x, y, angle, r, reverse = false) {
    const id = 'geo' +( ++toolArt.uid);
    const metal = id + 'm', plastic = id + 'p';
    const wrap = body => `<g transform="translate(${x} ${y}) rotate(${angle})" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="${metal}" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#536477"/><stop offset=".22" stop-color="#e8eef5"/><stop offset=".48" stop-color="#a3b1c2"/><stop offset=".72" stop-color="#f5f8fc"/><stop offset="1" stop-color="#64758a"/></linearGradient><linearGradient id="${plastic}" x2="0" y2="1"><stop stop-color="#e0f6ff" stop-opacity=".86"/><stop offset="1" stop-color="#75b7d1" stop-opacity=".45"/></linearGradient></defs>${body}</g>`;
    const m = `url(#${metal})`, p = `url(#${plastic})`;
    if (t === 'circle') {
      const L = Math.max(205, r / 2 + 45), h = Math.sqrt(L * L - r * r / 4), cx = r / 2, dark = id + 'd';
      const leg = (end, lead) => {
        const ang = -Math.atan2(end - cx, h) * 180 / Math.PI;
        return `<g transform="translate(${cx} ${-h}) rotate(${ang})"><path d="M-4.5 8H4.5L3.2 ${L-12}H-3.2Z" fill="${m}" stroke="#737b7c" stroke-width=".55"/><path d="M-3 15L-2.4 ${L-62}" stroke="#fff" opacity=".7" stroke-width=".7"/><path d="M-5 ${L-60}Q0 ${L-62} 5 ${L-60}L4 ${L-12}Q0 ${L-9} -4 ${L-12}Z" fill="url(#${dark})" stroke="#15191b" stroke-width=".6"/>${[-2.5,0,2.5].map(v=>`<path d="M${v} ${L-55}V${L-17}" stroke="#697071" stroke-width=".65"/>`).join('')}<rect x="${lead?4:-8}" y="${L-25}" width="4" height="10" rx="1" fill="#252a2b"/>${Array.from({length:5},(_,i)=>`<path d="M${lead?4.5:-7.5} ${L-24+i*2}h3" stroke="#737979" stroke-width=".5"/>`).join('')}<path d="M-1.3 ${L-12}H1.3L0 ${L}Z" fill="${lead?'#343638':'#c3c9ca'}" stroke="#52595a" stroke-width=".4"/></g>`
      };
      const sy = -h * .72, sl = cx - r * .14, sr = cx + r * .14;
      return wrap(`<defs><linearGradient id="${dark}" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#101415"/><stop offset=".35" stop-color="#414849"/><stop offset=".65" stop-color="#252a2b"/><stop offset="1" stop-color="#101415"/></linearGradient></defs>${leg(0,false)}${leg(r,true)}<path d="M${sl-9} ${sy}H${sr+9}" stroke="#8c9393" stroke-width="2.6"/>${Array.from({length:Math.min(150,Math.ceil((sr-sl+18)/1.6))},(_,i)=>`<path d="M${sl-9+i*1.6} ${sy-1.2}l.7 2.4" stroke="#e1e4e3" stroke-width=".5"/>`).join('')}<rect x="${sl-6}" y="${sy-5}" width="12" height="10" rx="3" fill="url(#${dark})"/><rect x="${sr-6}" y="${sy-5}" width="12" height="10" rx="3" fill="url(#${dark})"/><rect x="${cx-2.5}" y="${sy-8}" width="5" height="16" rx="1.5" fill="url(#${dark})"/>${Array.from({length:7},(_,i)=>`<path d="M${cx-2} ${sy-6+i*2}h4" stroke="#626969" stroke-width=".5"/>`).join('')}<rect x="${cx-3.5}" y="${-h-34}" width="7" height="27" rx="2" fill="url(#${dark})"/>${[-2,0,2].map(v=>`<path d="M${cx+v} ${-h-31}V${-h-12}" stroke="#727879" stroke-width=".5"/>`).join('')}<path d="M${cx-4} ${-h-10}L${cx-8} ${-h+4}L${cx-6} ${-h+16}Q${cx} ${-h+19} ${cx+6} ${-h+16}L${cx+8} ${-h+4}L${cx+4} ${-h-10}Z" fill="url(#${dark})"/><circle cx="${cx}" cy="${-h}" r="12" fill="#171c1d" stroke="#52595a" stroke-width=".8"/><circle cx="${cx}" cy="${-h}" r="9.5" fill="#303637" stroke="#090d0e" stroke-width="1"/><circle cx="${cx-5}" cy="${-h}" r="1.8" fill="${m}"/><circle cx="${cx+5}" cy="${-h}" r="1.8" fill="${m}"/><path d="M${cx-5} ${-h-1}v2M${cx+5} ${-h-1}v2" stroke="#52595a" stroke-width=".5"/><text x="${cx}" y="${-h+5}" text-anchor="middle" font-size="3.2" fill="#e2e5e4">MATIK</text>`)
    }
    if (t === 'ruler') {
      let w = Math.max(160, Math.ceil(r / CM) * CM);
      return wrap(`<rect x="-9" y="0" width="${w+18}" height="49" rx="4" fill="#d7f0f3" fill-opacity=".76" stroke="#527c88" stroke-width=".9"/><rect x="-6" y="3" width="${w+12}" height="43" rx="2" fill="none" stroke="#fff" opacity=".8"/><path d="M0 0H${w}" stroke="#31535e" stroke-width="1.2"/>${Array.from({length:Math.floor(w/MM)+1},(_,i)=>`<path d="M${i*MM} 0v${i%10===0?19:i%5===0?13:7}" stroke="#24434c" stroke-width="${i%10===0?1.2:.65}"/>${i%10===0?`<text x="${i*MM}" y="31" text-anchor="middle" font-size="11" font-weight="700" fill="#24434c">${i/10}</text>`:''}`).join('')}<text x="8" y="43" font-size="7" letter-spacing="1" fill="#345965">MATIK · cm</text></g>`.replace('</g>', ''))
    }
    if (t === 'angle') {
      const R = 112;
      return wrap(`<path d="M-112 0A112 112 0 0 1 112 0V10H-112Z" fill="#d7f0f3" fill-opacity=".76" stroke="#527c88" stroke-width="1"/><path d="M-108 0A108 108 0 0 1 108 0" fill="none" stroke="#fff" stroke-width="1.2"/><path d="M-70 0A70 70 0 0 1 70 0" fill="none" stroke="#779ba5" stroke-width=".65"/>${Array.from({length:181},(_,i)=>{let a=i*Math.PI/180;return `<path transform="rotate(${-i})" d="M110 0H${i%10===0?96:i%5===0?101:106}" stroke="#24434c" stroke-width="${i%10===0?1.1:.55}"/>${i%10===0?`<text x="${87*Math.cos(a)}" y="${-87*Math.sin(a)+2.5}" font-size="8" text-anchor="middle" fill="#24434c">${reverse?180-i:i}</text><text x="${59*Math.cos(a)}" y="${-59*Math.sin(a)+2.5}" font-size="7.5" text-anchor="middle" fill="#386e85">${reverse?i:180-i}</text>`:''}`}).join('')}<path d="M-112 0H112M-10 0H10M0 -12V8" stroke="#24434c" stroke-width=".9"/><circle r="3" fill="none" stroke="#24434c"/><text x="0" y="-24" text-anchor="middle" font-size="8" letter-spacing=".7" fill="#345965">MATIK · °</text>`)
    }
    const paths = {
      point: 'M0 0h.1',
      segment: 'M-16 0H16',
      line: 'M-20 0H20 M-20 0l5 -4 M-20 0l5 4 M20 0l-5 -4 M20 0l-5 4',
      ray: 'M-16 0H20 M20 0l-5 -4 M20 0l-5 4',
      erase: 'M-14 4L4 -14 15 -3 -3 15Z',
      pencil: 'M-15 15L-10 3 10 -17 17 -10 -3 10Z'
    };
    return wrap(`<path d="${paths[t]||paths.pencil}" stroke="#7795b4" stroke-width="${t==='point'?7:3}" fill="${['erase','pencil'].includes(t)?'#c2d3e6':'none'}"/>`)
  }
  toolArt.uid = 0;
  function instrument(p) {
    const g = $('geoInstrument');
    if (mode !== 'circle' && mode !== 'ruler' && mode !== 'angle') {
      if (g.firstChild) {
        g.replaceChildren();
        delete g.dataset.artKey
      }
      return;
    }
    let a = points[0] || {x: Math.max(115, Math.min(600, p.x)), y: Math.max(120, Math.min(460, p.y))}, b = points.length ? p : {x: a.x + 100, y: a.y}, r = Math.max(1, dist(a, b)), ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    if (mode === 'angle') {
      a = points[1] || a;
      ang = points.length > 1 ? Math.atan2(points[0].y - a.y, points[0].x - a.x) * 180 / Math.PI : 0;
    }
    let reverse = false;
    if (mode === 'angle' && points.length === 2) {
      let v = Math.atan2(p.y - a.y, p.x - a.x) * 180 / Math.PI;
      let delta = ((v - ang + 540 )% 360 )- 180;
      if (delta > 0) {
        ang += 180;
        reverse = true;
      }
    }
    const key = mode + ":" +( mode === 'angle' ? reverse : mode === 'ruler' ? Math.max(160, Math.ceil(r / CM) * CM) : Math.round(r));
    if (g.dataset.artKey !== key || !g.firstElementChild) {
      g.innerHTML = toolArt(mode, 0, 0, 0, r, reverse);
      g.dataset.artKey = key;
    }
    g.firstElementChild.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${ang})`)
  }
  for (const [t, [name]] of Object.entries(tools)) {
    let b = document.createElement('button');
    b.type = 'button';
    b.dataset.tool = t;
    b.textContent = name.replace(/^\S+ /, '');
    const ico = document.createElementNS(ns, 'svg');
    ico.setAttribute('viewBox', t === 'angle' ? '-116 -116 232 130' : t === 'ruler' ? '-12 0 184 56' : t === 'circle' ? '-20 -245 70 253' : '-24 -24 48 48');
    ico.innerHTML = toolArt(t, 0, 0, 0, 30);
    b.prepend(ico);
    b.onclick = () => select(t);
    $('geoTools').append(b)
  }
  function pos(e) {
    let p = new DOMPoint(e.clientX, e.clientY).matrixTransform(paper.getScreenCTM().inverse());
    let step = $('geoSnap').checked && mode !== 'pencil' ? MM : 1;
    return{
      x: Math.max(0, Math.min(800, Math.round(p.x / step) * step)),
      y: Math.max(0, Math.min(520, Math.round(p.y / step) * step))
    }
  }
  function snapAngle(p) {
    if (mode !== 'angle' || points.length !== 2)return p;
    const [a, b] = points;
    const u = Math.atan2(a.y - b.y, a.x - b.x), v = Math.atan2(p.y - b.y, p.x - b.x), d = Math.round(Math.atan2(Math.sin(v - u), Math.cos(v - u)) * 180 / Math.PI) * Math.PI / 180, r = dist(b, p);
    const q = {x: b.x + r * Math.cos(u + d), y: b.y + r * Math.sin(u + d)};
    return q.x >= 0 && q.x <= 800 && q.y >= 0 && q.y <= 520 ? q : p;
  }
  function object(p) {
    return{
      type: mode,
      p,
      color: $('geoColor').value,
      name: mode === 'point' ? String.fromCharCode(65 + objects.filter(o => o.type === 'point').length % 26) : undefined
    }
  }
  paper.addEventListener('pointerdown', e => {
    if (e.button !== 0)return;
    e.preventDefault();
    let p = snapAngle(pos(e));
    if (mode === 'erase') {
      let g = e.target.closest('[data-object]');
      if (g)change(objects.filter((_, i) => i !== +g.dataset.object));
      return
    }
    if (mode === 'pencil') {
      stroke = [p];
      paper.setPointerCapture(e.pointerId);
      return
    }
    points.push(p);
    let need = mode === 'point' ? 1 : mode === 'angle' ? 3 : 2;
    if (points.length === need) {
      if (need === 1 || dist(points[0], points[1]) > 0) {
        if (mode !== 'angle' || dist(points[1], points[2]) > 0)change([...objects, object(points.slice())])
      }
      cancel()
    } else help.textContent = mode === 'angle' && points.length === 1 ? 'Nyní vyber vrchol úhlu.' : 'Vyber další bod.'
  });
  function flushGeo() {
    geoFrame = 0;
    const e = geoPending;
    geoPending = null;
    if (!e)return;
    let p = snapAngle(pos(e));
    const key = p.x + ',' + p.y + ':' + points.length + ':' + mode + ':' + Boolean(stroke);
    if (key === lastGeoPoint)return;
    lastGeoPoint = key;
    if (!stroke && preview.firstChild)preview.replaceChildren();
    instrument(p);
    if (stroke) {
      stroke.push(p);
      const line = preview.firstElementChild;
      if (line?.localName === 'polyline' && line.points.numberOfItems === stroke.length - 1) {
        const pt = paper.createSVGPoint();
        pt.x = p.x;
        pt.y = p.y;
        line.points.appendItem(pt);
        if (line.getAttribute('stroke') !== $('geoColor').value)line.setAttribute('stroke', $('geoColor').value)
      }
      else {
        preview.replaceChildren();
        draw(preview, object(stroke), true)
      }
    } else if (points.length) {
      draw(preview, object([...points, p]), true);
      measure.textContent = mode === 'angle' && points.length === 2 ? fmt(Math.abs(Math.atan2(Math.sin(Math.atan2(p.y - points[1].y, p.x - points[1].x) - Math.atan2(points[0].y - points[1].y, points[0].x - points[1].x)), Math.cos(Math.atan2(p.y - points[1].y, p.x - points[1].x) - Math.atan2(points[0].y - points[1].y, points[0].x - points[1].x)))) * 180 / Math.PI) + '°' : lengthText(dist(points[points.length - 1], p))
    }
  }
  paper.addEventListener('pointermove', e => {
    if (!stroke && !points.length && !['circle', 'ruler', 'angle'].includes(mode))return;
    geoPending = e;
    if (!geoFrame)geoFrame = requestAnimationFrame(flushGeo);
  }, {passive: true});
  paper.addEventListener('pointerup', () => {
    if (geoFrame) {
      cancelAnimationFrame(geoFrame);
      flushGeo();
    }
    if (stroke) {
      if (stroke.length > 1)change([...objects, object(stroke)]);
      cancel()
    }
  });
  paper.addEventListener('pointercancel', cancel);
  window.addEventListener('matik-page-change', () => {
    if (geoFrame)cancelAnimationFrame(geoFrame);
    geoFrame = 0;
    geoPending = null;
    lastGeoPoint = null;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('geometryLabPage').classList.contains('hidden'))cancel()
  });
  $('geoUndo').onclick = () => {
    cancel();
    if (history.length) {
      future.push(objects);
      objects = history.pop();
      render()
    }
  };
  $('geoRedo').onclick = () => {
    cancel();
    if (future.length) {
      history.push(objects);
      objects = future.pop();
      render()
    }
  };
  $('geoClear').onclick = () => {
    cancel();
    if (objects.length && confirm('Vymazat celý výkres?'))change([])
  };
  $('geoSave').onclick = () => {
    let copy = paper.cloneNode(true);
    copy.querySelector('#geoPreview').replaceChildren();
    copy.querySelector('#geoInstrument').remove();
    let url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)], {type: 'image/svg+xml'}));
    let a = document.createElement('a');
    a.href = url;
    a.download = 'matik-vykres.svg';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  };
  const tasks = geometryTasks;
  let ti = 0, tg = 0;
  function task() {
    return tasks[tg || 1][ti]
  }
  function taskRender() {
    let n = Number($('grade').value) || 1;
    if (n !== tg) {
      tg = n;
      ti = 0
    }
    let t = task();
    $('geoTaskGrade').textContent = tg + '. ročník · ' +( ti + 1) + ' / ' + tasks[tg].length;
    $('geoTaskTitle').textContent = t[0];
    $('geoTaskText').textContent = t[1];
    $('geoTaskHint').textContent = t[2];
    $('geoTaskHint').hidden = true;
    $('geoTaskResult').textContent = ''
  }
  $('geoTaskPrev').onclick = () => {
    ti = (ti + 2 )% 3;
    taskRender()
  };
  $('geoTaskNext').onclick = () => {
    ti = (ti + 1 )% 3;
    taskRender()
  };
  $('geoTaskShow').onclick = () => {
    $('geoTaskHint').hidden = !$('geoTaskHint').hidden
  };
  $('geoTaskCheck').onclick = () => {
    let t = task(), ok = false;
    if (t[3] === 'points') {
      ok = new Set(objects.filter(o => o.type === 'point').map(o => o.p[0].x + ',' + o.p[0].y)).size >= t[4]
    } else {
      let o = objects.slice().reverse().find(o => o.type === t[3] ||( t[3] === 'segment' && o.type === 'ruler'));
      if (o) {
        let [a, b, c] = o.p;
        let value = t[3] === 'angle' ? Math.acos(Math.max(-1, Math.min(1, ((a.x - b.x )*( c.x - b.x) + (a.y - b.y )*( c.y - b.y) )/( dist(a, b) * dist(c, b))))) * 180 / Math.PI : dist(a, b) / CM;
        ok = Math.abs(value - t[4]) <=( t[3] === 'angle' ? 2 : .11)
      }
    }
    if (ok) {
      const key = dayKey() + ':' + $('grade').value + ':' + JSON.stringify(t);
      stats.geoDaily = stats.geoDaily || {};
      if (!stats.geoDaily[key]) {
        stats.geoDaily[key] = true;
        recordDaily();
        save();
      }
    }
    $('geoTaskResult').textContent = ok ? '✓ Správně!' : 'Zatím ne. Zkontroluj poslední odpovídající konstrukci.'
  };
  $('grade').addEventListener('change', taskRender);
  document.querySelector('[data-page="geometryLab"]').addEventListener('click', taskRender);
  taskRender();
  select(mode);
  render()
}
(() => {
  const b = document.getElementById('dailyFlame'), p = document.getElementById('streakDetail');
  p.hidden = false;
  p.inert = true;
  function setOpen(open) {
    if (open === p.classList.contains('is-open'))return;
    if (open)renderDaily();
    p.inert = !open;
    p.classList.toggle('is-open', open);
    b.setAttribute('aria-expanded', String(open))
  }
  function close() {
    setOpen(false)
  }
  b.addEventListener('click', () => setOpen(b.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => {
    if (!b.contains(e.target) && !p.contains(e.target))close()
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape')close()
  });
  window.addEventListener('focus', renderDaily);
  setInterval(renderDaily, 60000);
  renderDaily()
})();
(() => {
  const header = document.querySelector('header'), card = document.querySelector('#practicePage .question-card'), btn = document.getElementById('practiceFullscreen');
  const page = document.getElementById('practicePage');
  const active = () => document.fullscreenElement === page || page.classList.contains('focus-screen');
  function sync() {
    const on = active();
    btn.querySelector('span').textContent = on ? 'Ukončit celou obrazovku' : 'Celá obrazovka';
    btn.setAttribute('aria-label', btn.querySelector('span').textContent);
    document.body.classList.toggle('practice-focus', on)
  }
  let closing = false;
  function close() {
    if (closing)return;
    closing = true;
    if (page.classList.contains('focus-screen'))page.classList.remove('focus-screen');
    if (document.fullscreenElement === page)document.exitFullscreen().catch (() => {}).finally(() => {
      closing = false;
      sync()
    }); else closing = false;
    sync()
  }
  btn.addEventListener('click', async() => {
    if (active()) {
      close();
      return
    }
    try {
      if (!page.requestFullscreen)throw Error();
      await page.requestFullscreen()
    } catch {
      page.classList.add('focus-screen')
    }
    sync()
  });
  document.addEventListener('fullscreenchange', sync);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && active())close()
  });
  const observer = new MutationObserver(() => {
    if (active() &&( (card.hidden && document.getElementById('sessionResults').hidden )|| page.classList.contains('hidden')))close()
  });
  observer.observe(card, {attributes: true, attributeFilter: ['hidden']});
  observer.observe(document.getElementById('practicePage'), {attributes: true, attributeFilter: ['class']});
})();
(() => {
  const layout = document.querySelector('.layout'), header = document.querySelector('header');
  function sync() {
    const r = layout.getBoundingClientRect(), c = getComputedStyle(layout), style = document.documentElement.style;
    for (const [k, v] of [
      ['--sidebar-left', (r.left + parseFloat(c.paddingLeft) )+ 'px'],
      ['--sidebar-width', c.gridTemplateColumns.split(' ')[0]],
      ['--sticky-header-height', Math.ceil(header.getBoundingClientRect().height) + 'px']])if (style.getPropertyValue(k) !== v)style.setProperty(k, v)
  }
  let frame = 0;
  function queueSync() {
    if (frame)return;
    frame = requestAnimationFrame(() => { frame = 0; sync(); });
  }
  sync();
  window.addEventListener('resize', queueSync, {passive: true});
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(queueSync);
    ro.observe(header)
  }
})();
(() => {
  const input = document.getElementById('sessionLimit');
  const buttons = document.querySelectorAll('[data-count-step]');
  function sync() {
    buttons.forEach(b => b.disabled = b.dataset.countStep === '1' ? input.valueAsNumber >= 50 : input.valueAsNumber <= 5)
  }
  buttons.forEach(b => b.addEventListener('click', () => {
    const n = Number(b.dataset.countStep);
    input.value = Math.max(5, Math.min(50, Math.trunc(input.valueAsNumber || 10) + n));
    input.dispatchEvent(new Event('input', {bubbles: true}));
  }));
  input.addEventListener('input', sync);
  input.addEventListener('change', () => {
    input.value = Math.max(5, Math.min(50, Math.trunc(Number.isFinite(input.valueAsNumber) ? input.valueAsNumber : 10)));
    sync();
  });
  sync();
})();
(() => {
  const set = (k, v) => {
    const el = document.getElementById('bg-' + k);
    el.value = v;
    el.dispatchEvent(new Event('input', {bubbles: true}));
  };
  document.querySelectorAll('.bg-preset').forEach(btn => btn.addEventListener('click', () => {
    btn.dataset.palette.split(',').forEach((v, i) => set(['c1', 'c2', 'c3', 'base'][i], v));
    set('angle', 135);
    set('strength', 100);
  }));
  for (const k of ['c1', 'c2'])document.getElementById('bg-' + k).addEventListener('input', () => {
    if (document.querySelector('.bg-advanced').open)return;
    const a = document.getElementById('bg-c1').value, b = document.getElementById('bg-c2').value;
    set('c3', b);
    set('base', '#' + a.slice(1).match(/../g).map(x => Math.round(parseInt(x, 16) * .23).toString(16).padStart(2, '0')).join(''));
  });
})();
(() => {
  const by = id => document.getElementById(id);
  const picker = by('glassColorPicker'), plane = by('glassSV'), thumb = by('glassSVThumb'), hue = by('glassHue'), hex = by('glassHex'), rgb = [by('glassRed'), by('glassGreen'), by('glassBlue')], title = by('glassPickerTitle');
  const buttons = [...document.querySelectorAll('.glass-color-trigger')];
  let active = null, h = 0, s = 0, v = 0, frame = 0, pending = null, pointer = null, positionFrame = 0;
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  function parseHex(str) {
    let x = String(str).trim().replace(/^#/, '');
    if (/^[0-9a-f]{3}$/i.test(x))x = x.split('').map(c => c + c).join('');
    if (!/^[0-9a-f]{6}$/i.test(x))return null;
    return '#' + x.toLowerCase();
  }
  function hexToRGB(c) {
    return c.slice(1).match(/../g).map(x => parseInt(x, 16));
  }
  function rgbToHex(a) {
    return '#' + a.map(x => Math.round(clamp(x, 0, 255)).toString(16).padStart(2, '0')).join('');
  }
  function rgbToHSV(a, oldHue = 0) {
    const [r, g, b] = a.map(x => x / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), delta = max - min;
    let hue = oldHue;
    if (delta) {
      hue = max === r ? 60 *( (g - b )/ delta) : max === g ? 60 *( (b - r )/ delta + 2) : 60 *( (r - g )/ delta + 4);
      hue = (hue + 360 )% 360;
    }
    return [hue, max ? delta / max : 0, max];
  }
  function hsvToRGB(h, s, v) {
    const c = v * s, x = c *( 1 - Math.abs(((h / 60 )% 2 )- 1)), m = v - c;
    const a = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return a.map(n => Math.round((n + m )* 255));
  }
  function refreshButton(btn) {
    const value = by(btn.dataset.colorField).value;
    btn.querySelector('.glass-color-swatch').style.setProperty('--swatch', value);
    btn.querySelector('.glass-color-code').textContent = value.toUpperCase();
  }
  function redraw(skip = null, exact = null) {
    const values = exact ? hexToRGB(exact) : hsvToRGB(h, s, v), color = exact || rgbToHex(values);
    picker.style.setProperty('--picker-hue', String(h));
    picker.style.setProperty('--picked', color);
    thumb.style.left = s * 100 + '%';
    thumb.style.top = (1 - v )* 100 + '%';
    plane.setAttribute('aria-valuenow', String(Math.round(s * 100)));
    plane.setAttribute('aria-valuetext', 'Sytost ' + Math.round(s * 100) + ' %, jas ' + Math.round(v * 100) + ' %');
    hue.value = String(Math.round(h) % 360);
    if (skip !== hex) {
      hex.value = color.toUpperCase();
      hex.removeAttribute('aria-invalid');
    }
    rgb.forEach((el, i) => {
      if (el !== skip) {
        el.value = values[i];
        el.removeAttribute('aria-invalid');
      }
    });
    return color;
  }
  function choose(color, skip = null) {
    if (!active)return;
    const canonical = parseHex(color);
    if (!canonical)return;
    [h, s, v] = rgbToHSV(hexToRGB(canonical), h);
    redraw(skip, canonical);
    commit(canonical);
  }
  function commit(color) {
    if (!active)return;
    const input = by(active.dataset.colorField);
    if (input.value !== color) {
      input.value = color;
      input.dispatchEvent(new Event('input', {bubbles: true}));
    }
  }
  function chooseHSV() {
    commit(redraw());
  }
  function place() {
    if (!active)return;
    const rect = active.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > innerHeight || active.offsetParent === null) {
      close(false);
      return;
    }
    const gap = 9, pad = 12, w = picker.offsetWidth, ht = picker.offsetHeight;
    const left = clamp(rect.left, pad, Math.max(pad, innerWidth - w - pad));
    const top = rect.bottom + gap + ht <= innerHeight - pad ? rect.bottom + gap : rect.top - gap - ht >= pad ? rect.top - gap - ht : clamp(rect.bottom + gap, pad, Math.max(pad, innerHeight - ht - pad));
    picker.style.left = Math.round(left) + 'px';
    picker.style.top = Math.round(top) + 'px';
  }
  function queuePlace() {
    if (!active || positionFrame)return;
    positionFrame = requestAnimationFrame(() => {
      positionFrame = 0;
      place();
    });
  }
  function close(restore = true) {
    if (!active)return;
    const btn = active;
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    pending = null;
    pointer = null;
    if (positionFrame) {
      cancelAnimationFrame(positionFrame);
      positionFrame = 0;
    }
    active = null;
    picker.hidden = true;
    picker.classList.remove('picker-enter');
    btn.setAttribute('aria-expanded', 'false');
    if (restore && btn.offsetParent !== null)btn.focus({preventScroll: true});
  }
  function open(btn) {
    if (active === btn) {
      close(true);
      return;
    }
    if (active)close(false);
    active = btn;
    btn.setAttribute('aria-expanded', 'true');
    title.textContent = by(btn.getAttribute('aria-labelledby')).textContent;
    [h, s, v] = rgbToHSV(hexToRGB(by(btn.dataset.colorField).value), 0);
    redraw(null, by(btn.dataset.colorField).value);
    picker.hidden = false;
    place();
    if (motionAllowed())picker.classList.add('picker-enter');
    picker.focus({preventScroll: true});
  }
  for (const btn of buttons) {
    refreshButton(btn);
    btn.onclick = () => open(btn);
    by(btn.dataset.colorField).addEventListener('input', () => refreshButton(btn));
  }
  window.addEventListener('matik-settings', () => {
    buttons.forEach(refreshButton);
    if (active)close(false);
  });
  function sample(pt) {
    if (!active)return;
    const r = plane.getBoundingClientRect();
    s = clamp((pt.x - r.left )/ Math.max(1, r.width), 0, 1);
    v = 1 - clamp((pt.y - r.top )/ Math.max(1, r.height), 0, 1);
    chooseHSV();
  }
  function flush() {
    frame = 0;
    const pt = pending;
    pending = null;
    if (pt)sample(pt);
  }
  plane.addEventListener('pointerdown', e => {
    if (!active || pointer !== null || e.button !== 0)return;
    e.preventDefault();
    pointer = e.pointerId;
    plane.setPointerCapture(e.pointerId);
    plane.focus({preventScroll: true});
    sample({x: e.clientX, y: e.clientY});
  });
  plane.addEventListener('pointermove', e => {
    if (e.pointerId !== pointer)return;
    pending = {x: e.clientX, y: e.clientY};
    if (!frame)frame = requestAnimationFrame(flush);
  }, {passive: true});
  function endDrag(e) {
    if (pointer !== e.pointerId)return;
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    pending = null;
    if (e.type === 'pointerup')sample({x: e.clientX, y: e.clientY});
    pointer = null;
  }
  plane.addEventListener('pointerup', endDrag);
  plane.addEventListener('pointercancel', endDrag);
  plane.addEventListener('lostpointercapture', endDrag);
  plane.addEventListener('keydown', e => {
    const step = e.shiftKey ? .05 : .01;
    switch (e.key) {
      case 'ArrowLeft':
      s = clamp(s - step, 0, 1);
      break;
      case 'ArrowRight':
      s = clamp(s + step, 0, 1);
      break;
      case 'ArrowUp':
      v = clamp(v + step, 0, 1);
      break;
      case 'ArrowDown':
      v = clamp(v - step, 0, 1);
      break;
      default:
      return;
    }
    e.preventDefault();
    chooseHSV();
  });
  hue.addEventListener('input', () => {
    h = Number(hue.value);
    chooseHSV();
  });
  hex.addEventListener('input', () => {
    const val = hex.value.trim();
    if (/^#?[0-9a-f]{6}$/i.test(val)) {
      hex.removeAttribute('aria-invalid');
      choose(val, hex);
    } else hex.setAttribute('aria-invalid', 'true');
  });
  hex.addEventListener('blur', () => {
    const parsed = parseHex(hex.value);
    if (parsed && active)choose(parsed); else if (active)redraw(null, by(active.dataset.colorField).value);
  });
  rgb.forEach(el => {
    el.addEventListener('input', () => {
      const components = rgb.map(x => x.valueAsNumber);
      if (components.every(x => Number.isFinite(x) && x >= 0 && x <= 255)) {
        el.removeAttribute('aria-invalid');
        choose(rgbToHex(components), el);
      } else el.setAttribute('aria-invalid', 'true');
    });
    el.addEventListener('blur', () => {
      if (!active)return;
      const old = hexToRGB(by(active.dataset.colorField).value);
      const components = rgb.map((x, i) => Number.isFinite(x.valueAsNumber) ? clamp(x.valueAsNumber, 0, 255) : old[i]);
      choose(rgbToHex(components));
    });
  });
  by('glassPickerDone').onclick = () => close(true);
  by('glassPickerClose').onclick = () => close(true);
  picker.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      e.preventDefault();
      close(true);
    } else if (e.key === 'Enter' && e.target.matches('input:not([type=range])')) {
      e.preventDefault();
      e.target.blur();
      close(true);
    }
  });
  document.addEventListener('pointerdown', e => {
    if (active && !picker.contains(e.target) && !active.contains(e.target))close(false);
  }, true);
  document.addEventListener('focusin', e => {
    if (active && !picker.contains(e.target) && !active.contains(e.target))close(false);
  });
  window.addEventListener('resize', queuePlace, {passive: true});
  window.addEventListener('scroll', e => {
    if (active && !picker.contains(e.target instanceof Node ? e.target : document))queuePlace();
  }, {passive: true, capture: true});
})();
function initScratchPaper() {
  if (initScratchPaper.ready)return;
  initScratchPaper.ready = true;
  const by = id => document.getElementById(id), p = by('scratchPanel'), t = by('scratchToggle'), c = by('scratchCanvas'), ctx = c.getContext('2d');
  let strokes = [], active = null, erase = false, raf = 0;
  const cache = document.createElement('canvas'), base = cache.getContext('2d');
  let cached = 0, ratio = 0;
  function invalidate() {
    cached = 0;
    cache.width = cache.height = 0
  }
  function render() {
    raf = 0;
    const r = c.getBoundingClientRect();
    if (!r.width || !r.height)return;
    const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(r.width * d), h = Math.round(r.height * d);
    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h
    }
    const count = strokes.length -( active ? 1 : 0);
    if (cache.width !== w || cache.height !== h || ratio !== d || cached > count) {
      cache.width = w;
      cache.height = h;
      cached = 0;
      ratio = d
    }
    function paint(ctx, s) {
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.globalCompositeOperation = s.erase ? 'destination-out' : 'source-over';
      ctx.strokeStyle = '#23374f';
      ctx.lineWidth = (s.erase ? 22 : 2.5 )* d;
      ctx.beginPath();
      const a = s.points[0];
      ctx.moveTo(a[0] * w, a[1] * h);
      for (const q of s.points)ctx.lineTo(q[0] * w, q[1] * h);
      if (s.points.length === 1)ctx.lineTo(a[0] * w + .01, a[1] * h + .01);
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over'
    }
    while (cached < count)paint(base, strokes[cached++]);
    ctx.clearRect(0, 0, w, h);
    if (cached)ctx.drawImage(cache, 0, 0);
    if (active)paint(ctx, active)
  }
  function draw() {
    if (!p.hidden && !$('practicePage').classList.contains('hidden') && !raf)raf = requestAnimationFrame(render)
  }
  function point(e, r = c.getBoundingClientRect()) {
    return [(e.clientX - r.left )/ r.width, (e.clientY - r.top )/ r.height]
  }
  t.onclick = () => {
    p.hidden = !p.hidden;
    t.setAttribute('aria-expanded', String(!p.hidden));
    if (!p.hidden)draw(); else invalidate()
  };
  function mode(v) {
    erase = v;
    by('scratchPen').setAttribute('aria-pressed', String(!v));
    by('scratchErase').setAttribute('aria-pressed', String(v))
  }
  by('scratchPen').onclick = () => mode(false);
  by('scratchErase').onclick = () => mode(true);
  by('scratchUndo').onclick = () => {
    active = null;
    strokes.pop();
    invalidate();
    draw()
  };
  by('scratchClear').onclick = () => {
    strokes = [];
    active = null;
    invalidate();
    if (!p.hidden)draw()
  };
  c.addEventListener('pointerdown', e => {
    if (active || e.button !== 0)return;
    c.setPointerCapture(e.pointerId);
    active = {erase, points: [point(e)], id: e.pointerId};
    strokes.push(active);
    draw()
  });
  c.addEventListener('pointermove', e => {
    if (!active || active.id !== e.pointerId)return;
    const rect = c.getBoundingClientRect(), batch = e.getCoalescedEvents?.();
    for (const q of (batch?.length ? batch : [e]))active.points.push(point(q, rect));
    draw()
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'])c.addEventListener(name, e => {
    if (active?.id === e.pointerId) {
      active = null;
      draw()
    }
  });
  if (window.ResizeObserver)new ResizeObserver(draw).observe(c);
  window.resetScratchPaper = () => {
    strokes = [];
    active = null;
    invalidate();
    if (!p.hidden)draw()
  };
}
