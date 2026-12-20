
const menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks'); if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));}
const searchBox=document.querySelector('.work-search input');
function filterProjects(){
 const category=document.querySelector('.filter.active')?.dataset.filter||'all';
 const query=(searchBox?.value||'').trim().toLowerCase();
 document.querySelectorAll('.project').forEach(p=>{const matchesCategory=category==='all'||p.dataset.category.split(' ').includes(category);const text=[p.dataset.title,p.dataset.description,p.dataset.category,p.textContent].join(' ').toLowerCase();p.classList.toggle('hidden',!matchesCategory||!text.includes(query));});
 const count=document.querySelectorAll('.project:not(.hidden)').length;const counter=document.querySelector('.work-count');const empty=document.querySelector('.work-empty');if(counter)counter.textContent=`Showing ${count} ${count===1?'project':'projects'}`;if(empty)empty.classList.toggle('hidden',count!==0);
}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false')});b.classList.add('active');b.setAttribute('aria-pressed','true');filterProjects()}));
if(searchBox)searchBox.addEventListener('input',()=>{filterProjects();document.querySelectorAll('.project:not(.hidden)').forEach(p=>p.classList.add('in-view'))});
const dialog=document.querySelector('#project-dialog');if(dialog){document.querySelectorAll('.project').forEach(b=>b.addEventListener('click',()=>{dialog.querySelector('img').src=b.querySelector('img').src;dialog.querySelector('img').alt=b.querySelector('img').alt;dialog.querySelector('h3').textContent=b.dataset.title;dialog.querySelector('p').textContent=b.dataset.description;dialog.querySelector('.subtle').textContent=b.dataset.source==='uploaded'?'Portfolio artwork supplied for display.':'Original fictional portfolio concept.';dialog.dataset.opener=String(Array.from(document.querySelectorAll('.project')).indexOf(b));dialog.showModal();dialog.querySelector('.modal-close').focus()}));dialog.querySelector('.modal-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});}
document.querySelectorAll('.form').forEach(form=>{form.addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(Array.from(new FormData(form),([key,value])=>[key,String(value).trim()]));const note=form.querySelector('.form-note');if(!data.name||data.message.length<10){note.textContent='Please enter your name and a brief of at least 10 non-padding characters.';return}try{const saved=JSON.parse(localStorage.getItem('designOrbitInquiries')||'[]');saved.push({...data,date:new Date().toISOString()});localStorage.setItem('designOrbitInquiries',JSON.stringify(saved));note.textContent='Your inquiry has been saved on this device. This demo does not send emails.';form.reset()}catch(err){note.textContent='The inquiry could not be saved. Please copy your details before leaving this page.'}})});

// Progressive enhancement: all content stays accessible without JavaScript.
(()=>{
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const progress=document.createElement('div');progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');document.body.prepend(progress);
 let frame=0;const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,scrollY/max)):0})`;frame=0};const request=()=>{if(!frame)frame=requestAnimationFrame(update)};addEventListener('scroll',request,{passive:true});addEventListener('resize',request);update();
 const ticker=document.querySelector('.ticker');if(ticker){const track=ticker.querySelector('.ticker-inner');const group=document.createElement('div');group.className='ticker-group';while(track.firstChild)group.append(track.firstChild);const copy=group.cloneNode(true);copy.setAttribute('aria-hidden','true');track.append(group,copy);ticker.classList.add('motion-marquee');const toggle=document.createElement('button');toggle.type='button';toggle.className='ticker-control';toggle.textContent='Ⅱ';toggle.setAttribute('aria-label','Pause moving text');toggle.setAttribute('aria-pressed','false');toggle.addEventListener('click',()=>{const paused=ticker.classList.toggle('motion-paused');toggle.textContent=paused?'▶':'Ⅱ';toggle.setAttribute('aria-pressed',String(paused));toggle.setAttribute('aria-label',paused?'Resume moving text':'Pause moving text')});ticker.append(toggle)}
 if('IntersectionObserver' in window&&!reduced.matches){const targets=document.querySelectorAll('.section-head,.intro-text,.service-card,.statement .wrap,.project,.step,.price,.about-grid > *, .contact-band,.page-title .wrap');const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}})},{threshold:.08});targets.forEach(el=>{if(el.getBoundingClientRect().top<innerHeight-20)return;el.classList.add('reveal-ready');if(el.matches('.service-card,.project,.step,.price'))el.style.setProperty('--reveal-delay',`${Array.from(el.parentElement.children).indexOf(el)%3*75}ms`);observer.observe(el)});reduced.addEventListener('change',e=>{if(e.matches){observer.disconnect();targets.forEach(el=>el.classList.add('in-view'))}})}
 document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{if(reduced.matches)return;document.querySelectorAll('.project:not(.hidden)').forEach((project,i)=>{project.classList.add('in-view');project.classList.remove('filter-enter');void project.offsetWidth;project.style.animationDelay=`${i%3*55}ms`;project.classList.add('filter-enter')})}));
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){document.querySelectorAll('.service-card,.price').forEach(card=>card.addEventListener('pointermove',e=>{const box=card.getBoundingClientRect();card.style.setProperty('--mx',`${e.clientX-box.left}px`);card.style.setProperty('--my',`${e.clientY-box.top}px`)}))}
})();

// Close the mobile menu with Escape or an outside click.
if(menu && nav){
  const closeMenu=(restoreFocus=false)=>{if(!nav.classList.contains('open'))return;nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';if(restoreFocus)menu.focus()};
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu(true)});
  document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu()});
  matchMedia('(min-width:701px)').addEventListener('change',e=>{if(e.matches)closeMenu()});
}

if(dialog)dialog.addEventListener('close',()=>{const opener=document.querySelectorAll('.project')[Number(dialog.dataset.opener)];if(opener&&!opener.classList.contains('hidden'))opener.focus({preventScroll:true})});

// Browse the currently visible projects without closing the preview.
if(dialog){
 let currentProject=null;
 const cards=()=>Array.from(document.querySelectorAll('.project:not(.hidden)'));
 const updateNav=()=>{const list=cards(),i=list.indexOf(currentProject);dialog.querySelector('[data-project-direction="-1"]').disabled=i<=0;dialog.querySelector('[data-project-direction="1"]').disabled=i<0||i>=list.length-1};
 document.querySelectorAll('.project').forEach(card=>card.addEventListener('click',()=>{currentProject=card;updateNav()}));
 const move=direction=>{const list=cards(),next=list[list.indexOf(currentProject)+direction];if(!next)return;currentProject=next;dialog.querySelector('img').src=next.querySelector('img').src;dialog.querySelector('img').alt=next.querySelector('img').alt;dialog.querySelector('h3').textContent=next.dataset.title;dialog.querySelector('.modal-content > p').textContent=next.dataset.description;updateNav()};
 dialog.querySelectorAll('[data-project-direction]').forEach(b=>b.addEventListener('click',()=>move(Number(b.dataset.projectDirection))));
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)});
}

// Show a return-to-top button only after scrolling.
const backTop=document.createElement('button');backTop.type='button';backTop.className='back-top hidden';backTop.textContent='↑';backTop.setAttribute('aria-label','Back to top');document.body.append(backTop);
const toggleTop=()=>backTop.classList.toggle('hidden',scrollY<500);addEventListener('scroll',toggleTop,{passive:true});toggleTop();backTop.addEventListener('click',()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});document.querySelector('.nav .logo')?.focus({preventScroll:true})});

// Carry a selected pricing service to the contact form.
const requestedService=new URLSearchParams(location.search).get('service');
if(requestedService){document.querySelectorAll('.form select[name="service"]').forEach(select=>{if(Array.from(select.options).some(option=>option.value===requestedService))select.value=requestedService})}

// Show the current brief length and reset the counter after submission.
document.querySelectorAll('.form textarea[name="message"]').forEach(field=>{const count=field.parentElement.querySelector('.message-count');if(!count)return;const update=()=>count.textContent=`${field.value.length} / ${field.maxLength} characters`;field.addEventListener('input',update);field.form.addEventListener('reset',()=>requestAnimationFrame(update));update()});
