// Richiesta della parola chiave prima di mostrare la scena.
// Protezione leggera: tiene fuori chi arriva per caso, non chi scarica i file dal repository.
(function () {
  var KEY = "neuroni-accesso";
  try { if (sessionStorage.getItem(KEY) === "ok") return; } catch (e) {}

  var css = document.createElement("style");
  css.textContent =
    "#gate{position:fixed;inset:0;z-index:2147483647;background:#0E1A33;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif;color:#fff}" +
    "#gate form{background:rgba(255,255,255,.06);border-radius:14px;padding:28px 32px;width:min(380px,calc(100vw - 40px));text-align:center}" +
    "#gate h1{font-size:22px;margin:0 0 6px}#gate p{margin:0 0 18px;opacity:.85}" +
    "#gate input{width:100%;box-sizing:border-box;font-size:20px;padding:12px;border-radius:8px;border:0;margin-bottom:12px}" +
    "#gate button{font-size:18px;padding:10px 26px;border-radius:8px;border:0;background:#F4A261;color:#0E1A33;cursor:pointer}" +
    "#gate .err{color:#ffb4a8;min-height:1.4em;margin:10px 0 0}";
  document.head.appendChild(css);

  var gate = document.createElement("div");
  gate.id = "gate";
  gate.innerHTML =
    '<form autocomplete="off"><h1>Dal neurone alle dipendenze</h1>' +
    '<p>Inserisci la parola chiave per entrare.</p>' +
    '<input type="password" aria-label="Parola chiave" autofocus>' +
    '<button type="submit">Entra</button><p class="err" role="alert"></p></form>';
  document.body.appendChild(gate);

  var form = gate.querySelector("form");
  var input = gate.querySelector("input");
  var err = gate.querySelector(".err");
  input.addEventListener("input", function () { err.textContent = ""; });

  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) {
      return ("0" + b.toString(16)).slice(-2);
    }).join("");
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var atteso = (typeof CHIAVE_SHA256 === "string" ? CHIAVE_SHA256 : "").trim().toLowerCase();
    if (!atteso) { err.textContent = "Accesso non ancora configurato."; return; }
    var parola = input.value.trim().toLowerCase();
    if (!parola) { err.textContent = "Scrivi la parola chiave."; return; }
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(parola)).then(function (h) {
      if (hex(h) === atteso) {
        try { sessionStorage.setItem(KEY, "ok"); } catch (e) {}
        gate.remove();
      } else {
        err.textContent = "Parola chiave errata.";
        input.select();
      }
    });
  });
})();
