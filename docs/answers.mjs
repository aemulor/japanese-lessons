const syllables = new Map();
const add = (kana, ...spellings) => syllables.set(kana, spellings);
const vowels = 'aiueo';
for (const [kana, consonant] of [
  ['あいうえお',''], ['かきくけこ','k'], ['がぎぐげご','g'], ['さしすせそ','s'],
  ['ざじずぜぞ','z'], ['たちつてと','t'], ['だぢづでど','d'], ['なにぬねの','n'],
  ['はひふへほ','h'], ['ばびぶべぼ','b'], ['ぱぴぷぺぽ','p'], ['まみむめも','m'], ['らりるれろ','r']
]) Array.from(kana).forEach((ch, i) => add(ch, consonant + vowels[i]));
for (const [kana, ...spellings] of [
  ['し','shi','si'], ['じ','ji','zi'], ['ち','chi','ti'], ['つ','tsu','tu'],
  ['ぢ','ji','di'], ['づ','zu','du'], ['ふ','fu','hu'],
  ['や','ya'], ['ゆ','yu'], ['よ','yo'], ['わ','wa'], ['を','wo','o'], ['ん','n',"n'"],
  ['ぁ','a'], ['ぃ','i'], ['ぅ','u'], ['ぇ','e'], ['ぉ','o'], ['ゔ','vu'],
  ['ふぁ','fa'], ['ふぃ','fi'], ['ふぇ','fe'], ['ふぉ','fo'], ['てぃ','ti'], ['でぃ','di'],
  ['しぇ','she'], ['じぇ','je'], ['ちぇ','che'], ['うぃ','wi'], ['うぇ','we'], ['うぉ','wo']
]) add(kana,...spellings);
for (const [head, ...consonants] of [
  ['き','ky'], ['ぎ','gy'], ['し','sh','sy'], ['じ','j','zy','jy'],
  ['ち','ch','ty','cy'], ['ぢ','j','dy'], ['に','ny'], ['ひ','hy'], ['び','by'],
  ['ぴ','py'], ['み','my'], ['り','ry']
]) Array.from('ゃゅょ').forEach((tail, i) => add(head + tail, ...consonants.map(c => c + 'auo'[i])));

const macron = {a:'ā', i:'ī', u:'ū', e:'ē', o:'ō'};
const circumflex = {â:'ā', î:'ī', û:'ū', ê:'ē', ô:'ō'};
const toHiragana = value => value.replace(/[ァ-ヶ]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
const cleanKana = value => value.normalize('NFKC').replace(/[\s\p{P}]/gu, '').toLowerCase();
const cleanRomaji = value => value.normalize('NFKC').toLowerCase().replace(/[âîûêô]/g, ch=>circumflex[ch])
  .replace(/[’‘ʼ]/g,"'").replace(/[‐‑‒–—−ー]/g,'-').replace(/\s|\p{P}/gu, ch=>ch==="'" || ch==='-' ? ch : '');

function fromKana(value) {
  const words = toHiragana(value.normalize('NFKC')).trim().split(/\s+/).map(cleanKana);
  if(words.some(word=>!word || !/^[ぁ-ゖー]+$/.test(word))) return new Set();

  // Compile only spellings for the known answer. Script recognition stays strict for kana input.
  let parts = [''];
  for (const word of words) {
    let variants = [''];
    let smallTsu = false;
    for (let i=0;i<word.length;) {
      const ch=word[i];
      if(ch==='っ') {smallTsu=true;i++;continue;}
      if(ch==='ー') {
        variants=variants.flatMap(prefix=>{
          const v=prefix.at(-1);
          return macron[v] ? [prefix+v,prefix+'-',prefix.slice(0,-1)+macron[v],prefix] : [];
        });
        i++;continue;
      }
      const pair=word.slice(i,i+2);
      const compound=pair.length===2 && syllables.has(pair);
      let options=syllables.get(compound?pair:ch);
      if(!options) return new Set();
      if(word==='は') options=['ha','wa'];
      if(word==='へ') options=['he','e'];
      if(ch==='ん' && /^[ばびぶべぼぱぴぷぺぽまみむめも]/.test(word[i+1] || '')) options=['n','m',"n'"];
      const doubled=smallTsu;
      variants=variants.flatMap(prefix=>options.flatMap(sound=>{
        if(doubled) return sound.startsWith('ch') ? [prefix+'t'+sound,prefix+'c'+sound] : [prefix+sound[0]+sound];
        const last=prefix.at(-1);
        if(!compound && 'あいうえお'.includes(ch) && macron[last] && (last===sound || (last==='o' && sound==='u'))){
          const base=prefix.slice(0,-1);
          return [prefix+sound,base+macron[last],...(last==='o' && sound==='u' ? [prefix+'o',prefix] : [])];
        }
        return [prefix+sound];
      }));
      smallTsu=false;
      i+=compound?2:1;
    }
    if(smallTsu) return new Set();
    parts=[...new Set(parts.flatMap(prefix=>variants.map(variant=>prefix+variant)))];
  }
  return new Set(parts);
}

const cache=new Map();
export function matchAnswer(value, answers) {
  const kana=cleanKana(value);
  const exact=answers.find(answer=>cleanKana(answer)===kana);
  if(exact) return exact;
  const latin=cleanRomaji(value);
  if(!/^[a-zāīūēō'\-]+$/.test(latin)) return undefined;
  return answers.find(answer=>{
    if(!cache.has(answer)) cache.set(answer,fromKana(answer));
    return cache.get(answer).has(latin);
  });
}
