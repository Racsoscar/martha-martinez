/* Saludo navideño compartido por el sitio y el micrositio de empresas.
   Aparece cada vez que se entra o recarga, del 1 dic al 6 ene, y se cierra solo. Para verlo fuera de temporada: ?navidad=1 */
(function(){
  var now=new Date(), m=now.getMonth(), d=now.getDate();
  if(!/[?&]navidad=1/.test(location.search)&&!((m===11)||(m===0&&d<=6))) return;
  var st=document.createElement('style');
  st.textContent='@font-face{font-family:"Allison";src:url("fonts/Allison.woff2") format("woff2");font-display:swap}\n.xmas{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px;background:rgba(46,26,40,.45);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);opacity:0;visibility:hidden;transition:opacity .6s ease,visibility 0s linear .6s}\n.xmas.on{opacity:1;visibility:visible;transition:opacity .6s ease}\n.xmas-card{position:relative;overflow:hidden;width:min(440px,100%);background:var(--surface);color:var(--ink);border-radius:28px;padding:34px 28px 30px;text-align:center;box-shadow:0 24px 60px rgba(46,26,40,.35);transform:translateY(16px) scale(.97);transition:transform .7s cubic-bezier(.2,.8,.2,1)}\n.xmas.on .xmas-card{transform:none}\n.xmas-card>img,.xmas-title,.xmas-text,.xmas-sign,.xmas-x{position:relative;z-index:1}\n.xmas-x{position:absolute}\n.xmas-card img{width:170px;height:auto;display:block;margin:0 auto 2px}\n.xmas-card .on-dark{display:none}\n@media (prefers-color-scheme:dark){.xmas-card .on-light{display:none}.xmas-card .on-dark{display:block}}\n.xmas-title{font-family:"Allison",cursive;font-weight:400;font-size:74px;line-height:.95;color:#B3263A;margin:6px 0 4px}\n@media (prefers-color-scheme:dark){.xmas-title{color:#E8798A}}\n.xmas-text{margin:0 auto 14px;max-width:30ch;font-size:16.5px;line-height:1.5}\n.xmas-sign{margin:0;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}\n.xmas-x{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:var(--muted);font-size:26px;line-height:1;cursor:pointer}\n.xmas-x:hover{background:var(--tile);color:var(--ink)}\n.xmas-x:focus-visible{outline:2px solid var(--heart,#B8475F);outline-offset:2px}\n.xmas-bar{position:absolute;left:0;bottom:0;height:4px;width:100%;background:linear-gradient(90deg,#B3263A,#C9A24D);transform-origin:left;transform:scaleX(1)}\n.xmas.on .xmas-bar{transition:transform var(--xmas-ms,6500ms) linear;transform:scaleX(0)}\n.xmas-orn{position:absolute;top:0;width:2px;background:#C9A24D}\n.xmas-orn::after{content:"";position:absolute;left:50%;bottom:-22px;width:24px;height:24px;margin-left:-12px;border-radius:50%;background:var(--c)}\n.xmas-flake{position:absolute;z-index:0;top:-10px;width:6px;height:6px;border-radius:50%;background:#E2C0B2;opacity:.8;animation:xmas-fall linear infinite}\n@keyframes xmas-fall{to{transform:translateY(520px) translateX(18px)}}\n@media (prefers-reduced-motion:reduce){.xmas,.xmas-card,.xmas.on .xmas-bar{transition:none}.xmas-flake{display:none}}';
  document.head.appendChild(st);
  var wrap=document.createElement('div');
  wrap.innerHTML='<div class="xmas" id="xmas" role="dialog" aria-modal="false" aria-labelledby="xmas-t" hidden>\n  <div class="xmas-card">\n    <span class="xmas-orn" style="left:34px;height:26px;--c:#B3263A" aria-hidden="true"></span>\n    <span class="xmas-orn" style="left:74px;height:12px;--c:#C9A24D" aria-hidden="true"></span>\n    <span class="xmas-orn" style="right:84px;height:16px;--c:#9EBBB6" aria-hidden="true"></span>\n    <button class="xmas-x" type="button" aria-label="Cerrar saludo">&times;</button>\n    <img class="on-light" src="img/logo-color.png" alt="Martha Martínez, Diseños y Creaciones" width="170" height="77">\n    <img class="on-dark" src="img/logo-claro.png" alt="Martha Martínez, Diseños y Creaciones" width="170" height="77">\n    <h2 class="xmas-title" id="xmas-t">¡Feliz Navidad!</h2>\n    <p class="xmas-text">Gracias por llenar este año de puntadas, abrazos y prendas hechas con el corazón. Que esta Navidad te abrigue en familia.</p>\n    <p class="xmas-sign">Con cariño, Martha Martínez</p>\n    <span class="xmas-bar" aria-hidden="true"></span>\n  </div>\n</div>';
  document.body.appendChild(wrap.firstElementChild);
  var el=document.getElementById('xmas'); if(!el) return;
  var now=new Date(), m=now.getMonth(), d=now.getDate();
  var forced=/[?&]navidad=1/.test(location.search);
  var season=(m===11)||(m===0&&d<=6);           // 1 dic – 6 ene
  if(!forced&&!season){el.remove();return}
  var MS=6500, card=el.querySelector('.xmas-card');
  el.style.setProperty('--xmas-ms',MS+'ms');
  if(!window.matchMedia||!matchMedia('(prefers-reduced-motion: reduce)').matches){
    for(var i=0;i<22;i++){var f=document.createElement('span');f.className='xmas-flake';f.setAttribute('aria-hidden','true');
      f.style.left=(Math.random()*100)+'%';f.style.animationDuration=(4+Math.random()*4)+'s';f.style.animationDelay=(-Math.random()*6)+'s';
      var s=3+Math.random()*5;f.style.width=f.style.height=s+'px';card.appendChild(f)}
  }
  var timer, closed=false;
  function close(){ if(closed) return; closed=true; clearTimeout(timer); el.classList.remove('on');
    document.removeEventListener('keydown',onKey); setTimeout(function(){el.remove()},700) }
  function onKey(e){ if(e.key==='Escape') close() }
  el.hidden=false;
  setTimeout(function(){ el.classList.add('on'); timer=setTimeout(close,MS) },450);
  el.addEventListener('click',function(e){ if(e.target===el||e.target.closest('.xmas-x')) close() });
  document.addEventListener('keydown',onKey);
})();
