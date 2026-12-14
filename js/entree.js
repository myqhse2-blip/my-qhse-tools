/* ==========================================================
   My-QHSE Tools – entree.js
   Page d'entrée de l'application : une seule porte, trois sorties.
     • Commencer       : personne nouvelle sur cet appareil  → application
     • Continuer       : personne qui utilise déjà l'appli   → application
     • Administrateur  : code administrateur                 → statistiques seulement
   Le tableau de bord reprend celui de admin.html, mais DANS l'application :
   plus besoin d'ouvrir un autre lien. Le code n'est jamais enregistré : il
   reste en mémoire jusqu'à « Se déconnecter » ou la fermeture de la page.
   Ce fichier est chargé par parametres.js (dans l'en-tête de index.html).
   ========================================================== */
(function () {
  "use strict";
  var API = "https://my-qhse-api-ci.myqhse2.workers.dev";
  var FLAG = "qhse_deja_venu";
  var racine = document.documentElement;

  /* L'application reste masquée tant qu'un choix n'est pas fait ; si quoi que ce soit échoue, on la libère. */
  racine.classList.add("entree-attente");
  function liberer() { racine.classList.remove("entree-attente"); }
  var secours = setTimeout(function () { if (!document.getElementById("entree")) liberer(); }, 6000);

  function stockage(action, cle, val) {
    try {
      if (action === "get") return localStorage.getItem(cle);
      if (action === "set") localStorage.setItem(cle, val);
    } catch (e) {}
    return null;
  }
  /* Déjà utilisateur : marque posée par cette page, OU anciennes données de l'appli (historique, quiz, préférences, statistiques) */
  function dejaVenu() {
    if (stockage("get", FLAG) === "1") return true;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        if (/^(my)?qhse/i.test(localStorage.key(i) || "")) return true;
      }
    } catch (e) {}
    return false;
  }

  var REVENANT = dejaVenu();   // évalué tout de suite : les autres scripts écrivent ensuite dans le stockage

  var LANG = (racine.getAttribute("lang") || "fr").slice(0, 2) === "en" ? "en" : "fr";
  var T = {
    fr: {
      sous: "Qualité · Hygiène · Sécurité · Environnement",
      devise: "Prévenir, protéger et progresser ensemble",
      fonc: "Risques|Quiz|Checklists|Documents|Assistant IA",
      bienvenue: "Bienvenue ! Évaluez les risques, révisez avec les quiz et retrouvez vos outils QHSE.",
      retour: "Content de vous revoir ! Retrouvez vos outils là où vous les avez laissés.",
      commencer: "Commencer", continuer: "Continuer", admin: "Administrateur",
      code: "Code administrateur", entrer: "Entrer", retourBtn: "Retour",
      saisie: "Saisissez votre code. Il n'est ni enregistré ni affiché.",
      titreAdmin: "Statistiques", deconnexion: "Se déconnecter", actualiser: "Actualiser", plus: "Voir plus de résultats",
      attente: "Vérification…", invalide: "Code administrateur invalide.", reseau: "Réseau indisponible.",
      trop: "Trop de requêtes. Réessayez dans quelques minutes.",
      nonConf: "Administration non configurée côté serveur (secret ADMIN_TOKEN manquant).", serveur: "Erreur du serveur ("
    },
    en: {
      sous: "Quality · Health · Safety · Environment",
      devise: "Prevent, protect and progress together",
      fonc: "Risks|Quiz|Checklists|Documents|AI assistant",
      bienvenue: "Welcome! Assess risks, practise with quizzes and find your QHSE tools.",
      retour: "Welcome back! Pick up your tools where you left them.",
      commencer: "Get started", continuer: "Continue", admin: "Administrator",
      code: "Administrator code", entrer: "Enter", retourBtn: "Back",
      saisie: "Enter your code. It is neither saved nor displayed.",
      titreAdmin: "Statistics", deconnexion: "Log out", actualiser: "Refresh", plus: "Show more results",
      attente: "Checking…", invalide: "Invalid administrator code.", reseau: "Network unavailable.",
      trop: "Too many requests. Try again in a few minutes.",
      nonConf: "Administration is not configured on the server (ADMIN_TOKEN secret missing).", serveur: "Server error ("
    }
  }[LANG];

  var CSS =
    "html.entree-attente body > *:not(#entree):not(#admin-tdb){display:none!important}" +
    "#entree{position:fixed;inset:0;z-index:300;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:inherit;color:#fff;background:radial-gradient(rgba(255,255,255,.09) 1.2px,transparent 1.6px) 0 0/22px 22px,radial-gradient(120% 55% at 90% -8%,rgba(255,255,255,.26),transparent 62%),radial-gradient(90% 45% at -12% 100%,rgba(255,255,255,.16),transparent 60%),linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.28)),var(--vert-fonce,#075e54)}" +
    "#entree[hidden],#admin-tdb[hidden]{display:none!important}" +
    "#entree [hidden]{display:none!important}" +
    ".ent-carte{box-sizing:border-box;width:100%;max-width:440px;min-height:100%;margin:0 auto;display:flex;flex-direction:column;padding:calc(26px + env(safe-area-inset-top,0px)) 20px calc(22px + env(safe-area-inset-bottom,0px))}" +
    ".ent-haut{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding-bottom:18px}" +
    ".ent-logo{position:relative;width:120px;height:120px;border-radius:50%;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.3)}" +
    ".ent-logo::before,.ent-logo::after{content:\"\";position:absolute;top:-9px;left:-9px;right:-9px;bottom:-9px;border-radius:50%;border:2px solid rgba(255,255,255,.45);animation:entOnde 2.6s ease-out infinite}" +
    ".ent-logo::after{animation-delay:1.3s}" +
    ".ent-logo img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover}" +
    ".ent-carte h1{margin:16px 0 0;font-size:1.7rem;line-height:1.1;letter-spacing:-.3px;color:#fff;font-weight:800}.ent-carte h1 span{font-weight:300}" +
    ".ent-devise{margin:8px 0 0;font-size:.8rem;font-style:italic;color:rgba(255,255,255,.88)}" +
    ".ent-sous{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
    ".ent-qhse{display:flex;flex-wrap:wrap;gap:8px;width:100%;margin:26px 0 0;padding:0;list-style:none}" +
    ".ent-t{position:relative;overflow:hidden;flex:1 1 auto;padding:14px 8px 10px;border-radius:16px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.24);text-align:center}" +
    ".ent-t::before{content:\"\";position:absolute;left:0;right:0;top:0;height:4px;background:var(--c,#fff)}" +
    ".ent-t b{display:block;font-size:1.35rem;line-height:1;color:#fff}" +
    ".ent-t span{display:block;margin-top:5px;font-size:.6rem;line-height:1.2;white-space:nowrap;color:rgba(255,255,255,.92)}" +
    ".ent-t:nth-child(1){--c:#2f8cff}.ent-t:nth-child(2){--c:#ff4d4d}.ent-t:nth-child(3){--c:#ffc928}.ent-t:nth-child(4){--c:#3ecf5a}" +
    ".ent-fonc{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:16px 0 0;padding:0;list-style:none}" +
    ".ent-fonc li{padding:4px 10px;border-radius:99px;background:rgba(0,0,0,.2);border:1px solid rgba(255,255,255,.2);font-size:.68rem;color:rgba(255,255,255,.95)}" +
    ".ent-bas{padding:22px 18px 20px;border-radius:28px;background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.28);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 14px 40px rgba(0,0,0,.28)}" +
    ".ent-bienv{display:flex;align-items:center;gap:8px}.ent-bienv .ent-texte{flex:1;margin:0;text-align:left}.ent-mas{flex:none;width:auto;height:108px;filter:drop-shadow(0 0 1px rgba(255,255,255,.6)) drop-shadow(0 6px 10px rgba(0,0,0,.35))}" +
    ".ent-texte{margin:0 0 6px;text-align:center;line-height:1.45;font-size:.88rem;color:#fff}" +
    ".ent-btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:48px;margin-top:12px;padding:8px 16px;border-radius:14px;font:inherit;font-size:.95rem;font-weight:700;cursor:pointer;border:2px solid transparent;-webkit-tap-highlight-color:transparent;transition:transform .12s}" +
    ".ent-btn:active{transform:scale(.98)}" +
    ".ent-btn.princ{background:#fff;color:var(--vert-fonce,#075e54);box-shadow:0 6px 18px rgba(0,0,0,.25)}" +
    ".ent-btn.princ::after{content:\"\";width:9px;height:9px;margin-left:2px;border-top:3px solid currentColor;border-right:3px solid currentColor;transform:rotate(45deg)}" +
    ".ent-btn.sec{background:rgba(0,0,0,.14);color:#fff;border-color:rgba(255,255,255,.55)}" +
    "#ent-admin::before{content:\"\";width:18px;height:18px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='white'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3E%3Crect%20x='4'%20y='11'%20width='16'%20height='10'%20rx='2'/%3E%3Cpath%20d='M8%2011V7a4%204%200%200%201%208%200v4'/%3E%3C/svg%3E\") center/contain no-repeat}" +
    ".ent-btn:focus-visible,.ent-champ:focus-visible{outline:3px solid #fff;outline-offset:3px}" +
    ".ent-sep{height:1px;margin:18px 6px 6px;background:rgba(255,255,255,.28)}" +
    ".ent-form{margin-top:6px;text-align:left}.ent-form label{display:block;margin-bottom:8px;font-size:.88rem;font-weight:600;color:#fff}" +
    ".ent-champ{width:100%;box-sizing:border-box;padding:14px;font:inherit;font-size:.95rem;border:2px solid transparent;border-radius:14px;background:#fff;color:#1b2b24}" +
    ".ent-msg{min-height:1.4em;margin:10px 0 0;font-size:.8rem;color:rgba(255,255,255,.9)}.ent-msg.err{padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.4);color:#fff;font-weight:600}" +
    ".ent-logo,.ent-carte h1,.ent-devise,.ent-qhse,.ent-fonc{animation:entMonte .6s ease-out backwards}" +
    ".ent-carte h1{animation-delay:.1s}.ent-devise{animation-delay:.18s}.ent-qhse{animation-delay:.26s}.ent-fonc{animation-delay:.34s}" +
    ".ent-bas{animation:entMonte .7s .3s ease-out backwards}" +
    "@keyframes entMonte{from{opacity:0;transform:translateY(18px)}}" +
    "@keyframes entOnde{from{opacity:.8;transform:scale(.9)}to{opacity:0;transform:scale(1.45)}}" +
    "@media (prefers-reduced-motion:reduce){#entree *,#entree *::before,#entree *::after{animation:none!important;transition:none!important}}" +

    "#admin-tdb{position:fixed;inset:0;z-index:310;overflow-y:auto;background:var(--fond,#f6faf8);color:var(--texte,#1b2b24)}" +
    ".adm-in{max-width:900px;margin:0 auto;padding:0 16px calc(28px + env(safe-area-inset-bottom,0px))}" +
    ".adm-tete{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 0 10px;background:var(--fond,#f6faf8);border-bottom:1px solid var(--bordure,#d5e3db)}" +
    ".adm-tete h1{margin:0;font-size:1.2rem;color:var(--titre,#075e54)}" +
    "#admin-tdb h2{font-size:1.08rem;margin:1.5rem 0 .5rem;color:var(--titre,#075e54)}#admin-tdb h3{font-size:.95rem;margin:1rem 0 .4rem}" +
    ".adm-note{font-size:.85rem;color:var(--gris,#5b6b63);margin:.3rem 0}" +
    ".adm-btn{padding:10px 16px;font:inherit;font-weight:600;border-radius:10px;border:1px solid var(--vert,#0f7a6b);background:var(--vert,#0f7a6b);color:var(--sur-accent,#fff);cursor:pointer}" +
    ".adm-btn.sec{background:var(--vert-clair,#e3f4f0);color:var(--titre,#075e54);border-color:var(--bordure,#d5e3db)}" +
    ".adm-msg{margin:.6rem 0;min-height:1.4em;color:var(--gris,#5b6b63)}.adm-msg.err{color:var(--danger,#8a1c1c);font-weight:600}" +
    ".kpis{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}" +
    ".kpi{background:var(--vert-clair,#e3f4f0);border:1px solid var(--bordure,#d5e3db);border-radius:10px;padding:10px}" +
    ".kpi b{display:block;font-size:1.5rem;color:var(--titre,#075e54)}.kpi span{font-size:.85rem}" +
    ".adm-wrap{overflow-x:auto}#admin-tdb table{width:100%;border-collapse:collapse;font-size:.9rem}" +
    "#admin-tdb th,#admin-tdb td{text-align:left;padding:7px 8px;border-bottom:1px solid var(--bordure,#d5e3db);white-space:nowrap}#admin-tdb th{background:var(--vert-clair,#e3f4f0)}" +
    ".adm-barre{height:10px;background:var(--vert,#0f7a6b);border-radius:5px;min-width:2px}" +
    ".adm-jour{display:grid;grid-template-columns:5.5rem 1fr 3rem;gap:8px;align-items:center;font-size:.85rem;margin:3px 0}" +
    ".adm-form label{display:block;margin:.7rem 0 .25rem;font-weight:600}.adm-form input,.adm-form select,.adm-form textarea{width:100%;box-sizing:border-box;padding:10px 12px;font:inherit;border:1px solid var(--bordure,#d5e3db);border-radius:10px;background:var(--surface,#fff);color:inherit}.adm-form textarea{resize:vertical;min-height:110px}" +
    ".adm-ligne{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:flex-end}.adm-ligne>div{flex:1;min-width:160px}.adm-form .adm-coche{display:flex;align-items:center;gap:8px;min-height:44px;margin:0}.adm-form .adm-coche input{width:auto}" +
    ".adm-news{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;padding:10px 12px;margin:8px 0;border:1px solid var(--bordure,#d5e3db);border-radius:12px;background:var(--surface,#fff)}.adm-news-t{flex:1;min-width:200px}.adm-news-t b{display:block}.adm-news-b{display:flex;gap:8px}.adm-apercu{display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin:8px 0}.adm-apercu img{max-width:100%;max-height:180px;border-radius:12px;border:1px solid var(--bordure,#d5e3db)}.adm-btn.pt{padding:8px 12px;font-size:.85rem}" +
    "@media (min-width:600px){.kpis{grid-template-columns:repeat(4,1fr)}}";

  var LOGO = "data:image/jpeg;base64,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";   /* logo MY QHSE Afrique (image intégrée : un seul fichier à publier) */
  var jeton = "";          // en mémoire uniquement
  var PAGE = 50, decalage = 0;
  var porte = null, tdb = null;

  function el(tag, text, cls) { var e = document.createElement(tag); if (text !== undefined && text !== null) e.textContent = String(text); if (cls) e.className = cls; return e; }
  function g(id) { return document.getElementById(id); }
  function ad(id) { return document.getElementById("ad-" + id); }

  /* ================== PAGE D'ENTRÉE ================== */
  function construirePorte() {
    var revenant = REVENANT;
    porte = el("div"); porte.id = "entree";
    porte.setAttribute("role", "dialog"); porte.setAttribute("aria-modal", "true"); porte.setAttribute("aria-labelledby", "ent-titre");
    porte.innerHTML =
      '<div class="ent-carte">' +
        '<div class="ent-haut">' +
          '<div class="ent-logo"><img src="' + LOGO + '" alt="MY QHSE Afrique" width="120" height="120"></div>' +
          '<h1 id="ent-titre">My-QHSE <span>Tools</span></h1>' +
          '<p class="ent-devise"></p>' +
          '<p class="ent-sous"></p>' +
          '<ul class="ent-qhse" id="ent-qhse" aria-hidden="true"></ul>' +
          '<ul class="ent-fonc" id="ent-fonc"></ul>' +
        '</div>' +
        '<div class="ent-bas">' +
          '<div id="ent-choix">' +
            '<div class="ent-bienv"><p class="ent-texte"></p><img class="ent-mas" src="icons/mascotte-salut.webp" alt="" width="96" height="112" decoding="async" onerror="this.style.display=\'none\'"></div>' +
            '<button type="button" class="ent-btn princ" id="ent-entrer"></button>' +
            '<div class="ent-sep" role="separator"></div>' +
            '<button type="button" class="ent-btn sec" id="ent-admin"></button>' +
          '</div>' +
          '<form class="ent-form" id="ent-form" hidden autocomplete="off">' +
            '<label for="ent-code"></label>' +
            '<input class="ent-champ" id="ent-code" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" required>' +
            '<p class="ent-msg" id="ent-msg" role="status" aria-live="polite"></p>' +
            '<button type="submit" class="ent-btn princ" id="ent-valider"></button>' +
            '<button type="button" class="ent-btn sec" id="ent-retour"></button>' +
          '</form>' +
        '</div>' +
      '</div>';
    document.body.appendChild(porte);

    porte.querySelector(".ent-sous").textContent = T.sous;
    porte.querySelector(".ent-devise").textContent = T.devise;
    T.sous.split(" · ").forEach(function (m) {   // une tuile par lettre : Q · H · S · E
      var li = el("li", null, "ent-t"); li.appendChild(el("b", m.charAt(0).toUpperCase())); li.appendChild(el("span", m)); g("ent-qhse").appendChild(li);
    });
    T.fonc.split("|").forEach(function (m) { g("ent-fonc").appendChild(el("li", m)); });
    porte.querySelector(".ent-texte").textContent = revenant ? T.retour : T.bienvenue;
    g("ent-entrer").textContent = revenant ? T.continuer : T.commencer;
    g("ent-admin").textContent = T.admin;
    porte.querySelector("label").textContent = T.code;
    g("ent-valider").textContent = T.entrer;
    g("ent-retour").textContent = T.retourBtn;
    g("ent-msg").textContent = T.saisie;

    g("ent-entrer").addEventListener("click", function () {   // Commencer / Continuer : on entre dans l'application
      stockage("set", FLAG, "1");
      porte.hidden = true; liberer();
      try { window.scrollTo(0, 0); } catch (e) {}
    });
    g("ent-admin").addEventListener("click", function () { choix(false); });
    g("ent-retour").addEventListener("click", function () { choix(true); });
    g("ent-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var code = g("ent-code").value.trim();
      if (!code) return;
      jeton = code;
      msgPorte(T.attente, false);
      g("ent-valider").disabled = true;
      charger().then(function (ok) {
        g("ent-valider").disabled = false;
        if (ok) { g("ent-code").value = ""; montrerTdb(); } else { jeton = ""; g("ent-code").focus(); }
      });
    });
    g("ent-entrer").focus();
  }
  function choix(principal) {
    g("ent-choix").hidden = !principal; g("ent-form").hidden = principal;
    if (principal) { g("ent-code").value = ""; msgPorte(T.saisie, false); g("ent-entrer").focus(); }
    else g("ent-code").focus();
  }
  function msgPorte(t, err) { var m = g("ent-msg"); if (m) { m.textContent = t; m.className = "ent-msg" + (err ? " err" : ""); } }

  /* ================== TABLEAU DE BORD (statistiques seulement) ================== */
  function construireTdb() {
    tdb = el("div"); tdb.id = "admin-tdb"; tdb.hidden = true;
    tdb.setAttribute("role", "region"); tdb.setAttribute("aria-label", T.titreAdmin);
    tdb.innerHTML =
      '<div class="adm-in">' +
        '<div class="adm-tete"><h1></h1><button type="button" class="adm-btn sec" id="ad-quitter"></button></div>' +
        '<p class="adm-msg" id="ad-msg" role="status" aria-live="polite"></p>' +
        '<div id="ad-tableau">' +
          '<h2>Actualités</h2><p class="adm-note">Publiez une information visible par tous les utilisateurs, dans l’onglet « Actus » de l’application.</p>' +
          '<form class="adm-form" id="ad-n-form" autocomplete="off">' +
            '<label for="ad-n-titre">Titre</label><input id="ad-n-titre" maxlength="120" required>' +
            '<label for="ad-n-texte">Message</label><textarea id="ad-n-texte" maxlength="2000" required></textarea>' +
            '<div class="adm-ligne"><div><label for="ad-n-type">Type</label><select id="ad-n-type"><option value="info">Information</option><option value="conseil">Conseil</option><option value="alerte">Alerte</option><option value="nouveau">Nouveauté</option></select></div>' +
            '<label class="adm-coche" for="ad-n-pin"><input type="checkbox" id="ad-n-pin"> Épingler en haut</label></div>' +
            '<label for="ad-n-img">Photo ou image (facultatif)</label><input id="ad-n-img" type="file" accept="image/*">' +
            '<div class="adm-apercu" id="ad-n-apercu" hidden><img alt="Aperçu de l’image"><span class="adm-note" id="ad-n-taille"></span><button type="button" class="adm-btn sec pt" id="ad-n-retirer">Retirer l’image</button></div>' +
            '<label for="ad-n-vis">Ou une illustration de l’application</label><select id="ad-n-vis"><option value="">Aucune</option><option value="mascotte">Mascotte (conseil)</option><option value="risques">Risques</option><option value="checklists">Checklists</option><option value="inspection">Inspection</option><option value="incident">Incident</option><option value="epi">EPI (casque)</option><option value="quiz">Quiz</option><option value="env">Environnement</option><option value="qualite">Qualité</option><option value="securite">Sécurité</option><option value="idee">Idée / retour d’expérience</option></select>' +
            '<label for="ad-n-lien">Lien (facultatif, https://…)</label><input id="ad-n-lien" type="url" maxlength="300" placeholder="https://">' +
            '<p class="adm-msg" id="ad-n-msg" role="status" aria-live="polite"></p>' +
            '<button type="submit" class="adm-btn" id="ad-n-pub">Publier</button>' +
          '</form>' +
          '<h3>Actualités publiées</h3><div id="ad-n-liste"></div>' +
          '<h2>Vue d\'ensemble</h2><div class="kpis" id="ad-kpis-global"></div>' +
          '<h2>Quiz</h2><div class="kpis" id="ad-kpis"></div>' +
          '<h3>Par thème</h3><div class="adm-wrap"><table id="ad-themes"></table></div>' +
          '<h3>30 derniers jours</h3><div id="ad-jours"></div>' +
          '<h3>Dernières tentatives</h3><div class="adm-wrap"><table id="ad-tentatives"></table></div>' +
          '<p><button type="button" class="adm-btn sec" id="ad-plus"></button></p>' +
          '<h2>Checklists</h2><div class="kpis" id="ad-ck-kpis"></div><div class="adm-wrap"><table id="ad-ck-themes"></table></div>' +
          '<h2>Rapports terrain (photos envoyées)</h2>' +
          '<p class="adm-note">Seuls les rapports dont l\'utilisateur a coché l\'envoi des photos dans le cloud apparaissent ici.</p>' +
          '<div class="adm-wrap"><table id="ad-terrain"></table></div>' +
          '<h2>Usage de l\'application</h2><p class="adm-note" id="ad-usage-msg"></p><div class="kpis" id="ad-usage-kpis"></div>' +
          '<h3>Par type d\'activité</h3><div class="adm-wrap"><table id="ad-usage-types"></table></div>' +
          '<h3>Écrans les plus visités</h3><div class="adm-wrap"><table id="ad-usage-ecrans"></table></div>' +
          '<h3>Outils les plus ouverts</h3><div class="adm-wrap"><table id="ad-usage-outils"></table></div>' +
          '<h3>Sujets les plus lus</h3><div class="adm-wrap"><table id="ad-usage-sujets"></table></div>' +
          '<h3>Documents les plus ouverts</h3><div class="adm-wrap"><table id="ad-usage-docs"></table></div>' +
          '<h3>30 derniers jours (actions)</h3><div id="ad-usage-jours"></div>' +
          '<p><button type="button" class="adm-btn sec" id="ad-rafraichir"></button></p>' +
        '</div>' +
      '</div>';
    document.body.appendChild(tdb);
    tdb.querySelector("h1").textContent = "My-QHSE Tools – " + T.titreAdmin;
    ad("quitter").textContent = T.deconnexion;
    ad("plus").textContent = T.plus;
    ad("rafraichir").textContent = T.actualiser;
    ad("quitter").addEventListener("click", deconnecter);
    ad("rafraichir").addEventListener("click", function () { charger(); });
    ad("plus").addEventListener("click", plus);
    ad("n-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var corps = { titre: ad("n-titre").value, texte: ad("n-texte").value, type: ad("n-type").value, epingle: ad("n-pin").checked, lien: ad("n-lien").value, image: imageNews, visuel: ad("n-vis").value };
      msgNews("Publication…", false); ad("n-pub").disabled = true;
      envoyer("/api/admin/news", corps).then(function () {
        ad("n-form").reset(); retirerImage(); msgNews("Publié : les utilisateurs verront l’actualité dans l’onglet Actus.", false); return chargerNews();
      }).catch(function (er) { msgNews(erreur(er), true); }).then(function () { ad("n-pub").disabled = false; });
    });
    ad("n-img").addEventListener("change", function () {
      var f = this.files && this.files[0]; if (!f) { retirerImage(); return; }
      msgNews("Préparation de l’image…", false);
      lireImage(f).then(function (d) {
        imageNews = d; ad("n-apercu").hidden = false; ad("n-apercu").querySelector("img").src = d;
        ad("n-taille").textContent = "Image réduite : " + Math.round(d.length * 0.75 / 1024) + " Ko"; msgNews("", false);
      }).catch(function (er) { retirerImage(); msgNews(er.message, true); });
    });
    ad("n-retirer").addEventListener("click", retirerImage);
    ad("n-liste").addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-act]") : null; if (!b) return;
      var id = parseInt(b.getAttribute("data-id"), 10), act = b.getAttribute("data-act");
      if (act === "del" && !window.confirm("Supprimer cette actualité ?")) return;
      b.disabled = true;
      envoyer(act === "del" ? "/api/admin/news/delete" : "/api/admin/news/pin", act === "del" ? { id: id } : { id: id, epingle: b.getAttribute("data-pin") === "1" })
        .then(chargerNews).catch(function (er) { msgNews(erreur(er), true); b.disabled = false; });
    });
  }
  function montrerTdb() {
    porte.hidden = true; tdb.hidden = false; tdb.scrollTop = 0;
    document.title = "My-QHSE Tools – " + T.titreAdmin;
  }
  function deconnecter() {
    jeton = ""; decalage = 0;
    tdb.hidden = true; ad("tableau").hidden = true;
    porte.hidden = false; choix(true);
    document.title = titrePage;
  }
  function msgTdb(t, err) { var m = ad("msg"); if (m) { m.textContent = t; m.className = "adm-msg" + (err ? " err" : ""); } }

  function nb(v, suffixe) { return (v === null || v === undefined) ? "–" : v + (suffixe || ""); }
  function duree(s) { if (s === null || s === undefined) return "–"; return s >= 60 ? Math.floor(s / 60) + " min " + (s % 60) + " s" : s + " s"; }

  function appel(chemin) {
    return fetch(API + chemin, { headers: { "Authorization": "Bearer " + jeton } }).then(function (r) {
      if (r.status === 401) throw new Error(T.invalide);
      if (r.status === 429) throw new Error(T.trop);
      if (r.status === 503) throw new Error(T.nonConf);
      if (!r.ok) throw new Error(T.serveur + r.status + ").");
      return r.json();
    });
  }

  /* ----- Actualités : publication par l'administrateur ----- */
  var NEWS_TYPES = { info: "Information", conseil: "Conseil", alerte: "Alerte", nouveau: "Nouveauté" };
  function envoyer(chemin, corps) {
    return fetch(API + chemin, { method: "POST", headers: { "Authorization": "Bearer " + jeton, "Content-Type": "application/json" }, body: JSON.stringify(corps) }).then(function (r) {
      if (r.status === 401) throw new Error(T.invalide);
      if (r.status === 429) throw new Error(T.trop);
      if (r.status === 503) throw new Error(T.nonConf);
      if (!r.ok) return r.json().then(function (j) { throw new Error((j && j.error) || (T.serveur + r.status + ").")); }, function () { throw new Error(T.serveur + r.status + ")."); });
      return r.json();
    });
  }
  /* photo jointe : réduite (960 px max) et compressée dans le navigateur avant l'envoi */
  var imageNews = "";
  function lireImage(fichier) {
    return new Promise(function (ok, ko) {
      var url = URL.createObjectURL(fichier), im = new Image();
      im.onload = function () {
        var r = Math.min(1, 960 / Math.max(im.width, im.height)), w = Math.max(1, Math.round(im.width * r)), h = Math.max(1, Math.round(im.height * r));
        var c = document.createElement("canvas"); c.width = w; c.height = h;
        var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.drawImage(im, 0, 0, w, h);
        URL.revokeObjectURL(url);
        var q = 0.82, d = c.toDataURL("image/jpeg", q);
        while (d.length > 440000 && q > 0.4) { q -= 0.1; d = c.toDataURL("image/jpeg", q); }
        if (d.length > 440000) ko(new Error("Image trop lourde : choisissez une image plus petite.")); else ok(d);
      };
      im.onerror = function () { URL.revokeObjectURL(url); ko(new Error("Ce fichier n’est pas une image lisible.")); };
      im.src = url;
    });
  }
  function retirerImage() { imageNews = ""; ad("n-img").value = ""; ad("n-apercu").hidden = true; }
  function msgNews(t, err) { var m = ad("n-msg"); if (m) { m.textContent = t; m.className = "adm-msg" + (err ? " err" : ""); } }
  function listeNews(liste) {
    var z = ad("n-liste"); z.textContent = "";
    if (!liste.length) { z.appendChild(el("p", "Aucune actualité publiée.", "adm-note")); return; }
    liste.forEach(function (n) {
      var c = el("div", null, "adm-news"), t = el("div", null, "adm-news-t");
      t.appendChild(el("b", n.titre));
      t.appendChild(el("span", (NEWS_TYPES[n.type] || n.type) + " · " + String(n.date).slice(0, 10) + (n.epingle ? " · épinglée" : "") + (n.image ? " · photo" : (n.visuel ? " · illustration" : "")), "adm-note"));
      c.appendChild(t);
      var b = el("div", null, "adm-news-b");
      var p = el("button", n.epingle ? "Désépingler" : "Épingler", "adm-btn sec pt"); p.type = "button";
      p.setAttribute("data-act", "pin"); p.setAttribute("data-id", n.id); p.setAttribute("data-pin", n.epingle ? "0" : "1");
      var d = el("button", "Supprimer", "adm-btn sec pt"); d.type = "button"; d.setAttribute("data-act", "del"); d.setAttribute("data-id", n.id);
      b.appendChild(p); b.appendChild(d); c.appendChild(b); z.appendChild(c);
    });
  }
  function chargerNews() {
    return fetch(API + "/api/news", { cache: "no-store" }).then(function (r) { return r.json(); })
      .then(function (j) { listeNews(j.news || []); })
      .catch(function () { var z = ad("n-liste"); if (z) z.textContent = "Impossible de charger les actualités."; });
  }
  function optionnel(chemin) { return appel(chemin).catch(function () { return null; }); }
  function erreur(e) { return e && e.message === "Failed to fetch" ? T.reseau : (e && e.message) || T.reseau; }

  function tableau(id, entetes, lignes) {
    var t = ad(id); t.textContent = "";
    var h = el("tr"); entetes.forEach(function (x) { h.appendChild(el("th", x)); }); t.appendChild(h);
    if (!lignes.length) { var v = el("tr"); var c = el("td", "Aucune donnée"); c.colSpan = entetes.length; v.appendChild(c); t.appendChild(v); }
    lignes.forEach(function (l) { var tr = el("tr"); l.forEach(function (x) { tr.appendChild(el("td", x)); }); t.appendChild(tr); });
  }
  function lignesTentatives(liste) {
    return (liste.attempts || []).map(function (a) {
      return [a.created_at, a.theme, a.score + " / " + a.total, nb(a.correct_count), nb(a.wrong_count), duree(a.duration_seconds), a.participant_id ? a.participant_id.slice(0, 6) : "–"];
    });
  }
  function kpis(id, paires) {
    var k = ad(id); k.textContent = "";
    paires.forEach(function (x) { var d = el("div", null, "kpi"); d.appendChild(el("b", x[1])); d.appendChild(el("span", x[0])); k.appendChild(d); });
  }
  function barres(id, jours, cle, vide) {
    var j = ad(id); j.textContent = "";
    var max = Math.max.apply(null, [1].concat(jours.map(function (d) { return d[cle]; })));
    if (!jours.length) j.appendChild(el("p", vide));
    jours.forEach(function (d) {
      var l = el("div", null, "adm-jour"); l.appendChild(el("span", d.day));
      var b = el("div", null, "adm-barre"); b.style.width = Math.max(2, Math.round(d[cle] / max * 100)) + "%"; l.appendChild(b);
      l.appendChild(el("span", d[cle])); j.appendChild(l);
    });
  }

  function plus() {
    msgTdb("Chargement…", false);
    appel("/api/admin/attempts?limit=" + PAGE + "&offset=" + decalage).then(function (liste) {
      var t = ad("tentatives");
      lignesTentatives(liste).forEach(function (l) { var tr = el("tr"); l.forEach(function (x) { tr.appendChild(el("td", x)); }); t.appendChild(tr); });
      decalage += (liste.attempts || []).length;
      if ((liste.attempts || []).length < PAGE) ad("plus").hidden = true;
      msgTdb("Données à jour.", false);
    }).catch(function (e) { msgTdb(erreur(e), true); });
  }

  var NOMS_ECRANS = { accueil: "Accueil", risques: "Risques (calculateur)", quiz: "Quiz", sujets: "Sujets", outils: "Outils", documents: "Documents", historique: "Historique", liens: "Liens", parametres: "Paramètres", apropos: "À propos" };
  var NOMS_OUTILS = { assistant: "Assistant QHSE (IA)", causes: "Analyse des causes", glossaire: "Glossaire", incident: "Rapport d'incident", inspection: "Inspection", epi: "EPI", checklists: "Checklists" };
  var NOMS_TYPES = { ecran: "Écrans visités", outil: "Outils ouverts", sujet: "Sujets lus", doc: "Documents ouverts", calcul: "Calculs de risque" };
  var NOMS_TERRAIN = { incident: "Incidents", inspection: "Inspections", epi: "EPI" };

  function afficher(stats, liste, ck, photos, usage) {
    var t = stats.totals || {};
    var cT = ck && ck.totals ? ck.totals : null, usageOk = !!(usage && usage.available), uT = usageOk ? usage.totals : {};
    var nbPhotos = photos && photos.byKind ? photos.byKind.reduce(function (a, r) { return a + r.photos; }, 0) : null;

    kpis("kpis-global", [
      ["Quiz terminés", nb(t.attempts)], ["Checklists envoyées", cT ? nb(cT.attempts) : "–"],
      ["Photos de rapports", nbPhotos === null ? "–" : nbPhotos], ["Actions suivies (usage)", usageOk ? nb(uT.events) : "–"],
      ["Visiteurs (usage)", usageOk ? nb(uT.participants) : "–"], ["Participants au quiz", nb(t.participants)]
    ]);
    kpis("kpis", [["Tentatives", nb(t.attempts)], ["Participants", nb(t.participants)], ["Score moyen", nb(t.avg_percent, " %")], ["Durée moyenne", duree(t.avg_duration_s)]]);
    tableau("themes", ["Thème", "Tentatives", "Score moyen"], (stats.byTheme || []).map(function (r) { return [r.theme, r.attempts, nb(r.avg_percent, " %")]; }));
    barres("jours", stats.last30Days || [], "attempts", "Aucune tentative sur les 30 derniers jours.");
    tableau("tentatives", ["Date (UTC)", "Thème", "Score", "Bonnes", "Mauvaises", "Durée", "Participant"], lignesTentatives(liste));
    decalage = (liste.attempts || []).length;
    ad("plus").hidden = decalage < PAGE;

    kpis("ck-kpis", cT ? [["Résultats", nb(cT.attempts)], ["Participants", nb(cT.participants)], ["Justesse moyenne", nb(cT.avg_accuracy_percent, " %")]] : [["Résultats", "–"]]);
    tableau("ck-themes", ["Checklist", "Résultats", "Justesse", "Conformité"], ck && ck.byTheme ? ck.byTheme.map(function (r) { return [r.theme_title, r.attempts, nb(r.avg_accuracy_percent, " %"), nb(r.avg_conformity_percent, " %")]; }) : []);
    tableau("terrain", ["Type", "Photos", "Rapports"], photos && photos.byKind ? photos.byKind.map(function (r) { return [NOMS_TERRAIN[r.kind] || r.kind, r.photos, r.reports]; }) : []);

    if (!usageOk) {
      ad("usage-msg").textContent = "Le suivi d'usage n'est pas encore activé sur le serveur (table activity_events à créer, voir outils-admin/schema-activite.sql).";
      kpis("usage-kpis", []);
    } else {
      ad("usage-msg").textContent = "Comptage anonyme : seuls le nom de l'écran, de l'outil, du sujet ou du document de la bibliothèque sont enregistrés.";
      kpis("usage-kpis", [["Actions suivies", nb(uT.events)], ["Visiteurs", nb(uT.participants)]]);
    }
    var top = usageOk ? usage.top || [] : [];
    function haut(kind, noms) { return top.filter(function (r) { return r.kind === kind; }).slice(0, 15).map(function (r) { return [noms ? (noms[r.label] || r.label) : r.label, r.n, r.visitors]; }); }
    tableau("usage-types", ["Type", "Actions"], usageOk ? (usage.byKind || []).map(function (r) { return [NOMS_TYPES[r.kind] || r.kind, r.n]; }) : []);
    tableau("usage-ecrans", ["Écran", "Visites", "Visiteurs"], haut("ecran", NOMS_ECRANS));
    tableau("usage-outils", ["Outil", "Ouvertures", "Visiteurs"], haut("outil", NOMS_OUTILS));
    tableau("usage-sujets", ["Sujet", "Lectures", "Visiteurs"], haut("sujet"));
    tableau("usage-docs", ["Document", "Ouvertures", "Visiteurs"], haut("doc"));
    barres("usage-jours", usageOk ? usage.last30Days || [] : [], "events", "Aucune activité sur les 30 derniers jours.");
    ad("tableau").hidden = false;
  }

  /* Charge toutes les statistiques ; renvoie true si le code est accepté et les données affichées. */
  function charger() {
    msgTdb("Chargement…", false);
    return Promise.all([appel("/api/admin/stats"), appel("/api/admin/attempts?limit=" + PAGE),
                        optionnel("/api/admin/checklists"), optionnel("/api/admin/photos"), optionnel("/api/admin/activity")])
      .then(function (r) { afficher(r[0], r[1], r[2], r[3], r[4]); chargerNews(); msgTdb("Données à jour.", false); return true; })
      .catch(function (e) { ad("tableau").hidden = true; msgTdb(erreur(e), true); msgPorte(erreur(e), true); return false; });
  }

  /* ================== DÉMARRAGE ================== */
  var titrePage = document.title;
  function demarrer() {
    try {
      clearTimeout(secours);
      titrePage = document.title;
      var st = document.createElement("style"); st.id = "entree-css"; st.textContent = CSS; document.head.appendChild(st);
      construireTdb();
      construirePorte();
    } catch (e) { liberer(); }   // en cas de souci, l'application s'ouvre normalement
  }
  var feuille = document.createElement("style"); feuille.textContent = CSS.split("}")[0] + "}"; (document.head || racine).appendChild(feuille);   // masque l'application dès maintenant
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer); else demarrer();
})();
