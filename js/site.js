const $=s=>document.querySelector(s), root=document.documentElement;
const standalone=location.protocol==='file:';
const pathTactical=/\/tactical\/(index.html)?$/.test(location.pathname);
const pathStudio=/\/studio\/(index.html)?$/.test(location.pathname);
const asset=pathTactical||pathStudio?'../':'';
const fieldDefault=!pathStudio && tacticalEnabled;
let tac, data, page, preference;
try{preference=localStorage.getItem(fieldDefault?'m33-field-theme':'m33-theme')}catch{}
const icon=d=>'<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="'+d+'"/></svg>';
const arrow=icon('M5 19 19 5M5 5H19V19'), doc=icon('M5 2H15L20 7V22H5ZM14 2V8H20M8 12H17M8 16H15');
function theme(){
 const dark=preference?preference==='dark':tac;
 root.classList.toggle('dark',dark);
 $('#theme').setAttribute('aria-pressed',dark);
 $('#theme').innerHTML=icon(dark?'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2':'M21 14A9.5 9.5 0 0 1 10 3 9 9 0 1 0 21 14Z');
}
$('#theme').onclick=()=>{preference=root.classList.contains('dark')?'light':'dark';theme();try{localStorage.setItem(fieldDefault?'m33-field-theme':'m33-theme',preference)}catch{}};
function menu(show){$('#nav').classList.toggle('open',show);$('#menu').setAttribute('aria-expanded',show);$('#menu').textContent=show?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const photo='<img class="portrait" loading="lazy" decoding="async" src="'+asset+'assets/images/Mario_profile1.webp" alt="Mario Ruiz">';
function mail(){return `<a href="mailto:${data.email}">${data.email}</a>`}
// Original concept sketches for the portfolio, in the same order as studio.work.
function study(i){
 const sketch=[
  '<path d="M173 46L176 24Q200 16 224 24L227 46L263 60L297 172L269 180L246 103L249 198H151L154 103L131 180L103 172L137 60Z M173 46L154 103M227 46L246 103M176 24L200 39L224 24M151 188H249M106 161L134 169M266 169L294 161"/><path stroke-dasharray="3 3" d="M159 112V184M241 112V184M179 51L155 116M221 51L245 116"/><path stroke="var(--accent)" d="M200 39V198M165 123L178 159M235 123L222 159M216 76V108"/>',
  '<rect x="127" y="45" width="146" height="143" rx="19"/><path d="M127 67L109 55V162Q109 177 137 186M109 55Q109 32 129 32H229L262 48M150 32V19H218V32M161 32V26H207V32M127 96H273M127 150H273M127 165H273M164 150V165M200 150V165M236 150V165"/><rect x="140" y="105" width="120" height="35" rx="5" stroke-dasharray="3 3"/><path stroke="var(--accent)" d="M110 66L127 77H273M244 77L239 95H249Z"/>',
  '<path d="M139 20V64M262 20V64M69 92L139 64H331L261 92Z M69 92V148L261 148L331 120V64M261 92V148"/>'+Array.from({length:8},(_,j)=>'<path transform="translate('+j*24+' 0)" d="M69 148L81 92L93 148M81 92L151 64"/>').join('')+'<path stroke="var(--accent)" stroke-width="4" d="M86 158H258L318 134"/>'
 ];
 return '<svg aria-hidden="true" viewBox="0 0 400 220" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="none">'+sketch[i]+'</svg>'
}
function works(){return `<section id="portfolio"><div class="heading"><h2>Selected work<span>.</span></h2></div><div class="grid">${data.work.map(([name,cat],i)=>`<button class="project" data-id="${i}" aria-haspopup="dialog"><div class="art">${study(i)}</div><small>${cat}</small><strong>${name}</strong></button>`).join('')}</div></section>`}
function capabilities(){
 return `<section id="portfolio"><small class="label">Contractor services</small><h2>Capabilities<span>.</span></h2>
 <div class="cap-list">${data.services.map(([title,body,outputs],i)=>`<details ${i===0?'open':''}><summary><small>0${i+1}</small>${title}</summary><div><p>${body}</p><b>Typical deliverables</b><p>${outputs}</p><a href="mailto:${data.email}?subject=${encodeURIComponent('M33 Tactical — '+title)}">Discuss this service ↗</a></div></details>`).join('')}</div></section>
 <section id="services"><small class="label">Working with M33</small><h2>Project process<span>.</span></h2>
 <div class="row"><small>01</small><h3>Define the scope</h3><p>Share a non-sensitive overview. We agree on deliverables, milestones and how to handle confidential information.</p></div>
 <div class="row"><small>02</small><h3>Review the work</h3><p>We check samples against drawings and agreed acceptance criteria. We record deviations, review corrective actions and flag cost or schedule changes.</p></div>
 <div class="row"><small>03</small><h3>Hand over the files</h3><p>Receive the agreed files, revision history and a list of open items for your engineering or production team.</p></div></section>
 <section class="assurance"><small class="label">Working arrangements</small><h2>Confidential projects<span>.</span></h2>
 <div class="assurance-grid">
 <div><h3>Client confidentiality</h3><p>We treat all client work as confidential. We do not publish defence project samples, drawings or client details. We can discuss relevant methods and deliverables without disclosing another client’s work.</p></div>
 <div><h3>On-site or remote</h3><p>We work on-site or remotely through a client-approved secure VPN. We agree on access and file handling before work begins. Project files stay on approved local systems, with no cloud storage or transfers to public AI tools.</p></div>
 <div><h3>Specifications & sourcing</h3><p>We follow the MIL-SPEC and other standards specified in each contract. We’re familiar with Canadian Department of National Defence (DND) requirements and U.S. Berry Amendment sourcing rules. We can support contractors on NATO programmes, subject to contract and access requirements.</p></div>
 <div><h3>Quality & accountability</h3><p>We use AI to automate routine tasks with non-confidential data. A designer reviews the output and retains responsibility for every drawing, material decision and revision we deliver.</p></div>
 </div></section>`
}
function home(){return `<div class="hero" id="home"><div class="visual"></div><div class="copy"><small class="label">${data.label}</small><h1>${data.title}<span>.</span></h1><p>${data.intro}</p><div class="actions"><a class="primary" href="#portfolio">${tac?'Explore capabilities':'View portfolio'} ${arrow}</a><a class="secondary" href="#resume">${doc} Résumé</a></div></div><div class="bottom"><a href="#portfolio">${icon('M12 2V21M5 14L12 21 19 14')} Scroll to explore</a><small>${data.material}</small></div></div>${tac?capabilities():`${works()}
<section id="services"><small class="label">Capabilities</small><h2>Services<span>.</span></h2>${data.services.map(([a,b],i)=>`<div class="row"><small>0${i+1}</small><h3>${a}</h3><p>${b}</p></div>`).join('')}<p><b>Toolkit</b> &nbsp; ${data.tools}</p></section>
` }<section id="about">${photo}<div><small class="label">About Mario</small><h2>Mario Ruiz<span>.</span></h2><b>Industrial Designer &amp; Technical Product Developer</b><p>${data.bio}</p><a class="primary" href="#resume">View résumé ${arrow}</a></div></section>
<section id="contact"><small class="label">Contact · Ontario, Canada</small><h2>Let's talk<span>.</span></h2>${tac?'<p>Start with a general description of your project. Please keep confidential and controlled information out of email.</p>':'<p>For defence consultancy, field apparel and sewn equipment, <a class="division-link" href="../">visit M33 Tactical</a>.</p>'}${mail()}</section>`}
function resume(){
 const roles=experience.map(([date,title,company,general,special])=>`<article class="position"><small>${date}</small><h3>${title}</h3><b>${company}</b><p>${tac&&special?special:general}</p></article>`).join('');
 const schools=education.map(entry=>{const [program,school,years]=entry.split(' · ');return `<div class="school"><small>${years}</small><b>${program}</b><p>${school}</p></div>`}).join('');
 return `<section class="cv" id="resume">
 <div class="cv-bar"><small class="label">M33 ${data.name} / Résumé</small><a class="primary" href="${asset}assets/Mario-Ruiz-Technical-Textiles.pdf" download>Download résumé (PDF) ${doc}</a><button id="print">Print</button></div>
 <div class="profile">${photo}<div><h1>Mario Ruiz<span>.</span></h1>
 <h3>Technical Product Developer | Industrial Designer</h3>
 <p>${data.summary}</p>
 <div class="contacts"><a href="mailto:mario@m33ds.com">mario@m33ds.com</a><a href="tel:+14378783936">437 878 3936</a><a href="https://www.linkedin.com/in/marioruiz3d/">LinkedIn</a></div></div></div>
 <div class="cv-columns"><div><h2>Experience<span>.</span></h2>${roles}</div>
 <aside><h2>Expertise<span>.</span></h2><p>${tac?'Defence textiles, supplier coordination, sample testing and production documentation.':'Product design, material selection, digital prototyping and design for manufacture.'}</p>
 <h3>Toolkit</h3><ul class="tools">${data.tools.split(' · ').map(t=>'<li>'+t+'</li>').join('')}</ul>
 ${tac?'<h3>Standards familiarity</h3><p>Canadian DND specifications, MIL-SPEC and U.S. Berry Amendment sourcing requirements.</p>':''}
 <h2>Education<span>.</span></h2>${schools}
 <h3>Languages</h3><p>English · Spanish · Portuguese · French · Italian</p></aside></div>
 <div class="development"><h2>Professional development<span>.</span></h2><article><small class="label">${development.status}</small>
 <h3>${development.title}</h3><p>${tac?development.tactical:development.studio}</p>
 <dl>${development.courses.map(([course,focus])=>`<dt>${course}</dt><dd>${focus}</dd>`).join('')}<dt>Planned specialisation</dt><dd>${development.planned}</dd></dl></article></div>
 <a class="return" href="#home">Back to M33 ${data.name}</a></section>`
}
function render(){
 const parts=location.hash.slice(1).split('/');
 tac=tacticalEnabled&&(parts[0]==='tactical'||(fieldDefault&&parts[0]!=='studio'));
 page=parts.at(-1)||'home';data=tac?tactical:studio;
 root.classList.toggle('tactical',tac);theme();menu(false);
 $('#mode').setAttribute('aria-label',tac?'Switch to Design Studio':'Switch to Tactical');
 $('#mode').hidden=!tacticalEnabled;$('#mode').setAttribute('aria-pressed',tac);
 $('nav a[href="#portfolio"]').textContent=tac?'Capabilities':'Portfolio';
 $('nav a[href="#services"]').textContent=tac?'Process':'Services';
 $('#division').textContent=data.name;document.title='M33 '+data.name+' — '+(page==='resume'?'Mario Ruiz | Résumé':tac?'Defence soft goods & apparel':'Industrial design & development');
 document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.dataset.page===page?'page':'false'));
 $('#main').innerHTML=page==='resume'?resume():home();
 if($('#print'))$('#print').onclick=()=>window.print();
 document.querySelectorAll('.project').forEach(btn=>btn.onclick=()=>{const [name,category,brief,process]=data.work[btn.dataset.id];$('#detail').innerHTML=`<small class="label">${category}</small><h2 id="project-title">${name}</h2><p>${brief}</p><p>${process}</p>`;$('dialog').setAttribute('aria-labelledby','project-title');$('dialog').showModal()});
 const dest=document.getElementById(page);
 if(dest && page!=='home' && page!=='resume')dest.scrollIntoView();else window.scrollTo(0,0)
}
$('#close').onclick=()=>$('dialog').close();
document.querySelectorAll('nav a').forEach(a=>a.dataset.page=a.hash.slice(1));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const id=a.hash.slice(1);if(id==='main')return $('#main').focus();menu(false);
 const hash='#'+(standalone||tac!==fieldDefault?(tac?'tactical/':'studio/'):'')+id;
 if((id==='resume')!==(page==='resume')){history.pushState({},'',hash);render();$('#main').focus({preventScroll:true})}
 else{history.pushState({},'',hash);page=id;document.querySelectorAll('nav a').forEach(el=>el.setAttribute('aria-current',el.dataset.page===page?'page':'false'));const dest=document.getElementById(id);if(id==='home')window.scrollTo(0,0);else if(dest)dest.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});else window.scrollTo(0,0)}
});
$('#mode').onclick=()=>{if(standalone){location.hash=(tac?'studio/':'tactical/')+page}else location.href=asset+(tac?'studio/':'')+'#'+page};
window.onpopstate=render;render();
