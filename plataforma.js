/* BeeWork Hogar · Plataforma · conexión con la base de datos.
   La clave de abajo es pública por diseño: lo que protege los datos son los permisos de cada tabla. */
(function () {
  var URL = 'https://idkgqctnoyzqsrqusjiq.supabase.co';
  var KEY = 'sb_publishable_Isga-EW-DNWlm7JFz7DD0w_JTpsnOzQ';
  try { var ref = (location.search.match(/[?&]ref=([A-Za-z0-9_-]{2,40})/) || [])[1]; if (ref) localStorage.setItem('bw_ref', ref); } catch (e) {}
  window.bw = {
    db: window.supabase.createClient(URL, KEY),
    base: location.origin + location.pathname.replace(/[^/]*$/, ''),
    $: function (id) { return document.getElementById(id); },
    msg: function (el, text, kind) {
      el.textContent = text || '';
      el.className = 'msg' + (kind ? ' ' + kind : '');
    },
    errorTexto: function (e) {
      var m = (e && e.message) || '';
      if (/Invalid login credentials/i.test(m)) return 'El mail o la contraseña no coinciden.';
      if (/already registered/i.test(m)) return 'Ese mail ya tiene cuenta. Probá ingresar.';
      if (/Email not confirmed/i.test(m)) return 'Todavía no confirmaste tu mail. Revisá tu casilla.';
      if (/at least 6|Password should/i.test(m)) return 'La contraseña tiene que tener al menos 8 caracteres.';
      if (/rate limit|security purposes/i.test(m)) return 'Demasiados intentos seguidos. Esperá un minuto y probá de nuevo.';
      if (/Failed to fetch|NetworkError/i.test(m)) return 'No hay conexión. Revisá tu internet y probá de nuevo.';
      return 'No se pudo completar. Probá de nuevo en un momento.';
    }
  };
})();

/* Botón de WhatsApp fijo */
(function () {
  if (/equipo\.html/.test(location.pathname)) return;
  function poner() {
    var a = document.createElement('a');
    a.href = 'https://wa.me/543875488458?text=' + encodeURIComponent('Hola, tengo una consulta sobre BeeWork Hogar.');
    a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', 'Escribinos por WhatsApp');
    a.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:50;width:56px;height:56px;border-radius:50%;background:#5C4A3A;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 22px rgba(62,50,38,.35)';
    a.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="#FFFDF8" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 01-3.300-2.900c-.2-.4.2-.4.600-1.200.1-.2 0-.3 0-.5l-.800-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.300-.2.300-.900.900-.900 2.200s.900 2.500 1.100 2.700c.1.200 1.900 2.900 4.600 4 1.700.700 2.300.700 3.100.600.500-.100 1.500-.600 1.700-1.200.2-.600.2-1.100.100-1.200-.100-.100-.200-.200-.500-.300z"/></svg>';
    document.body.appendChild(a);
  }
  if (document.body) poner(); else document.addEventListener('DOMContentLoaded', poner);
})();

/* Mis espacios: si la cuenta tiene más de un espacio, se muestran los accesos arriba */
(function () {
  async function poner() {
    var nav = document.querySelector('.topnav');
    if (!nav || !document.getElementById('salir')) return;
    try {
      var s = await bw.db.auth.getSession();
      if (!s.data.session) return;
      var r = await bw.db.rpc('mis_espacios');
      if (r.error || !r.data) return;
      var d = r.data, L = [];
      if (d.trabajadora) L.push(['mi-perfil.html', 'Mi perfil de trabajo']);
      if (d.familia) L.push(['familia.html', 'Mi cuenta de familia']);
      if (d.embajadora) L.push(['embajadora.html', 'Embajadora']);
      if (d.equipo) L.push(['equipo.html', 'Equipo']);
      if (L.length < 2) return;
      var aca = location.pathname.split('/').pop() || 'index.html';
      L.filter(function (x) { return x[0] !== aca; }).reverse().forEach(function (x) {
        var a = document.createElement('a'); a.href = x[0]; a.textContent = x[1]; nav.insertBefore(a, nav.firstChild);
      });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poner); else poner();
})();
