/* Deterministic layout and validation; no network or third-party JS required. */
const combinations = group => group.blocks.reduce((partial, block) => {
  const options = Array.isArray(block) ? [block] : block.alternatives;
  if (!options.length) throw Error(`Empty alternatives: ${group.id}`);
  return partial.flatMap(first => options.map(second => [...first, ...second]));
}, [[]]);
const signature = entries => entries.map(([id,n]) => `${id}:${n}`).sort().join(',');
function validate(sections, capacity, minTH) {
  const seen = new Set();
  const records = [];
  for (const section of sections) for (const group of section.groups) {
    const expanded = combinations(group);
    for (const [i, entries] of expanded.entries()) {
      let sum = 0;
      const units = new Set();
      for (const [id,n] of entries) {
        if (!TROOPS[id] || !Number.isInteger(n) || n < 1) throw Error(`Bad troop/count: ${id} ×${n}`);
        if (TROOPS[id].minTH > minTH) throw Error(`Unavailable at TH${minTH}: ${id}`);
        if (units.has(id)) throw Error(`Repeated icon: ${id} in ${section.title} ${group.id}`);
        units.add(id); sum += TROOPS[id].space * n;
      }
      if (sum !== capacity) throw Error(`${section.title} ${group.id}.${i+1}: ${sum} instead of ${capacity}`);
      const key = signature(entries);
      if (seen.has(key)) throw Error(`Duplicate combination: ${section.title} ${group.id}.${i+1}`);
      seen.add(key);
      // A one-space filler beside Headhunters should be a Goblin, not an Archer.
      if (units.has('headhunter') && units.has('archer')) throw Error(`Use Goblins with Headhunters: ${section.title} ${group.id}`);
      records.push({ section: section.title, group: group.id, variant: i+1, capacity: sum, units: Object.fromEntries(entries) });
    }
  }
  return records;
}
const el = (tag, cls, text) => {
  const e = document.createElement(tag); if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text; return e;
};
function asset(id) {
  return (window.EMBEDDED_ASSETS && window.EMBEDDED_ASSETS[id]) || `assets/${id}.webp`;
}
// Reveal local images only when loaded/decoded; cached troops do not replay.
const readyAssets=new Set();
function setPreview(img,id){
  const src=asset(id);
  img.decoding='async';
  if(!readyAssets.has(src))img.dataset.previewState='pending';
  const reveal=()=>{
    if(!img.complete||!img.naturalWidth)return;
    const finish=()=>{if(img.naturalWidth){readyAssets.add(src);img.dataset.previewState='ready';}};
    if(typeof img.decode==='function')img.decode().then(finish,finish);else finish();
  };
  img.addEventListener('load',reveal,{once:true});
  img.addEventListener('error',()=>{img.dataset.previewState='error';},{once:true});
  img.src=src;
  if(img.complete&&img.naturalWidth)reveal();
}
function unit(id, n, showCount = true) {
  const e = el('span','unit');
  const img = el('img'); img.alt = TROOPS[id]?.name || id; setPreview(img,id);
  e.setAttribute('aria-label',`${TROOPS[id]?.name || id}${showCount ? ' ×'+n : ''}`);
  e.title = `${TROOPS[id]?.name || id}${showCount ? ' ×'+n : ''}`;
  e.append(img);
  if (showCount) e.append(el('span','qty',`×${n}`));
  return e;
}
function cluster(items) {
  const e = el('div','cluster inline');
  for (const [id,n] of items) e.append(unit(id,n));
  return e;
}
function choice(block) {
  const e = el('div','choices');
  block.alternatives.forEach((items,i) => {
    if (i) e.append(el('div','slash'));
    const o = el('div','option'); o.append(cluster(items)); e.append(o);
  });
  return e;
}
// Pack sequential groups into complete rows without changing priority order.
function packRows(groups) {
  const packed=[]; let row=[],used=0;
  const flush=()=>{ if(!row.length)return; row[row.length-1].span+=12-used; packed.push(...row); row=[];used=0; };
  for(const g of groups){const span=Math.min(12,Math.max(3,g.span||12)); if(used+span>12)flush(); row.push({...g,span});used+=span;if(used===12)flush();}
  flush();return packed;
}
function groupCard(group) {
  const c = el('div',`group ${group.span < 12 ? 'half' : 'full'} ${group.blocks.every(Array.isArray) ? 'no-choice' : ''}`);
  c.dataset.group = group.id;
  c.style.gridColumn = `span ${group.span || 12}`;
  // Compute a conservative width budget for the icons and separators.
  const iconCount=group.blocks.reduce((n,b)=>n+(Array.isArray(b)?b.length:b.alternatives.reduce((s,v)=>s+v.length,0)),0);
  const slashCount=group.blocks.reduce((n,b)=>n+(Array.isArray(b)?0:b.alternatives.length-1),0);
  const choiceCount=group.blocks.filter(b=>!Array.isArray(b)).length;
  const optionCount=group.blocks.reduce((n,b)=>n+(Array.isArray(b)?0:b.alternatives.length),0);
  const width=1054*(group.span||12)/12-9;
  const budget=width-110-slashCount*33-choiceCount*18-optionCount*6-(group.blocks.length-1)*35;
  c.style.setProperty('--tile',Math.min(70,Math.max(46,Math.floor(budget/Math.max(1,iconCount)-8)))+'px');
  const idx = el('div','group-index',group.id); c.append(idx);
  const row = el('div','group-content');
  group.blocks.forEach((block,i) => {
    if (i) row.append(el('span','join','+'));
    row.append(Array.isArray(block) ? cluster(block) : choice(block));
  });
  c.append(row); return c;
}
function legendText(cls,full,short){
  const node=el('span',cls);
  node.title=full;
  const long=el('span','legend-long',full);
  const compact=el('span','legend-short',short);
  node.append(long,compact);
  return node;
}
function fillLegend() {
  const root = document.querySelector('.legend');
  const filler = el('div','legend-item');
  filler.title='Filler swaps: 2 Archers = 2 Goblins = 1 Minion';
  filler.append(legendText('legend-label','FILLER SWAPS','Swap'),unit('archer',2),el('span','legend-sign','='),unit('goblin',2),el('span','legend-sign','='),unit('minion',1));
  const pref = el('div','legend-item');
  pref.title='With Headhunters, prefer Goblins';
  pref.append(legendText('legend-label','WITH','With'),unit('headhunter',1,false),legendText('legend-label preference','PREFER','Prefer'),unit('goblin',1,false));
  const how = el('div','legend-item how');
  how.title='+ combine; / choose one';
  const combine=el('span','how-item');combine.append(el('span','symbol','+'),legendText(null,'combine','add'));
  const select=el('span','how-item');select.append(el('span','symbol','/'),legendText(null,'choose one','or'));
  how.append(combine,select); root.append(filler,pref,how);
}
let currentCapacity = 60;
const poster = document.getElementById('poster');
const allRecords = Object.fromEntries(Object.entries(GUIDES).map(([cap,guide])=>[cap,validate(guide.sections,Number(cap),guide.minTH)]));
window.ALL_VALIDATED_COMBINATIONS = allRecords;
function fitPoster() {
  poster.style.removeProperty('zoom');
  const toolbar=document.querySelector('.toolbar');
  if(toolbar)document.documentElement.style.setProperty('--toolbar-height',Math.ceil(toolbar.getBoundingClientRect().height)+'px');
}
function render(capacity=60) {
  if (!GUIDES[capacity]) throw Error('Unknown capacity');
  currentCapacity = Number(capacity);
  const guide=GUIDES[capacity];
  window.VALIDATED_COMBINATIONS = allRecords[capacity];
  poster.dataset.capacity=capacity;
  poster.setAttribute('aria-label',`${guide.label} Clan Castle defense infographic`);
  document.getElementById('hall-label').textContent=guide.label;
  document.getElementById('capacity-label').textContent=`${capacity} HOUSING SPACE`;
  const art=document.getElementById('hero-art');
  art.replaceChildren(); art.classList.toggle('dual',guide.halls.length>1);
  const halls=el('div','hero-halls');
  for(const id of guide.halls){const img=el('img');img.alt=id.replaceAll('_',' ');setPreview(img,id);halls.append(img);}
  art.append(halls,el('div','hero-range',guide.label.replace(/^TH/,'')));
  document.querySelector('.legend').replaceChildren();fillLegend();
  const parent=document.getElementById('sections');parent.replaceChildren();
  for (const data of guide.sections) {
    const s = el('section',`section ${data.className}`);
    const h = el('header','section-header');
    const n = data.groups.reduce((sum,g) => sum + combinations(g).length, 0);
    h.append(el('h2','section-title',data.title), el('span','section-count',`${n} SETUPS`));
    s.append(h);
    const grid = el('div','groups');
    for (const group of packRows(data.groups)) grid.append(groupCard(group));
    s.append(grid); parent.append(s);
  }
  for(const b of document.querySelectorAll('[data-cap]')) b.setAttribute('aria-pressed',String(Number(b.dataset.cap)===currentCapacity));
  fitPoster();window.POSTER_READY=true;
}
window.renderGuide=render;
// Use a fully self-contained SVG (including raster assets and stylesheet), then
// rasterize it in the browser. The poster only is exported at 2x resolution.
async function savePNG(){
  const button=document.getElementById('export'); const status=document.getElementById('status');
  button.disabled=true; const selected=currentCapacity; const tabs=[...document.querySelectorAll('[data-cap]')]; tabs.forEach(b=>b.disabled=true); status.hidden=false; status.textContent='Exporting…';
  try {
    await document.fonts.ready;
    await Promise.all([...poster.querySelectorAll('img')].map(img=>img.decode()));
    const clone=poster.cloneNode(true);clone.style.zoom='1';clone.setAttribute('data-export','');
    const originals=[...poster.querySelectorAll('img')];
    await Promise.all([...clone.querySelectorAll('img')].map(async (im,i)=>{
      if(im.src.startsWith('data:')) return;
      const img=originals[i], c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;c.getContext('2d').drawImage(img,0,0);im.src=c.toDataURL();
    }));
    const css=window.EXPORT_STYLES || [...document.styleSheets].flatMap(sheet=>[...sheet.cssRules].map(r=>r.cssText)).join('\n');
    // Measure the canonical desktop clone, not the reflowed mobile page.
    const measure=document.createElement('div');measure.style.cssText='position:fixed;left:-20000px;top:0;width:1120px;visibility:hidden;pointer-events:none;';
    measure.append(clone);document.body.append(measure);
    const height=clone.offsetHeight;measure.remove();
    const width=1120,scale=2;
    const wrapper=document.createElementNS('http://www.w3.org/1999/xhtml','div');wrapper.style.width=width+'px';wrapper.style.height=height+'px';
    // :root variables need to be on the XHTML wrapper within the SVG.
    const style=document.createElement('style');style.textContent=css.replace(':root','div.export-root')+'\n#poster{margin:0!important;zoom:1!important;}';wrapper.className='export-root';wrapper.append(style,clone);
    const xml=new XMLSerializer().serializeToString(wrapper);
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><foreignObject width="100%" height="100%">${xml}</foreignObject></svg>`;
    const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await img.decode();
    const canvas=document.createElement('canvas');canvas.width=width*scale;canvas.height=height*scale;const ctx=canvas.getContext('2d');ctx.scale(scale,scale);ctx.drawImage(img,0,0);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('PNG rendering failed');
    const a=el('a');a.href=URL.createObjectURL(blob);a.download=`clan_castle_${GUIDES[selected].label.toLowerCase().replaceAll('–','-')}_${selected}.png`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
    status.textContent='PNG exported.';
  }catch(e){status.textContent='Export failed. Try Chrome or Edge. '+e.message;console.error(e);}
  finally{button.disabled=false;tabs.forEach(b=>b.disabled=false);}
}
const switcher=document.getElementById('guide-switch');
for (const cap of Object.keys(GUIDES).map(Number).sort((a,b)=>b-a)) {
  const b=el('button',null,GUIDES[cap].label); b.type='button'; b.dataset.cap=cap;
  b.setAttribute('aria-pressed','false'); b.append(el('span',null,cap+' slots'));
  b.addEventListener('click',()=>{if(Number(b.dataset.cap)===currentCapacity)return;render(cap);window.scrollTo({top:0,behavior:'instant'});const url=new URL(location.href);url.searchParams.set('slots',cap);try{history.replaceState(null,'',url);}catch{}});
  switcher.append(b);
}
document.getElementById('export').addEventListener('click',savePNG);
window.addEventListener('resize',fitPoster);
if('ResizeObserver' in window)new ResizeObserver(fitPoster).observe(document.querySelector('.toolbar'));
try {const cap=Number(new URLSearchParams(location.search).get('slots'));render(GUIDES[cap]?cap:60);} catch(e){poster.prepend(el('div','error',e.message));throw e;}
