(function(){
var lang=localStorage.getItem('nf_lang')||'ar';
function t(k){return (I18N[k]||{})[lang]||k}
function apply(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-t]').forEach(function(e){e.textContent=t(e.dataset.t)});
 var b=document.getElementById('lang');if(b)b.textContent=lang==='ar'?'EN':'عربي';
 var c=window.NF;
 document.querySelectorAll('[data-price]').forEach(function(e){var p=c.prices[e.dataset.price];e.textContent=p||t('price_ph');e.className='price'+(p?'':' ph')});
 var wa=document.getElementById('c-wa');if(wa){wa.innerHTML=c.whatsapp?'<a href="https://wa.me/'+c.whatsapp+'">'+t('wa')+': +'+c.whatsapp+'</a>':t('wa')+': <span class="ph">'+t('ph_wa')+'</span>'}
 var em=document.getElementById('c-mail');if(em){em.innerHTML=c.email?'<a href="mailto:'+c.email+'">'+t('mail')+': '+c.email+'</a>':t('mail')+': <span class="ph">'+t('ph_mail')+'</span>'}
 var ig=document.getElementById('c-ig');if(ig){ig.innerHTML='<a href="'+c.instagram+'" target="_blank" rel="noopener">'+t('ig')+': @next_phase_agency_</a>'}
 document.querySelectorAll('[data-ph]').forEach(function(e){e.placeholder=t(e.dataset.ph)});
}
document.addEventListener('DOMContentLoaded',function(){
 apply();
 document.getElementById('lang').onclick=function(){lang=lang==='ar'?'en':'ar';localStorage.setItem('nf_lang',lang);apply()};
 document.getElementById('burger').onclick=function(){document.getElementById('nav').classList.toggle('open')};
 var f=document.getElementById('cform');
 if(f)f.addEventListener('submit',function(ev){ev.preventDefault();
  var d=new URLSearchParams(new FormData(f)).toString();
  fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:d}).then(function(r){
   if(!r.ok)throw 0;f.reset();var o=document.getElementById('ok');o.textContent=t('f_ok');o.style.display='block'
  }).catch(function(){var o=document.getElementById('ok');o.textContent=t('f_err');o.style.display='block'})});
});
})();
