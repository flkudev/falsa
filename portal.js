const sections={ranking:'Ranking',zawody:'Zawody',wyniki:'Wyniki',kluby:'Kluby',kadra:'Kadra Polski'};
const fighterUrl=f=>'#zawodnik/'+f.league+'/'+f.id;
const person=f=>`<a class="person" href="${fighterUrl(f)}"><span style="--club:${CLUB[f.club].color}">${ini(f.name)}</span><div>${f.name}${f.nationalTeam?'<i title="Reprezentant Polski" aria-label="Reprezentant Polski"></i>':''}<small>${CLUB[f.club].name}</small></div></a>`;
function leagueSelect(lg){
 return `<select aria-label="Liga" id="league">${ORDER.map(id=>`<option value="${id}" ${lg===id?'selected':''}>Liga ${LEAGUES[id].name.toLowerCase()} · ${LEAGUES[id].cat}</option>`).join('')}</select>`;
}
function ranking(lg,team){
 const fighters=team?ALL.filter(f=>f.nationalTeam):ranked(lg);
 return `<div class="tools">${team?'<strong>Reprezentanci Polski</strong>':leagueSelect(lg)}<input type="search" placeholder="Szukaj zawodnika lub klubu" aria-label="Szukaj zawodnika lub klubu"></div>
 <table><thead><tr><th>${team?'Liga':'Poz.'}</th><th>Zawodnik / klub</th><th>Bilans</th><th class="wide">Forma</th><th>Zmiana</th></tr></thead>
 <tbody>${fighters.map(f=>{
 const delta=f.prev-f.rank;
 return `<tr data-search><td>${team?LEAGUES[f.league].short:f.rank}</td><td>${person(f)}</td><td>${rec(f)}</td>
 <td class="wide"><div class="form">${stats(f).form.map(b=>`<b class="${b.r}" title="${b.r==='W'?'Wygrana':'Porażka'} · ${b.opp}">${b.r}</b>`).join('')}</div></td>
 <td class="${!f.prev||!delta?'':delta>0?'up':'down'}">${!f.prev?'Nowy':delta>0?'↑ '+delta:delta<0?'↓ '+(-delta):'–'}</td></tr>`
 }).join('')}</tbody></table><p id="empty" hidden>Brak wyników. Zmień wpisaną frazę.</p>
 <p class="note">Bilans wygranych i porażek · Zmiana względem poprzedniego rankingu<span class="wide"> · Forma od najnowszej walki (W – wygrana, L – porażka)</span></p>`;
}
function clubs(lg){
 const list=CLUBS.map(c=>{
 const group=ALL.filter(f=>f.club===c.id);
 return {...c,count:group.length,w:group.reduce((sum,f)=>sum+f.wins,0),l:group.reduce((sum,f)=>sum+f.losses,0)};
 }).sort((a,b)=>b.w-a.w||a.l-b.l||a.name.localeCompare(b.name,'pl'));
 return `<div class="tools"><strong>${list.length} klubów</strong><input type="search" aria-label="Szukaj klubu lub miasta" placeholder="Szukaj klubu lub miasta"></div>
 <table><thead><tr><th>Poz.</th><th>Klub</th><th>Zawodnicy</th><th>Bilans</th></tr></thead><tbody>${list.map((c,i)=>`<tr data-search><td>${i+1}</td><td><a href="#klub/${lg}/${c.id}">${c.name}<small>${c.city}</small></a></td><td>${c.count}</td><td>${c.w}-${c.l}</td></tr>`).join('')}</tbody></table>
 <p id="empty" hidden>Brak pasujących klubów.</p><p class="note">Suma zwycięstw zawodników ze wszystkich lig. Przy remisie decyduje mniejsza liczba porażek, następnie nazwa klubu.</p>`;
}
const eventDate=e=>e.done?niceRange(e):niceRange(e)+' · '+countdownLabel(e.date);
const eventLink=e=>`<a class="event" href="#zawody/${e.league}/${e.id}/${e.done?'wyniki':'info'}"><div><small>${eventDate(e)} · ${e.city}</small>${e.title}</div>›</a>`;
function events(lg,past){
 const list=EVENTS[lg].filter(e=>!!e.done===past).sort(past?byDateDesc:byDate);
 return `<div class="tools">${leagueSelect(lg)}<a href="#${past?'zawody':'wyniki'}/${lg}">${past?'Nadchodzące':'Wyniki'} →</a></div>
 <div class="calendar">${list.map(e=>`<a href="#zawody/${lg}/${e.id}/${past?'wyniki':'info'}"><small>${e.type}</small><strong>${e.title}</strong><span>${eventDate(e)}</span><span>${e.city}${e.place?' · '+e.place:''}</span></a>`).join('')||'<p>Brak wydarzeń.</p>'}</div>`;
}
function participant(x){
 const s=side(x);
 return s.f?person(s.f):`<div>${s.name}<small>${s.club}</small></div>`;
}
function tournament(e,tab){
 const bouts=e.bouts, people=[...new Set(bouts.flatMap(b=>[b.a,b.b]))];
 const tabs={info:'Informacje',lista:'Listy startowe',plan:'Harmonogram',walki:'Karta walk',wyniki:'Wyniki'};
 if(e.path||e.id==='p-mp')tabs.drabinka='Drabinka';
 if(!Object.hasOwn(tabs,tab))tab='info';
 const result=b=>b.winner?`<small>Wygrywa ${side(b[b.winner]).name} · ${b.method} · R${b.round} ${b.time||''}</small>`:'';
 const card=b=>`<section><strong>${b.note||'Walka'}</strong><div class="pair">${participant(b.a)}<em>vs</em>${participant(b.b)}</div>${result(b)}</section>`;
 const pending=e.tbd||'Organizator nie opublikował jeszcze tych danych.';
 let content;
 if(tab==='info')content=`<dl class="facts">
 <div><dt>Data zawodów</dt><dd>${eventDate(e)}</dd></div>
 <div><dt>Miejsce</dt><dd>${[e.place,e.city].filter(Boolean).join(', ')}</dd></div>
 <div><dt>Formuła</dt><dd>${e.format||LEAGUES[e.league].cat}</dd></div>
 </dl><section><h2>Informacje o zawodach</h2><p>${e.desc}</p></section>`;
 if(tab==='lista')content=people.map(x=>`<section>${participant(x)}</section>`).join('');
 if(tab==='plan'&&bouts.length)content='<p>Program według dat. Godziny walk nie zostały podane.</p>'+bouts.slice().reverse().sort((a,b)=>pd(a.date||e.date)-pd(b.date||e.date)).map(b=>`<section><small>${nice(b.date||e.date)} · ${b.note||'Walka'}</small>${side(b.a).name} – ${side(b.b).name}</section>`).join('');
 if(tab==='walki')content=bouts.map(card).join('');
 if(tab==='wyniki')content=e.podium?e.podium.map(p=>`<section>${p.p}. miejsce · ${p.id?BY_ID[p.id].name:p.name} · ${p.id?CLUB[BY_ID[p.id].club].name:p.club}</section>`).join(''):bouts.filter(b=>b.winner).map(card).join('')||'<p>Wyniki pojawią się po zakończeniu zawodów.</p>';
 if(tab==='drabinka')content=(e.path?['p-q1','p-q2','p-me'].map(id=>EV_BY_ID[id]):[e]).map(stage=>eventLink(stage)+(stage.path?stage.bouts.filter(b=>stage.id==='p-q1'||b.main):stage.bouts.slice().reverse()).map(card).join('')+(stage.tbd?`<p>${stage.tbd}</p>`:'')).join('');
 return `<div class="tabs">${['info','lista','drabinka','plan','walki','wyniki'].filter(id=>tabs[id]).map(id=>`<a ${id===tab?'aria-current="page"':''} href="#zawody/${e.league}/${e.id}/${id}">${tabs[id]}</a>`).join('')}</div>${content||`<p>${pending}</p>`}`;
}

function fighterProfile(f){
 const club=CLUB[f.club];
 const next=nextBout(f);
 const fights=fightHistory(f);
 return `<dl class="facts">
 <div><dt>Ranking · Liga ${LEAGUES[f.league].name.toLowerCase()}</dt><dd><a href="#ranking/${f.league}">#${f.rank} · ${LEAGUES[f.league].cat}</a></dd></div>
 <div><dt>Bilans walk</dt><dd>${rec(f)} · wygrane–porażki</dd></div>
 <div><dt>Klub</dt><dd><a href="#klub/${f.league}/${club.id}">${club.name}</a> · ${club.city}</dd></div></dl>
 <section><h2>Sylwetka zawodnika</h2>${f.nationalTeam?'<p><strong>Reprezentant Polski</strong></p>':''}<p>${f.bio||autoBio(f)}</p>
 <p>${f.age} lat · ${kg(f.weight)} kg · ${f.height} cm wzrostu · zasięg ${f.reach} cm</p>
 <p>${f.sports.join(' · ')} · Pozycja: ${f.stance.toLowerCase()}</p></section>
 ${next?`<section><h2>Następna walka</h2>${participant(next.b.a===f.id?next.b.b:next.b.a)}${eventLink(next.e)}</section>`:''}
 <section><h2>Historia walk (${fights.length})</h2>${fights.length?fights.map(b=>`<p><strong>${b.r==='W'?'Wygrana':'Porażka'}</strong> · ${b.oppF?`<a href="${fighterUrl(b.oppF)}">${b.opp}</a>`:b.opp}
 <small>${nice(b.date)} · ${b.event} · ${b.method} · R${b.round}${b.time?' · '+b.time:''}</small></p>`).join(''):'<p>Debiut ligowy przed zawodnikiem.</p>'}</section>`;
}
function clubProfile(club){
 const members=ALL.filter(f=>f.club===club.id);
 return `<section><h2>${club.city} · ${club.region}</h2><p>${club.desc}</p><p>Trener: ${club.coach} · Rok założenia: ${club.founded}</p></section>
 <section><h2>Zawodnicy (${members.length})</h2>${members.map(f=>`<p><a href="${fighterUrl(f)}">${f.name}</a> · ${LEAGUES[f.league].short} · ${rec(f)}</p>`).join('')}</section>`;
}

function renderPortal(){
 const [section,league,id,tab]=location.hash.slice(1).split('/');
 const key=Object.hasOwn(sections,section)?section:'ranking';
 const lg=ORDER.includes(league)?league:'pro';
 const event=key==='zawody'&&EVENTS[lg].find(e=>e.id===id);
 const fighter=section==='zawodnik'&&FIGHTERS[lg].find(f=>f.id===id);
 const club=section==='klub'&&CLUBS.find(c=>c.id===id);
 const profile=fighter||club;
 const title=profile?profile.name:event?event.title:({ranking:'Ranking zawodników',kluby:'Ranking klubów',wyniki:'Wyniki zawodów',zawody:'Nadchodzące zawody',kadra:'Kadra Polski'})[key];
 document.title=title+' • JuniorMMA';
 $('nav').innerHTML=Object.entries(sections).map(([k,v])=>`<a href="#${k}/${lg}" ${k===(club?'kluby':key)?'aria-current="page"':''}>${v}</a>`).join('');
 const next=EVENTS[lg].filter(e=>!e.done).sort(byDate)[0];
 const last=EVENTS[lg].filter(e=>e.done).sort(byDateDesc).slice(0,3);
 const main=next?.bouts.find(b=>b.main)||next?.bouts[0];
 const body=fighter?fighterProfile(fighter):club?clubProfile(club):event?tournament(event,tab):key==='kluby'?clubs(lg):key==='ranking'||key==='kadra'?ranking(lg,key==='kadra'):events(lg,key==='wyniki');
 const showSidebar=!profile&&['ranking','kluby','kadra'].includes(key);
 $('#page').innerHTML=`<div class="page-heading"><h1>${title}</h1>
 <p>${event?`<a href="#${event.done?'wyniki':'zawody'}/${lg}">← ${niceRange(event)} · ${event.city}</a>`:`Sezon ${SEASON}`}</p></div>
 <div class="${showSidebar?'layout':'full-width'}"><div class="panel">${body}</div>
 ${showSidebar?`<aside>${next?`<div class="panel"><h2>Najbliższe zawody</h2><section><small>${eventDate(next)} · ${next.city}</small><h3>${next.title}</h3>
 ${main?`<div class="match">${participant(main.a)}<em>vs</em>${participant(main.b)}</div>`:''}
 <a class="more" href="#zawody/${lg}/${next.id}/walki">Karta walk →</a></section></div>`:''}
 <div class="panel"><h2>Ostatnie wyniki</h2>${last.map(eventLink).join('')}</div>
 <p class="note">Aktualizacja rankingu · ${RANK_UPDATED}</p></aside>`:''}</div>`;
 const select=$('#league');
 if(select)select.onchange=()=>location.hash=key+'/'+select.value;
 const search=$('input');
 if(search)search.oninput=()=>{
 const rows=document.querySelectorAll('[data-search]');
 const q=norm(search.value.trim());
 rows.forEach(row=>row.hidden=!norm(row.cells[1].textContent).includes(q));
 $('#empty').hidden=!!$('[data-search]:not([hidden])');
 };
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',renderPortal);
renderPortal();

