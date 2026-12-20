
const menu=document.querySelector('.menu'), nav=document.querySelector('.navlinks'); if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false')});b.classList.add('active');b.setAttribute('aria-pressed','true');document.querySelectorAll('.project').forEach(p=>p.classList.toggle('hidden',b.dataset.filter!=='all'&&!p.dataset.category.split(' ').includes(b.dataset.filter)));}));
const dialog=document.querySelector('#project-dialog');if(dialog){document.querySelectorAll('.project').forEach(b=>b.addEventListener('click',()=>{dialog.querySelector('img').src=b.querySelector('img').src;dialog.querySelector('img').alt=b.querySelector('img').alt;dialog.querySelector('h3').textContent=b.dataset.title;dialog.querySelector('p').textContent=b.dataset.description;dialog.querySelector('.subtle').textContent=b.dataset.source==='uploaded'?'Portfolio artwork supplied for display.':'Original fictional portfolio concept.';dialog.showModal()}));dialog.querySelector('.modal-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});}
document.querySelectorAll('.form').forEach(form=>{form.addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form));const note=form.querySelector('.form-note');try{const saved=JSON.parse(localStorage.getItem('designOrbitInquiries')||'[]');saved.push({...data,date:new Date().toISOString()});localStorage.setItem('designOrbitInquiries',JSON.stringify(saved));note.textContent='Your inquiry has been saved on this device. This demo does not send emails.';form.reset()}catch(err){note.textContent='The inquiry could not be saved. Please copy your details before leaving this page.'}})});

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

/* Working project search */

(() => {
    const search = document.querySelector(".work-search input");
    const projects = document.querySelectorAll(".work-grid .project");
    const filters = document.querySelectorAll(".filter");
    const count = document.querySelector(".work-count");
    const empty = document.querySelector(".work-empty");

    if (!search) return;

    function searchProjects() {
        const query = search.value.toLowerCase().trim();
        const category =
            document.querySelector(".filter.active")?.dataset.filter || "all";

        let visible = 0;

        projects.forEach(project => {
            const text = (
                project.textContent + " " +
                project.dataset.description + " " +
                project.dataset.category
            ).toLowerCase();

            const matchesSearch = text.includes(query);
            const matchesCategory =
                category === "all" ||
                project.dataset.category.split(" ").includes(category);

            const show = matchesSearch && matchesCategory;

            project.classList.toggle("hidden", !show);

            if (show) {
                project.classList.add("in-view");
                visible++;
            }
        });

        if (count) {
            count.textContent = `Showing ${visible} projects`;
        }

        if (empty) {
            empty.classList.toggle("hidden", visible !== 0);
        }
    }

    search.addEventListener("input", searchProjects);

    filters.forEach(filter => {
        filter.addEventListener("click", searchProjects);
    });

    searchProjects();
})();

