(function(){var d=document,h=d.documentElement;h.classList.add('js');
var hd=d.querySelector('header'),nv=d.querySelector('nav'),mb=d.querySelector('.mb');
addEventListener('scroll',function(){hd.classList.toggle('s',scrollY>40)},{passive:true});
mb.addEventListener('click',function(){var o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);if(e.target.dataset.n)cnt(e.target)}})},{threshold:.12});
d.querySelectorAll('.rv,[data-n]').forEach(function(el,i){io.observe(el)});
function cnt(el){var n=+el.dataset.n,s=el.dataset.s||'',t=0,f=function(){t+=n/50;if(t>=n){el.textContent=n+s}else{el.textContent=Math.floor(t)+s;requestAnimationFrame(f)}};f()}
d.querySelectorAll('a[href]').forEach(function(a){var u=a.getAttribute('href');if(/^(https?:|tel:|mailto:|#)/.test(u)||a.target)return;a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();d.body.classList.add('out');setTimeout(function(){location.href=u},180)})});
addEventListener('pageshow',function(){d.body.classList.remove('out')});
var f=d.getElementById('qf');if(f)f.addEventListener('submit',function(e){e.preventDefault();var v=function(k){return f.elements[k].value.trim()};
var m='Hello S N Enterprises,%0AName: '+encodeURIComponent(v('name'))+'%0APhone: '+encodeURIComponent(v('phone'))+'%0AProduct: '+encodeURIComponent(v('product'))+'%0AMessage: '+encodeURIComponent(v('msg'));
open('https://wa.me/919820123456?text='+m,'_blank','noopener')});
})();
