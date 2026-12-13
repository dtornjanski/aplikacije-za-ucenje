function mathStories() {
  'use strict';
  // Each pair describes one situation and asks for a particular quantity.
  const simple = [
    ['Na grani je bilo @a ptica. Doletjelo ih je još @b. Koliko ih je sada na grani?', 'Ptica na grani', '+'],
    ['U škrinji su bila zlatna i srebrna dugmad. Zlatnih je bilo @a, a srebrnih @b. Koliko je ukupno dugmadi?', 'Ukupno dugmadi', '+'],
    ['Tin ima @a klikera. Mia ima @b klikera više od Tina. Koliko ih ima Mia?', 'Mijini klikeri', '+'],
    ['Na početku izleta u vlaku je bilo @a putnika. Na stanici je ušlo još @b putnika. Nitko nije izašao. Koliko ih je sada?', 'Putnika u vlaku', '+'],
    ['Marta je ujutro čitala @a minuta, a navečer još @b minuta. Koliko je minuta čitala taj dan?', 'Minuta čitanja', '+'],
    ['Na polici je @a slikovnica, a na stolu još @b. Koliko je slikovnica u sobi ako su sve na polici ili stolu?', 'Slikovnica u sobi', '+'],
    ['U prvoj kutiji je @a keksa. U drugoj je @b keksa manje. Koliko ih je u drugoj kutiji?', 'Keksa u drugoj kutiji', '−'],
    ['U album stane @a sličica. Zalijepljeno ih je @b. Koliko još sličica stane u album?', 'Praznih mjesta', '−'],
    ['Dora je uštedjela @a eura. Za knjigu je platila @b eura. Koliko joj je novca ostalo?', 'Preostali iznos u eurima', '−'],
    ['Na utrci je bilo @a trkača. Ciljem ih je prošlo @b. Koliko ih još treba stići na cilj?', 'Trkača koji još trebaju stići', '−'],
    ['Marko ima @a bodova, a Ema @b. Za koliko bodova Marko vodi?', 'Prednost u bodovima', '−'],
    ['U radionici je bilo @a balona. Puklo ih je @b. Koliko je cijelih balona ostalo?', 'Cijelih balona', '−'],
    ['U vrtu je procvjetalo @a tulipana. Vrtlar je ubrao @b tulipana. Koliko ih još cvate u vrtu?', 'Preostali tulipani', '−'],
    ['U kazalištu je @a sjedala. Praznih je još @b. Koliko je sjedala zauzeto?', 'Zauzetih sjedala', '−'],
    ['Na igralištu je bilo @a djece. Kad je stiglo još @b djece, počela je igra. Koliko je djece počelo igrati?', 'Djece na početku igre', '+'],
    ['U spremniku je @a litara vode. Iva je dolila još @b litara. Koliko je litara sada u spremniku?', 'Litara vode', '+'],
    ['Iz knjižnice je posuđeno @a knjiga. Vraćeno ih je @b. Koliko ih još treba vratiti?', 'Knjiga za povrat', '−'],
    ['Na šetnji su djeca pronašla @a žirova i @b kestena. Koliko su plodova skupila?', 'Skupljeni plodovi', '+'],
    ['Za igru je potrebno @a karata. Na stolu ih je @b. Koliko još karata treba podijeliti?', 'Karata koje nedostaju', '−'],
    ['Lucija je preplivala @a metara, a Luka @b metara više. Koliko je metara preplivao Luka?', 'Lukin put u metrima', '+']
  ];
  const together = [
    ['Na prvom je stablu @a jabuka. Na drugom ih je @b više.', 'Jabuke na drugom stablu', 'Jabuke na oba stabla', 1],
    ['Prva je skupina skupila @a čepova. Druga je skupila @b manje.', 'Čepovi druge skupine', 'Svi čepovi', -1],
    ['Tena je prvi dan pročitala @a stranica, a drugi dan @b više.', 'Stranice drugog dana', 'Stranice obaju dana', 1],
    ['U prvoj košari je @a kestena, a u drugoj @b manje.', 'Kesteni u drugoj košari', 'Kesteni u obje košare', -1],
    ['Na jutarnju predstavu došlo je @a gledatelja. Na večernju ih je došlo @b više.', 'Gledatelji navečer', 'Gledatelji ukupno', 1],
    ['U loncu je @a litara vode. U kanti je @b litara manje.', 'Litara u kanti', 'Litara ukupno', -1],
    ['Prvi razred ima @a učenika. Drugi razred ima @b učenika više.', 'Učenici drugog razreda', 'Učenici obaju razreda', 1],
    ['Iris je složila toranj od @a kocaka. Jakov je za svoj toranj upotrijebio @b kocaka manje.', 'Kocke u Jakovljevu tornju', 'Kocke u oba tornja', -1]
  ];
  const changes = [
    ['U kasici je @a eura. Petra je potrošila @b eura na knjigu i @c eura na bojice.', 'Potrošeno eura', 'Preostalo eura'],
    ['Za priredbu je pripremljeno @a ulaznica. Ujutro je prodano @b, a popodne @c.', 'Prodanih ulaznica', 'Neprodanih ulaznica'],
    ['U vrećici je bilo @a bombona. Lovro je dao @b bombona sestri i @c bratu.', 'Podijeljenih bombona', 'Preostalih bombona'],
    ['U školi je bilo @a lopti. Učenici su uzeli @b lopti u dvoranu i @c na igralište.', 'Lopti koje su uzeli', 'Lopti koje su ostale'],
    ['U knjižari je bilo @a stripova. U petak je prodano @b, a u subotu @c.', 'Prodanih stripova', 'Preostalih stripova'],
    ['U spremištu je bilo @a kilograma brašna. Kuhar je za kruh potrošio @b kilograma, a za kolače još @c.', 'Potrošeno kilograma', 'Preostalo kilograma'],
    ['Za mozaik je bilo pripremljeno @a kamenčića. Ana je uzela @b, a Mia @c.', 'Kamenčići koje su uzele', 'Kamenčići koji su ostali'],
    ['Izletnici su planirali prijeći @a kilometara. Prvi su dan prešli @b, a drugi @c.', 'Prijeđeni kilometri', 'Preostali kilometri']
  ];
  const chains = [
    ['U tramvaju je @a putnika. Na prvoj postaji izašlo ih je @b, a ušlo @c. Na drugoj je ušlo još @d. Nitko nije izašao.', 'Putnici poslije prve postaje', 'Putnici poslije druge postaje'],
    ['U kutiji je @a bojica. Mia uzme @b bojica i vrati @c. Zatim učiteljica doda još @d novih bojica.', 'Bojice nakon što Mia vrati dio', 'Bojice na kraju'],
    ['U igri imaš @a bodova. U prvom krugu izgubiš @b bodova pa osvojiš @c. U drugom osvojiš još @d.', 'Bodovi nakon prvog kruga', 'Bodovi na kraju'],
    ['U parku je @a golubova. Odletjelo ih je @b pa doletjelo @c. Nakon toga doletjelo ih je još @d.', 'Golubovi prije zadnjeg dolaska', 'Golubovi na kraju']
  ];
  return { simple, together, changes, chains };
}

function createMathPrep() {
  'use strict';
  const stories = mathStories();
  const topics = ['Zbrajanje i oduzimanje', 'Računanje s tri broja', 'Zagrade', 'Usporedi izraze',
    'Točno ili netočno', 'Brojevni nizovi', 'Računske staze', 'Tablice i nepoznati brojevi',
    'Matematički pojmovi', 'Kratke priče', 'Priče u više koraka', 'Mozgalice i bojanje'];
  const levels = ['Lagani zadaci', 'Teži zadaci', 'Teški zadaci'];
  const modes = { area: 'Vježbaj po područjima', mix: 'Pomiješaj zadatke', exam: 'Probni test', retry: 'Ponovi pogreške' };
  const testPlan = [0,0,0,1,2,3,4,5,6,7,7,8,9,9,10,10,10,10,11,11];
  const artNames = ['Kornjača', 'Leptir', 'Jednorog', 'Dupin', 'Sova', 'Dvorac'];
  const colors = ['Plava', 'Žuta', 'Zelena', 'Ružičasta'];
  function dice(seed) {
    let n = seed >>> 0;
    function int(a,b) {
      n = (Math.imul(n,1664525) + 1013904223) >>> 0;
      return a + Math.floor(n / 4294967296 * (b-a+1));
    }
    function shuffle(list) {
      const out = list.slice();
      for (let i=out.length-1;i>0;i--) {
        const j=int(0,i);
        [out[i],out[j]]=[out[j],out[i]];
      }
      return out;
    }
    return { int, shuffle, pick: list => list[int(0,list.length-1)] };
  }
  const range = n => Array.from({length:n}, (_,i)=>i);
  const number = (label,value) => ({label, value});
  const select = (label,value,options) => ({label,value,options});
  const compare = (a,b) => a===b ? '=' : a>b ? '>' : '<';
  const ones = [5,6,7,8,9];
  const fill = (text,a,b,c,d) => text.replace(/@([abcd])/g, (_,k)=>({a,b,c,d})[k]);
  function make(topic,level,variant,seed) {
    const {int,pick,shuffle}=dice(seed);
    const v=variant, easy=level===0, hard=level===2;
    const q={topic,level,variant,seed,kind:'normal',title:topics[topic],story:'',fields:[]};
    const add=(...fields)=>q.fields.push(...fields);
    function sumStep(label,a,op,b) {
      const value=op==='+' ? a+b : a-b;
      if (value<0 || value>100) throw Error('Račun izvan raspona');
      add({label, value, equation:[a,op,b]});
      return value;
    }
    function pair(plus) {
      if (easy) {
        const a=int(1,8)*10, b=int(1,9);
        if (v%4<2) return plus ? [a,b] : [a+b,b];
        const unit=int(1,8), step=int(1,9-unit);
        return plus ? [a+unit,step] : [a+unit+step,step];
      }
      const a=int(1,hard?6:8)*10+int(1,9);
      const b=hard?int(11,Math.min(49,100-a)):int(10-a%10,9);
      return plus ? [a,b] : [a+b,b];
    }
    if(topic===0) {
      const plus=v%2===0;
      let [a,b]=pair(plus);
      if(v%6===4 || v%6===5) {
        b=int(1,5)*10;
        a=int(1,Math.floor((100-b)/10))*10;
        if(!plus) a+=b;
      }
      add(number(`${a} ${plus?'+':'−'} ${b} =`,plus?a+b:a-b));
    }
    if(topic===1) {
      const first=v%4<2, second=v%2===0;
      const b=int(2,easy?8:hard?28:15),c=int(2,easy?8:hard?30:19);
      const low=(first?0:b)+(second?0:c), high=100-(first?b:0)-(second?c:0);
      const a=easy?int(2,7)*10+int(0,3):int(Math.max(10,low),high);
      const x=a+(first?b:-b);
      add(number(`${a} ${first?'+':'−'} ${b} ${second?'+':'−'} ${c} =`,x+(second?c:-c)));
    }
    if(topic===2) {
      const b=int(4,easy?9:hard?34:18), c=int(1,b-1), a=int(b+c,100);
      const x=a-(b-c), y=a-b-c;
      q.title='Najprije izračunaj što je u zagradi.';
      const duo = [number(`${a} − (${b} − ${c}) =`,x),number(`(${a} − ${b}) − ${c} =`,y)];
      if(v%3===1) duo[0]=number(`${a} − (${b} + ${c}) =`,y);
      if(v%3===2) duo[1]=number(`(${a} − ${b}) + ${c} =`,x);
      add(...shuffle(duo),select('Jesu li rezultati jednaki?',duo[0].value===duo[1].value?'Da':'Ne',['Da','Ne']));
    }
    if(topic===3 || topic===4) {
      q.title=topic===3?'Odaberi znak.':'Označi je li tvrdnja točna.';
      const limit=easy?8:hard?24:12;
      const left=int(limit+4,96-limit);
      const delta=v%3===0?0: (v%3===1?1:-1)*int(1,4);
      const right=left+delta;
      function expression(total,plus,step) {
        return plus?`${total-step} + ${step}`:`${total+step} − ${step}`;
      }
      const b=int(1,limit);
      let lhs=expression(left,v%2===0,b);
      let rhs=expression(right,v%4<2,b===limit?b-1:b+1);
      if(easy && delta!==0 && v%2===1) {
        lhs=`${left+6} − 6`;
        rhs=`${left+6} − ${6-delta}`;
      }
      if(topic===3) {
        q.compare=[lhs,rhs];
        add(select('Odaberi znak između računa',compare(left,right),['<','=','>']));
      } else {
        const relation=compare(left,right);
        const symbol=v%2===0?relation:pick(['<','=','>'].filter(x=>x!==relation));
        if (v%4===0) rhs=String(right);
        add(select(`${lhs} ${symbol} ${rhs}`,symbol===relation?'Točno':'Netočno',['Točno','Netočno']));
        q.kind='truth';
      }
    }
    if(topic===5) {
      const step=easy?pick([2,3,4,5,10]):int(3,hard?11:9);
      const size=hard?9:easy?6:7;
      const start=int(0,100-(size-1)*step);
      q.title='Dovrši brojevni niz.';
      const blanks=easy?[3,4]:hard?[1,4,5,6]:[3,4,5];
      const seq=range(size).map(i=>start+(v%2===0?i:size-1-i)*step);
      q.sequence=seq.map((n,i)=>blanks.includes(i)?null:n);
      for(const i of blanks) add(number(`Broj na mjestu ${i+1}`,seq[i]));
    }
    if(topic===6) {
      q.title='Dopuni računsku stazu.';
      const count=easy?4:hard?9:6;
      let previous=int(1,8)*10;
      const initial=previous;
      const unknown=v%4===1, hiddenJump=v%4===2, hiddenSign=v===4;
      if(unknown) add(number('Početni broj',previous));
      q.path=[{value:unknown?null:previous}];
      for(let i=1;i<=count;i++) {
        const step=easy?pick([2,3,5,10]):int(3,hard?25:12);
        const direction=previous<step?1:previous+step>100?-1:pick([-1,1]);
        const next=i===count&&v%4===3&&previous!==initial?initial:previous+step*direction;
        const sign=next>previous?'+':'−', jump=Math.abs(next-previous);
        const hideOp=hiddenJump && i===1;
        const hideSign=hiddenSign&&i===1;
        const visible=(unknown&&i===1)||hideOp||hideSign;
        q.path.push({sign:hideSign?null:sign,jump:hideOp?null:jump,value:visible?next:null});
        if(hideSign) add(select('Znak na prvoj strelici',sign,['+','−']));
        if(hideOp) add(number('Broj uz znak na prvoj strelici',jump));
        if(!visible) add(number(`Polje ${i+1}`,next));
        previous=next;
      }
    }
    if(topic===7) {
      if(v%3===2) {
        q.title='Pronađi dva broja.';
        const gap=int(1,hard?32:15), x=int(1,100-gap);
        const cells=[x,x+gap];
        const pool=shuffle(range(100).map(i=>i+1));
        for(const candidate of pool) {
          if(cells.length===8) break;
          if(!cells.some(n=>n===candidate||Math.abs(n-candidate)===gap)) cells.push(candidate);
        }
        q.grid=shuffle(cells);
        q.goal=gap;
        q.story=`Odaberi dva polja čija je razlika ${gap}.`;
        add(number('Manji broj',x),number('Veći broj',x+gap));
      } else {
        q.title='Dopuni prazna polja u tablici.';
        const plus=v%2===0;
        q.table={labels:plus?['1. pribrojnik','2. pribrojnik','Zbroj']:['Umanjenik','Umanjitelj','Razlika'], columns:[]};
        for(let i=0;i<3;i++) {
          const [a,b]=pair(plus), values=[a,b,plus?a+b:a-b];
          const missing=easy?2:(i+v)%3;
          add(number(`${q.table.labels[missing]}, stupac ${i+1}`,values[missing]));
          values[missing]=null;
          q.table.columns.push(values);
        }
      }
    }
    if(topic===8) {
      const a=int(30,60),b=int(5,easy?9:25),c=int(2,Math.min(15,a-b));
      const problems=[
        [`Zbroj brojeva ${a} i ${b} umanji za ${c}.`,a+b-c],
        [`Razlici brojeva ${a} i ${b} dodaj ${c}.`,a-b+c],
        [`Od razlike brojeva ${a} i ${b} oduzmi ${c}.`,a-b-c],
        [`Koji je broj za ${b} manji od broja ${a}?`,a-b],
        [`Umanjenik je ${a}, a umanjitelj je najveći jednoznamenkasti broj. Kolika je razlika?`,a-9],
        [`Umanjenik je najveći dvoznamenkasti broj. Umanjitelj je ${b}. Kolika je razlika?`,99-b],
        [`Prvi pribrojnik je ${b}. Drugi je za ${c} veći. Koliki je zbroj?`,2*b+c],
        [`Razlika je ${a}, a umanjitelj ${b}. Koliki je umanjenik?`,a+b],
        [`Zbroj je ${a}. Prvi pribrojnik je ${b}. Koliki je drugi?`,a-b]
      ];
      const byLevel=[[3,4,5,3,4,5,3,4,5],[0,1,2,3,4,5,6,7,8],[6,7,8,2,1,0,6,7,8]];
      const [story,value]=problems[byLevel[level][v%9]];
      q.story=story;
      add(number('Rezultat',value));
    }

    if(topic===9) {
      const [story,label,op]=stories.simple[v%stories.simple.length];
      const b=easy?pick(ones):int(1,hard?3:2)*10+pick(ones);
      let a=int(1,5)*10+pick([0,...ones]);
      if(op==='−' && a<=b) a=b+10+int(1,3)*10;
      q.story=fill(story,a,b);
      sumStep(label,a,op,b);
    }
    if(topic===10) {
      const a=easy?pick([20,25,30]):int(2,3)*10+pick(ones);
      const b=easy?pick(ones):pick([5,6,7,8,9,15,16,17]);
      const c=easy?pick(ones):int(1,2)*10+pick(ones);
      const d=pick(ones);
      if(v<8) {
        const [text,first,total,sign]=stories.together[v];
        q.story=fill(text,a,b)+' Koliko ih je ukupno?';
        if(v===5) q.story=fill(text,a,b)+' Koliko je litara vode ukupno?';
        const second=sumStep(first,a,sign===1?'+':'−',b);
        sumStep(total,a,'+',second);
      } else if(v<16) {
        const [text,part,left]=stories.changes[v-8];
        const start=easy?40:pick([55,60,65,70,75,80,85,90]);
        q.story=fill(text,start,b,c)+' Koliko je ostalo na kraju?';
        q.sequential=[{label:'Nakon prve promjene',value:start-b,equation:[start,'−',b]},
          {label:left,value:start-b-c,equation:[start-b,'−',c]}];
        const used=sumStep(part,b,'+',c);
        sumStep(left,start,'−',used);
      } else if(v<20) {
        const [text,first,last]=stories.chains[v-16];
        q.story=fill(text,a,b,c,d);
        add(number(first,a-b+c),number(last,a-b+c+d));
      } else if(v===20) {
        const green=easy?25:int(2,3)*10+pick([5,6,7,8]);
        const less=easy?10:pick([15,16,17,18]);
        const more=easy?5:pick([6,7,8,9,15]);
        q.story=`U vrtu ima ${more} crvenih tulipana više nego žutih. Žutih je ${less} manje nego bijelih. Bijelih je ${green}. Koliko je tulipana svake boje i koliko ih je ukupno?`;
        const yellow=green-less, red=yellow+more;
        add(number('Crveni',red),number('Žuti',yellow),number('Bijeli',green),number('Ukupno',green+yellow+red));
      } else if(v===21) {
        const start=pick([15,16,17,18,19]),more=pick(ones),less=pick(ones);
        q.story=`U 2. a razredu je ${start} učenika. U 2. b ih je ${more} više nego u 2. a, a u 2. c ih je ${less} manje nego u 2. b. Koliko je učenika u 2. b i 2. c te u sva tri razreda zajedno?`;
        add(number('U 2. b',start+more),number('U 2. c',start+more-less),number('Sva tri razreda',3*start+2*more-less));
      } else if(v===22) {
        const other=pick([5,6,7,8,9,10]);
        q.story=`U pekarnici je bilo ${a} kiflica, ${b} krafni i ${c} peciva sa sirom. Ostalo je ${d} kiflica, ${other} peciva sa sirom i nijedna krafna. Koliko je bilo na početku, koliko je ostalo i koliko je prodano?`;
        add(number('Na početku',a+b+c),number('Na kraju',d+other),number('Prodano',a+b+c-d-other));
      } else if(v===23) {
        const out=pick(ones),enter=pick(ones),last=pick(ones);
        q.story=`Autobus kreće s ${a} putnika. Na drugoj stanici izlazi ${out} putnika i ulazi ih ${enter}. Na trećoj ulazi još ${d}, a na četvrtoj izlazi ${last} putnika. Svi sjede. Autobus ima 60 putničkih sjedala.`;
        const middle=a-out+enter;
        add(number('Putnika nakon druge stanice',middle),number('Nakon treće',middle+d),number('Nakon četvrte',middle+d-last),number('Slobodnih sjedala na kraju',60-middle-d+last));
      } else if(v===24) {
        const capacity=pick([50,60,70]), out=pick(ones);
        q.story=`U dvorani je ${capacity} mjesta i ${a} gledatelja. Nakon što je ${out} gledatelja otišlo, stigla je nova skupina i popunila sva mjesta. Svaki gledatelj ima svoje sjedalo. Koliko je ljudi stiglo?`;
        add(number('Preostali gledatelji prije dolaska skupine',a-out),number('Broj novih gledatelja',capacity-a+out));
      } else if(v===25) {
        const discount=pick(ones),rise=pick(ones);
        q.story=`Ruksak je stajao ${a} eura. Cijena mu je snižena za ${discount} eura pa povećana za ${rise} eura. Usporedi početnu i završnu cijenu.`;
        const final=a-discount+rise;
        add(number('Nakon sniženja (€)',a-discount),number('Na kraju (€)',final),
          select('Kada je kupnja povoljnija?',final<a?'Na kraju':final>a?'Na početku':'Jednako je',['Na početku','Na kraju','Jednako je']),
          number('Za koliko eura se cijene razlikuju?',Math.abs(a-final)));
      } else if(v===26) {
        const price=pick([25,26,27,28,29]),lower=pick(ones);
        q.story=`Igra stoji ${price} eura. Knjiga je ${lower} eura jeftinija. Una ima dvije novčanice od po 10 eura. Što može kupiti?`;
        add(number('Cijena knjige (€)',price-lower),number('Unin novac (€)',20),select('Odaberi odgovor',price-lower<=20?'Samo knjigu':'Ni jedno ni drugo',['Samo knjigu','Samo igru','Oboje','Ni jedno ni drugo']));
      } else {
        const total=pick([40,45,50,55,60,65,70]), each=pick([10,15,16,17]);
        q.story=`Luka, Nika i Borna podijelili su ${total} sličica. Luka i Nika uzeli su svatko po ${each} sličica. Sve ostale dobio je Borna. Koliko ih je dobio?`;
        const taken=sumStep('Luka i Nika zajedno',each,'+',each);
        sumStep('Borna',total,'−',taken);
      }
    }
    if(topic===11) {
      const a=int(2,3)*10+pick(ones),b=pick(ones);
      switch(v%8) {
        case 0: {
          q.title='Pronađi pogrešku';
          const result=a-b, written=result+pick([-2,-1,0,0,1,2]);
          q.story=`Vito je zapisao ${a} − ${b} = ${written}. Provjeri njegov račun.`;
          add(select('Je li dobro izračunao?',result===written?'Da':'Ne',['Da','Ne']),number('Upiši točan rezultat',result));
          break;
        }
        case 1: {
          q.title='Koji račun odgovara priči?';
          q.story=`Petra ima ${a} perlica. Ema ima ${b} perlica više od Petre. Koliko ih imaju zajedno?`;
          const correct=`${a} + (${a} + ${b})`;
          add(select('Odaberi račun',correct,shuffle([correct,`${a} + ${b}`,`${a} − ${b}`,`${a} + (${a} − ${b})`])),number('Ukupno perlica',a+a+b));
          break;
        }
        case 2: {
          q.title='Koji je podatak suvišan?';
          const tables=int(11,19);
          q.story=`U razredu je ${a} učenika i ${tables} klupa. Na izlet nije išlo ${b} učenika. Koliko ih je išlo na izlet?`;
          add(select('Što ti ne treba za račun?',`${tables} klupa`,shuffle([`${tables} klupa`,`${a} učenika`,`${b} učenika`])),number('Učenici na izletu',a-b));
          break;
        }
        case 3: {
          q.title='Tajna broja sjedala';
          const cap=pick([50,60,70]),start=int(15,24),left=pick(ones),enter=cap-start+left;
          q.story=`U autobusu je ${cap} sjedala i ${start} putnika. Izašlo ih je ${left}, a zatim je ušlo toliko ljudi da su sva sjedala popunjena. Nitko ne stoji. Od broja novih putnika oduzmi broj putnika na početku. Dobit ćeš broj tajnog sjedala.`;
          add(number('Koliko ih je ušlo?',enter),number('Broj sjedala',enter-start));
          break;
        }
        case 4: {
          const kittens=int(2,6),families=easy?2:int(2,4);
          q.title='Mačke u dvorištu';
          q.story=`U dvorištu su ${families} mačke. Svaka sa sobom ima još ${kittens} malih mačića. Jedna je mačka otišla sa svim svojim mačićima. Koliko je životinja ostalo, računajući i odrasle mačke i mačiće?`;
          add(number('Preostale odrasle mačke',families-1),number('Ukupno životinja',(families-1)*(kittens+1)));
          break;
        }
        case 5: {
          const finish=int(15,44),gap=int(2,8),longer=int(0,1)===1;
          q.title='Na cilju';
          q.story=`Mia je završila utrku za 1 sat i ${finish} minuta. Filipu je trebalo ${gap} minuta ${longer?'više':'manje'}, a Jakovu ${gap} minuta ${longer?'manje':'više'} nego Miji.`;
          add(number('Filipovo vrijeme u minutama nakon prvog sata',finish+(longer?gap:-gap)),select('Tko je bio najbrži?',longer?'Jakov':'Filip',shuffle(['Filip','Mia','Jakov'])));
          break;
        }
        default: {
          q.kind='paint';
          q.art=int(0,artNames.length-1);
          q.title='Oboji sliku · '+artNames[q.art];
          q.story='Odaberi boju pa dodirni polje s računom koji daje taj broj.';
          q.palette=shuffle([10,20,30,40,50,60,70,80,90]).slice(0,4);
          const keys=shuffle([0,1,2,3,0,2]);
          const used=new Set();
          keys.forEach((key,i)=>{
            const target=q.palette[key];
            let diff=int(1,hard?Math.min(25,target-1,100-target):9);
            const plus=i%2===0;
            let label;
            do {
              label=plus?`${target-diff} + ${diff}`:`${target+diff} − ${diff}`;
              diff=diff%9+1;
            } while(used.has(label));
            used.add(label);
            add(select(label,colors[key],colors));
          });
        }
      }
    }

    return q;
  }
  const variants = [12,8,6,12,12,6,8,6,9,20,28,8];
  function signature(q) {
    return JSON.stringify([q.title,q.story,q.fields.map(f=>f.label),q.sequence,q.compare,q.path,q.table,q.grid,q.palette]);
  }
  function generate(mode,level,topic,seed,repeats=[],avoid=[]) {
    const {int,shuffle}=dice(seed);
    let list;
    if(mode==='exam') list=testPlan;
    else if(mode==='mix') list=shuffle([...range(12),9,10,10]);
    else if(mode==='area') list=Array(10).fill(topic);
    else list=repeats.map(x=>x.topic);
    const decks=variants.map((n,t)=>{
      if(t===10) {
        const families=[[0,1,2,3,4,5,6,7],[8,9,10,11,12,13,14,15],[16,17,18,19,23,24],[20,21,22],[25,26,27]].map(a=>shuffle(a));
        const first=shuffle(families.map(group=>group.pop()));
        return [...first,...shuffle(families.flat())];
      }
      return shuffle(range(n));
    });
    const used=new Set(avoid), inRound=new Set();
    return list.map((t,i)=>{
      const fixed=mode==='retry'?repeats[i]:null;
      const taskLevel=fixed?fixed.level:level;
      if(!decks[t].length) decks[t]=shuffle(range(variants[t]));
      let variant=fixed?fixed.variant:decks[t].shift();
      let q;
      for(let attempt=0;attempt<200;attempt++){
        if(attempt===100 && !fixed) variant=(variant+1)%variants[t];
        if(attempt===150) {
          // A small family can exhaust all its combinations. Keep the current round unique.
          for(const old of avoid.slice(0,-10)) if(!inRound.has(old)) used.delete(old);
        }
        q=make(t,taskLevel,variant,int(1,0x7fffffff));
        const key=signature(q);
        if(!used.has(key)) {
          used.add(key);
          inRound.add(key);
          return q;
        }
      }
      throw Error('Nedovoljno različitih primjera za područje '+t);
    });
  }
  const compact = q => ({topic:q.topic,level:q.level,variant:q.variant,seed:q.seed});
  function restore(ref) {
    if(!ref || !Number.isInteger(ref.topic) || !topics[ref.topic] || !Number.isInteger(ref.level) ||
        !levels[ref.level] || !Number.isInteger(ref.variant) || ref.variant<0 || ref.variant>=variants[ref.topic] ||
        !Number.isInteger(ref.seed) || ref.seed<1 || ref.seed>0x7fffffff) throw Error('Neispravan zapis.');
    return make(ref.topic,ref.level,ref.variant,ref.seed);
  }
  function scoreField(field,value) {
    if(field.options) return field.value===value;
    if(typeof value!=='string' || !/^\d{1,3}$/.test(value.trim())) return false;
    return Number(value)===field.value;
  }
  function grade(q,attempt) {
    const fields=attempt.sequential&&q.sequential?q.sequential:q.fields;
    const correct=fields.map((field,i)=>scoreField(field,attempt.values[i]));
    if(q.grid) {
      const pair=attempt.values.map(Number).sort((a,b)=>a-b);
      return q.fields.map((f,i)=>attempt.values.every(Boolean) && pair[i]===f.value);
    }
    return correct.map((good,i)=>{
      const eq=fields[i].equation;
      if(!eq) return good;
      const [a,op,b]=eq;
      const [x,sign,y]=attempt.math[i]||[];
      const same=(Number(x)===a && Number(y)===b) || (op==='+' && Number(x)===b && Number(y)===a);
      return !!(good && x && y && sign===op && same);
    });
  }
  function blank(q) {
    return {values:q.fields.map(()=>''),math:q.fields.map(f=>f.equation?['','','']:null),errors:0,feedback:''};
  }
  const filled = entry => entry.values.every(x=>x.trim()!=='') && entry.math.every(row=>!row||row.every(x=>x.trim()!==''));
  return {topics,levels,modes,colors,artNames,variants,generate,compact,restore,grade,blank,filled,signature,make};
}
