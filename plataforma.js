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
