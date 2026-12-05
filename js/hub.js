/* ==========================================================
   My-QHSE Tools – hub.js : nouvel accueil « Applications »
   (onglets Sélection / Outils / Quiz / Thèmes, cartes illustrées)
   + barre du bas flottante à 3 boutons : Paramètres / Applications / Menu.
   Fichier AJOUTÉ : il ne modifie aucun autre module. Les anciennes cartes
   de l'accueil restent dans la page (simplement masquées par hub.css).
   Pour tout annuler : retirez les 2 lignes hub.css / hub.js de index.html.
   ========================================================== */
(function () {
  "use strict";
  try {
    var nav = document.querySelector("nav.onglets");
    var accueil = document.getElementById("ecran-accueil");
    var hero = accueil && accueil.querySelector(".accueil-hero");
    if (!nav || !hero) return;

    var PICS = {"risques": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" style=\"overflow:visible\"><rect x=\"34\" y=\"34\" width=\"24\" height=\"24\" rx=\"6\" fill=\"#ffd23f\"></rect><rect x=\"62\" y=\"34\" width=\"24\" height=\"24\" rx=\"6\" fill=\"#ff9f1c\"></rect><rect x=\"90\" y=\"34\" width=\"24\" height=\"24\" rx=\"6\" fill=\"#e63946\"></rect><rect x=\"34\" y=\"62\" width=\"24\" height=\"24\" rx=\"6\" fill=\"#9ad94f\"></rect><rect x=\"62\" y=\"62\" width=\"24\" height=\"24\" rx=\"6\" fill=\"#ffd23f\"></rect><rect x=\"90\" y=\"62\" width=\"24\" height=\"24\" rx=\"6\" fill=\"#ff9f1c\"></rect><rect x=\"34\" y=\"90\" width=\"24\" height=\"24\" rx=\"6\" fill=\"#4cc36b\"></rect><rect x=\"62\" y=\"90\" width=\"24\" height=\"24\" rx=\"6\" fill=\"#9ad94f\"></rect><rect x=\"90\" y=\"90\" width=\"24\" height=\"24\" rx=\"6\" fill=\"#ffd23f\"></rect><path d=\"M26 6 L52 52 H0 Z\" fill=\"#ffc928\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><rect x=\"24.5\" y=\"22\" width=\"3\" height=\"16\" rx=\"1.5\" fill=\"#12261e\"></rect><circle cx=\"26\" cy=\"44\" r=\"2.4\" fill=\"#12261e\"></circle></svg>", "checklists": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" style=\"overflow:visible\"><rect x=\"20\" y=\"14\" width=\"76\" height=\"98\" rx=\"10\" fill=\"#ffffff\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"42\" y=\"6\" width=\"32\" height=\"16\" rx=\"6\" fill=\"#a1785f\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M32 46 l6 6 l11 -12\" fill=\"none\" stroke=\"#2e9a4a\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><rect x=\"60\" y=\"44\" width=\"26\" height=\"7\" rx=\"3.5\" fill=\"#c9d3ce\"></rect><path d=\"M32 70 l6 6 l11 -12\" fill=\"none\" stroke=\"#2e9a4a\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><rect x=\"60\" y=\"68\" width=\"26\" height=\"7\" rx=\"3.5\" fill=\"#c9d3ce\"></rect><path d=\"M32 94 l6 6 l11 -12\" fill=\"none\" stroke=\"#2e9a4a\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><rect x=\"60\" y=\"92\" width=\"26\" height=\"7\" rx=\"3.5\" fill=\"#c9d3ce\"></rect><g transform=\"rotate(32 100 90)\"><rect x=\"94\" y=\"56\" width=\"13\" height=\"46\" rx=\"3\" fill=\"#ffc928\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M94 102 l6.5 13 l6.5 -13z\" fill=\"#f4d9b8\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path></g></svg>", "quiz": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" style=\"overflow:visible\"><path d=\"M36 14 H84 A22 22 0 0 1 106 36 V58 A22 22 0 0 1 84 80 H58 L36 102 V80 A22 22 0 0 1 14 58 V36 A22 22 0 0 1 36 14 Z\" fill=\"#ffffff\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><text x=\"60\" y=\"64\" text-anchor=\"middle\" font-size=\"46\" font-weight=\"800\" font-family=\"Roboto,system-ui,sans-serif\" fill=\"#6c4cf0\">?</text><path d=\"M108 -4 l3.5 9 9 3.5 -9 3.5 -3.5 9 -3.5 -9 -9 -3.5 9 -3.5z\" fill=\"#ffc928\"></path><path d=\"M10 94 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z\" fill=\"#ff7a1a\"></path></svg>", "outils": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" style=\"overflow:visible\"><line x1=\"26\" y1=\"112\" x2=\"86\" y2=\"64\" stroke=\"#12261e\" stroke-width=\"18\" stroke-linecap=\"round\"></line><line x1=\"26\" y1=\"112\" x2=\"86\" y2=\"64\" stroke=\"#cfd8d4\" stroke-width=\"11\" stroke-linecap=\"round\"></line><circle cx=\"90\" cy=\"60\" r=\"15\" fill=\"#cfd8d4\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"90\" cy=\"60\" r=\"5\" fill=\"#ffffff\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M12 62 C12 22 92 22 92 62 Z\" fill=\"#ffc928\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><rect x=\"44\" y=\"20\" width=\"14\" height=\"26\" rx=\"7\" fill=\"#f0a800\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"4\" y=\"60\" width=\"96\" height=\"14\" rx=\"7\" fill=\"#f0a800\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect></svg>", "env": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" style=\"overflow:visible\"><circle cx=\"58\" cy=\"64\" r=\"42\" fill=\"#4cc3ff\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M28 52 C36 36 52 40 56 50 C52 60 44 64 38 78 C28 72 24 62 28 52Z\" fill=\"#2e9a4a\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M70 46 C82 40 94 50 92 62 C86 62 80 70 76 84 C68 72 64 56 70 46Z\" fill=\"#2e9a4a\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M92 8 C116 10 120 38 98 48 C84 40 82 22 92 8Z\" fill=\"#7ed957\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M96 14 C98 26 100 34 98 44\" fill=\"none\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path></svg>", "incident": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" style=\"overflow:visible\"><path d=\"M32 84 C32 38 88 38 88 84 Z\" fill=\"#ff5a36\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M45 76 C45 60 53 53 62 52\" fill=\"none\" stroke=\"#ffd9cf\" stroke-width=\"5\" stroke-linecap=\"round\"></path><rect x=\"20\" y=\"84\" width=\"80\" height=\"22\" rx=\"6\" fill=\"#33453d\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><g stroke=\"#ffc928\" stroke-width=\"5\" stroke-linecap=\"round\"><line x1=\"60\" y1=\"24\" x2=\"60\" y2=\"10\"></line><line x1=\"24\" y1=\"36\" x2=\"14\" y2=\"26\"></line><line x1=\"96\" y1=\"36\" x2=\"106\" y2=\"26\"></line></g></svg>", "medal": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" style=\"overflow:visible\"><path d=\"M40 70 L28 112 L48 102 L58 116 L64 76Z\" fill=\"#e63946\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M80 70 L92 112 L72 102 L62 116 L56 76Z\" fill=\"#2f7fe0\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"60\" cy=\"46\" r=\"36\" fill=\"#ffc928\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"60\" cy=\"46\" r=\"24\" fill=\"#ffe27a\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M47 47 l9 9 l17 -19\" fill=\"none\" stroke=\"#12261e\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>", "shield": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" style=\"overflow:visible\"><path d=\"M60 6 L104 22 V58 C104 88 86 106 60 116 C34 106 16 88 16 58 V22 Z\" fill=\"#2f7fe0\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M38 60 l15 15 l28 -30\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>", "bulb": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" style=\"overflow:visible\"><circle cx=\"60\" cy=\"52\" r=\"30\" fill=\"#ffe27a\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><rect x=\"46\" y=\"80\" width=\"28\" height=\"11\" rx=\"4\" fill=\"#cfd8d4\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"51\" y=\"93\" width=\"18\" height=\"9\" rx=\"4\" fill=\"#9aa7a1\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M51 64 l9 -14 l9 14\" fill=\"none\" stroke=\"#ff9f1c\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><g stroke=\"#ff9f1c\" stroke-width=\"5\" stroke-linecap=\"round\"><line x1=\"60\" y1=\"8\" x2=\"60\" y2=\"0\"></line><line x1=\"22\" y1=\"22\" x2=\"16\" y2=\"16\"></line><line x1=\"98\" y1=\"22\" x2=\"104\" y2=\"16\"></line><line x1=\"12\" y1=\"52\" x2=\"4\" y2=\"52\"></line><line x1=\"108\" y1=\"52\" x2=\"116\" y2=\"52\"></line></g></svg>", "inspect": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\" style=\"overflow:visible\"><rect x=\"14\" y=\"8\" width=\"64\" height=\"88\" rx=\"8\" fill=\"#ffffff\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"26\" y=\"28\" width=\"40\" height=\"6\" rx=\"3\" fill=\"#c9d3ce\"></rect><rect x=\"26\" y=\"44\" width=\"28\" height=\"6\" rx=\"3\" fill=\"#c9d3ce\"></rect><rect x=\"26\" y=\"60\" width=\"34\" height=\"6\" rx=\"3\" fill=\"#c9d3ce\"></rect><circle cx=\"72\" cy=\"76\" r=\"24\" fill=\"#4cc3ff\" fill-opacity=\".35\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><line x1=\"90\" y1=\"94\" x2=\"110\" y2=\"114\" stroke=\"#12261e\" stroke-width=\"11\" stroke-linecap=\"round\"></line><path d=\"M62 68 q6 -8 14 -6\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"4\" stroke-linecap=\"round\"></path></svg>", "book": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\" style=\"overflow:visible\"><path d=\"M60 30 C46 20 26 20 10 26 V94 C26 88 46 88 60 98 Z\" fill=\"#ffffff\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M60 30 C74 20 94 20 110 26 V94 C94 88 74 88 60 98 Z\" fill=\"#dff3ff\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><text x=\"35\" y=\"70\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"800\" font-family=\"Roboto,system-ui,sans-serif\" fill=\"#2f7fe0\">A</text><text x=\"85\" y=\"70\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"800\" font-family=\"Roboto,system-ui,sans-serif\" fill=\"#e63946\">Z</text></svg>", "robot": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\" style=\"overflow:visible\"><line x1=\"60\" y1=\"34\" x2=\"60\" y2=\"16\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></line><circle cx=\"60\" cy=\"12\" r=\"7\" fill=\"#ff5a36\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><rect x=\"14\" y=\"52\" width=\"12\" height=\"24\" rx=\"5\" fill=\"#cfd8d4\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"94\" y=\"52\" width=\"12\" height=\"24\" rx=\"5\" fill=\"#cfd8d4\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"24\" y=\"34\" width=\"72\" height=\"62\" rx=\"18\" fill=\"#ffffff\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><circle cx=\"44\" cy=\"62\" r=\"9\" fill=\"#2f7fe0\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"76\" cy=\"62\" r=\"9\" fill=\"#2f7fe0\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"46\" cy=\"60\" r=\"2.5\" fill=\"#ffffff\"></circle><circle cx=\"78\" cy=\"60\" r=\"2.5\" fill=\"#ffffff\"></circle><path d=\"M46 80 Q60 90 74 80\" fill=\"none\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path></svg>", "folder": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\" style=\"overflow:visible\"><path d=\"M8 32 H42 L52 44 H112 V100 H8 Z\" fill=\"#f0a800\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><rect x=\"22\" y=\"26\" width=\"62\" height=\"40\" rx=\"4\" fill=\"#ffffff\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"32\" y=\"38\" width=\"38\" height=\"5\" rx=\"2.5\" fill=\"#c9d3ce\"></rect><rect x=\"32\" y=\"49\" width=\"26\" height=\"5\" rx=\"2.5\" fill=\"#c9d3ce\"></rect><path d=\"M8 52 H112 V100 H8 Z\" fill=\"#ffc928\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path></svg>", "fish": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" focusable=\"false\" style=\"overflow:visible\"><path d=\"M10 62 H88\" fill=\"none\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M88 42 L112 62 L88 82 Z\" fill=\"#2f7fe0\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M30 62 L18 30 M54 62 L42 30 M30 62 L18 94 M54 62 L42 94\" fill=\"none\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"18\" cy=\"28\" r=\"7\" fill=\"#ffc928\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"42\" cy=\"28\" r=\"7\" fill=\"#ff7a1a\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"18\" cy=\"96\" r=\"7\" fill=\"#4cc36b\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"42\" cy=\"96\" r=\"7\" fill=\"#e63946\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle></svg>", "bulb2": "<svg viewBox=\"0 0 120 120\" aria-hidden=\"true\" style=\"overflow:visible\"><circle cx=\"60\" cy=\"52\" r=\"30\" fill=\"#ffe27a\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><rect x=\"46\" y=\"80\" width=\"28\" height=\"11\" rx=\"4\" fill=\"#cfd8d4\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"51\" y=\"93\" width=\"18\" height=\"9\" rx=\"4\" fill=\"#9aa7a1\" stroke=\"#12261e\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M51 64 l9 -14 l9 14\" fill=\"none\" stroke=\"#ff9f1c\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><g stroke=\"#ff9f1c\" stroke-width=\"5\" stroke-linecap=\"round\"><line x1=\"60\" y1=\"8\" x2=\"60\" y2=\"0\"></line><line x1=\"22\" y1=\"22\" x2=\"16\" y2=\"16\"></line><line x1=\"98\" y1=\"22\" x2=\"104\" y2=\"16\"></line><line x1=\"12\" y1=\"52\" x2=\"4\" y2=\"52\"></line><line x1=\"108\" y1=\"52\" x2=\"116\" y2=\"52\"></line></g></svg>"};
    var CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 6 6 6-6 6"></path></svg>';
    var ICON = {
      gear: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
      apps: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="7" height="7" rx="2"></rect><rect x="14" y="3" width="7" height="7" rx="2"></rect><rect x="3" y="14" width="7" height="7" rx="2"></rect><rect x="14" y="14" width="7" height="7" rx="2"></rect></svg>',
      menu: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 6h16M4 12h16M4 18h16"></path></svg>'
    };

    var TXT = {
      fr: { app: "Applications", prm: "Paramètres", mnu: "Menu", sel: "Sélection", out: "Outils", quiz: "Quiz", the: "Thèmes",
        h_rec: "Outils recommandés", h_qz: "Quiz populaires", h_the: "Bibliothèque de sujets", open: "Ouvrir",
        n_sujets: function (n) { return n + " sujets"; },
        risques: ["Risques", "Calculateur"], checklists: ["Checklists", "Contrôles"], inspection: ["Inspection", "Terrain"],
        incident: ["Incident", "Déclaration"], epi: ["EPI", "Registre"], causes: ["Causes", "Analyse"], glossaire: ["Glossaire", "Définitions"],
        assistant: ["Assistant", "Questions"], documents: ["Documents", "Fichiers"],
        q9001: ["ISO 9001", "Qualité"], q14001: ["ISO 14001", "Environnement"], q45001: ["ISO 45001", "Sécurité"],
        rex: ["REX", "Retour d’expérience"], qall: ["Tous les quiz", "Par thème"] },
      en: { app: "Apps", prm: "Settings", mnu: "Menu", sel: "Featured", out: "Tools", quiz: "Quiz", the: "Topics",
        h_rec: "Recommended tools", h_qz: "Popular quizzes", h_the: "Topic library", open: "Open",
        n_sujets: function (n) { return n + " topics"; },
        risques: ["Risks", "Calculator"], checklists: ["Checklists", "Checks"], inspection: ["Inspection", "Field"],
        incident: ["Incident", "Report"], epi: ["PPE", "Register"], causes: ["Causes", "Analysis"], glossaire: ["Glossary", "Definitions"],
        assistant: ["Assistant", "Questions"], documents: ["Documents", "Files"],
        q9001: ["ISO 9001", "Quality"], q14001: ["ISO 14001", "Environment"], q45001: ["ISO 45001", "Safety"],
        rex: ["REX", "Lessons learned"], qall: ["All quizzes", "By topic"] }
    };
    /* id de carte -> écran à ouvrir + illustration */
    var CARTES = {
      risques: ["risques", "risques"], checklists: ["checklists", "checklists"], inspection: ["inspection", "inspect"],
      incident: ["incident", "incident"], epi: ["epi", "outils"], causes: ["causes", "fish"], glossaire: ["glossaire", "book"],
      assistant: ["assistant", "robot"], documents: ["documents", "folder"],
      q9001: ["quiz", "medal"], q14001: ["quiz", "env"], q45001: ["quiz", "shield"], rex: ["quiz", "bulb"], qall: ["quiz", "quiz"]
    };
    var TOUS_OUTILS = ["risques", "checklists", "inspection", "incident", "epi", "causes", "glossaire", "assistant", "documents"];
    var APPS = { accueil: 1, risques: 1, quiz: 1, sujets: 1, outils: 1, assistant: 1, checklists: 1, inspection: 1, incident: 1, epi: 1, causes: 1, glossaire: 1 };
    var MENU = { documents: 1, historique: 1, liens: 1, apropos: 1 };

    var T = TXT.fr, cur = "sel";
    var hub = document.createElement("section");
    hub.className = "hub";
    hub.id = "hub";
    hero.insertAdjacentElement("afterend", hub);

    function lang() {
      try { var l = window.QHSEPrefs && window.QHSEPrefs.langue(); if (l) return l === "en" ? "en" : "fr"; } catch (e) { /* ignoré */ }
      return String(document.documentElement.lang || "fr").slice(0, 2) === "en" ? "en" : "fr";
    }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

    function carte(id) {
      var c = CARTES[id], x = T[id];
      return '<a class="hub-c" href="#' + c[0] + '" data-ecran="' + c[0] + '"><span class="hub-t">' + PICS[c[1]] + '</span><b>' + x[0] + '</b><span class="hub-s">' + x[1] + '</span><span class="hub-o">' + T.open + '</span></a>';
    }
    function rangee(titre, ids, va) {
      return '<div class="hub-st"><button type="button" class="hub-h" data-go="' + va + '">' + titre + CHEV + '</button></div><div class="hub-row">' + ids.map(carte).join("") + '</div>';
    }
    function panneau(id, html) {
      return '<div class="hub-pan" role="tabpanel" data-p="' + id + '"' + (id === cur ? "" : " hidden") + '>' + html + '</div>';
    }
    function sujets() {
      var l = (typeof SUJETS !== "undefined" && SUJETS && SUJETS.length) ? SUJETS : [];
      var h = '<a class="hub-lead" href="#sujets" data-ecran="sujets"><span class="hub-t">' + PICS.book + '</span><span><b>' + T.h_the + '</b><span class="hub-s">' + T.n_sujets(l.length) + '</span></span></a>';
      return h + '<div class="hub-list">' + l.map(function (s) {
        return '<a class="hub-r" href="#sujets" data-ecran="sujets"><i>' + esc(s.id) + '</i><span>' + esc(s.titre) + '</span>' + CHEV + '</a>';
      }).join("") + '</div>';
    }

    function render() {
      T = TXT[lang()];
      var onglets = [["sel", T.sel], ["out", T.out], ["quiz", T.quiz], ["the", T.the]];
      var h = '<div class="hub-pills" role="tablist">' + onglets.map(function (o) {
        return '<button type="button" role="tab" class="hub-pill' + (o[0] === cur ? " on" : "") + '" aria-selected="' + (o[0] === cur) + '" data-p="' + o[0] + '">' + o[1] + '</button>';
      }).join("") + '</div>';
      h += panneau("sel", rangee(T.h_rec, ["risques", "checklists", "inspection", "incident", "epi"], "out") + rangee(T.h_qz, ["q9001", "q14001", "q45001", "rex"], "quiz"));
      h += panneau("out", '<div class="hub-grid">' + TOUS_OUTILS.map(carte).join("") + '</div>');
      h += panneau("quiz", '<div class="hub-grid">' + ["q9001", "q14001", "q45001", "rex", "qall"].map(carte).join("") + '</div>');
      h += panneau("the", sujets());
      hub.innerHTML = h;
      barre();
    }

    function allerPanneau(p) {
      cur = p;
      Array.prototype.forEach.call(hub.querySelectorAll(".hub-pill"), function (b) {
        var on = b.getAttribute("data-p") === p;
        b.classList.toggle("on", on); b.setAttribute("aria-selected", on ? "true" : "false");
      });
      Array.prototype.forEach.call(hub.querySelectorAll(".hub-pan"), function (d) { d.hidden = d.getAttribute("data-p") !== p; });
    }
    hub.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-p],[data-go]") : null;
      if (!b) return;
      allerPanneau(b.getAttribute("data-p") || b.getAttribute("data-go"));
    });

    /* ----- barre du bas flottante ----- */
    function bouton(id, ecran, ico, txt) {
      return '<button type="button" class="onglet" id="' + id + '" data-ecran="' + ecran + '"><span class="hb">' + ico + '</span><span>' + txt + '</span></button>';
    }
    function barre() {
      nav.className = "onglets hub-nav";
      nav.innerHTML = bouton("nav-param", "parametres", ICON.gear, T.prm) + bouton("nav-app", "accueil", ICON.apps, T.app) +
        '<button type="button" class="onglet" id="nav-menu" aria-controls="tiroir" aria-expanded="false"><span class="hb">' + ICON.menu + '</span><span>' + T.mnu + '</span></button>';
      marquer();
    }
    nav.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("#nav-menu")) {   // le bouton « Menu » ouvre le menu latéral existant
        var b = document.getElementById("btn-menu"); if (b) b.click();
      }
    });
    function ecranCourant() { var e = document.querySelector(".ecran:not([hidden])"); return e ? e.id.replace("ecran-", "") : "accueil"; }
    function allume(id, on) { var b = document.getElementById(id); if (b && b.classList.contains("actif") !== !!on) b.classList.toggle("actif", !!on); }
    function marquer() {
      var s = ecranCourant(), ouvert = document.body.classList.contains("tiroir-ouvert");
      allume("nav-app", !ouvert && APPS[s]); allume("nav-param", !ouvert && s === "parametres"); allume("nav-menu", ouvert || MENU[s]);
      var m = document.getElementById("nav-menu"); if (m) m.setAttribute("aria-expanded", ouvert ? "true" : "false");
    }
    try { new MutationObserver(marquer).observe(document.body, { attributes: true, subtree: true, attributeFilter: ["hidden", "class"] }); } catch (e) { /* ancien navigateur */ }

    window.addEventListener("qhse:prefs", render);   // changement de langue
    render();
  } catch (err) {
    if (window.console) console.error("hub.js :", err);
  }
})();
