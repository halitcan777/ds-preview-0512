(function(){
var d=document,h=d.querySelector('.header'),solidStart=h&&h.classList.contains('header--light');
// шапка: прячется вниз, появляется со светлым фоном вверх
var lastY=scrollY;function onScroll(){var y=scrollY;if(!h)return;var top=y<40;
 if(!solidStart)h.classList.toggle('is-solid',!top);
 if(y>lastY&&y>200&&!d.body.classList.contains('menu-open'))h.classList.add('is-hidden');else h.classList.remove('is-hidden');lastY=y}
addEventListener('scroll',onScroll,{passive:true});onScroll();
// сетка
var go=d.createElement('div');go.className='grid-overlay';go.innerHTML=new Array(13).join('<i></i>');d.body.appendChild(go);
if(/[?&]grid/.test(location.search))d.documentElement.classList.add('show-grid');
addEventListener('keydown',function(e){if(e.shiftKey&&(e.key==='G'||e.key==='П')&&!/INPUT|TEXTAREA/.test(e.target.tagName))d.documentElement.classList.toggle('show-grid')});
// меню
var bg=d.querySelector('.burger');if(bg)bg.addEventListener('click',function(){var o=d.body.classList.toggle('menu-open');bg.setAttribute('aria-expanded',o);d.querySelector('.mobile-menu').toggleAttribute('inert',!o);d.documentElement.style.overflow=o?'hidden':''});
// баннер
function ld(){d.body.classList.add('is-loaded')}if(d.readyState==='complete')setTimeout(ld,300);else addEventListener('load',function(){setTimeout(ld,300)});setTimeout(ld,3000);
// пословное проявление
d.querySelectorAll('[data-words]').forEach(function(el){var words=el.textContent.trim().split(/\s+/);el.innerHTML=words.map(function(w,i){return '<span class="w" style="transition-delay:'+(i*0.07).toFixed(3)+'s">'+w+'</span>'}).join(' ');el.classList.add('words')});
// появление
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;if(t.classList.contains('mosaic__line')){t.querySelectorAll('.card').forEach(function(c,i){c.style.transitionDelay=(i*0.12)+'s';c.classList.add('in')})}else t.classList.add('in');io.unobserve(t)}})},{rootMargin:'0px 0px -12% 0px'}):null;
d.querySelectorAll('.rv,.words').forEach(function(el){io?io.observe(el):(el.classList.add('in'),el.querySelectorAll('.card').forEach(function(c){c.classList.add('in')}))});
// мозаика: короткие карточки растут по высоте вместе с прокруткой
var lines=[].slice.call(d.querySelectorAll('.mosaic__line'));
function grow(){var vh=innerHeight,mob=innerWidth<=1100;if(mob){lines.forEach(function(l){l.querySelectorAll('.card[data-h0]').forEach(function(c){c.style.height=''})});return}lines.forEach(function(l){var top=l.getBoundingClientRect().top,start=vh+80,end=vh*.02,p=Math.max(0,Math.min(1,(start-top)/(start-end)));
 l.querySelectorAll('.card[data-h0]').forEach(function(c){var full=mob?(c.dataset.full||(c.style.height='',c.dataset.full=c.offsetHeight)):l.clientHeight;var h0=+c.dataset.h0/473*full;c.style.height=Math.round(h0+(full-h0)*p)+'px'})})}
if(lines.length){var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){grow();tk=false})}},{passive:true});addEventListener('resize',function(){lines.forEach(function(l){l.querySelectorAll('.card[data-h0]').forEach(function(c){delete c.dataset.full;c.style.height=''})});grow()});grow()}
// слайдер в карточке
d.querySelectorAll('.card--slider').forEach(function(card){var s=card.querySelectorAll('.slide'),dots=card.querySelector('.dots'),i=0;if(!s.length)return;
 dots.innerHTML=[].map.call(s,function(_,k){return '<button aria-label="Слайд '+(k+1)+'"></button>'}).join('');
 function go(n){i=(n+s.length)%s.length;s.forEach(function(x,k){x.classList.toggle('is-active',k===i)});dots.querySelectorAll('button').forEach(function(b,k){b.setAttribute('aria-current',k===i)})}
 dots.addEventListener('click',function(e){var b=e.target.closest('button');if(b)go([].indexOf.call(dots.children,b))});
 var nx=card.querySelector('[data-next]');if(nx)nx.addEventListener('click',function(){go(i+1)});go(0);
 var t=setInterval(function(){go(i+1)},5000);card.addEventListener('mouseenter',function(){clearInterval(t)})});
// врачи
var img='assets/img/doctors/',DOC=window.DOCTORS||[],LOCAL=/^(localhost|127\.0\.0\.1|)$/.test(location.hostname);
function card(x){return '<button class="doc" data-id="'+x.id+'" data-tags="'+x.tags.join(' ')+'"><span class="doc__ph"><img src="'+img+x.id+'-light.webp" alt="'+(x.unknown?'Врач клиники «Доктор Шейх»':x.name)+'" decoding="async" width="640" height="800">'+(x.alt!==x.id?'<img class="doc__alt" src="'+img+x.alt+'-light.webp" alt="" aria-hidden="true" decoding="async" width="640" height="800">':'')+'</span><span class="doc__body"><span class="doc__name">'+x.name+'</span>'+(x.unknown&&!LOCAL?'':'<span class="doc__spec">'+x.spec+'</span>')+(x.check&&LOCAL?'<span class="doc__chk">'+(x.unknown?'нужна подпись':'сверить имя')+'</span>':'')+'</span></button>'}
d.querySelectorAll('[data-docs]').forEach(function(box){var list=DOC.filter(function(x){return box.hasAttribute('data-known')?!x.unknown:true});var lim=+box.getAttribute('data-limit')||0;box.innerHTML=(lim?list.slice(0,lim):list).map(card).join('');
  box.addEventListener('click',function(e){var c=e.target.closest('.doc');if(c)openDoc(c.dataset.id)})});
var f=d.querySelector('[data-filters]');if(f)f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;f.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});d.querySelectorAll('[data-docs] .doc').forEach(function(c){c.hidden=b.dataset.f!=='all'&&(' '+c.dataset.tags+' ').indexOf(' '+b.dataset.f+' ')<0})});
d.querySelectorAll('[data-track]').forEach(function(w){var tr=w.querySelector('.team__track'),p=w.querySelector('[data-prev]'),n=w.querySelector('[data-nextt]');function st(){p.disabled=tr.scrollLeft<4;n.disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4}
 function step(){var c=tr.querySelector('.doc');return c?c.offsetWidth+16:300}
 p.addEventListener('click',function(){tr.scrollBy({left:-step(),behavior:'smooth'})});n.addEventListener('click',function(){tr.scrollBy({left:step(),behavior:'smooth'})});tr.addEventListener('scroll',st,{passive:true});setTimeout(st,300)});
var dlg=d.querySelector('dialog.dlg');
function openDoc(id){if(!dlg)return;var x=DOC.find(function(y){return y.id===id}),p='assets/img/people/',bg=dlg.querySelector('.people__bg'),nav=dlg.querySelector('.people__nav'),imgs=[],tabs=[],cur=-1;
 bg.innerHTML='';nav.innerHTML='';
 function go(k){if(k===cur)return;cur=k;imgs.forEach(function(im,j){im.classList.toggle('is-active',j===k)});tabs.forEach(function(b,j){b.setAttribute('aria-selected',j===k)})}
 var fl=x.full,n=fl?fl.length:(x.photos||0),pre=fl?'-f':'-';dlg.querySelector('.people').classList.toggle('is-full',!!fl);
 for(var k=1;k<=n;k++){(function(k){var im=new Image();im.alt=k===1?(x.unknown?'Врач клиники «Доктор Шейх»':x.name):'';if(fl)im.style.objectPosition=fl[k-1]+'% 0';else{im.width=1500;im.height=984}im.decoding='async';im.src=p+x.id+pre+k+'.webp';bg.appendChild(im);imgs.push(im);
  var b=d.createElement('button');b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-label','Фото '+k);b.innerHTML='<img src="'+p+x.id+pre+k+'-av.webp" alt="" width="72" height="72" decoding="async">';nav.appendChild(b);tabs.push(b);b.addEventListener('click',function(){go(k-1)})})(k)}
 nav.onkeydown=function(e){var s=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!s||!tabs.length)return;e.preventDefault();var n=(cur+s+tabs.length)%tabs.length;go(n);tabs[n].focus()};
 var dirs=x.tags.map(function(t){return {therapy:'терапия',surgery:'хирургия и имплантация',ortho:'ортодонтия',perio:'пародонтология'}[t]}).join(', ');
 dlg.querySelector('[data-n]').textContent=x.name;
 dlg.querySelector('[data-s]').textContent=x.unknown&&!LOCAL?'':x.spec;
 dlg.querySelector('[data-d]').textContent=dirs?'Направления: '+dirs:(LOCAL?'Направления уточняются':'');
 dlg.querySelector('[data-e]').textContent=x.exp?'Стаж '+x.exp:(LOCAL?'Стаж уточняется':'');
 dlg.showModal();requestAnimationFrame(function(){go(0)})}
if(dlg){dlg.querySelector('.dlg__x').addEventListener('click',function(){dlg.close()});var za=dlg.querySelector('.people__line a');if(za)za.addEventListener('click',function(){dlg.close()});dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()})}
// второе фото врачей подгружаем заранее
function preloadAlts(){d.querySelectorAll('.doc__alt').forEach(function(i){i.loading='eager'})}
if(d.readyState==='complete')setTimeout(preloadAlts,500);else addEventListener('load',function(){setTimeout(preloadAlts,500)});
// поле «что беспокоит» растёт по тексту
d.querySelectorAll('.field textarea').forEach(function(t){t.addEventListener('input',function(){t.style.height='54px';t.style.height=Math.max(54,t.scrollHeight)+'px'})});
// форма
d.querySelectorAll('form.form').forEach(function(fm){function chk(){fm.classList.toggle('is-valid',fm.checkValidity())}fm.addEventListener('input',chk);fm.addEventListener('change',chk);
 fm.addEventListener('submit',function(e){e.preventDefault();if(fm.checkValidity())fm.classList.add('sent')})});
// cookie
var ck=d.querySelector('.cookie');if(ck&&!localStorage.getItem('ds-cookie')){setTimeout(function(){ck.classList.add('show')},1200);ck.querySelector('button').addEventListener('click',function(){localStorage.setItem('ds-cookie','1');ck.classList.remove('show')})}
})();