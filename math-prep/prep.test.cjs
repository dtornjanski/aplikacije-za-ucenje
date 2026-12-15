const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {createRequire}=require('node:module');
const {JSDOM}=createRequire(require.resolve('../istrazivaci-naseg-svijeta/package.json'))('jsdom');
const html=fs.readFileSync(path.join(__dirname,'../javne-aplikacije/matematicka-pustolovina/index.html'),'utf8');
const source=html.split('<!--prep-module-->')[1].split('<script>')[1].split('</script>')[0];
const engine=source.slice(source.indexOf('function mathStories'),source.indexOf('function coloringSheet'));
const E=Function(engine+';return createMathPrep()')();
const key='matematika-priprema-100-v1';
function open(saved) {
  const page=new JSDOM(html,{url:'https://test.example/matematicka-pustolovina/index.html',runScripts:'outside-only'});
  const w=page.window,doc=w.document;
  w.scrollTo=()=>{};
  const errors=[];
  w.addEventListener('error',e=>errors.push(e.message));
  if(saved) w.localStorage.setItem(key,saved);
  for (const script of doc.scripts) w.eval(script.textContent);
  const el=sel=>doc.querySelector(sel);
  function click(sel) {
    const node=el(sel);
    assert.ok(node&&!node.disabled,sel+' / '+el('main').textContent.slice(0,120));
    if(node.click) node.click();
    else node.dispatchEvent(new w.MouseEvent("click",{bubbles:true}));
    assert.deepEqual(errors,[]);
  }
  const action=(a,more='')=>click('[data-mp="'+a+'"]'+more);
  function set(sel,value) {
    const input=el(sel);
    assert.ok(input&&!input.disabled,sel);
    input.value=String(value);
    input.dispatchEvent(new w.Event('input',{bubbles:true}));
    assert.deepEqual(errors,[]);
  }
  const data=()=>JSON.parse(w.localStorage.getItem(key));
  const run=()=>Object.values(data().runs)[0];
  const current=()=>E.restore(run().tasks[run().index]);
  function fill(wrong=false,alternative=false) {
    const q=current();
    if(q.grid) {
      for(const field of q.fields) action('tile','[data-n="'+field.value+'"]');
      return;
    }
    if(alternative) action('method');
    (alternative?q.sequential:q.fields).forEach((field,k)=>{
      const selector='[data-index="'+k+'"]';
      if(q.kind==='paint') {
        action('brush','[data-n="'+E.colors.indexOf(field.value)+'"]');
        click('[data-zone="'+k+'"]');
      } else if(field.options) {
        action('choose',selector+'[data-n="'+field.options.indexOf(field.value)+'"]');
      } else {
        if(field.equation) {
          const values=field.equation.slice();
          if(values[1]==='+') values.reverse();
          values.forEach((v,j)=>set(selector+'[data-part="'+j+'"]',v));
        }
        set(selector+'[data-part="-1"]',wrong?101:field.value);
      }
    });
  }
  action('open');
  return {el,click,action,run,current,fill,data,save:()=>w.localStorage.getItem(key),close:()=>w.close()};
}
function checkBank(E,rounds) {
 const stats=[],fail=[];
 for(let t=0;t<16;t++) {
  const keys=new Set();
  for(let l=0;l<3;l++) {
   let seen=[];
   for(let i=1;i<=rounds;i++){
    try {
     const group=E.generate('area',l,t,Math.imul(i,890381),[],seen);
     seen=[...seen,...group.map(E.signature)].slice(-90);
     for(const q of group) {
      keys.add(E.signature(q));
      if(!q.fields.length||q.fields.some(f=>f.options?!f.options.includes(f.value):!Number.isInteger(f.value)||f.value<0||f.value>100))throw Error('Value '+JSON.stringify(q));
      const a=E.blank(q);
      a.values=q.fields.map(f=>String(f.value));
      a.math=q.fields.map(f=>f.equation?f.equation.map(String):null);
      if(!E.filled(a)||!E.grade(q,a).every(Boolean)) throw Error('Answer key '+q.title);
     }
    } catch(e) {fail.push([t,l,i,String(e).slice(0,400)]);break}
   }
  }
  stats.push(keys.size)
 }
 return {stats,fail:fail.slice(0,12)}
}
test('All sixteen areas generate distinct, solvable tasks across three levels',()=>{
  const results=checkBank(E,60);
  assert.deepEqual(results.fail,[]);
  const minima=[250,200,150,200,150,100,100,150,100,150,200,100,150,150,150,150];
  results.stats.forEach((count,i)=>assert.ok(count>=minima[i]));
  for(let t=0;t<16;t++) for(let l=0;l<3;l++) for(let v=0;v<E.variants[t];v++){
    const q=E.make(t,l,v,113+v);
    assert.ok(!JSON.stringify(q).includes('undefined'));
    const a=E.blank(q);
    assert.ok(!E.filled(a));
    a.values=q.fields.map(f=>String(f.value));
    a.math=q.fields.map(f=>f.equation?f.equation.map(String):null);
    if(q.grid) a.values.reverse();
    assert.ok(E.grade(q,a).every(Boolean));
    a.values[0]='101';
    assert.ok(!E.grade(q,a).every(Boolean));
    if(q.grid) {
      const pairs=q.grid.flatMap((x,i)=>q.grid.slice(i+1).filter(y=>Math.abs(x-y)===q.goal));
      assert.equal(pairs.length,1);
    }
    if(q.path) {
      const values=q.fields.map(f=>f.value);
      let value=q.path[0].value??values.shift();
      for(const step of q.path.slice(1)) {
        const sign=step.sign??values.shift(), change=step.jump??values.shift();
        value+=sign==='+'?change:-change;
        assert.equal(value,step.value??values.shift());
      }
    }
  }
});
test('Exams are balanced. Empty and edited drafts survive reload. Only submission reveals the score.',()=>{
  for(let level=0;level<3;level++) {
    let p=open();
    p.action('level','[data-n="'+level+'"]');p.action('exam');
    assert.equal(p.run().tasks.length,20);
    assert.deepEqual(E.topics.map((_,t)=>p.run().tasks.filter(q=>q.topic===t).length),[2,1,1,1,1,1,1,1,1,2,2,2,1,1,1,1]);
    p.action('overview');assert.equal(p.el('[data-mp="submit"]'),null);p.action('missing');
    p.fill(true);
    p.action('next');p.action('prev');assert.equal(p.el('.mp-box').value,'101');
    const saved=p.save();p.close();p=open(saved);p.action('resume');
    assert.equal(p.el('.mp-box').value,'101');
    p.fill();
    p.action('next');
    for(let i=1;i<20;i++) {
      p.fill(i===1);
      assert.equal(p.el('.mp-mark,[data-mp="check"]'),null);
      assert.equal(p.el('.mp-message').textContent,'');
      if(i<19) p.action('next');
    }
    p.action('overview');p.action('submit');
    assert.equal(p.el('.mp-score strong').textContent,'19 / 20');
    const miss=Object.values(p.data().errors)[0];
    p.action('retry');
    assert.equal(p.current().variant,miss.variant);
    assert.notEqual(E.signature(p.current()),E.signature(E.restore(miss)));
    p.fill();p.action('check');p.action('next');
    assert.equal(p.el('.mp-score strong').textContent,'1 / 1');
    assert.equal(Object.keys(p.data().errors).length,0);
    p.close();
  }
});
test('Normal entry points, independent feedback, every interactive area and alternate methods',()=>{
  const p=open('bad');
  p.action('level','[data-n="2"]');
  for(let t=0;t<16;t++) {
    p.action('area');p.action('start-area','[data-n="'+t+'"]');
    for(let j=0;j<10;j++) {
      assert.equal(p.el('header .portal-link').href,'https://test.example/index.html');
      p.action('check');assert.ok(p.el('.mp-message').textContent);
      if(t===0&&j===0) {
        p.fill(true);p.action('check');assert.match(p.el('.mp-message').textContent,/nije točno/);
        p.action('area');p.action('menu');p.action('resume');
        assert.equal(p.el('.mp-box').value,'101');
      }
      p.fill(false,!!p.current().sequential);
      p.action('check');
      assert.match(p.el('.mp-message').textContent,/Točno!/);
      p.action('next');
    }
    assert.equal(p.el('.mp-score strong').textContent,t===0?'9 / 10':'10 / 10');
    p.action('menu');
  }
  p.action('mix');assert.equal(p.run().tasks.length,15);
  p.action('menu');p.action('progress');assert.ok(p.el('.mp-breakdown'));
  p.action('menu');p.action('home');p.click('[data-level="easy"]');p.click('[data-topic="0"]');
  assert.ok(p.el('#answer-form'));p.close();
});

test('Additional practice supports multiple solutions and all four sessions',()=>{
  for (let l=0;l<3;l++){
    let p=open();
    p.action('level','[data-n="'+l+'"]');
    for(let t=12;t<=15;t++){
      p.action('extra','[data-n="'+t+'"]');
      const count=E.variants[t];
      assert.equal(p.run().tasks.length,count);
      for(let j=0;j<count;j++){
        const q=p.current();
        assert.equal(q.variant,j);
        const a=E.blank(q);
        a.values=q.fields.map(f=>String(f.value));
        if(q.kind==='square'||(q.kind==='cascade'&&q.chain.plus)){
          a.values[0]=String(+a.values[0]+ +a.values[1]);a.values[1]='0';
        }
        if(q.kind==='beads')a.values.push(...a.values.splice(0,2));
        assert.ok(E.grade(q,a).every(Boolean));
        if(q.kind==='beads'){
          a.values[0]=a.values[2];a.values[1]=a.values[3];
          assert.ok(!E.grade(q,a).every(Boolean));
        }
        if(q.kind==='balance'){
          const direction=q.piles[0]>q.piles[1]?1:-1;
          for(let z=0;z<q.fields[0].value;z++)p.action('move','[data-n="'+direction+'"]');
        }else p.fill();
        if(q.chart&&!q.chart.vals)assert.notEqual(p.el('[data-column]').style.height,'0%');
        if(q.pict)assert.equal(p.el('[data-dots]').textContent,'●'.repeat(q.fields[0].value)+'○'.repeat(q.fields[1].value));
        if(j===1){
          const saved=p.save();p.close();p=open(saved);p.action('extra','[data-n="'+t+'"]');
        }
        p.action('check');assert.match(p.el('.mp-message').textContent,/Točno!/);
        p.action('next');
      }
      assert.equal(p.el('.mp-score strong').textContent,count+' / '+count);
      if(t===15){p.action('again');assert.equal(p.current().topic,t);}
      p.action('menu');
    }
    p.close();
  }
});
