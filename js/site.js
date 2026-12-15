const $=s=>document.querySelector(s), root=document.documentElement;
const standalone=location.protocol==='file:';
const pathTactical=/\/tactical\/(index.html)?$/.test(location.pathname);
const asset=pathTactical?'../':'';
let tac, data, page, preference;
try{preference=localStorage.getItem(pathTactical?'m33-field-theme':'m33-theme')}catch{}
const icon=d=>'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="'+d+'"/></svg>';
const arrow=icon('M5 19 19 5M5 5H19V19'), doc=icon('M5 2H15L20 7V22H5ZM14 2V8H20M8 12H17M8 16H15');
function theme(){
 const dark=preference?preference==='dark':tac;
 root.classList.toggle('dark',dark);
 $('#theme').setAttribute('aria-pressed',dark);
 $('#theme').innerHTML=icon(dark?'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2':'M21 14A9.5 9.5 0 0 1 10 3 9 9 0 1 0 21 14Z');
}
$('#theme').onclick=()=>{preference=root.classList.contains('dark')?'light':'dark';theme();try{localStorage.setItem(pathTactical?'m33-field-theme':'m33-theme',preference)}catch{}};
function menu(show){$('#nav').classList.toggle('open',show);$('#menu').setAttribute('aria-expanded',show);$('#menu').textContent=show?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const photo='<img class="portrait" src="'+asset+'assets/images/Mario_profile1.webp" alt="Mario Ruiz">';
const mail='<a href="mailto:mario@m33ds.com">mario@m33ds.com ↗</a>';
function study(i){
 let paths='';
 for(let n=0;n<19;n++){
 const d=[`M-20 ${140+n*5} Q120 ${-60+n*8} 210 120 T435 ${75+n*4}`,`M${60+n*6} 165l85 -116 138 22 -80 114Z`,`M90 110a110 ${14+n*3} ${n*6} 1 0 220 0a110 ${14+n*3} ${n*6} 1 0 -220 0`][i%3];
 paths+='<path stroke="'+(n===9?'#ff601d':'currentColor')+'" d="'+d+'"/>';
 }
 return '<svg aria-hidden="true" viewBox="0 0 400 220" fill="none">'+paths+'</svg>'
}
function works(){return `<section id="portfolio"><div class="heading"><h2>Selected work<span>.</span></h2><small>Projects in progress</small></div><div class="grid">${data.work.map(([name,cat],i)=>`<button class="project" data-id="${i}"><div class="art">${study(i)}<small>0${i+1} / Placeholder</small></div><small>${cat}</small><strong>${name} ${arrow}</strong></button>`).join('')}</div></section>`}
function capabilities(){
 return `<section id="portfolio"><small class="label">Contractor services</small><h2>Capabilities<span>.</span></h2>
 <div class="cap-list">${data.services.map(([title,body,outputs],i)=>`<details ${i===0?'open':''}><summary><small>0${i+1}</small>${title}</summary><div><p>${body}</p><b>Typical deliverables</b><p>${outputs}</p><a href="mailto:mario@m33ds.com?subject=${encodeURIComponent('M33 Tactical — '+title)}">Discuss this service ↗</a></div></details>`).join('')}</div></section>
 <section id="services"><small class="label">Working with M33</small><h2>Project process<span>.</span></h2>
 <div class="row"><small>01</small><h3>Define the scope</h3><p>Share a non-sensitive overview. We agree on deliverables, milestones and how to handle confidential information.</p></div>
 <div class="row"><small>02</small><h3>Review the work</h3><p>Review materials, drawings or samples with your team at agreed checkpoints. Record decisions and flag cost or schedule changes.</p></div>
 <div class="row"><small>03</small><h3>Hand over the files</h3><p>Receive the agreed files, revision history and a list of open items for your engineering or production team.</p></div></section>`
}
function home(){return `<div class="hero"><div class="visual"></div><div class="copy"><small class="label">${data.label}</small><h1>${data.title}<span>.</span></h1><p>${data.intro}</p><div class="actions"><a class="primary" href="#portfolio">${tac?'Explore capabilities':'View portfolio'} ${arrow}</a><a class="secondary" href="#resume">${doc} Résumé</a></div></div><div class="bottom"><a href="#portfolio">${icon('M12 2V21M5 14L12 21 19 14')} Scroll to explore</a><small>${data.material}</small></div></div>${tac?capabilities():`${works()}
<section id="services"><small class="label">Capabilities</small><h2>Services<span>.</span></h2>${data.services.map(([a,b],i)=>`<div class="row"><small>0${i+1}</small><h3>${a}</h3><p>${b}</p></div>`).join('')}<p><b>Toolkit</b> &nbsp; ${data.tools}</p></section>
` }<section id="about">${photo}<div><small class="label">About the founder</small><h2>Mario Ruiz<span>.</span></h2><b>Founder & Lead Industrial Designer</b><p>${data.bio}</p><a class="primary" href="#resume">View résumé ${arrow}</a></div></section>
<section id="contact"><small class="label">Contact · Ontario, Canada</small><h2>Let's talk<span>.</span></h2>${tac?'<p>Start with a general description of your project. Please keep confidential and controlled information out of email. Client work covered by NDAs stays private.</p>':''}${mail}</section>`}
function resume(){return `<section class="cv"><button class="primary" id="print">Print / Save PDF ${doc}</button>${photo}<small class="label">${data.name} / Résumé</small><h1>Mario Ruiz<span>.</span></h1><h3>Founder & Lead Industrial Designer · M33 Design Studio</h3><p>${data.summary}</p>${mail} · <a href="tel:+14378783936">437 878 3936</a> · <a href="https://www.linkedin.com/in/marioruiz3d/">LinkedIn ↗</a>
<h2>Experience</h2>${experience.map(([date,title,company,general,special])=>`<article><small>${date}</small><h3>${title}</h3><b>${company}</b><p>${tac&&special?special:general}</p></article>`).join('')}
<div class="development">
  <h2>Professional Development</h2>
  <article>
    <small class="label">${development.status}</small>
    <h3>${development.title}</h3>
    <p>${development.study}</p>
    <dl>${development.courses.map(([course,focus])=>`<dt>${course}</dt><dd>${focus}</dd>`).join('')}</dl>
    <p><b>Next steps</b> · ${development.next}</p>
    <p><b>Project goal</b> · ${tac ? development.tactical : development.studio}</p>
  </article>
</div>
<h2>Education</h2>${education.map(e=>'<p>'+e+'</p>').join('')}<h2>Toolkit</h2><p>${data.tools}</p><h3>Languages</h3><p>English · Spanish · Portuguese · French · Italian</p><a href="#home">← Back to studio</a></section>`}
function render(){
 const parts=location.hash.slice(1).split('/');
 tac=tacticalEnabled&&(parts[0]==='tactical'||(pathTactical&&parts[0]!=='studio'));
 page=parts.at(-1)||'home';data=tac?tactical:studio;
 root.classList.toggle('tactical',tac);theme();menu(false);
 $('#mode').hidden=!tacticalEnabled;$('#mode').setAttribute('aria-pressed',tac);
 $('nav a[href="#portfolio"]').textContent=tac?'Capabilities':'Portfolio';
 $('nav a[href="#services"]').textContent=tac?'Process':'Services';
 $('#division').textContent=data.name;document.title='M33 '+data.name+' — '+(page==='resume'?'Mario Ruiz | Résumé':tac?'Defence soft goods & apparel':'Industrial design & development');
 document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.dataset.page===page?'page':'false'));
 $('#main').innerHTML=page==='resume'?resume():home();
 if($('#print'))$('#print').onclick=()=>window.print();
 document.querySelectorAll('.project').forEach(btn=>btn.onclick=()=>{const [name,category,brief]=data.work[btn.dataset.id];$('#detail').innerHTML=`<small class="label">${category}</small><h2>${name}</h2><b>Case study placeholder</b><p>${brief}</p>`;$('dialog').showModal()});
 const dest=document.getElementById(page);
 if(dest && page!=='home')dest.scrollIntoView();else window.scrollTo(0,0)
}
$('#close').onclick=()=>$('dialog').close();
document.querySelectorAll('nav a').forEach(a=>a.dataset.page=a.hash.slice(1));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const id=a.hash.slice(1);if(id==='main')return $('#main').focus();menu(false);
 const hash='#'+(standalone?(tac?'tactical/':'studio/'):'')+id;
 if((id==='resume')!==(page==='resume')){history.pushState({},'',hash);render();$('#main').focus({preventScroll:true})}
 else{history.pushState({},'',hash);page=id;document.querySelectorAll('nav a').forEach(el=>el.setAttribute('aria-current',el.dataset.page===page?'page':'false'));const dest=document.getElementById(id);if(dest)dest.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});else window.scrollTo(0,0)}
});
$('#mode').onclick=()=>{if(standalone){location.hash=(tac?'studio/':'tactical/')+page}else location.href=(tac?'../':'tactical/')+'#'+page};
window.onpopstate=render;render();
