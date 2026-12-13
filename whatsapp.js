/* Botón flotante de WhatsApp compartido por el sitio y el micrositio de empresas.
   Las consultas llegan a Carlos Mauricio Veloza (socio comercial). El mensaje inicial
   de cada página va en el atributo data-mensaje de la etiqueta <script>. */
(function(){
  var NUMERO = "573112113538";
  var script = document.currentScript;
  var mensaje = (script && script.dataset.mensaje) || "Hola, vi la página de Martha Martínez y quiero hacer una consulta.";

  var st = document.createElement("style");
  st.textContent =
    ".wa-flotante{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));z-index:15;" +
    "display:inline-flex;align-items:center;gap:10px;height:56px;padding:0 20px 0 16px;border-radius:999px;background:#1FAF5A;color:#fff;" +
    "text-decoration:none;font-weight:600;font-size:15px;box-shadow:0 8px 24px rgba(0,0,0,.22);transition:transform .2s cubic-bezier(.23,1,.32,1),box-shadow .2s}" +
    ".wa-flotante:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(0,0,0,.26)}" +
    ".wa-flotante:active{transform:scale(.97)}" +
    ".wa-flotante:focus-visible{outline:3px solid #0F6B35;outline-offset:3px}" +
    ".wa-flotante svg{width:26px;height:26px;flex:none}" +
    "@media (max-width:600px){.wa-flotante{width:56px;padding:0;justify-content:center}.wa-flotante span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}" +
    "@media print{.wa-flotante{display:none}}";
  document.head.appendChild(st);

  var a = document.createElement("a");
  a.className = "wa-flotante";
  a.href = "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(mensaje);
  a.target = "_blank";
  a.rel = "noopener";
  a.setAttribute("aria-label", "Escríbenos por WhatsApp (se abre en otra pestaña)");
  a.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.3 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z"/></svg>' +
    "<span>Escríbenos</span>";
  document.body.appendChild(a);
})();
