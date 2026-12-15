function coloringSheet(art){
  const stroke='#2e3856';
  const face=`<circle cx="-11" cy="0" r="3" fill="${stroke}"/><circle cx="11" cy="0" r="3" fill="${stroke}"/><path d="M-5 8Q0 13 5 8" fill="none"/>`;
  // Every region has a matching, keyboard-operable control below the illustration.
  const shapes=[
    {
      back:`<g fill="#88c9a1"><ellipse cx="93" cy="54" rx="19" ry="38" transform="rotate(-45 93 54)"/><ellipse cx="226" cy="58" rx="19" ry="39" transform="rotate(42 226 58)"/><ellipse cx="209" cy="183" rx="19" ry="36" transform="rotate(-45 209 183)"/><ellipse cx="93" cy="176" rx="20" ry="37" transform="rotate(48 93 176)"/><path d="M56 110L20 126L54 134Z"/><circle cx="301" cy="108" r="35"/></g><g transform="translate(307 103)">${face}</g>`,
      body:'M40 118Q40 35 159 32Q274 34 277 115Q276 193 159 195Q43 190 40 118Z',x:42,y:40,w:232,h:148
    },
    {
      back:`<path d="M174 50Q139 3 133 20M186 50Q221 3 227 20" fill="none"/><circle cx="180" cy="49" r="23" fill="#ffcf79"/><g transform="translate(180 44)">${face}</g>`,
      body:'M180 87C86 -28 6 39 61 120C15 224 129 234 180 171C232 234 345 224 299 120C354 39 274 -28 180 87Z',x:54,y:68,w:252,h:118,
      front:'<path d="M180 73V95 M180 157V185" stroke-width="8" stroke-linecap="round"/>'
    },
    {
      back:`<path fill="#c6a9ee" d="M93 89Q7 49 18 179Q34 131 75 153L77 87M247 109Q196 43 252 25L303 100Z"/><path fill="#f3c45f" d="M279 48L314 5L302 59Z"/><path d="M249 112L247 37L268 49Q305 31 320 79Q349 113 311 111L286 105L273 139Z" fill="#fcf1fe"/><circle cx="292" cy="68" r="4" fill="${stroke}"/><path d="M309 95Q316 100 324 93M95 158L90 214H113L130 167M227 161L240 214H263L255 147" fill="#fdf2ff"/>`,
      body:'M56 124Q55 68 142 76L230 76Q284 80 282 130Q286 182 229 183H112Q56 185 56 124Z',x:58,y:79,w:220,h:102
    },
    {
      back:`<path fill="#7fb6da" d="M111 75Q141 12 197 16Q180 42 204 66L150 86M103 136Q56 143 28 99Q8 126 36 157Q6 175 19 203Q71 201 104 151M162 156Q167 203 226 208L203 150Z"/><path fill="#9ad0e8" d="M236 65Q309 49 316 97Q353 100 342 118Q325 145 254 144Z"/><circle cx="297" cy="89" r="4" fill="${stroke}"/><path d="M297 117Q310 128 335 115" fill="none"/>`,
      body:'M54 144Q86 57 210 51Q276 46 278 107Q274 159 178 165Q97 173 54 144Z',x:77,y:67,w:199,h:102
    },
    {
      back:`<path d="M84 94L71 15L128 34Q180 16 232 34L289 15L276 94Q346 97 310 188L262 168L100 168L50 188Q14 97 84 94Z" fill="#b9a2df"/><g fill="#fff"><circle cx="139" cy="62" r="35"/><circle cx="221" cy="62" r="35"/></g><g fill="${stroke}"><circle cx="145" cy="61" r="10"/><circle cx="215" cy="61" r="10"/></g><path fill="#f6bb54" d="M168 73L180 92L192 73ZM108 190L102 213H139L149 191M211 191L221 213H258L252 190"/>`,
      body:'M71 107Q180 88 289 107L289 146Q278 204 180 204Q82 204 71 146Z',x:76,y:101,w:208,h:99
    },
    {
      back:`<path d="M53 109V61H121V106H148V38H212V106H239V61H307V114" fill="#e1d3f7"/><path d="M40 64L87 16L134 64ZM135 40L180 2L225 40ZM226 64L273 16L320 64Z" fill="#df7180"/><path d="M82 96V78H92V96M175 83V59H185V83M268 96V78H278V96" fill="#ffdc71"/>`,
      body:'M48 101H312V202H48Z',x:48,y:101,w:264,h:101
    }
  ];
  const spec=shapes[art], {x,y,w,h,body,back,front=''}=spec;
  const cells=Array.from({length:6},(_,i)=>{
    const col=i%3, row=Math.floor(i/3), tx=x+(col+.5)*w/3,ty=y+(row+.5)*h/2;
    const left=col===0?0:tx-w/6,top=row===0?0:ty-h/4;
    const right=col===2?360:tx+w/6, bottom=row===1?227:ty+h/4;
    return `<g class="mp-zone" data-zone="${i}"><rect x="${left}" y="${top}" width="${right-left}" height="${bottom-top}" fill="#fff"/><text x="${tx}" y="${ty+6}" fill="${stroke}" stroke="none" text-anchor="middle" font-size="18" font-weight="bold">${i+1}</text></g>`;
  }).join('');
  return `<svg class="mp-picture" viewBox="0 0 360 227" aria-hidden="true" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"><defs><clipPath id="mp-clip"><path d="${body}"/></clipPath></defs>${back}<g clip-path="url(#mp-clip)">${cells}</g><path d="${body}" fill="none"/>${front}</svg>`;
}

function installPrep() {
  'use strict';
  const E=createMathPrep();
  const main=document.getElementById('main');
  const storageKey='matematika-priprema-100-v1';
  const paints=['#9ed0ff','#ffe58c','#a0e3c2','#f8b4cf'];
  const symbols=['±','123','( )','<>','✓','…','→','▦','?','📖','📚','🎨','📊','🧩','🔢','📖'];
  const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const button=(act,label,cls='primary',attrs='')=>`<button type="button" class="${cls}" data-mp="${act}" ${attrs}>${label}</button>`;
  const empty=()=>({level:0,runs:{},errors:{},recent:[],history:[]});
  const skill=q=>[q.level,q.topic,q.variant].join('-');
  let state=empty(),view='home',active='',brush=-1,canSave=true;
  const keyFor=(mode,area=-1)=>[state.level,mode,area].join(':');
  function load() {
    try {
      const raw=localStorage.getItem(storageKey);
      if(!raw) return;
      const saved=JSON.parse(raw);
      const clean=empty();
      if(Number.isInteger(saved.level)&&E.levels[saved.level]) clean.level=saved.level;
      if(Array.isArray(saved.recent)) clean.recent=saved.recent.filter(x=>typeof x==='string').slice(-90);
      if(Array.isArray(saved.history)) clean.history=saved.history.filter(h=>
        Object.hasOwn(E.modes,h.mode)&&E.levels[h.level]&&Array.isArray(h.rows)&&h.rows.length<=20&&
        h.rows.every(x=>Number.isInteger(x.topic)&&E.topics[x.topic]&&typeof x.good==='boolean')).slice(-100);
      for(const ref of Object.values(saved.errors||{})) {
        try { const q=E.restore(ref); clean.errors[skill(q)]=E.compact(q); } catch {}
      }
      for(const [key,run] of Object.entries(saved.runs||{})) {
        try {
          if(!Object.hasOwn(E.modes,run.mode)||!E.levels[run.level]||key!==[run.level,run.mode,run.area].join(':')||
            !Number.isInteger(run.index)||!Array.isArray(run.tasks)||run.index<0||run.index>=run.tasks.length||
            run.tasks.length>20||run.tasks.length!==run.entries.length) continue;
          if(!run.tasks.every((ref,i)=>{
            const q=E.restore(ref),a=run.entries[i];
            return q.level===run.level && Array.isArray(a.values)&&a.values.length===q.fields.length&&
              a.values.every(x=>typeof x==='string'&&x.length<100)&&
              Array.isArray(a.math)&&a.math.length===q.fields.length&&a.math.every((row,j)=>q.fields[j].equation?
                Array.isArray(row)&&row.length===3&&row.every(s=>typeof s==='string'&&s.length<10):row===null)&&
              Number.isInteger(a.errors)&&['','right','wrong'].includes(a.feedback);
          })) continue;
          clean.runs[key]=run;
        } catch { /* Skip outdated exercises independently. */ }
      }
      state=clean;
    } catch { canSave=false; }
  }
  function save() {
    try { localStorage.setItem(storageKey,JSON.stringify(state)); canSave=true; }
    catch { canSave=false; }
  }
  function misses() { return Object.values(state.errors).filter(x=>x.level===state.level); }
  function seed() {
    if(window.crypto?.getRandomValues) return window.crypto.getRandomValues(new Uint32Array(1))[0];
    return Math.floor(Math.random()*4294967296);
  }
  function start(mode,area=-1) {
    const key=keyFor(mode,area);
    if(!state.runs[key]) {
      const repeat=misses().slice(0,10);
      if(mode==='retry'&&!repeat.length) return;
      const avoid=[...state.recent,...repeat.map(ref=>E.signature(E.restore(ref)))];
      const questions=E.generate(mode,state.level,area,seed(),repeat,avoid);
      state.runs[key]={mode,area,level:state.level,index:0,tasks:questions.map(E.compact),entries:questions.map(E.blank)};
      state.recent=[...state.recent,...questions.map(E.signature)].slice(-90);
    }
    active=key;
    brush=-1;
    save();
    show('work');
  }
  function end() {
    const run=state.runs[active];
    if(!run) return;
    const rows=run.tasks.map((ref,i)=>{
      const q=E.restore(ref),entry=run.entries[i];
      const good=entry.errors===0&&E.grade(q,entry).every(Boolean);
      if(good) delete state.errors[skill(q)];
      else state.errors[skill(q)]=ref;
      return {topic:q.topic,good};
    });
    state.history.push({mode:run.mode,level:run.level,rows});
    state.history=state.history.slice(-100);
    delete state.runs[active];
    active='';
    save();
    show('results');
  }
  const header=(back,label,right='')=>`<div class="mp-head">${button(back,'← '+label,'text-button')}<span>${right||E.levels[state.level]}</span></div>`;
  const modes=['area','mix','exam','retry'];
  function chooser() {
    return `<div class="mp-levels" role="group" aria-label="Odaberi težinu">${E.levels.map((name,i)=>
      button('level',name,'mp-level',`aria-pressed="${i===state.level}" data-n="${i}"`)).join('')}</div>`;
  }
  function caption(run) {
    return ['area','extra'].includes(run.mode)?E.topics[run.area]:E.modes[run.mode];
  }
  function resumeList() {
    const entries=Object.entries(state.runs).filter(([,run])=>run.level===state.level);
    if(!entries.length) return '';
    return `<div class="mp-resume"><h2>Nastavi gdje si stala</h2>${entries.map(([key,run])=>
      button('resume',`${esc(caption(run))} · ${run.index+1} od ${run.tasks.length} →`,'mp-link',`data-key="${esc(key)}"`)).join('')}</div>`;
  }
function quick(){
    const hints=['Stupci, piktogrami i podaci','Kružići, znakovi i put do škole','Ogrlica, desetice i računi','Više, manje ili jednako?'];
    return `<section class="ws-extra"><h2>Dodatna priprema za test</h2><div class="ws-cards">${hints.map((hint,j)=>{
      const t=12+j,run=state.runs[keyFor('extra',t)];
      return button('extra',`<span aria-hidden="true">${symbols[t]}</span><span><b>${E.topics[t]}</b><small>${hint}</small><em>${run?`Nastavi · ${run.index+1} od ${run.tasks.length}`:E.variants[t]+(E.variants[t]===4?' zadatka':' zadataka')} →</em></span>`,'ws-launch',`data-n="${t}"`);
    }).join('')}</div></section>`;
  }
  function menu() {
    const count=misses().length;
    const hint=['Odaberi područje · 10 zadataka','15 različitih zadataka','20 zadataka · Rezultat nakon predaje',
      count?'Novi primjeri iz zadataka koji su ti bili teži.':'Ovdje te čekaju nove vježbe nakon pogreške.'];
    return header('home','Matematika','Priprema za test')+
      `<h1>Matematika do 100</h1>${chooser()}${quick()}${resumeList()}
      <div class="mp-options">${modes.map((mode,i)=>button(mode,
        `<span class="mp-icon" aria-hidden="true">${['📚','🎲','📝','↻'][i]}</span><span><b>${E.modes[mode]}</b><small>${hint[i]}</small></span>`,
        'mp-mode mp-kind-'+mode,mode==='retry'&&!count&&!state.runs[keyFor('retry')]?'disabled':'')).join('')}</div>
      <div class="mp-footer">${button('progress','Moj napredak →','secondary')}</div>`;
  }
  function areas() {
    return header('menu','Priprema')+`<h1>Što želiš vježbati?</h1>
      <div class="mp-areas">${E.topics.map((name,i)=>{
        const run=state.runs[keyFor('area',i)];
        return button('start-area',`<span aria-hidden="true">${esc(symbols[i])}</span><span>${name}${run?`<small>Nastavi · ${run.index+1} od 10</small>`:''}</span>`,
          'mp-topic',`data-n="${i}"`);
      }).join('')}</div>`;
  }
  function tally(rows) {
    const groups=E.topics.map((name,i)=>({name,rows:rows.filter(r=>r.topic===i)})).filter(g=>g.rows.length);
    return `<div class="mp-breakdown">${groups.map(g=>{
      const correct=g.rows.filter(r=>r.good).length;
      return `<div><span>${g.name}</span><b>${correct} / ${g.rows.length}</b><progress value="${correct}" max="${g.rows.length}" aria-label="${g.name}"></progress></div>`;
    }).join('')}</div>`;
  }
  function stats(last) {
    const history=last?state.history.slice(-1):state.history.filter(h=>h.level===state.level);
    const rows=history.flatMap(h=>h.rows),good=rows.filter(x=>x.good).length;
    const result=history[0];
    return header('menu','Priprema')+`<h1>${last?(result.mode==='exam'?'Rezultat testa':'Bravo, vježba je gotova!'):'Moj napredak'}</h1>
      ${last?'':chooser()}${rows.length?`<div class="mp-score"><strong>${good} / ${rows.length}</strong><span>${last&&result.mode==='exam'?'Točno na testu':'Točno iz prvog pokušaja'}</span></div>
        ${last&&result.mode==='exam'?`<h2>Pregled zadataka</h2><div class="mp-review">${rows.map((r,i)=>`<span class="${r.good?'mp-pass':'mp-fail'}" aria-label="${i+1}. ${r.good?'Točno':'Netočno'}">${i+1}. ${r.good?'✓':'×'}</span>`).join('')}</div>`:''}
        <h2>Po područjima</h2>${tally(rows)}`:'<p class="mp-copy">Ovdje ćeš vidjeti rezultate kad završiš prvu vježbu ili test na ovoj razini.</p>'}
      <div class="mp-footer">${misses().length?button('retry','Vježbaj još malo'):''}
      ${last?button('again',result.mode==='exam'?'Novi probni test':'Nova vježba','secondary'):''}${button('menu','Odaberi vježbu','text-button')}</div>`;
  }
  function work() {
    const run=state.runs[active],exam=run.mode==='exam',i=run.index,entry=run.entries[i],q=E.restore(run.tasks[i]);
    if(entry.sequential&&q.sequential) q.fields=q.sequential;
    const n=run.tasks.length, locked=entry.feedback==='right', disabled=locked?'disabled':'';
    const grades=entry.feedback?E.grade(q,entry):[];
    function mark(k) {
      return grades.length?`<span class="mp-mark ${grades[k]?'mp-pass':'mp-fail'}" aria-label="${grades[k]?'Točno':'Netočno'}">${grades[k]?'✓':'×'}</span>`:'';
    }
    function box(k,part=-1,label=q.fields[k].label) {
      const val=part<0?entry.values[k]:entry.math[k][part];
      return `<input class="mp-box" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" maxlength="3"
        aria-label="${esc(label)}" data-index="${k}" data-part="${part}" value="${esc(val)}" ${disabled}>`;
    }
    function options(k) {
      const f=q.fields[k];
      return `<div class="mp-choices" role="group" aria-label="${esc(f.label)}">${f.options.map((x,j)=>button('choose',
        esc(x),'mp-choice',`data-index="${k}" data-n="${j}" aria-pressed="${entry.values[k]===x}" ${disabled}`)).join('')}</div>`;
    }
    function field(f,k) {
      let control=f.options?options(k):box(k);
      if(f.equation) {
        const sign=entry.math[k][1];
        control=`<span class="mp-equation">${box(k,0,f.label+' – prvi broj')}
          <select aria-label="${esc(f.label)} – znak" data-index="${k}" data-part="1" ${disabled}>
          <option value="">?</option><option ${sign==='+'?'selected':''}>+</option><option ${sign==='−'?'selected':''}>−</option></select>
          ${box(k,2,f.label+' – drugi broj')} = ${box(k)}</span>`;
      }
      return `<div class="mp-row"><b>${esc(f.label)}</b><div class="mp-answer">${control}${mark(k)}</div></div>`;
    }
    function special() {
      if(q.topic>=12){
        let above='';
        const input=k=>`<span class="ws-input">${box(k)}${mark(k)}</span>`;
        if(q.data){
          const {head,rows}=q.data;
          above+=`<table class="ws-table"><thead><tr>${head.map(x=>`<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr><th scope="row">${esc(row[0])}</th>${row.slice(1).map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
        }
        if(q.chart){
          const {labels,vals,limit}=q.chart;
          const colors=['#067769','#b14c2b','#5050bb','#ab2863','#866005','#19608c','#734884'];
          const height=limit*4.8;
          above+=`<div class="ws-plot" style="--height:${height}px;--count:${labels.length}">
          <div class="ws-axis">${Array.from({length:limit/5+1},(_,j)=>`<span style="bottom:${j*500/limit}%">${j*5}</span>`).join('')}</div>
          ${labels.map((label,j)=>{
            const bar=`<i data-column="${j}" style="height:${vals?vals[j]*100/limit:0}%"></i>`;
            const text=esc(label);
            return `<div style="--ink:${colors[j]}">${vals?`<div class="ws-track" role="img" aria-label="${text}, ${vals[j]}">${bar}</div>`:
              `<button type="button" class="ws-track" data-mp="plot" data-n="${j}" aria-label="Stupac ${text}" ${disabled}>${bar}</button>`}<b>${text}</b></div>`;
          }).join('')}</div>`;
        }
        if(q.pict){
          const {order,labels,vals}=q.pict;
          above+=`<div class="ws-key"><span>● = 10</span><span>○ = 1</span></div><div class="ws-pic">${order.map(j=>
            `<div ${j===2?'class="ws-missing"':''}><b>${labels[j]}</b>${j===2?'<span data-dots>?</span>':`<span>${'●'.repeat(Math.floor(vals[j]/10))}${'○'.repeat(vals[j]%10)}</span>`}</div>`).join('')}</div>`;
        }
        if(q.square){
          const {x,y,goal,flip}=q.square;
          const cells=[`<b>${x}</b>`,input(0),input(1),`<b>${y}</b>`];
          if(flip)cells.splice(0,4,input(0),`<b>${x}</b>`,`<b>${y}</b>`,input(1));
          return `<div class="ws-goal">${goal}</div><div class="ws-square">${cells.join('')}</div>`;
        }
        if(q.chain){
          const {x,mid,last,plus}=q.chain;
          return `<div class="ws-chain"><div>${plus?input(0)+' + '+input(1):x+' − '+input(0)}</div><span>↓</span><div>${plus?mid+' − ':input(1)+' + '}${input(2)}</div><span>↓</span><b>${last}</b></div>`;
        }
        if(q.piles){
          above+=`<div class="ws-piles">${q.piles.map((n,j)=>`<div data-pile="${j}"></div>`).join('')}</div>
            <div class="ws-transfer">${button('move','←','mp-choice',`data-n="-1" aria-label="Jedan ulijevo" ${disabled}`)}${button('reset-dots','Vrati na početak','text-button',disabled)}${button('move','→','mp-choice',`data-n="1" aria-label="Jedan udesno" ${disabled}`)}</div>`;
        }
        if(q.legend)above+=`<div class="ws-key">${q.legend.map(([s,x])=>`<span>${s} = ${x}</span>`).join('')}</div>`;
        if(q.kind==='snake'){
          let cells=[`<b>${q.snake}</b>`,...q.fields.map((f,k)=>input(k))],rows=[];
          while(cells.length) {
            const reverse=rows.length%2===1;
            const row=cells.splice(0,3);
            rows.push(`<div class="ws-step ${reverse?'ws-left':''}">${row.join(reverse?' ← ':' → ')}</div>`);
          }
          return `<div class="ws-snake">${rows.join('')}</div>`;
        }
        if(q.routes){
          above+=`<div class="ws-roads">${q.routes.map((road,j)=>`<div><b>${'ABC'[j]}</b><span>${road.map(x=>`<i>${x}</i>`).join('')}</span>🏫</div>`).join('')}</div>`;
        }
        if(q.beads)above+=`<div class="ws-beads">${q.beads.map(d=>`<b>${d}</b>`).join('')}</div>`;
        if(q.kind==='beads')return above+`<div class="ws-pairs">${q.fields.map((f,k)=>k%2?'':`<div>${input(k)} → ${input(k+1)}</div>`).join('')}</div>`;
        return above+q.fields.map((f,k)=>q.chart&&!q.chart.vals&&k<q.chart.labels.length?`<div class="ws-match" data-label="${k}">${field(f,k)}</div>`:field(f,k)).join('');
      }
      if(q.compare) return `<div class="mp-comparison"><strong>${esc(q.compare[0])}</strong>${options(0)}<strong>${esc(q.compare[1])}</strong>${mark(0)}</div>`;
      if(q.sequence) {
        let k=0;
        return `<div class="mp-sequence">${q.sequence.map((value,j)=>`<span>${value===null?box(k)+mark(k++):value}${j===q.sequence.length-1?'':','}</span>`).join('')}</div>`;
      }
      if(q.path) {
        let k=0;
        return `<div class="mp-path">${q.path.map((part,j)=>{
          let arrow='';
          if(j) {
            const sign=part.sign===null?options(k)+mark(k++):part.sign;
            const jump=part.jump===null?box(k)+mark(k++):part.jump;
            arrow=`<span class="mp-arrow">${sign} ${jump} →</span>`;
          }
          return `<span class="mp-point">${arrow}${part.value===null?box(k)+mark(k++):`<b>${part.value}</b>`}</span>`;
        }).join('')}</div>`;
      }
      if(q.table) return `<table class="mp-table"><tbody>${q.table.labels.map((name,j)=>`<tr><th scope="row">${name}</th>
        ${q.table.columns.map((column,k)=>`<td>${column[j]===null?box(k)+mark(k):column[j]}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      if(q.grid) {
        const cells=q.grid.slice();
        cells.splice(4,0,q.goal);
        return `<div class="mp-grid">${cells.map((x,j)=>j===4?`<b aria-label="Tražena razlika ${x}">${x}</b>`:
          button('tile',String(x),'mp-choice',`data-n="${x}" aria-pressed="${entry.values.includes(String(x))}" ${disabled}`)).join('')}</div>`;
      }
      if(q.kind==='paint') return `<div class="mp-colors" role="group" aria-label="Boje">${q.palette.map((target,j)=>
        button('brush',`<i style="background:${paints[j]}"></i>${E.colors[j]} · ${target}`,'mp-brush',`data-n="${j}" aria-pressed="${brush===j}" ${disabled}`)).join('')}</div>
        <div class="mp-art">${coloringSheet(q.art)}<div class="mp-patches">${q.fields.map((f,k)=>
          `<div>${button('paint',`${k+1}.&nbsp; ${esc(f.label)}`,'mp-patch',`data-index="${k}" ${disabled}`)}${mark(k)}</div>`).join('')}</div></div>`;
      return q.fields.map(field).join('');
    }
    const nav=exam?`<nav class="mp-nav" aria-label="Zadaci na testu">${run.entries.map((a,j)=>button('jump',String(j+1),
      E.filled(a)?'mp-done':'',`data-n="${j}" aria-label="Zadatak ${j+1}, ${E.filled(a)?'popunjen':'nepopunjen'}" ${j===i?'aria-current="step"':''}`)).join('')}</nav>`:'';
    let actions;
    if(exam) {
      actions=(i?button('prev','← Prethodni','secondary'):'')+(i<n-1?button('overview','Pregled testa','text-button'):'')+
        (i<n-1?button('next','Sljedeći →'):button('overview','Pregledaj i predaj'));
    } else {
      actions=locked?button('next',i===n-1?'Pogledaj rezultat':'Sljedeći zadatak →'):button('check',entry.feedback?'Provjeri ponovno':'Provjeri odgovor');
    }
    return header(run.mode==='area'?'area':'menu',run.mode==='area'?'Područja':'Priprema',`${exam?'Test':'Zadatak'} ${i+1} od ${n}`)+
      `<progress class="mp-progress" aria-label="Popunjeni zadaci" max="${n}" value="${run.entries.filter(a=>exam?E.filled(a):a.feedback==='right').length}"></progress>
      <section class="mp-card"><p class="mp-sub">${E.levels[state.level]} · ${exam?'Probni test':E.topics[q.topic]}</p>
      <h1>${esc(q.title===E.topics[q.topic]&&q.topic<2?'Izračunaj.':q.title)}</h1>
      ${q.story?`<p class="mp-story">${esc(q.story)}</p>`:''}
      ${q.fields.some(f=>f.equation)?'<p class="mp-instruction">Upiši račun i rezultat u svaki redak.</p>':''}
      ${q.sequential?button('method',entry.sequential?'Prvo izračunaj koliko je potrošeno ili uzeto':'Računaj promjenu po promjenu','text-button',disabled):''}
      <div class="mp-fields ${q.kind==='truth'?'mp-truth':''}">${special()}</div>
      <div class="mp-footer"><div class="mp-message" tabindex="-1" role="status">${locked?'✓ Točno! Bravo!':entry.feedback?'Još nije točno. Pokušaj ponovno.':''}</div>${actions}</div></section>
      ${exam?`<p class="mp-copy">Odgovore možeš mijenjati do predaje testa. Označeni su popunjeni zadaci.</p>${nav}`:''}`;
  }
  function review() {
    const run=state.runs[active];
    const missing=run.entries.filter(x=>!E.filled(x)).length;
    return header('back','Natrag na test')+`<h1>Pregled prije predaje</h1>
      <p class="mp-copy">${missing?`Još treba dopuniti ${missing} od 20 zadataka.`:'Popunila si sve zadatke. Još možeš provjeriti svoje odgovore.'}</p>
      <div class="mp-overview">${run.tasks.map((ref,i)=>button('jump',`<b>${i+1}. ${E.topics[ref.topic]}</b>
        <span>${E.filled(run.entries[i])?'Popunjeno':'Dopuni'} →</span>`,'mp-link',`data-n="${i}"`)).join('')}</div>
      <div class="mp-footer">${missing?button('missing','Dopuni prvi prazni zadatak'):button('submit','Predaj test')}</div>`;
  }
  function show(next,top=true) {
    view=next;
    const screens={menu,area:areas,work,overview:review,results:()=>stats(true),progress:()=>stats(false)};
    const warning=canSave?'':'<p class="mp-copy">Ovaj preglednik sada ne može spremiti napredak.</p>';
    main.innerHTML=`<div class="mp">${warning}${screens[next]()}</div>`;
    if(next==='work') updateControls();
    if(top) {
      main.focus({preventScroll:true});
      window.scrollTo(0,0);
    }
  }
  function updateControls() {
    const run=state.runs[active],entry=run.entries[run.index];
    const q=E.restore(run.tasks[run.index]);
    if(q.chart&&!q.chart.vals){
      const {limit}=q.chart;
      main.querySelectorAll('[data-column]').forEach((el,k)=>{
        const value=Number(entry.values[k]);
        el.style.height=Math.min(100,value*100/limit)+'%';
        el.parentElement.setAttribute('aria-label','Stupac '+q.chart.labels[k]+', '+(entry.values[k]||'prazan'));
        main.querySelector(`[data-label="${k}"] .mp-row`).style.borderLeft='6px solid '+el.parentElement.parentElement.style.getPropertyValue('--ink');
      });
    }
    if(q.pict){
      const [x,y]=entry.values.map(Number);
      main.querySelector('[data-dots]').textContent=x>9||y>9?'…':'●'.repeat(x)+'○'.repeat(y)||'?';
    }
    if(q.piles){
      const dir=q.piles[0]>q.piles[1]?1:-1;
      const moved=Number(entry.values[0]);
      const safe=Math.min(moved,Math.max(...q.piles));
      const piles=[q.piles[0]-dir*safe,q.piles[1]+dir*safe];
      main.querySelectorAll('[data-pile]').forEach((el,j)=>{
        el.innerHTML='<i></i>'.repeat(piles[j]);
        el.setAttribute('aria-label',piles[j]+' kružića');
      });
      main.querySelectorAll('[data-mp="move"]').forEach(el=>{
        const next=moved+dir*Number(el.dataset.n);
        el.disabled=entry.feedback==='right'||next<0||next>Math.max(...q.piles);
      });
    }
    for(const node of main.querySelectorAll('[data-mp="choose"]')) {
      const k=Number(node.dataset.index);
      node.setAttribute('aria-pressed',String(q.fields[k].options[Number(node.dataset.n)]===entry.values[k]));
    }
    for(const node of main.querySelectorAll('[data-mp="tile"]')) {
      node.setAttribute('aria-pressed',String(entry.values.includes(node.dataset.n)));
    }
    for(const node of main.querySelectorAll('[data-mp="brush"]')) {
      node.setAttribute('aria-pressed',String(Number(node.dataset.n)===brush));
    }
    for(const node of main.querySelectorAll('[data-zone]')) {
      const k=Number(node.dataset.zone),name=entry.values[k],color=paints[E.colors.indexOf(name)]||'#fff';
      node.querySelector('rect').setAttribute('fill',color);
      const patch=main.querySelector('[data-mp="paint"][data-index="'+k+'"]');
      patch.style.backgroundColor=color;
      patch.setAttribute('aria-label',`${k+1}. ${q.fields[k].label}, ${name||'neobojeno'}`);
    }
    if(run.mode==='exam') {
      const jump=main.querySelector('[aria-current="step"]');
      jump.classList.toggle('mp-done',E.filled(entry));
      jump.setAttribute('aria-label',`Zadatak ${run.index+1}, ${E.filled(entry)?'popunjen':'nepopunjen'}`);
      main.querySelector('.mp-progress').value=run.entries.filter(E.filled).length;
    }
  }
  function changed(entry) {
    entry.feedback='';
    main.querySelectorAll('.mp-mark').forEach(mark=>mark.remove());
    main.querySelector('.mp-message').className='mp-message';
    main.querySelector('.mp-message').textContent='';
    save();
    updateControls();
  }
  function readInput(event) {
    const input=event.target;
    if(view!=='work'||!input.matches('.mp [data-part]')) return;
    const run=state.runs[active],entry=run.entries[run.index];
    if(entry.feedback==='right') return;
    const index=Number(input.dataset.index),part=Number(input.dataset.part);
    if(input.tagName==='INPUT'&&!/^\d{0,3}$/.test(input.value)) input.value='';
    if(part<0) entry.values[index]=input.value;
    else entry.math[index][part]=input.value;
    changed(entry);
  }
  main.addEventListener('input',readInput);
  main.addEventListener('change',readInput);
  function message(text) {
    const note=main.querySelector('.mp-message');
    note.textContent=text;
    note.focus();
  }
  function go(index) {
    const run=state.runs[active];
    if(index<0||index>=run.tasks.length) return;
    run.index=index;brush=-1;save();show('work');
  }
  function check(run,q,entry) {
    if(run.mode==='exam'||entry.feedback==='right') return;
    if(!E.filled(entry)) return message(q.grid?'Odaberi dva polja.':q.kind==='paint'?'Oboji sva polja.':'Najprije popuni sva polja.');
    const correct=E.grade(q,entry).every(Boolean);
    entry.feedback=correct?'right':'wrong';
    if(!correct) {
      entry.errors++;
      state.errors[skill(q)]=E.compact(q);
    }
    save();
    show('work',false);
    const note=main.querySelector('.mp-message');
    note.classList.add(correct?'mp-pass':'mp-fail');
    note.focus({preventScroll:true});
    const footer=note.parentElement;
    if(footer.scrollIntoView) footer.scrollIntoView({block:'nearest'});
  }
  main.addEventListener('click',event=>{
    const button=event.target.closest('[data-mp],[data-zone]');
    if(!button||button.disabled) return;
    const act=button.dataset.mp||'paint',n=Number(button.dataset.n);
    if(act==='home') {view='home';document.querySelector('.brand[data-action="home"]').click();return;}
    if(act==='menu'||act==='open') return show('menu');
    if(act==='area'||act==='progress'||act==='overview') return show(act);
    if(act==='level') {state.level=n;save();show(view);return;}
    if(act==='mix'||act==='exam'||act==='retry') return start(act);
    if(act==='extra') return start('extra',n);
    if(act==='start-area') return start('area',n);
    if(act==='resume') {active=button.dataset.key;brush=-1;return show('work');}
    if(act==='again') {
      const last=state.history[state.history.length-1];
      if(last.mode==='extra') return start('extra',last.rows[0].topic);
      if(last.mode==='area') return start('area',last.rows[0].topic);
      return start(last.mode==='exam'?'exam':'mix');
    }
    const run=state.runs[active];
    if(!run) return;
    const entry=run.entries[run.index],q=E.restore(run.tasks[run.index]);
    if(act==='jump'&&run.mode==='exam') return go(n);
    if(act==='prev'&&run.mode==='exam') return go(run.index-1);
    if(act==='back') return show('work');
    if(act==='missing') return go(run.entries.findIndex(a=>!E.filled(a)));
    if(act==='submit'&&run.mode==='exam'&&view==='overview'&&run.entries.every(E.filled)) return end();
    if(act==='next'&&(run.mode==='exam'||entry.feedback==='right')) {
      if(run.index===run.tasks.length-1) return run.mode==='exam'?show('overview'):end();
      return go(run.index+1);
    }
    if(entry.feedback==='right') return;
    if(act==='plot'&&q.chart&&!q.chart.vals){
      const rect=button.getBoundingClientRect();
      const input=main.querySelector(`.mp-box[data-index="${n}"]`);
      if(!event.detail){input.focus();return}
      const step=q.data?1:5;
      const value=step*Math.round((rect.bottom-event.clientY)/rect.height*q.chart.limit/step);
      input.value=entry.values[n]=String(Math.max(0,Math.min(q.chart.limit,value)));
      return changed(entry);
    }
    if((act==='move'||act==='reset-dots')&&q.piles){
      const dir=q.piles[0]>q.piles[1]?1:-1;
      entry.values[0]=act==='reset-dots'?'':String(Number(entry.values[0])+dir*n);
      main.querySelector('.mp-box').value=entry.values[0];
      return changed(entry);
    }
    if(act==='check') return check(run,q,entry);
    if(act==='method'&&q.sequential) {
      entry.sequential=!entry.sequential;
      const previous=entry.alternative||E.blank(q);
      entry.alternative={math:entry.math,values:entry.values};
      entry.math=previous.math;
      entry.values=previous.values;
      entry.feedback='';
      save();
      return show('work',false);
    }
    const k=Number(button.dataset.index??button.dataset.zone);
    if(act==='choose') entry.values[k]=q.fields[k].options[n];
    else if(act==='tile') {
      const position=entry.values.indexOf(String(n));
      if(position>=0) entry.values[position]='';
      else if(entry.values.includes('')) entry.values[entry.values.indexOf('')]=String(n);
      else return message('Za promjenu odabira najprije dodirni jedno označeno polje.');
    } else if(act==='brush') {brush=n;updateControls();main.querySelector('.mp-message').textContent='';return;}
    else if(act==='paint') {
      if(brush<0) return message('Najprije odaberi boju.');
      entry.values[k]=E.colors[brush];
    } else return;
    changed(entry);
  });
  document.querySelector('.brand[data-action="home"]').addEventListener('click',()=>{view='home';});
  window.addEventListener('storage',e=>{
    if(e.key!==storageKey) return;
    state=empty();
    load();
    if(view==='home') return;
    if(!state.runs[active]||!['work','overview'].includes(view)) return show('menu');
    state.level=state.runs[active].level;
    show(view,false);
  });
  load();
}
