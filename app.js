{
const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- content ---------- */
const LINES = [ // start second in the reel, typed command, what happens
 [0,'a fort in Rajasthan','The world appears, flags flying'],
 [1.8,'make it monsoon','Rain falls and the hill turns green'],
 [3.3,'pick it up','The whole hill lifts off the ground'],
 [5,'break it','The walls burst into stones'],
 [6.9,'put it back','Every stone returns to its place'],
 [8.2,'now make it night','The sky turns and the windows light up'],
 [9.9,'cut it open','Floors, stairs and hidden rooms'],
 [11.9,'see how it’s built','The real 3D mesh behind the picture'],
 [13.6,'Comment SKILL','The end card, which loops back to the first frame']
];
const LOOKS = [
 ['palace','A palace falls to ruin in seven seconds'],
 ['coal','A town standing on a lump of coal that is already burning'],
 ['turbine','Clear water hits a turbine. Claude wrote this glass look for one reel, so it is not in the pack'],
 ['bulbs','One bulb lights, then a whole field of them']
];
const STEPS = [
 ['Say what you want','An idea like “a fort in Rajasthan”, or a voiceover and script.',''],
 ['Plan','Claude lists the commands, or gives each spoken line one shot with one clear idea.','You can approve the list'],
 ['Build and preview','It writes the 3D world in code and tests small frames in seconds.','You look at the stills'],
 ['Render','1080×1920. If a story render stops halfway, it continues from the last finished frame.',''],
 ['Mix and check','Voice, effects and music are joined, then the video is checked for jumps, freezes and loudness.','You get the MP4']
];
const ITEMS = [
 ['One Line World','For reels like the fort. One unbroken shot of about 16 seconds.',[
  'Prompt bar, typing and the cursor named Claude',
  'Rain, night, lift, break, put back, cut open and wireframe',
  'The complete fort world as an example',
  'Typing sounds and effects made in code',
  'Free CC0 textures from Poly Haven, with a tool to fetch more',
  'Renders 1080×1920 at 60 fps in about a minute on our Mac']],
 ['Story Reel 3D','For documentary and history reels, timed to a voiceover.',[
  'Pauses removed and every shot matched to its spoken line',
  'Blender kit: houses, trucks, trees, fire, smoke, light, camera',
  'A palace, pillared hall, college gate, coal mine, village and factory town',
  'Ten realism tools: leaf shadows, wind, fog, nightfall and more',
  'Example shots from three finished reels',
  'Script notes for Hindi AI voices']]
];
const REQS = [
 ['Mac','Apple Silicon (M1 or newer)'],
 ['Claude Code','With your own Claude plan or API credits'],
 ['For One Line World','Node.js, Google Chrome, and Python with numpy and faster-whisper. All free'],
 ['For Story Reel 3D','Blender 4.5 in the Applications folder, uv and swift. All free'],
 ['For both','ffmpeg, free. Each skill checks your Mac and names anything missing'],
 ['Voice and music','Your own voice recording or AI voice. Bring a song you have the rights to'],
 ['Internet, the first time','To download the speech model (about 1.6 GB for Story Reel 3D) and any new textures']
];
const QS = [
 ['Do I need to know 3D or coding?','No. Claude writes and runs the code. You look at the pictures and say what to change, in normal words.'],
 ['Can I change the subject?','Yes. For One Line World you name any hero and place, and Claude builds a new world for it. For stories, the ready-made sets are Indian and that is where the skill is strongest. Other subjects take more back and forth.'],
 ['How long does a reel take?','A One Line World render takes about a minute on our Mac, after the world is built. A 60 to 75 second story has around 2,000 frames in Blender, so its render is much longer. Claude times a few frames first and gives you an estimate.'],
 ['Does it add captions?','One Line World shows the typed commands on screen. Story reels come out clean, so you can add captions in your own style.'],
 ['Will my reel look exactly like the demos?','The same skills made them, but the demos also took several rounds of feedback. Expect to review stills and ask for changes.'],
 ['Can I use them in the Claude chat app?','No. They need Claude Code on your Mac, because they run 3D software and work with large files there.']
];
const mmss = t => Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
$('#lines').innerHTML = LINES.map(l => `<li><button type="button"><time>${mmss(l[0])}</time><div><b>${l[1]}</b><span>${l[2]}</span></div></button></li>`).join('');
$('#strip').innerHTML = LOOKS.map(l => `<figure><video src="media/${l[0]}.mp4" poster="media/${l[0]}.webp" muted playsinline loop preload="none" aria-label="${l[1]}"></video><figcaption>${l[1]}</figcaption></figure>`).join('');
$('#steps').innerHTML = STEPS.map(s => `<li><h3>${s[0]}</h3><p>${s[1]}</p>${s[2] ? `<span class="you">${s[2]}</span>` : ''}</li>`).join('');
$('#items').innerHTML = ITEMS.map(i => `<article><h3>${i[0]}</h3><p>${i[1]}</p><ul>${i[2].map(x => `<li>${x}</li>`).join('')}</ul></article>`).join('');
$('#reqs').innerHTML = REQS.map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join('');
$('#qs').innerHTML = QS.map((q,i) => `<details${i ? '' : ' open'}><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');

/* ---------- shop ---------- */
const C = window.SHOP || {}, wa = t => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`, buy = $('#buyBtn');
if (C.price) { $('#price').textContent = C.price; $('#price').hidden = false; $('#priceNote').textContent = C.priceNote || ''; }
if (C.checkoutUrl) { buy.href = C.checkoutUrl; buy.textContent = 'Buy the skills'; document.querySelectorAll('[data-buy]').forEach(b => b.href = C.checkoutUrl); $('#askBtn').hidden = false; }
else { buy.href = wa(C.price ? 'Hi, I want to buy the 3D Reel Skills.' : 'Hi, what is the price of the 3D Reel Skills?'); if (C.price) buy.textContent = 'Buy on WhatsApp'; }
$('#askBtn').href = wa('Hi, I have a question about the 3D Reel Skills.');
$('#ftWa').href = wa('Hi, I have a question about the 3D Reel Skills.');
$('#ftIg').href = 'https://instagram.com/' + C.instagram;

/* ---------- reel and script ---------- */
const reel = $('#reel'), list = $('#lines'), rows = [...list.children]; let on = -1;
const go = () => { $('#play').hidden = true; $('#play').style.display = 'none'; reel.play().catch(() => {}); };
$('#play').onclick = go; reel.onplay = () => { $('#play').style.display = 'none'; };
rows.forEach((r,i) => r.firstChild.onclick = () => { reel.currentTime = LINES[i][0] + .05; go(); });
reel.ontimeupdate = () => {
  let i = LINES.findLastIndex(l => l[0] <= reel.currentTime);
  if (i === on) return; rows[on]?.classList.remove('on'); on = i; if (i < 0) return;
  rows[i].classList.add('on'); list.scrollTo({top: rows[i].offsetTop - list.clientHeight*.35, behavior: still ? 'auto' : 'smooth'});
};

const reel2 = $('#reel2'); reel.addEventListener('play', () => reel2.pause()); reel2.addEventListener('play', () => reel.pause());

/* ---------- loops play only while visible ---------- */
const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), {threshold: .35});
document.querySelectorAll('.strip video').forEach(v => still ? v.controls = true : seen.observe(v));

/* ---------- hero: scroll moves the scene from day to night ---------- */
const N = 94, hero = $('#hero'), cv = $('#scrub'), cx = cv.getContext('2d'), top = document.querySelector('header'), day = $('#sayDay'), night = $('#sayNight');
let set = '', pics = [], cur = 0, want = 0, raf = 0;
async function load() { // one packed file per screen shape; frames are shown as they arrive
  const s = innerWidth/innerHeight <= 5/8 ? 'tall' : 'wide'; if (s === set) return; set = s; const mine = pics = [];
  try {
    const rd = (await fetch(`media/${s}.bin`)).body.getReader(); let buf = new Uint8Array(1 << 20), len = 0, at = 0, list = null, k = 0;
    for (;;) {
      const {done, value} = await rd.read(); if (mine !== pics) { rd.cancel(); return; } if (done) break;
      if (len + value.length > buf.length) { const b = new Uint8Array(Math.max(buf.length*2, len + value.length)); b.set(buf.subarray(0,len)); buf = b; }
      buf.set(value, len); len += value.length;
      if (!list && len > 4) { const n = new DataView(buf.buffer).getUint32(0, true); if (len >= 4+n) { list = JSON.parse(new TextDecoder().decode(buf.subarray(4, 4+n))); at = 4+n; } }
      while (list && k < list.length && len >= at + list[k][1]) {
        const [i, size] = list[k++], im = new Image(), u = URL.createObjectURL(new Blob([buf.slice(at, at+size)], {type: 'image/webp'})); at += size;
        im.onload = () => { if (mine === pics) { mine[i] = im; paint(); } }; im.src = u;
      }
    }
  } catch { if (mine === pics) set = ''; }
}
function paint() {
  const i = Math.round(cur); let im; for (let d = 0; d < N && !im; d++) im = pics[i-d] || pics[i+d]; if (!im) return;
  const r = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth*r), h = Math.round(cv.clientHeight*r); if (!w) return;
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const z = Math.max(w/im.width, h/im.height), px = set === 'tall' ? .5 : innerWidth/innerHeight <= 5/4 ? .25 : .7; cx.drawImage(im, (w-im.width*z)*px, h-im.height*z, im.width*z, im.height*z);
}
const fade = (el,v) => { el.style.opacity = v; el.style.visibility = v < .02 ? 'hidden' : 'visible'; };
function tick() { cur += (want-cur)*.22; if (Math.abs(want-cur) < .05) cur = want; paint(); raf = cur === want ? 0 : requestAnimationFrame(tick); }
function onScroll() {
  const y = scrollY, run = hero.offsetHeight - innerHeight, p = run > 0 ? Math.min(1, Math.max(0, y/run)) : 0;
  if (!still) { want = Math.min(1, p/.85)*(N-1); fade(day, Math.max(0, 1-Math.max(0,p-.22)/.14)); fade(night, Math.min(1, Math.max(0,p-.68)/.12)); raf ||= requestAnimationFrame(tick); }
  const under = document.elementsFromPoint(innerWidth/2, 30).find(e => e.closest('section,footer'))?.closest('section,footer');
  top.classList.toggle('solid', !!under && (under !== hero || (y > run && y > 40)));
  top.classList.toggle('dark', under === hero ? p > .5 : !!under?.matches('.night,.buy,footer'));
}
if (still) cv.remove(); else load();
addEventListener('scroll', onScroll, {passive: true}); addEventListener('resize', () => { if (!still) { load(); paint(); } onScroll(); }); onScroll();
}
