const languageButton=document.getElementById('language');
const nav=document.getElementById('nav');
const menuButton=document.getElementById('menu');
let language='zh';
function setLanguage(next){
  language=next;
  document.documentElement.lang=next==='zh'?'zh-CN':'en';
  document.querySelectorAll('[data-en][data-zh]').forEach(el=>{el.textContent=el.dataset[next];});
  languageButton.textContent=next==='zh'?'English':'中文';
  document.title=next==='zh'?'侯梦迪 Mengdi Hou | 智能激光应用':'Mengdi Hou | Intelligent Laser Applications';
}
languageButton.addEventListener('click',()=>setLanguage(language==='zh'?'en':'zh'));
menuButton.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');
}));
setLanguage('zh');
