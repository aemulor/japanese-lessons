import { lessons as archivedLessons } from './lessons.js';
import { matchAnswer } from './answers.mjs';

const lessons = [...archivedLessons];
let latest = lessons[0];
const main = document.querySelector('#main');
const key = 'japonski-n5-progress-v1';
const dateFormat = new Intl.DateTimeFormat('pl-PL', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
const formatDate = date => dateFormat.format(new Date(`${date}T12:00:00Z`));
let state = {};
try { state = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch { /* local storage unavailable */ }
const persist = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* still works in this session */ } };
const e = (tag, cls, txt) => {const node = document.createElement(tag); if (cls) node.className = cls; if (txt !== undefined) node.textContent = txt; return node;};
const archiveSearch = value => value.toLocaleLowerCase('pl').normalize('NFD').replace(/\p{M}/gu, '').replace(/ł/g,'l');

function renderFeedback(box, item, value, input) {
  const matched = matchAnswer(value, item.answers);
  const exact = Boolean(matched);
  box.className = `feedback ${exact ? 'correct' : item.open ? 'compare' : 'retry'}`;
  box.replaceChildren();
  box.append(e('strong', 'verdict', exact ? 'Dobrze!' : item.open ? 'Porównaj z przykładem' : 'Do poprawy'));
  box.append(e('div', 'comparison-label', 'Twoja odpowiedź → poprawna wersja'));
  const pair = e('div', 'comparison');
  const before = e('span', '', value);
  const after = e('span', '', matched || item.answers[0]);
  if (!/[a-z]/i.test(value)) before.lang = 'ja';
  after.lang = 'ja';
  const arrow = e('span', 'compare-arrow', '→'); arrow.setAttribute('aria-hidden', 'true');
  pair.append(before, arrow, after);
  box.append(pair, e('p', '', item.note));
  if (!exact && item.open) box.append(e('p', 'variant-note', 'Inny naturalny wariant może być poprawny. Automatyczne sprawdzanie rozpoznaje tylko zapisane warianty.'));
  box.hidden = false;
  input.setAttribute('aria-invalid', String(!exact && !item.open));
}

function section(lesson, task, taskIndex, updateProgress) {
  const card = e('section', 'task');
  const index = String(taskIndex + 1).padStart(2, '0');
  const heading = e('div', 'task-head');
  const number = e('span', 'task-number', index); number.setAttribute('aria-hidden','true');
  const text = e('div'); text.append(e('h2','',task.title), e('p','instruction',task.instruction));
  heading.append(number, text); card.append(heading);
  if (task.bank) {
    const bank = e('div','bank'); bank.append(e('span','bank-label',task.bankLabel || 'Do wyboru'));
    for (const word of task.bank) {const chip = e('span','chip',word); chip.lang='ja'; bank.append(chip);}
    card.append(bank);
  }
  const form = e('form','task-form');
  const progress = state[lesson.id] ||= {};
  const values = progress[taskIndex] ||= {drafts: {}, checked: {}};
  const fields = task.items.map((item, i) => {
    const row = e('div','item');
    const id = `${lesson.id}-${taskIndex}-${i}`;
    const label = e('label','prompt',item.prompt); label.htmlFor = id; if(item.jp) label.lang='ja';
    row.append(label);
    if (item.detail) {const detail=e('p','detail',item.detail);detail.id=`${id}-detail`;row.append(detail);}
    const input=e('input','answer'); input.id=id; input.type='text'; input.placeholder='Wpisz kana lub romaji'; input.autocomplete='off'; input.autocapitalize='off'; input.spellcheck=false; input.maxLength=180; input.setAttribute('aria-describedby', `${item.detail ? id+'-detail ' : ''}${id}-feedback`); input.value=values.drafts[i] || '';
    const box=e('div','feedback'); box.id=`${id}-feedback`; box.hidden=true;
    if(values.checked[i] && values.checked[i]===input.value.trim()) renderFeedback(box,item,values.checked[i],input);
    input.addEventListener('input', () => {values.drafts[i]=input.value;delete values.checked[i];persist();box.hidden=true;input.removeAttribute('aria-invalid');status.textContent='';updateProgress();});
    row.append(input,box); form.append(row); return {item, input, box, i};
  });
  const actions=e('div','actions'); const button=e('button','primary','Sprawdź odpowiedzi'); button.type='submit';
  const status=e('span','task-status'); status.setAttribute('role','status'); actions.append(button,status); form.append(actions);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const entered=fields.filter(field=>field.input.value.trim());
    if(!entered.length){status.textContent='Wpisz przynajmniej jedną odpowiedź.';fields[0].input.focus();return;}
    for(const {item,input,box,i} of entered){const value=input.value.trim();values.checked[i]=value;renderFeedback(box,item,value,input);}
    persist(); updateProgress();
    status.textContent=entered.length === fields.length ? 'Sprawdzono całe ćwiczenie.' : 'Sprawdzono wpisane odpowiedzi.';
  });
  card.append(form); return card;
}

function lessonPage(lesson) {
  const hero=e('section','hero');
  const heroText=e('div','hero-text');
  const meta=e('div','meta');meta.append(e('span','tag',lesson===latest ? 'Najnowsza lekcja' : lesson.tag),e('time','',formatDate(lesson.date)));meta.lastChild.dateTime=lesson.date;
  heroText.append(meta,e('h1','',lesson.title),e('p','intro',lesson.intro));
  const symbol=e('span','hero-symbol',lesson.symbol);symbol.lang='ja';symbol.setAttribute('aria-hidden','true');hero.append(heroText,symbol);
  const bar=e('div','lesson-bar');const indicator=e('span','progress-text');const link=e('a','text-link','Wszystkie lekcje');link.href='#archiwum';
  const update=()=>{const complete=lesson.tasks.filter((task,i)=>task.items.every((_,j)=>state[lesson.id]?.[i]?.checked[j])).length;indicator.textContent=`Sprawdzone ćwiczenia: ${complete} z ${lesson.tasks.length}`;};
  bar.append(indicator,link);main.append(hero,bar);
  main.append(e('p','input-hint','Możesz pisać po japońsku lub alfabetem łacińskim (romaji), również w ćwiczeniu pisma. Po sprawdzeniu zobaczysz zapis japoński.'));
  for(const [i,task] of lesson.tasks.entries())main.append(section(lesson,task,i,update));
  update();main.append(e('p','storage-note','Odpowiedzi i postęp są zapisywane w tej przeglądarce.'));
}

function archivePage(){
  const hero=e('section','hero archive-hero');const text=e('div','hero-text');text.append(e('div','tag','Zeszyt ćwiczeń'),e('h1','','Archiwum lekcji'),e('p','intro','Wróć do dowolnej lekcji. Zestawy są ułożone od najnowszego.'));const symbol=e('span','hero-symbol','本');symbol.lang='ja';symbol.setAttribute('aria-hidden','true');hero.append(text,symbol);main.append(hero);
  const filter=e('div','filter');const label=e('label','','Szukaj po temacie lub dacie');label.htmlFor='filter';const search=e('input','answer');search.id='filter';search.type='search';search.placeholder='np. hotel lub 16 grudnia';const list=e('div','archive-list');list.setAttribute('aria-live','polite');
  const refresh=()=>{list.replaceChildren();const q=archiveSearch(search.value.trim());for(const lesson of lessons){if(!archiveSearch(`${lesson.tag} ${lesson.title} ${lesson.intro} ${formatDate(lesson.date)} ${lesson.date}`).includes(q))continue;const a=e('a','archive-card');a.href=`#lekcja/${lesson.id}`;const mark=e('span','archive-mark',lesson.symbol);mark.lang='ja';mark.setAttribute('aria-hidden','true');const body=e('div');body.append(e('span','archive-date',`${formatDate(lesson.date)} · ${lesson.tag}`),e('h2','',lesson.title),e('p','',lesson.intro));a.append(mark,body);list.append(a);}if(!list.children.length)list.append(e('p','empty','Brak pasujących lekcji. Spróbuj innego hasła.'));};
  search.addEventListener('input',refresh);filter.append(label,search);main.append(filter,list);refresh();
}

function route(){
  const hash=location.hash.slice(1);
  const archive=hash==='archiwum';
  for(const [id,active] of [['nav-lesson',!archive],['nav-archive',archive]]){const link=document.getElementById(id);if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');}
  main.replaceChildren(); if(archive)archivePage();else lessonPage(lessons.find(lesson=>hash===`lekcja/${lesson.id}`) || latest);
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', route);route();

// Render the original lessons immediately; load published additions without discarding in-progress input.
fetch('./published-lessons.json', {cache:'no-store'}).then(response => {
  if (!response.ok) throw new Error('Lekcje są chwilowo niedostępne');
  return response.json();
}).then(({lessons: additions}) => {
  if (!Array.isArray(additions) || !additions.length) return;
  const byDate = new Map(lessons.map(lesson=>[lesson.date,lesson]));
  for (const lesson of additions) if (!byDate.has(lesson.date)) byDate.set(lesson.date,lesson);
  lessons.splice(0,lessons.length,...[...byDate.values()].sort((a,b)=>b.date.localeCompare(a.date)));
  latest=lessons[0];
  const active = document.activeElement;
  if (!main.contains(active)) route();
}).catch(() => {
  const note = e('p','storage-note','Nie udało się odświeżyć nowych lekcji. Odśwież stronę, aby spróbować ponownie.');
  note.setAttribute('role','status');
  const notice = e('div','wrap'); notice.append(note);
  document.querySelector('.footer').before(notice);
});
