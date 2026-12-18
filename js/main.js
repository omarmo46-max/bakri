document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded',function(){
var b=document.querySelector('.burger'),n=document.querySelector('nav.menu');
if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('in')})}
var f=document.getElementById('wa-form');
if(f){f.addEventListener('submit',function(ev){ev.preventDefault();var d=new FormData(f);
var t='السلام عليكم، أرغب في خدمة: '+d.get('service')+'\nالمدينة/الحي: '+d.get('area')+'\nالاسم: '+d.get('name')+'\nالتفاصيل: '+d.get('msg');
window.open('https://wa.me/966562960865?text='+encodeURIComponent(t),'_blank','noopener')})}
});
