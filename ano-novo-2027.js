/* Modo Ano Novo Fibranet 2027 — bloco sazonal independente.
 * Para remover, apague a referência a ano-novo-2027.js das páginas.
 * Áudio: arranjo instrumental do arquivo original de Ano-Novo.
 */
(function(){
'use strict';
if(document.getElementById('fn27-banner')||!document.body)return;
const source=document.currentScript&&document.currentScript.src;
const audioURL=new URL('ano-novo-2027.mp3',source||location.href).href;
document.body.insertAdjacentHTML('beforeend',"<!-- INICIO DO MODO ANO NOVO FIBRANET 2027 -->\n<style>\n#fn27-top,#fn27-banner,#fn27-banner *,#fn27-canvas{box-sizing:border-box}\n#fn27-top,#fn27-banner,#fn27-canvas{pointer-events:none!important;user-select:none}\n#fn27-top{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:14px;height:30px;background:#08172b;color:#ffdf91;border-bottom:1px solid #a9803d;font:700 10px/1.2 system-ui,sans-serif;letter-spacing:2px;text-align:center}\n#fn27-top:before,#fn27-top:after{content:'';width:clamp(25px,18vw,220px);height:9px;background:radial-gradient(circle,#ffe4a4 2px,transparent 3px) 0 0/19px 9px repeat-x;opacity:.8}\n#fn27-banner{position:relative;isolation:isolate;width:min(1180px,calc(100% - 32px));margin:24px auto 32px;overflow:hidden;border:1px solid #bd9452;border-radius:22px;background:radial-gradient(ellipse at 50% 110%,#243a55 0%,transparent 70%),linear-gradient(120deg,#08182c,#112640 50%,#0a192d);color:#fff;text-align:center;box-shadow:0 9px 24px #09182c20;font-family:system-ui,-apple-system,sans-serif;min-height:220px;display:grid;place-items:center;padding:24px 16px 28px;line-height:1.35}\n#fn27-banner .fn27-copy{position:relative;z-index:1;max-width:540px;width:100%}\n#fn27-banner .fn27-brand{color:#ffe2a2;letter-spacing:3px;font-size:11px;font-weight:800;margin:0 0 3px}\n#fn27-banner .fn27-greeting{color:#fff4d5;font-family:Georgia,serif;font-size:clamp(22px,3.6vw,36px);font-weight:700;margin:0}\n#fn27-banner .fn27-year{font-size:clamp(60px,9vw,108px);line-height:1.02;font-weight:900;letter-spacing:-4px;margin:1px 0 7px;color:#f9d17e;background:linear-gradient(180deg,#fff2bb 5%,#f5c66b 46%,#b87b2a 50%,#ffe9ac 85%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}\n#fn27-banner .fn27-message{color:#e6edf7;font-size:clamp(12px,1.5vw,15px);margin:0 auto;max-width:390px;line-height:1.55}\n#fn27-banner .fn27-art{position:absolute;inset:0;width:100%;height:100%;z-index:0;opacity:.95}\n#fn27-canvas{position:fixed;inset:0;width:100%;height:100%;z-index:30;contain:strict;display:block}\n@media(max-width:640px){#fn27-banner{width:calc(100% - 24px);min-height:190px;padding:23px 15px;margin:18px auto 24px;border-radius:16px}#fn27-banner .fn27-art{opacity:.48}#fn27-banner .fn27-message{max-width:260px}#fn27-top{letter-spacing:1.3px;font-size:9px;height:26px;gap:7px}}\n@media(prefers-reduced-motion:reduce){#fn27-canvas{display:none}}\n\n#fn27-banner .fn27-music{pointer-events:auto!important;user-select:auto;position:relative;z-index:2;display:inline-flex;align-items:center;justify-content:center;gap:7px;width:auto;max-width:100%;min-height:42px;padding:8px 15px;margin:15px auto 0;border:1px solid #f2d69880;border-radius:999px;background:#0b1a2de0;color:#fff1d1;font:700 12px/1.3 system-ui,sans-serif;box-shadow:0 0 14px #f8cc6720;cursor:pointer;transition:background .2s,border-color .2s}\n#fn27-banner .fn27-music:hover{background:#253a55;border-color:#ffe3a2}\n#fn27-banner .fn27-music:focus-visible{outline:3px solid #ffe3a2;outline-offset:3px}\n#fn27-banner .fn27-music:disabled{opacity:.6;cursor:default}\n#fn27-banner .fn27-music-symbol{font-size:15px;line-height:1}\n@media(prefers-reduced-motion:reduce){#fn27-banner .fn27-music{transition:none}}\n\n</style>\n<div id=\"fn27-top\" aria-hidden=\"true\">✦ &nbsp; FIBRANET.COM &nbsp; • &nbsp; FELIZ 2027 &nbsp; ✦</div>\n<section id=\"fn27-banner\" aria-label=\"Mensagem de Ano Novo da Fibranet\">\n<svg class=\"fn27-art\" viewBox=\"0 0 1180 240\" preserveAspectRatio=\"xMidYMid slice\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\" focusable=\"false\">\n<defs><linearGradient id=\"fn27-gold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff0bb\"/><stop offset=\".5\" stop-color=\"#d6a94e\"/><stop offset=\"1\" stop-color=\"#9f6a2b\"/></linearGradient><g id=\"fn27-burst\" fill=\"none\" stroke=\"url(#fn27-gold)\" stroke-linecap=\"round\"><circle r=\"3\" fill=\"#fff0bb\" stroke=\"none\"/><path d=\"M0-13V-65 M9-10L46-46 M13 0H65 M9 10L46 46 M0 13V65 M-9 10L-46 46 M-13 0H-65 M-9-10L-46-46\" stroke-width=\"2.4\"/><path d=\"M5-12L22-53 M12-5L53-22 M12 5L53 22 M5 12L22 53 M-5 12L-22 53 M-12 5L-53 22 M-12-5L-53-22 M-5-12L-22-53\" stroke-width=\"1.2\" stroke-dasharray=\"13 5\"/><g fill=\"#ffe2a0\" stroke=\"none\"><circle cx=\"0\" cy=\"-73\" r=\"2.5\"/><circle cx=\"73\" cy=\"0\" r=\"2.5\"/><circle cx=\"0\" cy=\"73\" r=\"2.5\"/><circle cx=\"-73\" cy=\"0\" r=\"2.5\"/></g></g></defs>\n<g opacity=\".9\"><use href=\"#fn27-burst\" transform=\"translate(155 65) scale(.85)\"/><use href=\"#fn27-burst\" transform=\"translate(1020 60) scale(.9)\"/><use href=\"#fn27-burst\" transform=\"translate(290 130) scale(.5)\" opacity=\".65\"/><use href=\"#fn27-burst\" transform=\"translate(900 145) scale(.49)\" opacity=\".65\"/></g>\n<g fill=\"url(#fn27-gold)\"><path d=\"M75 36l4 10 10 4-10 4-4 10-4-10-10-4 10-4z M337 32l3 8 8 3-8 3-3 8-3-8-8-3 8-3z M845 22l4 10 10 4-10 4-4 10-4-10-10-4 10-4z M1112 94l4 12 12 4-12 4-4 12-4-12-12-4 12-4z\"/><circle cx=\"65\" cy=\"125\" r=\"3\"/><circle cx=\"235\" cy=\"28\" r=\"2\"/><circle cx=\"310\" cy=\"194\" r=\"3\"/><circle cx=\"860\" cy=\"190\" r=\"2\"/><circle cx=\"1100\" cy=\"37\" r=\"3\"/></g>\n<!-- Balões metalizados, fitas e estrelas estáticas -->\n<g stroke=\"#d3ad64\" fill=\"none\" stroke-width=\"1.3\"><path d=\"M99 165q-10 28 2 50t-6 25 M145 180q16 22 6 43t3 17 M1053 165q10 28-2 50t6 25 M1100 178q-16 22-6 43t-3 17\"/></g>\n<g fill=\"url(#fn27-gold)\"><ellipse cx=\"99\" cy=\"145\" rx=\"22\" ry=\"29\"/><path d=\"M99 170l-4 8h8z\"/><ellipse cx=\"1053\" cy=\"145\" rx=\"22\" ry=\"29\"/><path d=\"M1053 170l-4 8h8z\"/></g><g fill=\"#e6edf7\" opacity=\".8\"><ellipse cx=\"145\" cy=\"163\" rx=\"19\" ry=\"25\"/><path d=\"M145 185l-4 7h8z\"/><ellipse cx=\"1100\" cy=\"160\" rx=\"19\" ry=\"25\"/><path d=\"M1100 182l-4 7h8z\"/></g><g stroke=\"#fff2c5\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\" opacity=\".7\"><path d=\"M89 136q0-12 9-15 M1043 136q0-12 9-15\"/></g>\n<g fill=\"none\" stroke=\"#dfb965\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M15 205q40-65 80 3t85-10t80 8\"/><path d=\"M920 209q40-65 80 3t85-10t80 8\"/></g>\n</svg>\n<div class=\"fn27-copy\"><p class=\"fn27-brand\">FIBRANET.COM</p><p class=\"fn27-greeting\">Feliz Ano Novo!</p><div class=\"fn27-year\">2027</div><p class=\"fn27-message\">Que o novo ano traga novas conquistas, novas conexões e muitos motivos para celebrar.</p><button type=\"button\" id=\"fn27-music\" class=\"fn27-music\"><span class=\"fn27-music-symbol\" aria-hidden=\"true\">♫</span><span id=\"fn27-music-text\">Ativar música</span></button></div>\n</section>\n<canvas id=\"fn27-canvas\" aria-hidden=\"true\"></canvas>\n");
(function(){'use strict';
const banner=document.getElementById('fn27-banner'), top=document.getElementById('fn27-top'), canvas=document.getElementById('fn27-canvas');
if(!banner||banner.dataset.ready)return;banner.dataset.ready='1';
const header=document.querySelector('.topbar')||document.querySelector('header');if(header)header.before(top);else document.body.prepend(top);
const quick=document.querySelector('.quick-band'), hero=document.querySelector('.hero'), main=document.querySelector('main');if(quick)quick.after(banner);else if(hero)hero.after(banner);else if(main)main.before(banner);
const small=matchMedia('(max-width:640px)'), reduced=matchMedia('(prefers-reduced-motion:reduce)'), weak=(navigator.hardwareConcurrency||8)<=4;
const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
const colors=['#f4cf75','#fff0bf','#f5f7fc','#e7a94c','#ff8b39','#b9d8ef'];
let w=1,h=1,confetti=[],sparks=[],running=false,raf=0,timer=0,last=0,nextBurst=0,resizeTimer=0;
function reset(p,initial){p.x=Math.random()*w;p.y=initial?Math.random()*h:-12-Math.random()*50;p.v=20+Math.random()*32;p.dx=(Math.random()-.5)*16;p.r=1.5+Math.random()*2;p.phase=Math.random()*6.28;p.color=colors[Math.floor(Math.random()*colors.length)];}
function resize(){w=Math.max(1,innerWidth);h=Math.max(1,innerHeight);const scale=Math.min(1,960/w,680/h);canvas.width=Math.round(w*scale)||1;canvas.height=Math.round(h*scale)||1;ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);confetti=Array.from({length:small.matches?(weak?20:34):(weak?36:64)},()=>{const p={};reset(p,true);return p;});sparks=[];}
function burst(){const side=Math.random()<.5;const x=w*(side?.12+Math.random()*.16:.72+Math.random()*.16),y=h*(.13+Math.random()*.23), n=small.matches||weak?15:24;for(let i=0;i<n;i++){const a=i*6.283/n,v=35+Math.random()*38;sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,age:0,life:1.3+Math.random()*.6,c:colors[i%colors.length]});}}
function stop(){running=false;clearTimeout(timer);cancelAnimationFrame(raf);timer=raf=last=0;}
function frame(now){if(!running)return;const dt=last?Math.min(.12,(now-last)/1000):0;last=now;ctx.clearRect(0,0,w,h);for(const p of confetti){p.phase+=dt*2;p.x+=p.dx*dt+Math.sin(p.phase)*dt*14;p.y+=p.v*dt;if(p.y>h+12)reset(p,false);if(p.x< -10)p.x=w+10;if(p.x>w+10)p.x=-10;ctx.globalAlpha=.48;ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,p.r*(.5+Math.abs(Math.cos(p.phase))),p.r*1.7);}
if(now>nextBurst){burst();nextBurst=now+(small.matches?6500:4200)+Math.random()*2500;}
for(let i=sparks.length-1;i>=0;i--){const p=sparks[i];p.age+=dt;if(p.age>=p.life){sparks.splice(i,1);continue;}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=18*dt;ctx.globalAlpha=.68*(1-p.age/p.life);ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,2.5,2.5);}ctx.globalAlpha=1;timer=setTimeout(()=>{if(running)raf=requestAnimationFrame(frame);},small.matches||weak?62:42);}
function sync(){if(document.hidden||reduced.matches){stop();ctx.clearRect(0,0,w,h);}else if(!running){running=true;nextBurst=0;raf=requestAnimationFrame(frame);}}
resize();sync();window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{resize();sync();},180);},{passive:true});document.addEventListener('visibilitychange',sync);window.addEventListener('pagehide',stop);window.addEventListener('pageshow',sync);if(reduced.addEventListener)reduced.addEventListener('change',sync);else if(reduced.addListener)reduced.addListener(sync);
})();

(function(){
  'use strict';
  const button=document.getElementById('fn27-music'), label=document.getElementById('fn27-music-text');
  if(!button||!label||document.getElementById('fn27-audio'))return;
  const key='fibranet-new-year-music-muted';
  let optedOut=false, pending=false, failed=false;
  try{optedOut=localStorage.getItem(key)==='1';}catch{}
  const a=document.createElement('audio');
  a.id='fn27-audio';a.hidden=true;a.loop=true;a.preload=optedOut?'none':'metadata';a.volume=.35;
  a.setAttribute('playsinline','');a.src=audioURL;document.body.appendChild(a);
  function render(){
    const active=(!a.paused||pending)&&!optedOut;
    label.textContent=failed?'Música indisponível':active?'Silenciar música':'Ativar música';
    button.setAttribute('aria-label',label.textContent);
    button.querySelector('.fn27-music-symbol').textContent=active?'♫':'♪';
    button.disabled=failed;
  }
  function save(){
    try{localStorage.setItem(key,optedOut?'1':'0');}catch{}
  }
  function attempt(){
    if(optedOut||document.hidden||failed||!a.paused||pending)return;
    pending=true;render();
    try{
      Promise.resolve(a.play()).then(()=>{
        pending=false;if(optedOut||document.hidden)a.pause();render();
      }).catch(()=>{pending=false;render();});
    }catch{pending=false;render();}
  }
  function mute(){
    optedOut=true;save();a.pause();render();
  }
  button.addEventListener('click',()=>{
    if(!a.paused||pending){mute();}
    else {optedOut=false;save();attempt();render();}
  });
  function gesture(e){
    if(!e.isTrusted||optedOut||button.contains(e.target))return;
    attempt();
  }
  ['pointerdown','pointerup','touchend','click','keydown'].forEach(n=>window.addEventListener(n,gesture,{capture:true,passive:true}));
  a.addEventListener('play',()=>{if(optedOut||document.hidden)a.pause();render();});
  a.addEventListener('pause',render);
  a.addEventListener('error',()=>{failed=true;render();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)a.pause();else attempt();render();});
  window.addEventListener('pagehide',()=>a.pause());
  window.addEventListener('pageshow',attempt);
  window.addEventListener('storage',e=>{
    if(e.key!==key)return;optedOut=e.newValue==='1';
    if(optedOut)a.pause();else attempt();render();
  });
  render();attempt();
})();

})();
