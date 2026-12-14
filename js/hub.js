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
    /* vraies poses de la mascotte (fichiers icons/mascotte-….webp) */
    var MP = "icons/mascotte-";
    var masc = function (nom, cls) { return '<img class="' + cls + '" src="' + MP + nom + '.webp" alt="" decoding="async" onerror="this.style.visibility=\'hidden\'">'; };   // var : visible aussi dans l'écran Risques
    var ARR = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m15 6-6 6 6 6"></path></svg>';
    var CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 6 6 6-6 6"></path></svg>';
    var LOGO = "data:image/jpeg;base64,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";   /* logo principal MY QHSE Afrique */
    var MASCOT = "<svg viewBox=\"150 34 170 226\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"200\" cy=\"248\" rx=\"70\" ry=\"8\" fill=\"#12261e\" opacity=\".14\"></ellipse><g class=\"hub-bob\"><g transform=\"translate(60 6)\">\n<line x1=\"104\" y1=\"160\" x2=\"82\" y2=\"204\" stroke=\"#1f2933\" stroke-width=\"18\" stroke-linecap=\"round\"></line>\n<rect x=\"100\" y=\"130\" width=\"100\" height=\"100\" rx=\"38\" fill=\"#1f2933\"></rect>\n<rect x=\"112\" y=\"148\" width=\"76\" height=\"72\" rx=\"22\" fill=\"#ff7a1a\"></rect>\n<rect x=\"112\" y=\"174\" width=\"76\" height=\"8\" fill=\"#f4f7f5\"></rect><rect x=\"112\" y=\"194\" width=\"76\" height=\"8\" fill=\"#f4f7f5\"></rect>\n<ellipse cx=\"128\" cy=\"232\" rx=\"17\" ry=\"8\" fill=\"#111827\"></ellipse><ellipse cx=\"172\" cy=\"232\" rx=\"17\" ry=\"8\" fill=\"#111827\"></ellipse>\n<line x1=\"196\" y1=\"162\" x2=\"230\" y2=\"140\" stroke=\"#1f2933\" stroke-width=\"18\" stroke-linecap=\"round\"></line>\n<circle cx=\"234\" cy=\"132\" r=\"15\" fill=\"#1f2933\"></circle><rect x=\"228\" y=\"106\" width=\"12\" height=\"26\" rx=\"6\" fill=\"#1f2933\"></rect>\n<circle cx=\"150\" cy=\"92\" r=\"48\" fill=\"#27313d\"></circle>\n<circle cx=\"134\" cy=\"98\" r=\"11\" fill=\"#ffffff\"></circle><circle cx=\"166\" cy=\"98\" r=\"11\" fill=\"#ffffff\"></circle>\n<circle cx=\"136\" cy=\"100\" r=\"5.5\" fill=\"#111827\"></circle><circle cx=\"164\" cy=\"100\" r=\"5.5\" fill=\"#111827\"></circle>\n<circle cx=\"138\" cy=\"98\" r=\"2\" fill=\"#ffffff\"></circle><circle cx=\"166\" cy=\"98\" r=\"2\" fill=\"#ffffff\"></circle>\n<path d=\"M130 118 Q150 140 170 118 Z\" fill=\"#e53935\"></path>\n<path d=\"M102 82 C102 38 198 38 198 82 Z\" fill=\"#f5c518\"></path>\n<rect x=\"144\" y=\"40\" width=\"12\" height=\"30\" rx=\"6\" fill=\"#e0ad00\"></rect>\n<rect x=\"92\" y=\"78\" width=\"116\" height=\"10\" rx=\"5\" fill=\"#e0ad00\"></rect>\n</g></g></svg>";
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

    var TX2 = {
      fr: { news: "Actus", n_vide: "Aucune actualité pour le moment.", n_epingle: "Épinglée", n_lien: "En savoir plus", n_une: "À la une",
        kinds: { info: "Info", conseil: "Conseil", alerte: "Alerte", nouveau: "Nouveau" }, back: "Retour", tip_t: "Conseil du jour", foot: "Prévenir, protéger et progresser ensemble",
        m_assistant: "Assistant", m_documents: "Documents", m_historique: "Historique", m_liens: "Liens utiles",
        m_sujets: "Bibliothèque de sujets", m_glossaire: "Glossaire", m_causes: "Analyse des causes", m_apropos: "À propos de My-QHSE Afrique",
        tips: ["Mets toujours ton casque sur le chantier !", "Un doute sur un risque ? Arrête-toi et signale-le.", "Un poste rangé, c’est moins de chutes.",
          "Lave-toi les mains avant de manger et après le travail.", "Vérifie tes EPI avant de commencer.", "Un presque-accident se déclare : c’est une leçon gratuite.",
          "Trie tes déchets : l’environnement te dit merci.", "Qualité : bien faire dès la première fois."] },
      en: { news: "News", n_vide: "No news yet.", n_epingle: "Pinned", n_lien: "Read more", n_une: "Latest",
        kinds: { info: "Info", conseil: "Tip", alerte: "Alert", nouveau: "New" }, back: "Back", tip_t: "Tip of the day", foot: "Prevent, protect and progress together",
        m_assistant: "Assistant", m_documents: "Documents", m_historique: "History", m_liens: "Useful links",
        m_sujets: "Topic library", m_glossaire: "Glossary", m_causes: "Cause analysis", m_apropos: "About My-QHSE Afrique",
        tips: ["Always wear your helmet on site!", "Unsure about a risk? Stop and report it.", "A tidy workstation means fewer falls.",
          "Wash your hands before eating and after work.", "Check your PPE before you start.", "Report near misses: they are free lessons.",
          "Sort your waste: the environment says thank you.", "Quality: do it right the first time."] }
    };
    ["fr", "en"].forEach(function (l) { Object.keys(TX2[l]).forEach(function (k) { TXT[l][k] = TX2[l][k]; }); });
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
    var tipIdx = Math.floor(Date.now() / 86400000);
    var TIP_POSES = ["epi", "stop", "presente", "index", "tablette", "inquiet", "pouce", "reflexion"];   // une pose par conseil
    function poseTip() { return TIP_POSES[tipIdx % TIP_POSES.length]; }
    function conseil() {
      return '<button type="button" class="hub-tip" id="hub-tip"><span class="hub-tip-m">' + masc(poseTip(), "hub-tip-img") + '</span><span class="hub-tip-b"><small>' + T.tip_t +
        '</small><b aria-live="polite">' + esc(T.tips[tipIdx % T.tips.length]) + '</b></span></button>';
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
      var onglets = [["sel", T.sel], ["actus", T.news], ["out", T.out], ["quiz", T.quiz], ["the", T.the]];
      var h = '<div class="hub-pills" role="tablist">' + onglets.map(function (o) {
        return '<button type="button" role="tab" class="hub-pill' + (o[0] === cur ? " on" : "") + '" aria-selected="' + (o[0] === cur) + '" data-p="' + o[0] + '">' + o[1] + (o[0] === "actus" ? pastille() : "") + '</button>';
      }).join("") + '</div>';
      h += panneau("sel", '<div class="hub-une-zone">' + uneHtml() + '</div>' + rangee(T.h_rec, ["risques", "checklists", "inspection", "incident", "epi"], "out") + rangee(T.h_qz, ["q9001", "q14001", "q45001", "rex"], "quiz") + conseil());
      h += panneau("out", '<div class="hub-grid">' + TOUS_OUTILS.map(carte).join("") + '</div>');
      h += panneau("quiz", '<div class="hub-grid">' + ["q9001", "q14001", "q45001", "rex", "qall"].map(carte).join("") + '</div>');
      h += panneau("the", sujets());
      h += panneau("actus", actusHtml());
      hub.innerHTML = h;
      barre(); renderMenu(); renderSide(); logos(); mascotteHero();
    }

    function allerPanneau(p) {
      cur = p; if (p === "actus") marquerLues();
      Array.prototype.forEach.call(hub.querySelectorAll(".hub-pill"), function (b) {
        var on = b.getAttribute("data-p") === p;
        b.classList.toggle("on", on); b.setAttribute("aria-selected", on ? "true" : "false");
      });
      Array.prototype.forEach.call(hub.querySelectorAll(".hub-pan"), function (d) { d.hidden = d.getAttribute("data-p") !== p; });
    }
    hub.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("#hub-tip")) {
        tipIdx++; var tb = hub.querySelector(".hub-tip-b b"); if (tb) tb.textContent = T.tips[tipIdx % T.tips.length]; var ti = hub.querySelector(".hub-tip-img"); if (ti) { ti.style.visibility = ""; ti.src = MP + poseTip() + ".webp"; } return;
      }
      var b = e.target.closest ? e.target.closest("[data-p],[data-go]") : null;
      if (!b) return;
      allerPanneau(b.getAttribute("data-p") || b.getAttribute("data-go"));
    });


    /* ----- Menu plein écran (remplace le petit menu latéral) ----- */
    var menu = document.createElement("div");
    menu.id = "hub-menu"; menu.className = "hub-menu"; menu.hidden = true;
    menu.setAttribute("role", "dialog"); menu.setAttribute("aria-modal", "true");
    document.body.appendChild(menu);
    function ic(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + d + '</svg>'; }
    var MI = {
      bot: ic('<rect x="4" y="8" width="16" height="12" rx="3"></rect><path d="M12 8V4M9 14h.01M15 14h.01"></path>'),
      doc: ic('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8"></path>'),
      hist: ic('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2"></path>'),
      link: ic('<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"></path>'),
      book: ic('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"></path>'),
      search: ic('<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path>'),
      branch: ic('<path d="M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9"></path>'),
      info: ic('<circle cx="12" cy="12" r="9"></circle><path d="M12 16v-4M12 8h.01"></path>')
    };
    function renderMenu() {
      var rapides = [["assistant", "bot"], ["documents", "doc"], ["historique", "hist"], ["liens", "link"]];
      var rang = function (e, i) { return '<button type="button" class="hm-r" data-ecran="' + e + '"><span class="hm-i">' + MI[i] + '</span><span>' + T["m_" + e] + '</span></button>'; };
      menu.setAttribute("aria-label", T.mnu);
      menu.innerHTML = '<div class="hm-in"><header class="hm-top"><button type="button" class="hm-close" aria-label="' + T.back + '">' + ARR + '</button><img class="hm-logo" src="' + LOGO + '" alt="" width="44" height="44"><h2>My-QHSE <span>Tools</span></h2>' +
        '<button type="button" class="hm-gear" data-ecran="parametres" aria-label="' + T.prm + '">' + ICON.gear + '</button></header>' +
        '<div class="hm-quick">' + rapides.map(function (r) { return '<button type="button" class="hm-q" data-ecran="' + r[0] + '"><span class="hm-c">' + MI[r[1]] + '</span><span>' + T["m_" + r[0]] + '</span></button>'; }).join("") + '</div>' +
        '<hr class="hm-sep"><nav class="hm-list">' + rang("sujets", "book") + rang("glossaire", "search") + rang("causes", "branch") + '<hr class="hm-sep">' + rang("apropos", "info") + '</nav>' +
        masc("marche", "hm-mas") + '<p class="hm-foot">' + T.foot + '</p></div>';
    }
    menu.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".hm-close")) fermerMenu(); });
    function ouvrirMenu() { menu.hidden = false; document.body.classList.add("hub-menu-ouvert"); menu.scrollTop = 0; marquer(); }
    function fermerMenu() { if (menu.hidden) return; menu.hidden = true; document.body.classList.remove("hub-menu-ouvert"); marquer(); }
    menu.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-ecran]")) fermerMenu(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") fermerMenu(); });


    /* ----- Version PC : barre latérale (cachée sur téléphone par hub.css) ----- */
    var side = document.createElement("aside");
    side.id = "hub-side"; side.className = "hub-side";
    document.body.appendChild(side);
    var SI = {
      risques: ic('<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"></path>'),
      quiz: ic('<circle cx="12" cy="12" r="9"></circle><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01"></path>'),
      outils: ic('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"></path>')
    };
    var TOOLSUB = { checklists: 1, inspection: 1, incident: 1, epi: 1, causes: 1, glossaire: 1 };
    function renderSide() {
      var g1 = [["accueil", ICON.apps, T.app], ["risques", SI.risques, T.risques[0]], ["quiz", SI.quiz, T.quiz], ["outils", SI.outils, T.out], ["sujets", MI.book, T.m_sujets], ["assistant", MI.bot, T.m_assistant]];
      var g2 = [["documents", MI.doc, T.m_documents], ["historique", MI.hist, T.m_historique], ["liens", MI.link, T.m_liens]];
      var g3 = [["parametres", ICON.gear, T.prm], ["apropos", MI.info, T.m_apropos]];
      var it = function (x) { return '<button type="button" class="hs-i" data-ecran="' + x[0] + '"><span class="hs-ic">' + x[1] + '</span><span>' + x[2] + '</span></button>'; };
      side.innerHTML = '<div class="hs-brand"><img src="' + LOGO + '" alt="" width="46" height="46"><span>My-QHSE <i>Tools</i></span></div>' +
        '<nav class="hs-nav" aria-label="' + T.mnu + '">' + g1.map(it).join("") + '<hr class="hs-sep">' + g2.map(it).join("") + '<hr class="hs-sep">' + g3.map(it).join("") + '</nav>' +
        '<p class="hs-foot">My-QHSE Afrique<br>' + T.foot + '</p>';
    }
    function marquerSide(s) {
      var k = TOOLSUB[s] ? "outils" : s;
      Array.prototype.forEach.call(side.querySelectorAll(".hs-i"), function (b) {
        var on = b.getAttribute("data-ecran") === k;
        if (b.classList.contains("actif") !== on) { b.classList.toggle("actif", on); if (on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current"); }
      });
    }

    /* ----- Logo principal à la place du bouclier (en-tête + ancien menu) ----- */
    function logos() {
      Array.prototype.forEach.call(document.querySelectorAll(".barre-haut .logo, .tiroir-marque .logo"), function (l) {
        if (!l.querySelector("img")) l.innerHTML = '<img src="' + LOGO + '" alt="MY QHSE Afrique" width="36" height="36">';
      });
    }


    /* mascotte dans la bannière (visible seulement sur grand écran) */
    function mascotteHero() {
      if (hero.querySelector(".hub-hero-m")) return;
      var m = document.createElement("span"); m.className = "hub-hero-m"; m.setAttribute("aria-hidden", "true"); m.innerHTML = masc("presente", "hub-hero-img"); hero.appendChild(m);
    }

    /* ----- Bouton Retour sur tous les écrans (en-tête) + touche retour du téléphone ----- */
    var profondeur = 0;
    var barreIn = document.querySelector(".barre-haut .barre-in");
    var hb = document.createElement("button");
    hb.type = "button"; hb.className = "hub-hback"; hb.hidden = true; hb.innerHTML = ARR;
    if (barreIn) barreIn.insertBefore(hb, barreIn.firstChild);
    function retourArriere() {
      if (profondeur > 0) history.back(); else location.hash = "#accueil";
    }
    hb.addEventListener("click", retourArriere);
    /* avant que le routeur change d'écran, on garde une entrée d'historique : « retour » revient alors à l'écran précédent */
    document.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-ecran]") : null;
      if (!b || b.getAttribute("data-ecran") === ecranCourant()) return;
      try { history.pushState(null, "", location.href); profondeur++; } catch (x) { /* ignoré */ }
    }, true);
    window.addEventListener("popstate", function () { if (profondeur > 0) profondeur--; fermerMenu(); });
    window.addEventListener("hashchange", fermerMenu);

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
      var t = e.target.closest ? e.target.closest("button") : null;
      if (!t) return;
      if (t.id === "nav-menu") { if (menu.hidden) ouvrirMenu(); else fermerMenu(); } else { fermerMenu(); }
    });
    function ecranCourant() { var e = document.querySelector(".ecran:not([hidden])"); return e ? e.id.replace("ecran-", "") : "accueil"; }
    function allume(id, on) { var b = document.getElementById(id); if (b && b.classList.contains("actif") !== !!on) b.classList.toggle("actif", !!on); }
    function marquer() {
      var s = ecranCourant(), ouvert = !menu.hidden;
      marquerSide(s); var cacher = (s === "accueil"); if (hb.hidden !== cacher) hb.hidden = cacher; allume("nav-app", !ouvert && APPS[s]); allume("nav-param", !ouvert && s === "parametres"); allume("nav-menu", ouvert || MENU[s]);
      var m = document.getElementById("nav-menu"); if (m) m.setAttribute("aria-expanded", ouvert ? "true" : "false");
    }
    try { new MutationObserver(marquer).observe(document.body, { attributes: true, subtree: true, attributeFilter: ["hidden", "class"] }); } catch (e) { /* ancien navigateur */ }


    /* ----- Actualités publiées par l'administrateur ----- */
    var API_NEWS = "https://my-qhse-api-ci.myqhse2.workers.dev/api/news", NEWS = [];
    function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignoré */ } }
    try { var copie = JSON.parse(lsGet("qhse_news") || "[]"); if (Array.isArray(copie)) NEWS = copie; } catch (e) { NEWS = []; }
    var VIS = { mascotte: masc("pouce", "hub-ill-img"), risques: PICS.risques, checklists: PICS.checklists, inspection: PICS.inspect, incident: PICS.incident, epi: PICS.outils, quiz: PICS.quiz, env: PICS.env, qualite: PICS.medal, securite: PICS.shield, idee: PICS.bulb };
    function mediaNews(n) {
      if (n.image) return '<img class="hub-n-img" src="' + API_NEWS + '/image?id=' + parseInt(n.id, 10) + '" alt="" loading="lazy" decoding="async">';
      if (n.visuel && Object.prototype.hasOwnProperty.call(VIS, n.visuel)) return '<div class="hub-n-ill hub-ill-' + esc(n.visuel) + '" aria-hidden="true">' + VIS[n.visuel] + '</div>';
      return "";
    }
    function genre(t) { return /^(info|conseil|alerte|nouveau)$/.test(t) ? t : "info"; }
    function dateNews(s) {
      var d = new Date(String(s).replace(" ", "T") + "Z");
      if (isNaN(d.getTime())) return "";
      try { return d.toLocaleDateString(lang() === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return String(s).slice(0, 10); }
    }
    function nonLues() {
      var vu = parseInt(lsGet("qhse_news_vu") || "0", 10) || 0;
      return NEWS.filter(function (n) { return n.id > vu; }).length;
    }
    function pastille() { var n = (cur === "actus") ? 0 : nonLues(); return n > 0 ? '<span class="hub-dot">' + n + '</span>' : ""; }
    function majPastille() {
      var b = hub.querySelector('.hub-pill[data-p="actus"]'); if (!b) return;
      var d = b.querySelector(".hub-dot"); if (d) d.parentNode.removeChild(d);
      b.insertAdjacentHTML("beforeend", pastille());
    }
    function marquerLues() {
      lsSet("qhse_news_vu", String(NEWS.reduce(function (a, n) { return Math.max(a, n.id); }, 0)));
      var d = hub.querySelector('.hub-pill[data-p="actus"] .hub-dot'); if (d) d.parentNode.removeChild(d);
    }
    function uneHtml() {
      if (!NEWS.length) return "";
      var n = NEWS[0], k = genre(n.type);
      return '<button type="button" class="hub-une" data-go="actus"><span class="hub-n-k hub-k-' + k + '">' + esc(T.kinds[k]) + '</span><span class="hub-une-t"><small>' + T.n_une + '</small><b>' + esc(n.titre) + '</b></span>' + CHEV + '</button>';
    }
    function actusHtml() {
      if (!NEWS.length) return '<div class="hub-vide"><span class="hub-vide-m">' + masc("reflexion", "hub-vide-img") + '</span><p>' + T.n_vide + '</p></div>';
      return '<div class="hub-news">' + NEWS.map(function (n) {
        var k = genre(n.type), lien = /^https:\/\/\S+$/.test(n.lien || "") ? '<a class="hub-n-a" href="' + esc(n.lien) + '" target="_blank" rel="noopener noreferrer">' + T.n_lien + '</a>' : "";
        return '<article class="hub-n hub-n-' + k + '">' + mediaNews(n) + '<div class="hub-n-h"><span class="hub-n-k hub-k-' + k + '">' + esc(T.kinds[k]) + '</span>' +
          (n.epingle ? '<span class="hub-n-p">' + T.n_epingle + '</span>' : "") + '<time>' + esc(dateNews(n.date)) + '</time></div>' +
          '<h3>' + esc(n.titre) + '</h3><p>' + esc(n.texte).replace(/\n/g, "<br>") + '</p>' + lien + '</article>';
      }).join("") + '</div>';
    }
    function chargerNews() {
      if (!window.fetch) return;
      fetch(API_NEWS).then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); }).then(function (j) {
        if (!j || !Array.isArray(j.news)) return;
        NEWS = j.news; lsSet("qhse_news", JSON.stringify(NEWS));
        var p = hub.querySelector('.hub-pan[data-p="actus"]'); if (p) p.innerHTML = actusHtml();
        var u = hub.querySelector(".hub-une-zone"); if (u) u.innerHTML = uneHtml();
        if (cur === "actus") marquerLues(); else majPastille();
      }).catch(function () { /* hors ligne : on garde la copie enregistrée */ });
    }
    window.addEventListener("qhse:prefs", render);   // changement de langue
    render();
    chargerNews();
  } catch (err) {
    if (window.console) console.error("hub.js :", err);
  }

  /* ==========================================================
     Écran « Risques » modernisé (d'après la maquette).
     N'ajoute que de l'habillage : app.js garde le calcul, l'historique
     et la matrice ; les champs d'origine (#activite, #danger, #probabilite,
     #gravite, #resultat, #matrice-table…) restent en place.
     ========================================================== */
  try {
    var ec = document.getElementById("ecran-risques"), form = document.getElementById("form-risque");
    var selP = document.getElementById("probabilite"), selG = document.getElementById("gravite"), res = document.getElementById("resultat");
    var carteM = document.getElementById("matrice"), tableM = document.getElementById("matrice-table"), leg = document.getElementById("legende");
    if (!ec || !form || !selP || !selG || !res || !carteM || !tableM) return;
    var R = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + d + '</svg>'; };
    var RI = {
      shield: R('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path>'),
      info: R('<circle cx="12" cy="12" r="9"></circle><path d="M12 16v-4M12 8h.01"></path>'),
      target: R('<circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="4"></circle><path d="M12 1v4M12 19v4M1 12h4M19 12h4"></path>'),
      case: R('<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect x="2" y="6" width="20" height="14" rx="2"></rect>'),
      warn: R('<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"></path>'),
      sliders: R('<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"></path>'),
      bars: R('<path d="M5 21v-6M12 21V9M19 21V4"></path>'),
      calc: R('<rect x="4" y="2" width="16" height="20" rx="2"></rect><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"></path>'),
      trophy: R('<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2z"></path>'),
      grid: R('<rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect>'),
      pin: R('<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"></path><circle cx="12" cy="10" r="3"></circle>'),
      bulb: R('<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"></path>'),
      redo: R('<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"></path>'),
      ok: R('<circle cx="12" cy="12" r="9"></circle><path d="m8 12 3 3 5-6"></path>')
    };
    var $r = function (id) { return document.getElementById(id); };
    var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

    /* 1) Carte d'en-tête + bouton Aide (affiche l'explication et les seuils provisoires) */
    var head = el("div", "rk-head", '<span class="rk-ico">' + RI.shield + '</span><div class="rk-ht"><h2>Matrice des risques 5 × 5</h2><p>Évaluez un risque et découvrez son niveau</p></div>' +
      '<button type="button" class="rk-aide" aria-expanded="false">' + RI.info + '<span>Aide</span></button>');
    ec.insertBefore(head, ec.firstChild);
    head.querySelector(".rk-aide").addEventListener("click", function () {
      var on = ec.classList.toggle("rk-aide-on"); this.setAttribute("aria-expanded", on ? "true" : "false");
    });

    /* 2) Étape 1 : identification */
    var champs = form.querySelectorAll(".field");
    var tab1 = el("div", "rk-tab", RI.target + '<span>1. Identification du risque</span>');
    form.insertBefore(tab1, form.firstChild);
    [["activite", "case", "Activité concernée"], ["danger", "warn", "Danger identifié"]].forEach(function (x) {
      var inp = $r(x[0]); if (!inp) return;
      var f = inp.closest(".field"), lab = f && f.querySelector("label");
      if (lab) lab.textContent = x[2];
      if (f) { f.classList.add("rk-f"); f.insertBefore(el("span", "rk-fi", RI[x[1]]), f.firstChild); }
    });

    /* 3) Étape 2 : évaluation avec boutons P1…P5 et G1…G5 (les listes d'origine restent là, masquées) */
    var rowSel = selP.closest(".row"); if (rowSel) rowSel.classList.add("rk-hide");
    var tab2 = el("div", "rk-tab", RI.sliders + '<span>2. Évaluation</span>');
    var ev = el("div", "rk-ev");
    function panneau(lettre, titre, question, ico, sel) {
      var p = el("div", "rk-pn", '<div class="rk-pt"><span class="rk-pi">' + ico + '</span><div><b>' + titre + '</b><small>' + question + '</small></div></div>' +
        '<div class="rk-ch" role="radiogroup" aria-label="' + titre + '"></div><p class="rk-lab" aria-live="polite"></p>');
      var zone = p.querySelector(".rk-ch");
      for (var i = 1; i <= 5; i++) {
        (function (n) {
          var b = el("button", "rk-c"); b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("aria-checked", "false"); b.textContent = lettre + n;
          b.addEventListener("click", function () { sel.value = String(n); sel.dispatchEvent(new Event("change", { bubbles: true })); synchro(); });
          zone.appendChild(b);
        })(i);
      }
      p._sel = sel; p._l = lettre; return p;
    }
    var pP = panneau("P", "Probabilité (P)", "Quelle est la probabilité ?", RI.bars, selP);
    var pG = panneau("G", "Gravité (G)", "Quelle est la gravité ?", RI.warn, selG);
    ev.appendChild(pP); ev.appendChild(pG);
    var actions = form.querySelector(".actions");
    form.insertBefore(tab2, rowSel || actions); form.insertBefore(ev, rowSel || actions);
    function synchro() {
      [pP, pG].forEach(function (p) {
        var v = p._sel.value, txt = "";
        Array.prototype.forEach.call(p.querySelectorAll(".rk-c"), function (b, i) {
          var on = String(i + 1) === v; b.classList.toggle("on", on); b.setAttribute("aria-checked", on ? "true" : "false");
        });
        if (v && p._sel.selectedIndex > -1) { var m = /^\d+\s*[–-]\s*(.*)$/.exec(p._sel.options[p._sel.selectedIndex].text); txt = p._l + v + (m ? " · " + m[1] : ""); }
        p.querySelector(".rk-lab").textContent = txt;
      });
    }
    form.addEventListener("reset", function () { setTimeout(synchro, 0); setTimeout(function () { tip(null); }, 0); });
    synchro();

    /* 4) Bouton principal */
    var ok = form.querySelector('button[type="submit"]');
    if (ok) { ok.classList.add("rk-calc"); ok.innerHTML = RI.calc + '<span>Calculer le risque</span>'; }
    var raz = form.querySelector('button[type="reset"]'); if (raz) raz.classList.add("rk-raz");

    /* 5) Résultat sous forme de bannière : trophée | score | niveau */
    function tip(txt) { var t = $r("rk-tip"); if (t) t.textContent = txt || "Choisissez une probabilité et une gravité, puis calculez le risque."; }
    var POSE_NIV = { faible: "pouce", modere: "reflexion", eleve: "inquiet", critique: "stop" };   // réaction de la mascotte selon le niveau
    function habiller() {
      if (res.hidden || res.querySelector(".rk-res")) return;
      var ps = res.querySelectorAll("p"); if (ps.length < 2) return;
      var sc = /(\d+)\s*\/\s*25/.exec(ps[0].textContent), nv = /Niveau\s*:\s*(.+?)\s*\(P(\d)\s*[×x]\s*G(\d)\)/.exec(ps[1].textContent);
      if (!sc || !nv) return;
      var id = (/niv-(\w+)/.exec(res.className) || [0, "faible"])[1], action = ps[2] ? ps[2].textContent : "";
      var ico = (id === "eleve" || id === "critique") ? RI.warn : (id === "modere" ? RI.info : RI.ok);
      res.innerHTML = '<div class="rk-res"><span class="rk-tr">' + RI.trophy + '</span><div class="rk-sc"><small>Résultat de l’évaluation</small><b>' + sc[1] + ' / 25</b><i>P' + nv[2] + ' × G' + nv[3] + ' = ' + sc[1] + '</i></div>' +
        '<span class="rk-badge rk-' + id + '">' + ico + '<span>' + nv[1] + '</span></span></div>' + (action ? '<div class="rk-action">' + masc(POSE_NIV[id] || "pouce", "rk-mas") + '<p>' + action + '</p></div>' : "");
      tip(action);
    }
    try { new MutationObserver(habiller).observe(res, { childList: true, attributes: true, attributeFilter: ["hidden"] }); } catch (e) { /* ancien navigateur */ }

    /* 6) Étape 3 : matrice + position + légende à côté */
    var h2m = $r("t-mat");
    if (h2m) {
      h2m.textContent = "3. Matrice des risques 5 × 5";
      var mh = el("div", "rk-mh"), pos = el("span", "rk-pos", RI.pin + '<span></span>'); pos.hidden = true;
      h2m.parentNode.insertBefore(mh, h2m); mh.appendChild(el("span", "rk-ico rk-ico-s", RI.grid)); mh.appendChild(h2m); mh.appendChild(pos);
      var majPos = function () {
        var td = tableM.querySelector("td.actif"), m = td && /Probabilité (\d), gravité (\d)/.exec(td.getAttribute("aria-label") || "");
        pos.hidden = !m; if (m) pos.querySelector("span").textContent = "Position : P" + m[1] + " × G" + m[2];
      };
      try { new MutationObserver(majPos).observe(tableM, { childList: true, subtree: true }); } catch (e) { /* ignoré */ }
      majPos();
    }
    var zoneT = tableM.closest(".scroll");
    if (zoneT && leg) { var mx = el("div", "rk-mx"); zoneT.parentNode.insertBefore(mx, zoneT); mx.appendChild(zoneT); mx.appendChild(leg); }

    /* 7) Pied : conseil + nouvelle évaluation */
    var pied = el("div", "rk-foot", '<p class="rk-tip">' + RI.bulb + '<span id="rk-tip"></span></p><button type="button" class="rk-new">' + RI.redo + '<span>Nouvelle évaluation</span></button>');
    carteM.parentNode.insertBefore(pied, carteM.nextSibling);
    tip(null);
    pied.querySelector(".rk-new").addEventListener("click", function () {
      form.reset();
      var y = form.getBoundingClientRect().top + window.pageYOffset - 70; window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    });
    habiller();
  } catch (err2) {
    if (window.console) console.error("hub.js (risques) :", err2);
  }
})();
