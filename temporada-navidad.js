/* Estilo de temporada navideña, compartido por el sitio y el micrositio de empresas.
   Se activa solo del 1 de diciembre al 6 de enero (igual que el saludo) y desaparece sin tocar nada después.
   Para verlo fuera de temporada: ?navidad=1  ·  Para verlo sin él en temporada: ?navidad=0 */
(function(){
  var q = location.search, now = new Date(), m = now.getMonth(), d = now.getDate();
  var temporada = (m === 11) || (m === 0 && d <= 6);
  if (/[?&]navidad=0/.test(q) || (!temporada && !/[?&]navidad=1/.test(q))) return;

  var root = document.documentElement;
  root.classList.add("navidad");
  var empresas = /empresas/.test(location.pathname);

  var css = [
    ":root.navidad{--xm-red:#B3263A;--xm-gold:#C9A24D;--xm-pine:#2F5D50;--xm-cream:#FBF3EA}",
    "@media (prefers-color-scheme:dark){:root.navidad{--xm-red:#E8798A;--xm-gold:#D9B868;--xm-pine:#7FA39D;--xm-cream:#2B2128}}",

    /* Cinta superior */
    ".xm-cinta{position:relative;z-index:31;background:#B3263A;color:#fff;text-align:center;font-size:14px;font-weight:500;padding:9px 16px;letter-spacing:.01em}",
    ".xm-cinta a{color:#fff;font-weight:700;text-underline-offset:3px}",
    ".xm-cinta::after{content:'';position:absolute;left:0;right:0;bottom:-4px;height:4px;background:repeating-linear-gradient(90deg,var(--xm-gold) 0 14px,transparent 14px 22px)}",

    /* Guirnalda de bolas colgando bajo el menú */
    ".xm-guirnalda{position:absolute;left:0;right:0;top:100%;height:46px;pointer-events:none;overflow:visible}",
    ".xm-guirnalda i{position:absolute;top:0;width:1.5px;background:var(--xm-gold);transform-origin:top center;animation:xm-meneo 5s ease-in-out infinite}",
    ".xm-guirnalda i::after{content:'';position:absolute;left:50%;bottom:-14px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:var(--c);box-shadow:inset -3px -3px 0 rgba(0,0,0,.12)}",
    "@keyframes xm-meneo{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}",
    "@media (max-width:820px){.xm-guirnalda i:nth-child(n+5){display:none}.xm-guirnalda i{max-height:8px}.xm-kicker{margin-top:18px}}",

    /* Portada */
    ".xm-kicker{display:inline-flex;align-items:center;gap:8px;margin:0 0 16px;padding:6px 14px 6px 10px;border-radius:999px;background:color-mix(in oklab,var(--xm-red) 12%,transparent);color:var(--xm-red);font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}",
    ".xm-kicker svg{width:16px;height:16px}",
    ":root.navidad .hero2 h1 span,:root.navidad .hero h1 span{color:var(--xm-red)}",
    ".xm-nieve{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}",
    ".xm-nieve b{position:absolute;top:-10px;border-radius:50%;background:color-mix(in oklab,var(--xm-gold) 55%,#fff);opacity:.55;animation:xm-cae linear infinite}",
    "@keyframes xm-cae{to{transform:translateY(var(--h,700px)) translateX(20px)}}",
    ":root.navidad .hero2,:root.navidad .hero{position:relative}",
    ":root.navidad .hero2>:not(.xm-nieve),:root.navidad .hero>:not(.xm-nieve){position:relative;z-index:1}",

    /* Franja del taller en verde pino */
    ":root.navidad .band{background:var(--xm-pine);color:var(--xm-cream)}",
    ":root.navidad .band p{color:color-mix(in oklab,var(--xm-cream) 80%,transparent)}",
    ":root.navidad .band blockquote,:root.navidad .band blockquote b{color:var(--xm-cream)}",
    ":root.navidad .band .on-light{display:none}:root.navidad .band .on-dark{display:block}",
    "@media (prefers-color-scheme:dark){:root.navidad .band{background:#1F3A33;color:#F2E9EE}}",

    /* Cierre: tarjeta de regalo */
    ":root.navidad .closing .box{position:relative;overflow:hidden;background:linear-gradient(135deg,var(--xm-red),color-mix(in oklab,var(--xm-red) 55%,var(--olive)))}",
    ":root.navidad .closing .box::before,:root.navidad .closing .box::after{content:'';position:absolute;background:var(--xm-gold);opacity:.9}",
    ":root.navidad .closing .box::before{top:0;bottom:0;right:120px;width:14px}",
    ":root.navidad .closing .box::after{left:0;right:0;top:36px;height:14px}",
    ":root.navidad .closing .box>*{position:relative;z-index:1}",
    ":root.navidad .closing .btn{color:var(--xm-red)}",

    /* Pie con borde de bastón de caramelo */
    ":root.navidad .foot{border-top:0;position:relative}",
    ":root.navidad .foot::before{content:'';position:absolute;left:0;right:0;top:0;height:6px;border-radius:3px;background:repeating-linear-gradient(135deg,var(--xm-red) 0 10px,var(--xm-cream) 10px 20px)}",

    /* Botón de música (apagado hasta que la persona lo active) */
    ".xm-musica{position:fixed;left:max(18px,env(safe-area-inset-left));bottom:max(18px,env(safe-area-inset-bottom));z-index:15;display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 16px 0 12px;border:0;border-radius:999px;background:var(--surface,#fff);color:#B3263A;font:600 14px/1 var(--body,system-ui);cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.16);transition:transform .2s cubic-bezier(.23,1,.32,1)}",
    ".xm-musica:active{transform:scale(.96)}",
    ".xm-musica:focus-visible{outline:3px solid #C9A24D;outline-offset:3px}",
    ".xm-musica svg{width:20px;height:20px;flex:none}",
    ".xm-musica .ond{display:none}",
    ".xm-musica[aria-pressed=true]{background:#B3263A;color:#fff}",
    ".xm-musica[aria-pressed=true] .ond{display:inline}",
    "@media (max-width:600px){.xm-musica{width:44px;padding:0;justify-content:center}.xm-musica span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}",
    "@media print{.xm-musica{display:none}}",

    "@media (prefers-reduced-motion:reduce){.xm-guirnalda i{animation:none}.xm-nieve{display:none}}"
  ].join("\n");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var ESTRELLA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2l2.4 6.9H22l-6 4.4 2.3 7L12 16l-6.3 4.3 2.3-7-6-4.4h7.6z"/></svg>';

  function listo(fn){ document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", fn) : fn(); }
  listo(function(){
    var nav = document.querySelector("nav.nav");

    // Cinta superior con el mensaje de temporada
    var cinta = document.createElement("div");
    cinta.className = "xm-cinta";
    cinta.innerHTML = empresas
      ? 'Cierra el año con tu equipo bien dotado. <a href="#cotizar">Pide tu cotización</a>'
      : 'Esta Navidad, regala algo hecho a mano. <a href="#coleccion">Ver la colección</a>';
    if (nav) nav.parentNode.insertBefore(cinta, nav);

    // Guirnalda bajo el menú
    if (nav) {
      var g = document.createElement("div");
      g.className = "xm-guirnalda"; g.setAttribute("aria-hidden", "true");
      var bolas = [["6%",22,"var(--xm-red)"],["13%",12,"var(--xm-gold)"],["21%",28,"var(--xm-pine)"],["30%",16,"var(--xm-red)"],
                   ["68%",20,"var(--xm-gold)"],["77%",30,"var(--xm-red)"],["86%",14,"var(--xm-pine)"],["94%",24,"var(--xm-gold)"]];
      bolas.forEach(function(b, i){
        var e = document.createElement("i");
        e.style.left = b[0]; e.style.height = b[1] + "px"; e.style.setProperty("--c", b[2]);
        e.style.animationDelay = (-i * .7) + "s";
        g.appendChild(e);
      });
      nav.appendChild(g);
    }

    // Portada: etiqueta de temporada y nieve suave
    var hero = document.querySelector(".hero2, header.hero");
    if (hero) {
      var h1 = hero.querySelector("h1");
      var k = document.createElement("p");
      k.className = "xm-kicker";
      k.innerHTML = ESTRELLA + (empresas ? "Temporada de fin de año" : "Edición Navidad");
      var viejo = hero.querySelector(".kicker");
      if (viejo) viejo.replaceWith(k); else if (h1) h1.parentNode.insertBefore(k, h1);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        var n = document.createElement("div");
        n.className = "xm-nieve"; n.setAttribute("aria-hidden", "true");
        n.style.setProperty("--h", (hero.offsetHeight + 20) + "px");
        for (var i = 0; i < 26; i++) {
          var f = document.createElement("b"), s = 3 + Math.random() * 5;
          f.style.left = (Math.random() * 100) + "%"; f.style.width = f.style.height = s + "px";
          f.style.animationDuration = (7 + Math.random() * 7) + "s"; f.style.animationDelay = (-Math.random() * 12) + "s";
          n.appendChild(f);
        }
        hero.insertBefore(n, hero.firstChild);
      }
    }


    // Música de ambientación: vals original "vals-navidad.mp3", apagada hasta que la persona la active
    var audio = document.createElement("audio");
    audio.className = "xm-audio"; audio.src = "audio/vals-navidad.mp3"; audio.loop = true; audio.preload = "none";
    var boton = document.createElement("button");
    boton.type = "button"; boton.className = "xm-musica"; boton.setAttribute("aria-pressed", "false");
    boton.setAttribute("aria-label", "Música navideña");
    boton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 17.5a3 3 0 1 1-2-2.83V5.6l11-2.1v11a3 3 0 1 1-2-2.83V6.9l-7 1.34z"/><path class="ond" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M20.5 9.5c1 1.4 1 3.6 0 5"/></svg><span>Música navideña</span>';
    var fade;
    function volumen(hacia, luego){
      clearInterval(fade);
      fade = setInterval(function(){
        var v = audio.volume + (hacia > audio.volume ? .03 : -.05);
        if ((hacia > audio.volume && v >= hacia) || (hacia <= audio.volume && v <= hacia)) { v = hacia; clearInterval(fade); luego && luego(); }
        audio.volume = Math.max(0, Math.min(1, v));
      }, 60);
    }
    boton.addEventListener("click", function(){
      if (boton.getAttribute("aria-pressed") === "true") {
        boton.setAttribute("aria-pressed", "false");
        volumen(0, function(){ audio.pause(); });
      } else {
        boton.setAttribute("aria-pressed", "true");
        audio.volume = 0;
        var r = audio.play();
        if (r && r.catch) r.catch(function(){ boton.setAttribute("aria-pressed", "false"); });
        volumen(.35);
      }
    });
    document.body.appendChild(audio);
    document.body.appendChild(boton);

    // Cierre del sitio principal con mensaje de regalo
    var cierre = document.querySelector(".closing .box h2");
    if (cierre) cierre.textContent = "Este año, regala una prenda hecha a mano.";
  });
})();
