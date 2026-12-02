/* MNEMORTHO v24 — app.js (assemblé) */
/* ============================================================
   MNEMORTHO — programme de l'application
   L'orthographe à travers la mémoire, du CE1 à la 3e.
   Même ossature que MNEMOSCIENCES, MNEMOMATHS et MNEMOGRAM (bandeau, ambiances, comptes, scores, bilan).
   Deux parties : l'orthographe lexicale (les mots, leur histoire, leur formation, les mots difficiles
   à retenir) et l'orthographe grammaticale (les dix règles de la fiche commune de Stéphane).
   ============================================================ */
'use strict';

/* Numéro de version affiché à l'écran (bandeau du haut) : à augmenter à chaque modification.
   v1 : l'ossature (copie de MNEMOSCIENCES v13 : hors connexion, menu ☰ sur smartphone, atelier de prononciation commun),
        les personnages, la mosaïque, et tout le CE1 – CE2 : lettres muettes, familles de mots, sons, h, ph et accent
        circonflexe, homophones, dictée de mots ; homophones a/à…, règles 1, 2, 3, 5 ; le texte à corriger (étiquettes
        verte et rouge) ; bilans et quiz de cours.
   v2 : les images de la mosaïque sont trouvées aussi dans un dossier « mosaïque » (avec tréma), comme sur GitHub.
   v3 : les deux boutons de l'accueil ont la même taille ; tout le CM1 – CM2 : préfixes et suffixes, mots latins et grecs,
        consonnes doubles, homophones lexicaux, dictée de mots ; homophones ou/où, la/là…, règles 1, 2, 3, 4, 5, 7, 8 et 9 ;
        quatre textes à corriger de quinze fautes (Verne, Malot, Kipling, Daudet) ; bilans et quiz de cours.
   v4 : règle 1 du CM : la phrase avec « pleuvoir » enlevée, « lisais » et « dormais » remplacés par des verbes en -er
        (regardais, jouais) ; les fiches complétées pour le CM.
   v5 : une trentaine de questions dans chaque exercice du CE et du CM (au lieu de 12 à 25 pour certains).
   v6 : toute la 6e – 5e : radicaux latins et grecs, suffixes, accents, paronymes, pluriels difficiles, dictée de mots ;
        homophones du collège, règles 1 à 10 (dont les nouvelles règles 6 et 10) ; quatre textes à corriger de dix-huit
        fautes (Hugo, Dumas, Homère, Stevenson) ; bilans et quiz de cours.
   v7 : toute la 4e – 3e (doublets, préfixes savants, familles irrégulières, paronymes, nombres, dictée de mots ;
        homophones difficiles et dix règles ; quatre textes de vingt fautes : Maupassant, Zola, Mérimée, Hugo).
        Dans les textes à corriger, chaque faute a son explication concrète, écrite à côté et lue par la voix.
        Les cases où l'on écrit sont en noir sur fond blanc dans toutes les ambiances.
        Après chaque réponse, le mot s'écrit sur le tableau (lettres difficiles en rouge vif) et l'explication aussi.
   v8 : les quiz de cours d'orthographe lexicale réécrits en phrases, avec le vocabulaire à retenir (radical, préfixe,
        suffixe, dérivation, famille de mots, étymologie) ; les explications des dictées de mots rédigées en phrases
        qui disent d'où vient le mot (son étymologie) ou comment il est formé. Premier dessin associatif (le hibou sur son H).
   v9 : les explications des exercices d'orthographe lexicale du CE, du CM et de 6e – 5e réécrites en phrases, avec
        le vocabulaire à retenir (radical, préfixe, suffixe, étymologie, famille de mots, homophone).
   v10 : trente-cinq dessins associatifs sur le tableau (la forêt sous son accent, la trompe de l'éléphant en ph,
        la queue du chat en t…), qui attachent au mot sa lettre difficile.
   v11 : lettres muettes : le mot cité entre guillemets, et la lettre muette en rouge dans tous les mots de la famille
        (« tar(d) », « tar(d)er », « en retar(d) ») ; les mots cités dans les explications en jaune.
   v12 : sur le tableau, trois signes seulement : tout en blanc, les mots cités entre guillemets, le jaune réservé aux
        mots du cours (radical, préfixe, famille…, les notions des quiz), le rouge aux lettres difficiles ; une
        légende le rappelle sous la consigne de chaque exercice.
   v13 : dans l'explication, les mêmes lettres rouges que sur le mot du tableau (dans le mot, sa famille, le morceau
        étudié) ; les lettres citées entre guillemets (le « h ») ; guillemets insécables (jamais seuls en bout de ligne) ;
        la voix ne lit plus les guillemets ; « orthographe lexicale » au lieu d'« écriture » ; poisson/poison : paronymes ;
        les sorciers parlent dans la marge de droite, plus sur le tableau.
   v14 : la voix ne coupe plus les mots dont un morceau est en gras ou en rouge (« lait-ier » : elle lisait « lai… t… ier »).
   v15 : la voix a sa propre version des explications d'orthographe lexicale, en phrases (CE pour commencer) ;
        au tableau, les mots donnés en exemple après « : » ou « comme dans » reçoivent leurs guillemets.
   v16 : pas de rouge quand la question porte sur le sens ou la formation du mot (famille, radical, contraire…) ;
        pas de guillemets sur une lettre du titre coupée par le trou (« la m…son »).
   v17 : quiz de cours : la réponse (une notion) n'est jamais en rouge, elle est en jaune, et séparée du mot d'avant.
   v18 : la voix explique en phrases toutes les explications d'orthographe lexicale de 4e – 3e (synonyme : pourquoi les deux y…).
   v19 : option gaucher (marge à gauche), dans 🎨, commune aux applications MNEMO.
   v20 : questions d'étymologie 4e – 3e reformulées par Stéphane (« Quel est le mot savant de la même famille ? »).
   v21 : la question sur « évêque » reprend la même forme.
   v22 : Mon compte prend le même chemin que dans Mnemart (accueil du compte, paramètres techniques, personnalisation, fiche du joueur, scores).
   v23 : bilan 2 en orthographe lexicale, à chaque niveau : le test de rapidité (le mot s'affiche 2, 5 ou 10 secondes, puis on l'écrit de mémoire).
   v24 : test de rapidité : le choix des secondes reste dans la marge pendant la partie, pour en changer sans revenir au début. */
const APP_VERSION = 'v24';

const $ = (id) => document.getElementById(id);
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const fmtPts = (n) => String(Math.round((n || 0) * 10) / 10).replace('.', ',');
const capitalize = (t) => t.charAt(0).toUpperCase() + t.slice(1);
/* espaces insécables à la française (guillemets, ! ? : ;) */
const nbspFr = (h) => String(h).replace(/« /g, '« ').replace(/ »/g, ' »').replace(/ ([!?:;])/g, ' $1');

/* ------------------------------------------------------------
   LES QUATRE PERSONNAGES (dessins originaux, dans l'esprit d'une école de sorciers)
   Deux gentils : Maître Plume et Dame Loupe. Deux grincheux : Maître Pâté (la tache d'encre) et Dame Étourderie.
   Trois sortes de messages par personnage :
   - « messages » : pour tout le monde (joueur sans compte) ;
   - « perso » : avec le prénom de l'enfant ({E}) ;
   - « famille » : avec un adulte de la fiche ({adulte} = « ton papa Marc », {Adulte} = « Ton papa Marc »,
     {fier} = fier / fière selon l'adulte).
   {rep} = la bonne réponse (« beaucoup », « ses »).
   ------------------------------------------------------------ */
const CHARACTERS = {
  plume: {
    nom: 'Maître Plume', camp: 'good', voix: 'homme',
    messages: [
      'Bravo ! C\'est bien {rep} !',
      'Magnifique ! Ma plume en frétille de joie !',
      'Exactement ! {Rep}, tu l\'as trouvé !',
      'Quelle mémoire ! Je suis fier de toi.',
      'Parfait ! Pas une seule faute !',
    ],
    perso: [
      '{E}, c\'est parfait, tu as réussi !',
      '{E}, tu as une orthographe de champion !',
      'Bravo {E} ! C\'est bien {rep} !',
      'Bien observé, {E} !',
    ],
    famille: [
      'Bravo {E} ! {Adulte} sera {fier} de toi !',
      '{Adulte} sera très {fier} de toi, {E} !',
    ],
  },
  loupe: {
    nom: 'Dame Loupe', camp: 'good', voix: 'femme',
    messages: [
      'Bravo ! C\'est bien {rep} !',
      'Formidable ! Tu deviens un vrai as de l\'orthographe !',
      'Oui ! {Rep} ! Tu as tout compris.',
      'Superbe ! Continue comme ça !',
      'Excellent ! Aucune faute n\'échappe à ta loupe !',
    ],
    perso: [
      '{E}, c\'est parfait, tu as réussi !',
      'Formidable, {E} ! C\'est bien {rep} !',
      '{E}, tu es une vraie tête chercheuse !',
      'Superbe, {E} ! Continue comme ça !',
    ],
    famille: [
      '{Adulte} sera très {fier} de toi, {E} !',
      'Bravo {E} ! Il faudra raconter ça à {adulte} !',
    ],
  },
  pate: {
    nom: 'Maître Pâté', camp: 'bad', voix: 'homme',
    messages: [
      'Splotch… Ce n\'est pas ça. Réfléchis encore et recommence.',
      'Grrr… Raté ! Mais je suis sûr que tu peux trouver.',
      'Pas tout à fait… Allez, encore un petit effort !',
      'Tss tss… Relis bien, tu vas y arriver.',
    ],
    perso: [
      'Splotch… Ce n\'est pas ça, {E}. Réfléchis encore et recommence.',
      'Grrr… Raté, {E} ! Mais je suis sûr que tu peux trouver.',
      'Allez {E}, encore un petit effort !',
    ],
    famille: [
      'Pas tout à fait, {E}… {Adulte} sait que tu peux trouver !',
    ],
  },
  etourdie: {
    nom: 'Dame Étourderie', camp: 'bad', voix: 'femme',
    messages: [
      'Oh là là… Ce n\'est pas la bonne réponse. Recommence !',
      'Perdu ! Mais ne te décourage pas, essaie encore.',
      'Hmm… Relis bien la question, et réessaie.',
      'Raté ! Courage, la bonne écriture n\'est pas loin.',
    ],
    perso: [
      'Oh là là, {E}… Ce n\'est pas la bonne réponse. Recommence !',
      'Perdu, {E} ! Mais ne te décourage pas, essaie encore.',
      'Courage {E}, la bonne écriture n\'est pas loin !',
    ],
    famille: [
      'Raté, {E}… Mais {adulte} compte sur toi : essaie encore !',
    ],
  },
};

/* Dessins en SVG : un sorcier et une sorcière gentils, un sorcier et une sorcière grincheux.
   Sur leurs robes, des lettres et des accents à la place des étoiles. */
function characterSvg(id) {
  const peauClaire = '#f6cfa8', peauPale = '#efe2cf';
  const signe = (x, y, t, s, c) => `<text x="${x}" y="${y}" font-family="Georgia,serif" font-weight="700" font-size="${s}" fill="${c}" text-anchor="middle">${t}</text>`;
  const atome = (x, y, r, c) => `<g fill="none" stroke="${c}" stroke-width="2.2"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.36}"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.36}" transform="rotate(60 ${x} ${y})"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.36}" transform="rotate(-60 ${x} ${y})"/></g><circle cx="${x}" cy="${y}" r="${r * 0.2}" fill="${c}"/>`;
  const tache = (x, y, r, c) => `<path d="M${x - r} ${y} q${r * 0.2} ${-r} ${r} ${-r} q${r * 0.9} ${r * 0.1} ${r} ${r} q${-r * 0.1} ${r * 0.9} ${-r} ${r} q${-r * 0.7} ${-r * 0.2} ${-r} ${-r}Z" fill="${c}"/><circle cx="${x + r * 1.3}" cy="${y + r * 0.6}" r="${r * 0.25}" fill="${c}"/><circle cx="${x - r * 1.2}" cy="${y - r * 0.7}" r="${r * 0.18}" fill="${c}"/>`;
  const eclair = (x, y, s, c) => `<path d="M${x} ${y} l${-6 * s} ${12 * s} h${6 * s} l${-4 * s} ${12 * s} l${12 * s} ${-16 * s} h${-6 * s} l${4 * s} ${-8 * s} Z" fill="${c}"/>`;
  if (id === 'plume') {
    return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Maître Plume">
      <path d="M60 165 Q40 240 34 318 H186 Q180 240 160 165 Z" fill="#284b8f"/>
      <path d="M100 168 L110 318 H120 L114 168Z" fill="#1f3b72"/>
      ${signe(66, 258, 'é', 24, '#f2c94c')}${signe(150, 238, 'ç', 24, '#f2c94c')}${signe(144, 300, 'â', 22, '#f2c94c')}${signe(78, 306, 'ph', 20, '#f2c94c')}
      <path d="M150 190 Q178 205 186 180" stroke="#284b8f" stroke-width="20" fill="none" stroke-linecap="round"/>
      <path d="M184 190 Q192 120 216 62 Q222 104 204 146 Q196 168 188 192 Z" fill="#fbfbf7" stroke="#c9b59a" stroke-width="2"/>
      <path d="M186 190 Q198 130 214 70" stroke="#c9b59a" stroke-width="2" fill="none"/>
      <path d="M200 100 l10 -6 M198 116 l12 -6 M196 132 l11 -6 M193 148 l9 -5" stroke="#c9b59a" stroke-width="1.6"/>
      <path d="M183 192 l-3 10" stroke="#2b2118" stroke-width="3" stroke-linecap="round"/>
      <circle cx="186" cy="184" r="10" fill="${peauClaire}"/>
      <circle cx="110" cy="128" r="34" fill="${peauClaire}"/>
      <path d="M78 132 Q74 210 110 236 Q146 210 142 132 Q132 160 110 160 Q88 160 78 132Z" fill="#fbfbf7" stroke="#e2e2da" stroke-width="2"/>
      <path d="M92 150 Q110 140 128 150 Q118 158 110 152 Q102 158 92 150Z" fill="#fbfbf7" stroke="#e2e2da" stroke-width="1.5"/>
      <path d="M100 163 Q110 170 120 163" stroke="#b5544a" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="97" cy="126" r="11" fill="none" stroke="#c9a227" stroke-width="3"/><circle cx="123" cy="126" r="11" fill="none" stroke="#c9a227" stroke-width="3"/>
      <line x1="108" y1="126" x2="112" y2="126" stroke="#c9a227" stroke-width="3"/>
      <path d="M92 127 Q97 122 102 127" stroke="#3a2a20" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M118 127 Q123 122 128 127" stroke="#3a2a20" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M88 112 Q96 106 104 110" stroke="#e8e8e0" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M116 110 Q124 106 132 112" stroke="#e8e8e0" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="110" cy="138" rx="5" ry="6" fill="#eab08a"/>
      <circle cx="88" cy="142" r="5" fill="#f4a3a3" opacity=".6"/><circle cx="132" cy="142" r="5" fill="#f4a3a3" opacity=".6"/>
      <ellipse cx="110" cy="100" rx="62" ry="12" fill="#1f3b72"/>
      <path d="M68 98 Q90 60 104 20 Q112 2 140 6 Q122 12 120 34 Q132 70 152 98Z" fill="#284b8f"/>
      <path d="M72 92 Q110 82 150 92 L148 99 Q110 89 74 99Z" fill="#f2c94c"/>
      ${signe(112, 74, 'A', 26, '#f2c94c')}
    </svg>`;
  }
  if (id === 'loupe') {
    return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Dame Loupe">
      <path d="M58 175 Q40 250 30 318 H190 Q180 250 162 175 Z" fill="#8a3f8f"/>
      <path d="M86 175 L110 230 L134 175Z" fill="#f2e6c9"/>
      <path d="M30 318 Q110 300 190 318" stroke="#f2c94c" stroke-width="5" fill="none"/>
      <path d="M56 274 q8 -22 22 -24 q-2 18 -22 24z M66 262 l-6 16" fill="#7ee07e" stroke="#f2c94c" stroke-width="1.5"/>
      ${signe(152, 282, 'Aa', 24, '#f2c94c')}
      <path d="M150 200 Q180 210 190 184" stroke="#8a3f8f" stroke-width="18" fill="none" stroke-linecap="round"/>
      <line x1="192" y1="178" x2="178" y2="150" stroke="#7a5530" stroke-width="8" stroke-linecap="round"/>
      <circle cx="172" cy="128" r="23" fill="#dff3f7" fill-opacity=".45" stroke="#f2c94c" stroke-width="6"/>
      <path d="M160 120 q6 -8 14 -8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
      <circle cx="191" cy="182" r="9" fill="${peauClaire}"/>
      <path d="M72 120 Q66 190 84 200 L136 200 Q154 190 148 120Z" fill="#2b2118"/>
      <circle cx="110" cy="132" r="33" fill="${peauClaire}"/>
      <path d="M78 122 Q90 98 112 104 Q132 100 142 124 Q128 112 110 114 Q92 112 78 122Z" fill="#2b2118"/>
      <path d="M95 130 Q100 124 105 130" stroke="#3a2a20" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M115 130 Q120 124 125 130" stroke="#3a2a20" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M93 125 l-3 -3 M127 125 l3 -3" stroke="#3a2a20" stroke-width="2" stroke-linecap="round"/>
      <path d="M100 148 Q110 158 120 148" stroke="#c0392b" stroke-width="3.5" fill="#e8746a" stroke-linecap="round"/>
      <circle cx="90" cy="142" r="6" fill="#f4a3a3" opacity=".7"/><circle cx="130" cy="142" r="6" fill="#f4a3a3" opacity=".7"/>
      <ellipse cx="110" cy="104" rx="64" ry="12" fill="#5e2a63"/>
      <path d="M70 102 Q92 66 104 28 Q110 10 136 16 Q118 22 120 40 Q130 74 150 102Z" fill="#8a3f8f"/>
      <path d="M74 96 Q110 86 148 96 L147 104 Q110 94 75 104Z" fill="#1f8a7a"/>
      <circle cx="116" cy="62" r="7" fill="none" stroke="#f2c94c" stroke-width="2.5"/><circle cx="116" cy="62" r="2.5" fill="#f2c94c"/>
      <path d="M116 51 v-4 M116 73 v4 M105 62 h-4 M127 62 h4" stroke="#f2c94c" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }
  if (id === 'pate') {
    return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Maître Pâté">
      <path d="M62 165 Q44 240 36 318 H184 Q176 240 158 165 Z" fill="#23272d"/>
      <path d="M92 165 L110 200 L128 165Z" fill="#7a2e2e"/>
      <path d="M70 200 Q110 230 150 200 Q140 220 110 226 Q80 220 70 200Z" fill="#1a1d22"/>
      <path d="M150 210 Q120 222 100 214" stroke="#23272d" stroke-width="18" fill="none" stroke-linecap="round"/>
      <path d="M70 210 Q100 222 120 214" stroke="#2b3037" stroke-width="18" fill="none" stroke-linecap="round"/>
      <path d="M146 246 Q146 232 160 232 H178 Q192 232 192 246 V272 H146 Z" fill="#3b4a6b" stroke="#9aa0a6" stroke-width="3"/><rect x="156" y="222" width="26" height="12" rx="3" fill="#9aa0a6"/>
      ${tache(166, 256, 9, '#0d1b3a')}${tache(128, 226, 8, '#1b2a55')}${tache(198, 206, 6, '#1b2a55')}
      <path d="M76 118 Q70 175 80 182 L92 182 L92 130Z M144 118 Q150 175 140 182 L128 182 L128 130Z" fill="#15171a"/>
      <circle cx="110" cy="130" r="32" fill="${peauPale}"/>
      <path d="M78 128 Q80 96 110 96 Q140 96 142 128 Q132 108 110 108 Q88 108 78 128Z" fill="#15171a"/>
      <path d="M92 120 L106 126 M128 120 L114 126" stroke="#15171a" stroke-width="4" stroke-linecap="round"/>
      <circle cx="99" cy="131" r="3.5" fill="#15171a"/><circle cx="121" cy="131" r="3.5" fill="#15171a"/>
      <path d="M110 128 Q118 146 108 150" stroke="#c9b59a" stroke-width="3" fill="#e6d3bb" stroke-linejoin="round"/>
      <path d="M99 160 Q110 153 121 160" stroke="#6b3a34" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="110" cy="100" rx="56" ry="10" fill="#15171a"/>
      <path d="M74 98 Q94 64 106 26 Q112 10 150 30 Q124 28 122 44 Q130 74 146 98Z" fill="#23272d"/>
      <path d="M76 92 Q110 84 144 92 L143 98 Q110 90 77 98Z" fill="#7a2e2e"/>
      ${tache(112, 64, 8, '#9aa0a6')}
    </svg>`;
  }
  /* etourdie */
  return `<svg class="character" viewBox="0 0 220 320" xmlns="http://www.w3.org/2000/svg" aria-label="Dame Étourderie">
      <path d="M60 172 Q42 248 32 318 H188 Q178 248 160 172 Z" fill="#3f4a23"/>
      <path d="M88 172 L110 196 L132 172Z" fill="#2a3117"/>
      <path d="M32 318 Q110 304 188 318" stroke="#7a8a3f" stroke-width="5" fill="none"/>
      ${signe(70, 262, '?', 26, '#c9b46a')}${signe(148, 296, 'é?', 22, '#c9b46a')}
      <path d="M152 200 Q176 196 178 164" stroke="#3f4a23" stroke-width="18" fill="none" stroke-linecap="round"/>
      <circle cx="184" cy="128" r="26" fill="#f4f1e6" stroke="#c9a227" stroke-width="5"/>
      <path d="M184 106 v6 M184 144 v6 M162 128 h6 M200 128 h6" stroke="#7a8a3f" stroke-width="2.5"/>
      <path d="M184 128 L170 112 L186 124 Z" fill="#c0392b"/><path d="M184 128 L198 146 L182 132 Z" fill="#5e6266"/>
      <path d="M156 100 q-8 -10 2 -16 M212 100 q8 -10 -2 -16" stroke="#c9b46a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="178" cy="160" r="9" fill="${peauPale}"/>
      <path d="M72 128 Q66 176 82 182 L138 182 Q154 176 148 128Z" fill="#9aa0a6"/>
      <circle cx="110" cy="132" r="32" fill="${peauPale}"/>
      <path d="M78 126 Q86 100 110 102 Q134 100 142 126 Q128 112 110 114 Q92 112 78 126Z" fill="#b3b8bd"/>
      <path d="M92 120 L106 124 M128 120 L114 124" stroke="#5e6266" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="99" cy="131" r="3.5" fill="#2a3117"/><circle cx="121" cy="131" r="3.5" fill="#2a3117"/>
      <path d="M110 130 Q126 148 112 152" stroke="#c9b59a" stroke-width="3" fill="#e6d3bb" stroke-linejoin="round"/>
      <circle cx="120" cy="146" r="2.6" fill="#a08a6a"/>
      <path d="M100 162 Q110 156 120 162" stroke="#6b3a54" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="110" cy="104" rx="60" ry="11" fill="#2a3117"/>
      <path d="M72 102 Q90 70 100 40 Q104 24 96 8 Q120 14 120 40 Q128 76 148 102Z" fill="#3f4a23"/>
      <path d="M76 96 Q110 88 146 96 L145 103 Q110 95 77 103Z" fill="#7a8a3f"/>
      ${signe(112, 76, '✗', 18, '#c9b46a')}
    </svg>`;
}
/* ------------------------------------------------------------
   VOIX DE SYNTHÈSE (5 niveaux de volume, 0 = muet), réglage gardé d'une visite à l'autre
   ------------------------------------------------------------ */
let volumeLevel = 3;
try { const v = localStorage.getItem('mnemortho-volume'); if (v !== null) volumeLevel = Number(v); } catch (e) {}
function refreshVolumeBars() {
  document.querySelectorAll('.volume-bar').forEach((b) => b.classList.toggle('on', Number(b.dataset.level) <= volumeLevel));
}
document.querySelectorAll('.volume-bar').forEach((b) => b.addEventListener('click', () => {
  const lvl = Number(b.dataset.level);
  volumeLevel = (lvl === volumeLevel) ? lvl - 1 : lvl;   /* un clic sur la dernière barre allumée baisse d'un cran (jusqu'à muet) */
  try { localStorage.setItem('mnemortho-volume', String(volumeLevel)); } catch (e) {}
  refreshVolumeBars();
  if (volumeLevel === 0 && 'speechSynthesis' in window) speechSynthesis.cancel();
}));
refreshVolumeBars();

function pickFrenchVoice(prefer) {
  if (!('speechSynthesis' in window)) return null;
  const voices = speechSynthesis.getVoices().filter((v) => /^fr/i.test(v.lang));
  if (!voices.length) return null;
  const fr = voices.filter((v) => /fr[-_]FR/i.test(v.lang));
  const pool = fr.length ? fr : voices;
  const femmes = /(amélie|amelie|audrey|aurélie|aurelie|julie|marie|denise|hortense|virginie|céline|celine|léa|lea|female|femme)/i;
  const hommes = /(thomas|paul|henri|claude|nicolas|mathieu|daniel|male|homme)/i;
  const re = prefer === 'femme' ? femmes : hommes;
  return pool.find((v) => re.test(v.name)) || pool[0];
}
/* ------------------------------------------------------------
   PRONONCIATION (v6) : même principe que Mnemart et son atelier phonétique.
   PRON_COMMUNE : écritures valables pour toutes les voix (« sœur » → « seur », sinon certaines voix disent « sourd »).
   PRON_PAR_VOIX : écritures propres à une voix, repérée par un morceau de son nom ; '' = lire le mot tel quel.
   Point de départ : les réglages de l'atelier de Mnemart pour les mots que MNEMOGRAM utilise. Les exports de
   l'atelier MNEMOGRAM (bouton « Copier pour Claude ») viendront compléter ces deux tables.
   Un nom commun se dit pareil au singulier et au pluriel : régler « sœur » règle aussi « sœurs ».
   ------------------------------------------------------------ */
const PRON_COMMUNE = {
  'sœur': 'seur',
  'soeur': 'seur',
  'poisson': 'Pouasson',
  'paul': 'pol',
  /* v104 : export de l'atelier de prononciation du 25 novembre */
  'claquaient': 'clakè', 'claquais': 'clakè', 'claquait': 'clakè',
  'colomb': 'colon', 'gizeh': 'guizé', 'juteuses': 'jutt-euse',
  'moyen âge': 'moyen-âge', 'oeuf': 'euf', 'oeufs': 'eux', 'œuf': 'euf', 'œufs': 'eux',
  'sandwich': 'sand-witch', 'semer': 'semé', 'trampoline': 'tranpoline',
  /* v104 : liaisons oubliées ou fautives signalées par Stéphane, et mots mal lus */
  'sommes allés': 'sommes zallés', 'sommes allées': 'sommes zallées',
  "s'est assis": "s'est tassis", "s'est assise": "s'est tassise",
  'vont à': 'von ta', 'fait un': 'fai tun', 'en amérique': 'en nAmérique',
  'nez orange': 'né orange', 'chacun aura': 'chacun, aura',
  'chassent': 'chasse', 'montons': 'mon-tons', 'gelaient': 'jelè', 'levons': 'leuvons',
  'les os': 'lé zo', 'des os': 'dé zo', 'ses os': 'sé zo',
};
const PRON_PAR_VOIX = {
  'français france': { 'paul': '' },
  'français canada': { 'paul': '' },
  'hortense': { 'paul': '', 'sandwich': 'sandwitch' },
  'julie': { 'paul': '', 'sandwich': 'sandwitch' },
  'paul': { 'paul': '', 'sandwich': 'sandwitch' },
  'vivienne': { 'poisson': 'Poisson', 'juteuses': 'juteuse' },
  'rémy': { 'poisson': 'Poisson', 'juteuses': 'juteuse' },
  'jean': { 'juteuses': 'juteuse' }, 'antoine': { 'juteuses': 'juteuse' }, 'thierry': { 'juteuses': 'juteuse' },
  'denise': { 'juteuses': 'juteuse' }, 'henri': { 'juteuses': 'juteuse' }, 'eloise': { 'juteuses': 'juteuse' },
};
const sansAccents = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[()\-_]+/g, ' ').replace(/\s+/g, ' ').trim();
function pronOverrides(voice) {
  const name = sansAccents(voice?.name);
  if (!name) return null;
  /* toutes les entrées qui correspondent à cette voix, de la plus vague (« hortense ») à la plus précise
     (« Microsoft Hortense - French (France) », nom complet donné par l'atelier) : la plus précise l'emporte */
  const hits = Object.keys(PRON_PAR_VOIX).filter((part) => name.includes(sansAccents(part))).sort((a, b) => a.length - b.length);
  return hits.length ? Object.assign({}, ...hits.map((h) => PRON_PAR_VOIX[h])) : null;
}
/* ATELIER DE PRONONCIATION COMMUN AUX TROIS APPLICATIONS (MNEMOGRAM, MNEMOMATHS, MNEMORTHO)
   Quand Stéphane règle un mot dans l'atelier, l'atelier publie ses écritures dans Firebase
   (document public prononciations/commun). Chaque application les ajoute à ses propres tables :
   d'abord la copie gardée sur l'appareil (pour le hors connexion), puis la version à jour dès que
   Firebase répond. Pas besoin de passer par une nouvelle version de l'application. */
const PRON_CLE_LOCALE = 'mnemo-prononciations-publiees';
function appliquePronPubliee(d) {
  if (!d || typeof d !== 'object') return;
  Object.assign(PRON_COMMUNE, d.c || {});
  Object.entries(d.v || {}).forEach(([voix, table]) => { PRON_PAR_VOIX[voix] = Object.assign({}, PRON_PAR_VOIX[voix] || {}, table); });
}
try { appliquePronPubliee(JSON.parse(localStorage.getItem(PRON_CLE_LOCALE) || 'null')); } catch (e) {}
function chargePronPubliee(base) {
  if (!base) return;
  base.collection('prononciations').doc('commun').get().then((s) => {
    if (!s.exists) return;
    const d = s.data(), garde = { c: d.c || {}, v: d.v || {} };
    appliquePronPubliee(garde);
    try { localStorage.setItem(PRON_CLE_LOCALE, JSON.stringify(garde)); } catch (e) {}
  }).catch((e) => console.warn('Prononciations publiées', e.code || e));
}
const reEsc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/* v104 : quelques règles générales, valables pour tous les textes, avant la table des mots */
const LETTRE_DITE = { a: 'a', b: 'bé', c: 'cé', d: 'dé', e: 'eu', é: 'é', è: 'è', ê: 'ê', f: 'èf', g: 'jé', h: 'ache', i: 'i', î: 'i', j: 'ji', k: 'ka', l: 'èl', m: 'èm', n: 'èn', o: 'o', ô: 'ô', p: 'pé', q: 'ku', r: 'èr', s: 'èss', t: 'té', u: 'u', û: 'u', v: 'vé', w: 'double vé', x: 'iks', y: 'i grec', z: 'zèd', ç: 'cé cédille', â: 'â' };
const GENT_NOMS = new Set(['argent', 'agent', 'agents', 'urgent', 'sergent', 'régent', 'négligent', 'intelligent', 'diligent', 'indulgent', 'émergent', 'gent', 'entregent', 'contingent', 'tangent', 'convergent', 'divergent']);
function reglesPrononciation(out) {
  /* une terminaison écrite seule (-ez, -ons, -ent, -er) se lit lettre par lettre : « e, z » et non « é » */
  out = out.replace(/(^|[\s«(])-([a-zàâçéèêîôûœ]{1,5})(?=[\s»,.;:)!?]|$)/giu, (m, a, t) => `${a}${[...t.toLowerCase()].map((l) => LETTRE_DITE[l] || l).join(', ')}`);
  /* futur et conditionnel en -rr- (courir, mourir, pouvoir, voir, envoyer, acquérir) : on fait entendre le double r */
  out = out.replace(/(?<![\p{L}])(\p{L}*?(?:cour|mour|pour|ver|enver|acquer))r(ai|as|a|ons|ez|ont|ais|ait|ions|iez|aient)(?![\p{L}])/giu, '$1-r$2');
  /* les verbes en -ger au pluriel (rangent, rechargent) : la voix les lisait comme des participes (« rangeant ») */
  out = out.replace(/(?<![\p{L}])(\p{L}+)gent(?![\p{L}])/giu, (m, b) => (GENT_NOMS.has(m.toLowerCase()) ? m : `${b}ge`));
  /* dix et six : « di » devant une consonne, « diz » devant une voyelle, « disse » en fin de groupe */
  /* MNEMORTHO : devant « plus, moins, fois, divisé, égale, et demi », on dit « disse », « sisse » (six plus quatre) */
  out = out.replace(/(?<![\p{L}\p{N}-])(dix|six|10|6)(?![\p{L}\p{N},.-])(\s+)?(\p{L})?/giu, (m, n, sp, l, pos, all) => {
    const base = /^(dix|10)$/i.test(n) ? 'di' : 'si';
    if (sp && l && /^(plus|moins|fois|divis|égal|egal|font|fait|et demi)/i.test(all.slice(pos + n.length + sp.length))) return `${base}sse${sp}${l}`;
    if (!sp || !l) return `${base}sse${sp || ''}${l || ''}`;
    if (/[aeiouyéèêàâîôûœh]/i.test(l)) return `${base}z ${l}`;
    return `${base} ${l}`;
  });
  /* sigles des classes */
  out = out.replace(/(?<![\p{L}])(CP|CE1|CE2|CM1|CM2)(?![\p{L}\p{N}])/gu, (m) => ({ CP: 'cé-pé', CE1: 'cé-eu un', CE2: 'cé-eu deux', CM1: 'cé-èm un', CM2: 'cé-èm deux' }[m]));
  /* le point d'interrogation collé au dernier mot : certaines voix montent alors mieux le ton */
  out = out.replace(/\s+([?!])/g, '$1');
  return out;
}
function fixPronunciation(text, voice) {
  let out = reglesPrononciation(String(text || ''));
  const NB = '(?<![\\p{L}\\p{N}])', NA = '(?![\\p{L}\\p{N}])';
  const vo = pronOverrides(voice) || {};
  const keys = [...new Set([...Object.keys(PRON_COMMUNE), ...Object.keys(vo)])].sort((a, b) => b.length - a.length);   /* expressions avant les mots seuls */
  keys.forEach((k) => {
    const right = Object.prototype.hasOwnProperty.call(vo, k) ? vo[k] : PRON_COMMUNE[k];
    if (right === '' || right === undefined) return;
    const pluriel = /\s/.test(k) ? '' : '(?:s|x)?';
    out = out.replace(new RegExp(`${NB}${reEsc(k)}${pluriel}${NA}`, 'giu'), right);
  });
  /* v102 : les sigles se lisent lettre par lettre (COD et non « code », COI et non « quoi ») */
  const SIGLES = { COD: 'cé-o-dé', COI: 'cé-o-i', COS: 'cé-o-èss', CC: 'cé-cé', CCL: 'cé-cé-èl', GN: 'gé-ène', GNS: 'gé-ène-èss', GV: 'gé-vé', CDN: 'cé-dé-ène' };
  out = out.replace(/(?<![\p{L}])(COD|COI|COS|CCL|CC|GNS|GN|GV|CDN)(?![\p{L}])/gu, (m) => SIGLES[m]);
  /* v92 : sujet inversé après un verbe en -t ou -d : on écrit la liaison pour la voix (répondit-elle → répondi-t-elle) */
  out = out.replace(/(\p{L}{2,}?)[td]-(il|elle|on|ils|elles)(?![\p{L}])/giu, '$1-t-$2');
  return out;
}

/* v5 : voix plus dynamiques. Les sorciers parlent vite et avec entrain (débit 1,25 ; voix un peu plus aiguë
   pour les gentils, un peu plus grave pour les grincheux). La phrase de l'exercice, elle, reste lue à un débit
   normal (1,05), pour que l'enfant ait le temps de suivre les mots. */
const VOICE_STYLES = {
  good: { rate: 1.25, pitch: 1.2 },
  bad: { rate: 1.2, pitch: 0.9 },
  phrase: { rate: 1.05, pitch: 1 },
};
/* v7 : la voix lisait « -oser » lettre par lettre : on retire les tirets des terminaisons et des préfixes
   (-oser, -tion, ad-), les crochets des sons ([è]) et les flèches, avant de lui donner le texte */
function lisibleParLaVoix(t) {
  return String(t || '')
    .replace(/<\/?(?:strong|em|b|i|u|span|mark|sup|sub|small)\b[^>]*>/gi, '')   /* v14 : une balise dans un mot ne le coupe pas */
    .replace(/(^|[\s(«"'/,;:])-(?=\p{L})/gu, '$1')
    .replace(/\s*[«»“”]\s*/g, ' ')   /* v13 : les guillemets ne se disent pas ; certaines voix lisaient mal le mot cité */
    .replace(/(\p{L})-(?=[\s,.;:!?)»/]|$)/gu, '$1')
    .replace(/\[([^\]\s]{1,4})\]/g, '$1')
    .replace(/\s*→\s*/g, ', ')
    .replace(/\s+\/\s+/g, ', ');
}
function speak(text, prefer, style = 'good', enchaine = false, auDebut = null) {
  if (!volumeLevel || !('speechSynthesis' in window)) return;
  if (!enchaine) speechSynthesis.cancel();   /* enchaine = true : se dit après la phrase en cours, sans la couper */
  const v = pickFrenchVoice(prefer);
  const u = new SpeechSynthesisUtterance(fixPronunciation(lisibleParLaVoix(text), v).replace(/…/g, ', '));
  u.lang = 'fr-FR';
  if (v) u.voice = v;
  const st = VOICE_STYLES[style] || VOICE_STYLES.good;
  u.volume = volumeLevel / 5;
  u.rate = st.rate;
  u.pitch = st.pitch;
  if (auDebut) u.onstart = auDebut;   /* v13 : pour faire apparaître une flèche au moment où la voix arrive à ce morceau */
  speechSynthesis.speak(u);
}
if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};


/* ------------------------------------------------------------
   LA VOIX ET LES MATHÉMATIQUES
   La voix lit mal les signes et les abréviations : on les écrit en toutes lettres avant de la faire parler.
   « 7 × 8 = ? » → « 7 fois 8 égale combien ? » ; « 3 cm » → « 3 centimètres » ; « 3 h 15 » → « 3 heures 15 ».
   ------------------------------------------------------------ */
const UNITES_DITES = { mm: 'millimètres', cm: 'centimètres', dm: 'décimètres', m: 'mètres', dam: 'décamètres', hm: 'hectomètres', km: 'kilomètres', mg: 'milligrammes', cg: 'centigrammes', dg: 'décigrammes', g: 'grammes', dag: 'décagrammes', hg: 'hectogrammes', kg: 'kilogrammes', mL: 'millilitres', cL: 'centilitres', dL: 'décilitres', L: 'litres', daL: 'décalitres', hL: 'hectolitres', kL: 'kilolitres', min: 'minutes', s: 'secondes', V: 'volts' };
const UNITES_RE = '(?:dam|daL|dag|hm|hg|hL|kL|km|kg|mm|mg|mL|cm|cg|cL|dm|dg|dL|min|m|g|L|s|V)';
function voixMaths(t) {
  /* v14 : une balise de mise en forme (gras, rouge…) collée dans un mot (« <strong>lait</strong>ier ») ne doit pas le couper :
     on l'enlève sans mettre d'espace, sinon la voix lisait « lait… ier » en morceaux. Les balises de bloc (br, p, div…) restent des pauses. */
  let s = String(t || '').replace(/<\/?(?:strong|em|b|i|u|span|mark|sup|sub|small)\b[^>]*>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/[  ]/g, ' ');
  s = s.replace(/(\d) (?=\d{3}\b)/g, '$1');
  /* MNEMORTHO : les degrés, et les flèches des chaînes (« herbe → lapin ») lues comme une pause */
  s = s.replace(/(\d+(?:,\d+)?) ?°C/g, (m, n) => `${n} degré${n === '1' || n === '0' ? '' : 's'}`).replace(/°C/g, 'degrés').replace(/→/g, ', ');                     /* 3 452 → 3452 : la voix lit le nombre entier */
  s = s.replace(/(\d+)\s*\/\s*(\d+)/g, (m, a, b) => fracMots(Number(a), Number(b)));
  const nb = (n, mot) => `${n} ${n === '1' ? mot.replace(/s$/, '') : mot}`;
  s = s.replace(/(\d+) h (\d+)/g, (m, h, mi) => `${nb(h, 'heures')} ${mi}`).replace(/(\d+) h\b/g, (m, h) => nb(h, 'heures'));
  s = s.replace(/(\d+(?:,\d+)?) ?€/g, (m, n) => nb(n, 'euros')).replace(/(\d+) c\b/g, (m, n) => nb(n, 'centimes'));
  s = s.replace(/(\d+(?:,\d+)?) ?(cm|dm|m)²/g, (m, n, u) => `${nb(n, UNITES_DITES[u])} carrés`).replace(/(\d+(?:,\d+)?) ?(cm|dm|m)³/g, (m, n, u) => `${nb(n, UNITES_DITES[u])} cubes`);
  s = s.replace(/(?<![\p{L}])(cm|dm|m)²/gu, (m, u) => `${UNITES_DITES[u]} carrés`).replace(/(?<![\p{L}])(cm|dm|m)³/gu, (m, u) => `${UNITES_DITES[u]} cubes`).replace(/km\/h/g, 'kilomètres par heure').replace(/(\d+) %/g, '$1 pour cent');
  /* une abréviation n'est remplacée que si elle est isolée : pas de lettre juste après (le « m » de « mètres » reste tel quel) */
  const fin = '(?![\\p{L}\\p{N}])';
  s = s.replace(new RegExp(`(\\d+(?:,\\d+)?) ?(${UNITES_RE})${fin}`, 'gu'), (m, n, u) => nb(n, UNITES_DITES[u]));
  s = s.replace(new RegExp(`combien de (${UNITES_RE})${fin}`, 'gu'), (m, u) => `combien de ${UNITES_DITES[u]}`);
  s = s.replace(/×/g, ' fois ').replace(/÷/g, ' divisé par ').replace(/\+/g, ' plus ').replace(/−/g, ' moins ').replace(/ - /g, ' moins ');
  s = s.replace(/= ?\?/g, ' égale combien ?').replace(/=/g, ' égale ').replace(/</g, ' est plus petit que ').replace(/>/g, ' est plus grand que ');
  s = s.replace(/…/g, ' ').replace(/\?/g, ' ?').replace(/\s+/g, ' ').trim();
  return s;
}

/* ------------------------------------------------------------
   LES NOMBRES EN LETTRES (orthographe traditionnelle, celle des manuels de CE)
   ------------------------------------------------------------ */
const U_MOTS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const D_MOTS = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];
function moins100(n) {
  if (n < 17) return U_MOTS[n];
  if (n < 20) return `dix-${U_MOTS[n - 10]}`;
  const d = Math.floor(n / 10), u = n % 10;
  if (d === 7) return u === 1 ? 'soixante et onze' : `soixante-${moins100(10 + u)}`;
  if (d === 8) return u === 0 ? 'quatre-vingts' : `quatre-vingt-${U_MOTS[u]}`;
  if (d === 9) return `quatre-vingt-${moins100(10 + u)}`;
  return D_MOTS[d] + (u === 0 ? '' : u === 1 ? ' et un' : `-${U_MOTS[u]}`);
}
function moins1000(n, devantMille) {
  const c = Math.floor(n / 100), r = n % 100;
  let s = '';
  if (c) s = (c > 1 ? `${U_MOTS[c]} ` : '') + 'cent' + (c > 1 && r === 0 && !devantMille ? 's' : '');
  if (r) {
    let m = moins100(r);
    if (devantMille && m === 'quatre-vingts') m = 'quatre-vingt';
    s += (s ? ' ' : '') + m;
  }
  return s;
}
function enLettres(n) {
  if (n === 0) return 'zéro';
  const mi = Math.floor(n / 1000), r = n % 1000;
  return [mi ? (mi === 1 ? 'mille' : `${moins1000(mi, true)} mille`) : '', r ? moins1000(r, false) : ''].filter(Boolean).join(' ');
}
/* les fractions en mots : « un quart », « trois cinquièmes » */
const FRAC_NOMS = { 2: 'demi', 3: 'tiers', 4: 'quart', 5: 'cinquième', 6: 'sixième', 7: 'septième', 8: 'huitième', 9: 'neuvième', 10: 'dixième', 12: 'douzième' };
function fracMots(n, d) {
  const nom = FRAC_NOMS[d] || `${enLettres(d)}ième`;
  return `${n === 1 ? 'un' : enLettres(n)} ${nom}${n > 1 && !/s$/.test(nom) ? 's' : ''}`;
}
const fracHtml = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;

/* ------------------------------------------------------------
   ÉCRIRE ET LIRE LES NOMBRES
   À l'écran : espace fine entre les classes (3 452), virgule pour les décimaux (4,50).
   L'élève peut écrire « 3452 », « 3 452 », « 4.5 » ou « 4,50 » : on compare la valeur.
   ------------------------------------------------------------ */
const NNBSP = ' ';
function fmtN(x, dec) {
  let s = dec != null ? Number(x).toFixed(dec) : String(Math.round(x * 1000) / 1000);
  let [ent, frac] = s.split('.');
  const neg = ent.startsWith('-'); if (neg) ent = ent.slice(1);
  if (ent.length > 3) ent = ent.replace(/\B(?=(\d{3})+(?!\d))/g, NNBSP);
  return (neg ? '−' : '') + ent + (frac ? `,${frac}` : '');
}
const fmtEuros = (c) => (c % 100 ? `${fmtN(c / 100, 2)} €` : `${fmtN(c / 100)} €`);
const fmtHeure = (min) => { const h = Math.floor(min / 60) % 24, m = min % 60; return m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`; };
const fmtDuree = (min) => { const h = Math.floor(min / 60), m = min % 60; return h && m ? `${h} h ${m} min` : h ? `${h} h` : `${m} min`; };
function lisNombre(s) {
  /* v6 : le signe moins peut être tapé « - » ou « − » (touche du clavier de l'écran) */
  const t = String(s || '').replace(/[\s\u202f\u00a0]/g, '').replace(/[−–]/g, '-').replace(',', '.').replace(/(€|°|[a-zA-Zé²³]+)$/, '');
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
}
/* une heure ou une durée écrite par l'élève : « 15 h 45 », « 15h45 », « 15:45 », « 1 h 15 min », « 90 min » */
function lisMinutes(s) {
  const t = String(s || '').toLowerCase().replace(/[\s  ]/g, '');
  let m = t.match(/^(\d{1,2})(?:h|:)(\d{1,2})?(?:min)?$/); if (m) return Number(m[1]) * 60 + Number(m[2] || 0);
  m = t.match(/^(\d+)min$/); if (m) return Number(m[1]);
  return NaN;
}
const normTexte = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s  ]/g, '');


/* ------------------------------------------------------------
   LE PORTAIL DES NIVEAUX (comme dans MNEMOGRAM et MNEMOSCIENCES)
   Quatre onglets au-dessus des deux parties : l'orthographe lexicale (les mots : leur histoire, leur formation,
   les mots difficiles à retenir) et l'orthographe grammaticale (les dix règles de la fiche commune).
   gen : le fabricant de questions (GEN) ; mix : un bilan ; quiz : un quiz de cours ; corrige : un texte à corriger.
   ------------------------------------------------------------ */
const CLASSES = [
  { id: 'ce', nom: 'CE1 – CE2', cycle: 'cycle 2' },
  { id: 'cm', nom: 'CM1 – CM2', cycle: 'cycle 3' },
  { id: '65', nom: '6e – 5e', cycle: 'fin du cycle 3, début du cycle 4' },
  { id: '43', nom: '4e – 3e', cycle: 'cycle 4' },
];
const PARTIES = ['lexique', 'regles'];
const PARTIES_NOM = { lexique: 'Orthographe lexicale : les mots', regles: 'Orthographe grammaticale : les règles' };
const regle = '<strong>Si tu te trompes, tu as droit à un deuxième essai.</strong> Chaque bonne réponse du premier coup vaut 1 point.';

/* Les dix règles de la fiche commune (et, au CE, les homophones de base), avec leur étiquette rouge courte */
const REGLES = {
  H: { court: 'homophones', nom: 'Les homophones (a/à, et/est, ou/où, la/là…)' },
  R1: { court: 'é/er/ez/imparfait', nom: 'Règle 1 : é/er/ez/imparfait' },
  R2: { court: 'accord S/V', nom: 'Règle 2 : accord sujet/verbe' },
  R3: { court: 'accord A/N', nom: 'Règle 3 : accord adjectif/nom' },
  R4: { court: 'se/ce', nom: 'Règle 4 : se/ce' },
  R5: { court: 'ses/ces', nom: 'Règle 5 : ses/ces' },
  R6: { court: 'sing/plur logique', nom: 'Règle 6 : singulier ou pluriel logique' },
  R7: { court: 'ai/ais', nom: 'Règle 7 : ai/ais' },
  R8: { court: 'ortho PP', nom: 'Règle 8 : orthographe des participes passés' },
  R9: { court: 'accord PP', nom: 'Règle 9 : accord des participes passés' },
  R10: { court: 'ind/subj', nom: 'Règle 10 : indicatif/subjonctif' },
};

const PARCOURS = {
  lexique: [
    { jeu: 'ce-muette', gen: 'muette', titre: 'La lettre muette à la fin du mot', classes: ['ce'],
      consigne: `Grand, lait, bras : la dernière lettre ne s'entend pas. Pour la trouver, cherche un mot de la même famille où on l'entend : grand → grande, grandir ; lait → laitier. ${regle}` },
    { jeu: 'ce-familles', gen: 'familles', titre: 'Les familles de mots, les préfixes et les suffixes', classes: ['ce'],
      consigne: `Les mots se fabriquent à partir d'un radical : chant → chanter, chanteur, chanson. On ajoute un préfixe devant (re-, dé-, in-) ou un suffixe derrière (-eur, -ier, -age). Connaître la famille d'un mot aide à bien l'écrire. ${regle}` },
    { jeu: 'ce-sons', gen: 'sons', titre: 'Un son, plusieurs façons de l\'écrire', classes: ['ce'],
      consigne: `Le son [o] peut s'écrire o, au ou eau ; le son [s] s, ss, c ou ç ; le son [an] an, en, am ou em… Choisis la bonne écriture. N'oublie pas : devant m, b, p, on écrit m. ${regle}` },
    { jeu: 'ce-histoire', gen: 'histoire', titre: 'Le h, le ph et l\'accent circonflexe : la mémoire des mots', classes: ['ce'],
      consigne: `Certaines lettres ne s'entendent pas, mais elles rappellent l'histoire du mot : le h d'heure vient du latin hora (comme horloge), le ph de photo vient du grec, et l'accent de forêt remplace un s disparu (forestier). ${regle}` },
    { jeu: 'ce-homolex', gen: 'homolex', titre: 'Les mots qui se prononcent pareil', classes: ['ce'],
      consigne: `Un ver de terre, un verre d'eau, un pré vert : ces mots se prononcent pareil mais ne s'écrivent pas pareil. C'est le sens de la phrase qui dit lequel choisir. ${regle}` },
    { jeu: 'ce-mots', gen: 'motsce', titre: 'Les mots à retenir : la dictée de mots', classes: ['ce'],
      consigne: `Écoute le mot, puis écris-le. Ce sont des mots qu'on rencontre tout le temps et qui sont difficiles à écrire : toujours, beaucoup, homme, temps, fenêtre… Après chaque mot, une petite explication t'aide à le retenir. <strong>Si tu te trompes, tu as droit à un deuxième essai.</strong>` },
    { jeu: 'ce-bilan-lex', mix: ['muette', 'familles', 'sons', 'histoire', 'homolex', 'motsce'], n: 14, titre: 'Tout sur l\'orthographe des mots', classes: ['ce'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris sur l'orthographe des mots, mélangé. Quatorze questions, de plus en plus difficiles. ${regle}` },
    { jeu: 'ce-rapide', rapide: 'ce', n: 20, titre: 'Le test de rapidité', classes: ['ce'], bilan: true,
      consigne: '<strong>Bilan</strong> : un mot difficile, déjà étudié, s\'affiche sur le tableau, avec ses lettres difficiles en rouge. Regarde-le bien : au bout de quelques secondes, il disparaît, et tu dois l\'écrire de mémoire. Vingt mots. Choisis le temps d\'affichage : plus il est court, plus ta mémoire travaille ! <strong>Si tu te trompes, tu as droit à un deuxième essai</strong>, mais le mot ne revient pas : souviens-toi de son image.' },
    { jeu: 'ce-quiz-lex', quiz: 'ce-lexique', n: 12, titre: 'Quiz de cours : l\'orthographe des mots', classes: ['ce'], quizCours: true,
      consigne: '<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les mots à connaître (lettre muette, famille, préfixe, suffixe, homophone…). Ce sont toujours les mêmes questions qui reviennent : à la fin, tu les sauras par cœur.' },
    { jeu: 'cm-affixes', gen: 'affixes', titre: 'Les préfixes et les suffixes qui changent l\'orthographe', classes: ['cm'],
      consigne: `Pourquoi deux l à illisible, deux r à irréel, deux p à apporter ? Parce que le préfixe s'est collé au radical en se transformant. Et pourquoi permission avec ss, mais invention avec t ? Regarde la famille du verbe ! ${regle}` },
    { jeu: 'cm-latin', gen: 'latin', titre: 'Les mots venus du latin', classes: ['cm'],
      consigne: `Le p de temps, le g de doigt, l'accent de château : ces lettres viennent du latin (tempus, digitus, castellum). On les retrouve dans les mots savants de la même famille : temporaire, digital, châtelain. ${regle}` },
    { jeu: 'cm-grec', gen: 'grec', titre: 'Les mots venus du grec', classes: ['cm'],
      consigne: `ph, th, ch qui se dit [k], y : ce sont les traces du grec. Géographie, téléphone, chronomètre, thermomètre : découvre ce que veulent dire ces morceaux de mots. ${regle}` },
    { jeu: 'cm-doubles', gen: 'doubles', titre: 'Les consonnes doubles', classes: ['cm'],
      consigne: `Appeler, attendre, arriver, accident, difficile : quand faut-il doubler la consonne ? Souvent à cause d'un préfixe latin. Et n'oublie pas : jamais d'accent sur un e devant une consonne double. ${regle}` },
    { jeu: 'cm-homolex', gen: 'homolex2', titre: 'Les homophones : conte, compte ou comte ?', classes: ['cm'],
      consigne: `Conte, compte, comte ; cour, cours, court ; foi, fois, foie : c'est le sens de la phrase, et la famille du mot (conter, compter, comtesse), qui disent comment l'écrire. ${regle}` },
    { jeu: 'cm-mots', gen: 'motscm', titre: 'Les mots à retenir : la dictée de mots', classes: ['cm'],
      consigne: `Écoute le mot, puis écris-le : des mots invariables (cependant, lorsque, néanmoins…), des consonnes doubles, des mots venus du latin et du grec. Après chaque mot, une explication t'aide à le retenir. <strong>Si tu te trompes, tu as droit à un deuxième essai.</strong>` },
    { jeu: 'cm-bilan-lex', mix: ['affixes', 'latin', 'grec', 'doubles', 'homolex2', 'motscm'], n: 14, titre: 'Tout sur l\'orthographe des mots (CM)', classes: ['cm'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris au CM sur l'orthographe des mots, mélangé. Quatorze questions, de plus en plus difficiles. ${regle}` },
    { jeu: 'cm-rapide', rapide: 'cm', n: 20, titre: 'Le test de rapidité (CM)', classes: ['cm'], bilan: true,
      consigne: '<strong>Bilan</strong> : un mot difficile, déjà étudié, s\'affiche sur le tableau, avec ses lettres difficiles en rouge. Regarde-le bien : au bout de quelques secondes, il disparaît, et tu dois l\'écrire de mémoire. Vingt mots. Choisis le temps d\'affichage : plus il est court, plus ta mémoire travaille ! <strong>Si tu te trompes, tu as droit à un deuxième essai</strong>, mais le mot ne revient pas : souviens-toi de son image.' },
    { jeu: 'cm-quiz-lex', quiz: 'cm-lexique', n: 12, titre: 'Quiz de cours : l\'orthographe des mots (CM)', classes: ['cm'], quizCours: true,
      consigne: '<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi ce qu\'il faut savoir (préfixes, suffixes, mots populaires et savants, latin et grec…). Ce sont toujours les mêmes questions qui reviennent.' },
    { jeu: '65-radicaux', gen: 'radicaux', titre: 'Les radicaux latins et grecs', classes: ['65'],
      consigne: `Herbivore, insecticide, hydravion, philosophe : les mots savants sont faits de morceaux latins et grecs. Si tu connais ces morceaux, tu comprends le mot… et tu sais l'écrire (le y, le ph, le th viennent du grec). ${regle}` },
    { jeu: '65-suffixes', gen: 'suffixes', titre: 'Les suffixes et leur orthographe', classes: ['65'],
      consigne: `patient → patience, mais élégant → élégance ; prudent → prudemment, mais courant → couramment ; la peur sans e, mais l'heure ; un travail, une trouvaille. Le suffixe dit souvent comment écrire la fin du mot. ${regle}` },
    { jeu: '65-accents', gen: 'accents', titre: 'Les accents, le tréma et la cédille', classes: ['65'],
      consigne: `Accent aigu, grave ou circonflexe ? Pas d'accent devant une consonne double ou un x ; le circonflexe remplace souvent un s disparu (forêt, forestier) ; le tréma fait prononcer la voyelle à part (maïs) ; la cédille fait dire [s] au c (garçon). ${regle}` },
    { jeu: '65-paronymes', gen: 'paronymes', titre: 'Les homophones et les paronymes : censé ou sensé ?', classes: ['65'],
      consigne: `censé ou sensé, chœur ou cœur, tache ou tâche, date ou datte, balade ou ballade : c'est le sens, et souvent la famille du mot, qui décide. ${regle}` },
    { jeu: '65-pluriels', gen: 'pluriels', titre: 'Les pluriels difficiles', classes: ['65'],
      consigne: `des chevaux mais des bals ; des travaux mais des rails ; des cailloux mais des clous ; des chefs-d'œuvre, des arcs-en-ciel, des tire-bouchons : les pluriels à connaître par cœur. ${regle}` },
    { jeu: '65-mots', gen: 'mots65', titre: 'Les mots à retenir : la dictée de mots', classes: ['65'],
      consigne: `Écoute le mot, puis écris-le : accueillir, acquérir, rythme, parallèle, cauchemar, quatre-vingts… Après chaque mot, une explication t'aide à le retenir. <strong>Si tu te trompes, tu as droit à un deuxième essai.</strong>` },
    { jeu: '65-bilan-lex', mix: ['radicaux', 'suffixes', 'accents', 'paronymes', 'pluriels', 'mots65'], n: 14, titre: 'Tout sur l\'orthographe des mots (6e – 5e)', classes: ['65'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris en 6e – 5e sur l'orthographe des mots, mélangé. Quatorze questions, de plus en plus difficiles. ${regle}` },
    { jeu: '65-rapide', rapide: '65', n: 20, titre: 'Le test de rapidité (6e – 5e)', classes: ['65'], bilan: true,
      consigne: '<strong>Bilan</strong> : un mot difficile, déjà étudié, s\'affiche sur le tableau, avec ses lettres difficiles en rouge. Regarde-le bien : au bout de quelques secondes, il disparaît, et tu dois l\'écrire de mémoire. Vingt mots. Choisis le temps d\'affichage : plus il est court, plus ta mémoire travaille ! <strong>Si tu te trompes, tu as droit à un deuxième essai</strong>, mais le mot ne revient pas : souviens-toi de son image.' },
    { jeu: '65-quiz-lex', quiz: '65-lexique', n: 12, titre: 'Quiz de cours : l\'orthographe des mots (6e – 5e)', classes: ['65'], quizCours: true,
      consigne: '<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi ce qu\'il faut savoir (radicaux, suffixes, accents, pluriels…). Ce sont toujours les mêmes questions qui reviennent.' },
    { jeu: '43-etymo', gen: 'etymo', titre: 'L\'étymologie : doublets et lettres étymologiques', classes: ['43'],
      consigne: `hôtel et hôpital, frêle et fragile, loyal et légal : un même mot latin a donné un mot populaire, usé par les siècles, et un mot savant, resté proche du latin. Le mot savant explique souvent les lettres muettes et les accents du mot populaire. ${regle}` },
    { jeu: '43-prefixes', gen: 'prefixes', titre: 'Les préfixes savants et leurs pièges', classes: ['43'],
      consigne: `a- et an- (sans), dys- (mal), anté- (avant) et anti- (contre), inter- (entre) et intra- (dedans), con- qui devient com-, col-, cor- : les préfixes expliquent les consonnes doubles et le sens des mots. ${regle}` },
    { jeu: '43-familles', gen: 'familles2', titre: 'Les familles irrégulières : une consonne ou deux ?', classes: ['43'],
      consigne: `honneur mais honorer, sonner mais sonore, combattre mais combatif, trappe mais attraper : dans certaines familles, le nombre de consonnes change. Il faut les connaître par cœur. ${regle}` },
    { jeu: '43-paronymes', gen: 'paronymes2', titre: 'Les paronymes : éruption ou irruption ?', classes: ['43'],
      consigne: `éruption ou irruption, imminent ou éminent, effraction ou infraction, conjecture ou conjoncture : des mots presque pareils, au sens très différent. Le préfixe donne souvent la clé. ${regle}` },
    { jeu: '43-nombres', gen: 'nombres', titre: 'Les nombres, les majuscules et les mots invariables', classes: ['43'],
      consigne: `quatre-vingts mais quatre-vingt-cinq, trois-cents mais trois-cent-cinq, mille toujours invariable, les Français parlent le français, ces fleurs sentent bon : les petites règles qui font les grandes fautes. ${regle}` },
    { jeu: '43-mots', gen: 'mots43', titre: 'Les mots à retenir : la dictée de mots', classes: ['43'],
      consigne: `Écoute le mot, puis écris-le : accommoder, acquiescer, ressusciter, chrysanthème, asthme, quiproquo… Après chaque mot, une explication t'aide à le retenir. <strong>Si tu te trompes, tu as droit à un deuxième essai.</strong>` },
    { jeu: '43-bilan-lex', mix: ['etymo', 'prefixes', 'familles2', 'paronymes2', 'nombres', 'mots43'], n: 14, titre: 'Tout sur l\'orthographe des mots (4e – 3e)', classes: ['43'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris en 4e – 3e sur l'orthographe des mots, mélangé. Quatorze questions, de plus en plus difficiles. ${regle}` },
    { jeu: '43-rapide', rapide: '43', n: 20, titre: 'Le test de rapidité (4e – 3e)', classes: ['43'], bilan: true,
      consigne: '<strong>Bilan</strong> : un mot difficile, déjà étudié, s\'affiche sur le tableau, avec ses lettres difficiles en rouge. Regarde-le bien : au bout de quelques secondes, il disparaît, et tu dois l\'écrire de mémoire. Vingt mots. Choisis le temps d\'affichage : plus il est court, plus ta mémoire travaille ! <strong>Si tu te trompes, tu as droit à un deuxième essai</strong>, mais le mot ne revient pas : souviens-toi de son image.' },
    { jeu: '43-quiz-lex', quiz: '43-lexique', n: 12, titre: 'Quiz de cours : l\'orthographe des mots (4e – 3e)', classes: ['43'], quizCours: true,
      consigne: '<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi ce qu\'il faut savoir (doublets, préfixes, paronymes, nombres…). Ce sont toujours les mêmes questions qui reviennent.' },
  ],
  regles: [
    { jeu: 'ce-homo', gen: 'homo', titre: 'a ou à, et ou est, on ou ont, son ou sont', classes: ['ce'],
      consigne: `Pour choisir, remplace : <strong>a</strong> par avait, <strong>et</strong> par et puis, <strong>est</strong> par était, <strong>on</strong> par il, <strong>ont</strong> par avaient, <strong>son</strong> par mon, <strong>sont</strong> par étaient. ${regle}` },
    { jeu: 'ce-r1', gen: 'r1ce', titre: 'Règle 1 : é ou er ?', classes: ['ce'],
      consigne: `Il a mangé ? Il va manger ? Pour savoir, remplace par un verbe comme <strong>vendre</strong> : si tu peux dire « vendu », écris <strong>é</strong> ; si tu peux dire « vendre », écris <strong>er</strong>. ${regle}` },
    { jeu: 'ce-r2', gen: 'r2ce', titre: 'Règle 2 : l\'accord du verbe avec son sujet', classes: ['ce'],
      consigne: `Le verbe s'accorde avec son sujet. Cherche qui fait l'action : « Les enfants jouent » (ils jouent), « Tu chantes », « Nous chantons », « Vous chantez ». ${regle}` },
    { jeu: 'ce-r3', gen: 'r3ce', titre: 'Règle 3 : les accords dans le groupe du nom', classes: ['ce'],
      consigne: `Dans le groupe du nom, le déterminant, le nom et l'adjectif vont ensemble : « une petite robe bleue », « des petits chats noirs ». Au pluriel, ajoute s (ou x) ; au féminin, ajoute souvent e. ${regle}` },
    { jeu: 'ce-r5', gen: 'r5ce', titre: 'Règle 5 : ces ou ses ?', classes: ['ce'],
      consigne: `<strong>ses</strong> = les siens, à lui ou à elle (ses jouets = les jouets de Léo) ; <strong>ces</strong> = ceux que je montre (ces nuages, là-haut !). ${regle}` },
    { jeu: 'ce-bilan-regles', mix: ['homo', 'r1ce', 'r2ce', 'r3ce', 'r5ce'], n: 14, titre: 'Toutes les règles du CE', classes: ['ce'], bilan: true,
      consigne: `<strong>Bilan</strong> : les homophones et les règles 1, 2, 3 et 5, mélangés. Quatorze questions, de plus en plus difficiles. ${regle}` },
    { jeu: 'ce-corrige', corrige: 'ce', titre: 'Le texte à corriger', classes: ['ce'], bilan: true, codes: ['H', 'R1', 'R2', 'R3', 'R5'],
      consigne: '<strong>Bilan</strong> : un texte d\'après un conte célèbre, dans lequel <strong>dix fautes</strong> se sont glissées. Trouve-les ! Touche un mot mal écrit, corrige-le (<span class="co-ex vert">étiquette verte</span>), puis choisis la règle qui explique la faute (<span class="co-ex rouge">étiquette rouge</span>). Chaque faute bien corrigée vaut ½ point, chaque règle bien trouvée ½ point.' },
    { jeu: 'ce-quiz-regles', quiz: 'ce-regles', n: 12, titre: 'Quiz de cours : les règles', classes: ['ce'], quizCours: true,
      consigne: '<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les règles à savoir par cœur (les « trucs » pour choisir entre a et à, é et er, ces et ses…). Ce sont toujours les mêmes questions qui reviennent.' },
    { jeu: 'cm-homo', gen: 'homo2', titre: 'Les homophones : ou/où, la/là, peu/peut, leur/leurs…', classes: ['cm'],
      consigne: `<strong>ou</strong> = ou bien ; <strong>où</strong> = le lieu ; <strong>là</strong> = ici ; <strong>peut</strong> = pouvait ; <strong>leur</strong> devant un verbe ne prend jamais de s. Remplace pour vérifier ! ${regle}` },
    { jeu: 'cm-r1', gen: 'r1cm', titre: 'Règle 1 : é/er/ez/imparfait', classes: ['cm'],
      consigne: `Se prononcent [é] : <strong>é</strong> (participe passé : « vendu »), <strong>er</strong> (infinitif : « vendre »), <strong>ez</strong> (vous). Se prononce [è] : l'imparfait (<strong>-ais, -ait, -aient</strong>). ${regle}` },
    { jeu: 'cm-r2', gen: 'r2cm', titre: 'Règle 2 : l\'accord sujet/verbe', classes: ['cm'],
      consigne: `Cherche le vrai sujet : « qui est-ce qui… ? ». Attention aux pièges : le sujet éloigné (les chiens <em>du voisin</em>), le sujet après le verbe, le pronom qui fait écran (je <em>les</em> vois), et <em>qui</em> (c'est moi qui <em>fais</em>). ${regle}` },
    { jeu: 'cm-r3', gen: 'r3cm', titre: 'Règle 3 : l\'accord adjectif/nom', classes: ['cm'],
      consigne: `Tous les adjectifs s'accordent avec le nom, même loin de lui ou après le verbe être — sauf les adjectifs numéraux (quatre hommes) et les couleurs composées (des robes vert clair). ${regle}` },
    { jeu: 'cm-r4', gen: 'r4cm', titre: 'Règle 4 : se/ce', classes: ['cm'],
      consigne: `<strong>se</strong> devant un verbe pronominal (il se lave : je <em>me</em> lave). <strong>ce</strong> devant un nom (ce chien), devant être (c'est), devant qui, que, quoi, dont (ce qui, ce que). ${regle}` },
    { jeu: 'cm-r5', gen: 'r5cm', titre: 'Règle 5 : ses/ces, c\'est/s\'est', classes: ['cm'],
      consigne: `<strong>ses</strong> = les siens ; <strong>ces</strong> = ceux que je montre ; <strong>c'est</strong> = cela est ; <strong>s'est</strong> = devant un participe, avec un verbe pronominal (il s'est levé). ${regle}` },
    { jeu: 'cm-r7', gen: 'r7cm', titre: 'Règle 7 : ai ou ais ?', classes: ['cm'],
      consigne: `<strong>-ai</strong> se prononce [é] : le futur (je chanterai), le passé simple (je chantai). <strong>-ais</strong> se prononce [è] : le conditionnel (je chanterais), l'imparfait (je chantais). Truc : remplace par <em>nous</em>. ${regle}` },
    { jeu: 'cm-r9', gen: 'r9cm', titre: 'Règles 8 et 9 : le participe passé', classes: ['cm'],
      consigne: `Règle 8 : pour trouver la fin d'un participe, mets-le au féminin (une leçon apprise → appris). Règle 9 : avec <strong>être</strong>, il s'accorde avec le sujet (elles sont parties) ; avec <strong>avoir</strong>, il ne s'accorde pas avec le sujet (elles ont chanté). ${regle}` },
    { jeu: 'cm-bilan-regles', mix: ['homo2', 'r1cm', 'r2cm', 'r3cm', 'r4cm', 'r5cm', 'r7cm', 'r9cm'], n: 14, titre: 'Toutes les règles du CM', classes: ['cm'], bilan: true,
      consigne: `<strong>Bilan</strong> : les homophones et les règles 1, 2, 3, 4, 5, 7, 8 et 9, mélangés. Quatorze questions, de plus en plus difficiles. ${regle}` },
    { jeu: 'cm-corrige', corrige: 'cm', titre: 'Le texte à corriger (CM)', classes: ['cm'], bilan: true, codes: ['H', 'R1', 'R2', 'R3', 'R4', 'R5', 'R7', 'R8', 'R9'],
      consigne: '<strong>Bilan</strong> : un texte d\'après un grand livre (Jules Verne, Hector Malot, Kipling, Daudet), dans lequel <strong>quinze fautes</strong> se sont glissées. Touche un mot mal écrit, corrige-le (<span class="co-ex vert">étiquette verte</span>), puis choisis la règle qui explique la faute (<span class="co-ex rouge">étiquette rouge</span>). Chaque faute bien corrigée vaut ½ point, chaque règle bien trouvée ½ point.' },
    { jeu: 'cm-quiz-regles', quiz: 'cm-regles', n: 12, titre: 'Quiz de cours : les règles (CM)', classes: ['cm'], quizCours: true,
      consigne: '<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les règles à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent.' },
    { jeu: '65-homo', gen: 'homo3', titre: 'Les homophones : quand/quant, plutôt/plus tôt, tout/tous…', classes: ['65'],
      consigne: `<strong>quand</strong> = lorsque ; <strong>quant à</strong> = en ce qui concerne ; <strong>plutôt</strong> = de préférence ; <strong>plus tôt</strong> = le contraire de plus tard ; <strong>près</strong> = proche, <strong>prêt</strong> = préparé. ${regle}` },
    { jeu: '65-r1', gen: 'r1_65', titre: 'Règle 1 : é/er/ez/imparfait', classes: ['65'],
      consigne: `Remplace par <em>vendre</em> ou <em>vendu</em> : « j'ai entendu les oiseaux <em>vendre</em> » → <strong>chanter</strong>. Avec <em>vous</em> : <strong>-ez</strong>. Une action qui dure dans le passé : l'imparfait. ${regle}` },
    { jeu: '65-r2', gen: 'r2_65', titre: 'Règle 2 : l\'accord sujet/verbe', classes: ['65'],
      consigne: `Les pièges du collège : <em>la plupart des</em>, <em>chacun</em>, <em>tout le monde</em>, <em>c'est nous qui</em>, le sujet dans une relative (les cadeaux que <em>tu</em> m'offres), le pronom qui fait écran. ${regle}` },
    { jeu: '65-r3', gen: 'r3_65', titre: 'Règle 3 : l\'accord adjectif/nom', classes: ['65'],
      consigne: `Les couleurs (des yeux marron, des robes roses, des chaussettes bleu marine), demi et nu (une demi-heure, une heure et demie), nouvel et vieil, les adjectifs en -al. ${regle}` },
    { jeu: '65-r45', gen: 'r45_65', titre: 'Règles 4 et 5 : se/ce, ses/ces, c\'est/s\'est, sais/sait', classes: ['65'],
      consigne: `<strong>se</strong> devant un verbe pronominal, <strong>ce</strong> devant un nom, être, qui, que, dont ; <strong>ses</strong> = les siens, <strong>ces</strong> = ceux que je montre ; <strong>c'est</strong> = cela est, <strong>s'est</strong> = verbe pronominal ; <strong>je sais, il sait</strong>. ${regle}` },
    { jeu: '65-r6', gen: 'r6', titre: 'Règle 6 : singulier ou pluriel logique', classes: ['65'],
      consigne: `Quand le nom n'a pas de déterminant, demande-toi si l'on peut compter ce dont on parle : un sac de <strong>billes</strong> (plusieurs billes), un pot de <strong>confiture</strong> (la confiture ne se compte pas), des paroles de <strong>tendresse</strong> (une idée). ${regle}` },
    { jeu: '65-r7', gen: 'r7_65', titre: 'Règle 7 : ai ou ais ?', classes: ['65'],
      consigne: `<strong>-ai</strong> [é] : futur (je dirai) et passé simple (je chantai). <strong>-ais</strong> [è] : conditionnel (je dirais) et imparfait (je chantais). Truc : remplace par <em>nous</em> (nous dirons / nous dirions). Après <em>si</em> + imparfait : le conditionnel. ${regle}` },
    { jeu: '65-r89', gen: 'r89_65', titre: 'Règles 8 et 9 : le participe passé', classes: ['65'],
      consigne: `Règle 8 : la fin du participe se trouve au féminin (une chose prise → pris) ; et <em>il prit</em> n'est pas un participe. Règle 9 : avec <em>être</em>, accord avec le sujet ; avec <em>avoir</em>, accord avec le COD seulement s'il est placé avant (la tarte que j'ai <strong>mangée</strong>). ${regle}` },
    { jeu: '65-r10', gen: 'r10', titre: 'Règle 10 : indicatif ou subjonctif ?', classes: ['65'],
      consigne: `L'indicatif pour ce qui est réel (je sais que tu <strong>viens</strong>) ; le subjonctif pour une idée, un souhait, un doute, une obligation (il faut que tu <strong>viennes</strong>). Après <em>il faut que, pour que, bien que, avant que</em> : subjonctif ; après <em>parce que, après que</em> : indicatif. ${regle}` },
    { jeu: '65-bilan-regles', mix: ['homo3', 'r1_65', 'r2_65', 'r3_65', 'r45_65', 'r6', 'r7_65', 'r89_65', 'r10'], n: 14, titre: 'Les dix règles (6e – 5e)', classes: ['65'], bilan: true,
      consigne: `<strong>Bilan</strong> : les homophones et les dix règles, mélangés. Quatorze questions, de plus en plus difficiles. ${regle}` },
    { jeu: '65-corrige', corrige: '65', titre: 'Le texte à corriger (6e – 5e)', classes: ['65'], bilan: true, codes: ['H', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'R8', 'R9', 'R10'],
      consigne: '<strong>Bilan</strong> : un texte d\'après un grand livre (Victor Hugo, Alexandre Dumas, Homère, Stevenson), dans lequel <strong>dix-huit fautes</strong> se sont glissées. Touche un mot mal écrit, corrige-le (<span class="co-ex vert">étiquette verte</span>), puis choisis la règle qui explique la faute (<span class="co-ex rouge">étiquette rouge</span>). Chaque faute bien corrigée vaut ½ point, chaque règle bien trouvée ½ point.' },
    { jeu: '65-quiz-regles', quiz: '65-regles', n: 12, titre: 'Quiz de cours : les règles (6e – 5e)', classes: ['65'], quizCours: true,
      consigne: '<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les règles à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent.' },
    { jeu: '43-homo', gen: 'homo4', titre: 'Les homophones difficiles : quel que, quoique, sitôt, peut-être…', classes: ['43'],
      consigne: `<strong>quel que</strong> (+ être) / <strong>quelque</strong> ; <strong>quoique</strong> (= bien que) / <strong>quoi que</strong> ; <strong>sitôt</strong> / <strong>si tôt</strong> ; <strong>peut-être</strong> (probablement) / <strong>peut être</strong> ; <strong>dont</strong> / <strong>donc</strong>. ${regle}` },
    { jeu: '43-r1', gen: 'r1_43', titre: 'Règle 1 : é/er/ez/imparfait', classes: ['43'],
      consigne: `Les pièges du brevet : après <em>j'ai entendu, j'ai vu, il a laissé</em>, l'infinitif ; le participe employé comme adjectif ; le passé simple (je dînai) et l'imparfait (je dînais). Remplace toujours par <em>vendre</em> ou <em>vendu</em>. ${regle}` },
    { jeu: '43-r2', gen: 'r2_43', titre: 'Règle 2 : l\'accord sujet/verbe', classes: ['43'],
      consigne: `plus d'un (singulier), moins de deux (pluriel), le nombre de, la plupart, c'est toi et moi qui, les tournures impersonnelles (il existe des hommes), le sujet inversé dans une relative. ${regle}` },
    { jeu: '43-r3', gen: 'r3_43', titre: 'Règle 3 : l\'accord adjectif/nom', classes: ['43'],
      consigne: `grand ouvert, sentir bon, coûter cher, les couleurs (vert pomme, écarlates), possible après le plus de, ci-joint, nouveau-né, tout, les bonnes gens. ${regle}` },
    { jeu: '43-r45', gen: 'r45_43', titre: 'Règles 4 et 5 : ce/se/ceux, ses/ces, c\'est/s\'est, sais/sait', classes: ['43'],
      consigne: `<strong>ce</strong> (cela), <strong>se</strong> (verbe pronominal), <strong>ceux</strong> (les personnes) ; <strong>ses</strong> (les siens), <strong>ces</strong> (ceux-là) ; <strong>c'est</strong> (cela est), <strong>s'est</strong> (verbe pronominal) ; <strong>je sais, il sait</strong>. ${regle}` },
    { jeu: '43-r6', gen: 'r6_43', titre: 'Règle 6 : singulier ou pluriel logique', classes: ['43'],
      consigne: `Des chefs d'orchestre (chacun dirige un orchestre), des coups de poing (chaque coup, un poing), un arbre en fleurs, un roman d'aventures, des cris de douleur : demande-toi ce que l'on compte. ${regle}` },
    { jeu: '43-r7', gen: 'r7_43', titre: 'Règle 7 : ai ou ais ?', classes: ['43'],
      consigne: `futur et futur antérieur (-ai) ; conditionnel présent et passé (-ais), y compris le futur dans le passé (il m'a promis qu'il viendrait) ; passé simple (je poussai) et imparfait (je poussais). Truc : remplace par <em>nous</em>. ${regle}` },
    { jeu: '43-r89', gen: 'r89_43', titre: 'Règles 8 et 9 : le participe passé', classes: ['43'],
      consigne: `Les cas difficiles : le participe suivi d'un infinitif (les chanteurs que j'ai entendus chanter / la chanson que j'ai entendu chanter), fait et laissé + infinitif, en, coûter et valoir, les verbes pronominaux (elles se sont parlé), les verbes impersonnels. ${regle}` },
    { jeu: '43-r10', gen: 'r10_43', titre: 'Règle 10 : indicatif ou subjonctif ?', classes: ['43'],
      consigne: `Le subjonctif après <em>quoique, sans que, de crainte que, il semble que</em>, un superlatif, <em>le seul qui</em> ; l'indicatif après <em>il me semble que, après que, il est évident que</em>. ${regle}` },
    { jeu: '43-bilan-regles', mix: ['homo4', 'r1_43', 'r2_43', 'r3_43', 'r45_43', 'r6_43', 'r7_43', 'r89_43', 'r10_43'], n: 14, titre: 'Les dix règles (4e – 3e)', classes: ['43'], bilan: true,
      consigne: `<strong>Bilan</strong> : les homophones et les dix règles, mélangés. Quatorze questions, de plus en plus difficiles. ${regle}` },
    { jeu: '43-corrige', corrige: '43', titre: 'Le texte à corriger (4e – 3e)', classes: ['43'], bilan: true, codes: ['H', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'R8', 'R9', 'R10'],
      consigne: '<strong>Bilan</strong> : un texte d\'après un grand livre (Maupassant, Zola, Mérimée, Victor Hugo), dans lequel <strong>vingt fautes</strong> se sont glissées. Touche un mot mal écrit, corrige-le (<span class="co-ex vert">étiquette verte</span>), puis choisis la règle qui explique la faute (<span class="co-ex rouge">étiquette rouge</span>). Chaque faute bien corrigée vaut ½ point, chaque règle bien trouvée ½ point.' },
    { jeu: '43-quiz-regles', quiz: '43-regles', n: 12, titre: 'Quiz de cours : les règles (4e – 3e)', classes: ['43'], quizCours: true,
      consigne: '<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les règles à savoir par cœur. Ce sont toujours les mêmes questions qui reviennent.' },
  ],
};

/* ------------------------------------------------------------
   LES FIGURES, DESSINÉES À LA CRAIE SUR L'ARDOISE
   Craie blanche pour les traits, craies de couleur pour ce qu'on regarde.
   ------------------------------------------------------------ */
const CRAIE = '#f4f1e6', JAUNE = '#ffe066', ROSE = '#ff9ec7', BLEU = '#8fd3ff', VERT = '#9be59b', ROUGE = '#ff7a6b';
const svgArdoise = (w, h, corps, label) => `<svg class="mm-svg" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || ''}">${corps}</svg>`;
const txt = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.ancre || 'middle'}" dominant-baseline="middle" font-family="Comic Sans MS, Chalkboard SE, cursive" font-size="${o.taille || 16}" font-weight="${o.gras ? 700 : 400}" fill="${o.c || CRAIE}">${t}</text>`;
const pts = (P) => P.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
function tourne(P, deg, cx, cy) {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return P.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]);
}
/* une marque d'angle droit (petit carré) au sommet B, entre les côtés BA et BC */
function marqueDroit(A, B, C, t = 12, c = JAUNE) {
  const u = (P) => { const dx = P[0] - B[0], dy = P[1] - B[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
  const [ax, ay] = u(A), [cx, cy] = u(C);
  return `<path d="M${B[0] + ax * t} ${B[1] + ay * t} L${B[0] + (ax + cx) * t} ${B[1] + (ay + cy) * t} L${B[0] + cx * t} ${B[1] + cy * t}" fill="none" stroke="${c}" stroke-width="2"/>`;
}

/* --- l'horloge : la petite aiguille avance aussi avec les minutes --- */
function figHorloge(h, m) {
  const cx = 110, cy = 110, R = 92;
  let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(255,255,255,.06)" stroke="${CRAIE}" stroke-width="4"/>`;
  for (let i = 0; i < 60; i += 1) {
    const a = (i * 6 * Math.PI) / 180, l = i % 5 ? 5 : 11;
    s += `<line x1="${cx + Math.sin(a) * (R - 3)}" y1="${cy - Math.cos(a) * (R - 3)}" x2="${cx + Math.sin(a) * (R - 3 - l)}" y2="${cy - Math.cos(a) * (R - 3 - l)}" stroke="${CRAIE}" stroke-width="${i % 5 ? 1.2 : 2.5}"/>`;
  }
  for (let k = 1; k <= 12; k += 1) { const a = (k * 30 * Math.PI) / 180; s += txt(cx + Math.sin(a) * (R - 26), cy - Math.cos(a) * (R - 26) + 1, k, { taille: 18, gras: true }); }
  const ah = (((h % 12) + m / 60) * 30 * Math.PI) / 180, am = (m * 6 * Math.PI) / 180;
  s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(ah) * 50}" y2="${cy - Math.cos(ah) * 50}" stroke="${ROSE}" stroke-width="8" stroke-linecap="round"/>`;
  s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(am) * 76}" y2="${cy - Math.cos(am) * 76}" stroke="${BLEU}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="6" fill="${CRAIE}"/>`;
  return svgArdoise(220, 220, s, 'Une horloge à aiguilles');
}

/* --- une fraction : disque en secteurs, ou bande en parts --- */
function figFraction(n, d, forme) {
  let s = '';
  if (forme === 'disque') {
    const cx = 110, cy = 100, R = 80;
    for (let i = 0; i < d; i += 1) {
      const a0 = (i / d) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / d) * 2 * Math.PI - Math.PI / 2;
      const p0 = [cx + R * Math.cos(a0), cy + R * Math.sin(a0)], p1 = [cx + R * Math.cos(a1), cy + R * Math.sin(a1)];
      s += `<path d="M${cx} ${cy} L${p0[0]} ${p0[1]} A${R} ${R} 0 ${1 / d > 0.5 ? 1 : 0} 1 ${p1[0]} ${p1[1]} Z" fill="${i < n ? JAUNE : 'rgba(255,255,255,.05)'}" fill-opacity="${i < n ? 0.92 : 1}" stroke="${CRAIE}" stroke-width="3"/>`;
    }
    return svgArdoise(220, 200, s, 'Un disque partagé en parts égales');
  }
  const W = 300, x0 = 10, h = 70, y0 = 40, w = W / d;
  for (let i = 0; i < d; i += 1) s += `<rect x="${x0 + i * w}" y="${y0}" width="${w}" height="${h}" fill="${i < n ? JAUNE : 'rgba(255,255,255,.05)'}" fill-opacity="${i < n ? 0.92 : 1}" stroke="${CRAIE}" stroke-width="3"/>`;
  return svgArdoise(320, 150, s, 'Une bande partagée en parts égales');
}

/* --- les billets et les pièces --- */
function figMonnaie(valeurs) {
  let s = '', x = 14, y = 16, hLigne = 0;
  const W = 340;
  valeurs.forEach((v) => {
    if (v >= 500) {
      const w = 96, h = 52; if (x + w > W) { x = 14; y += hLigne + 12; hLigne = 0; }
      const c = { 500: '#9aa7b1', 1000: '#e8908a', 2000: '#7fa6d8', 5000: '#e3a35f' }[v];
      s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" stroke="${CRAIE}" stroke-width="2.5"/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="3" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.2"/>${txt(x + w / 2, y + h / 2 + 1, `${v / 100} €`, { taille: 20, gras: true, c: '#1b2a22' })}`;
      x += w + 10; hLigne = Math.max(hLigne, h);
    } else {
      const r = { 1: 13, 2: 14, 5: 16, 10: 15, 20: 17, 50: 19, 100: 21, 200: 23 }[v];
      if (x + 2 * r > W) { x = 14; y += hLigne + 12; hLigne = 0; }
      const cuivre = v < 10, euro = v >= 100;
      const fond = cuivre ? '#c8774a' : euro ? '#d9c37a' : '#e2c24f';
      s += `<circle cx="${x + r}" cy="${y + r}" r="${r}" fill="${fond}" stroke="${CRAIE}" stroke-width="2"/>${euro ? `<circle cx="${x + r}" cy="${y + r}" r="${r - 6}" fill="${v === 100 ? '#c9cfd4' : '#d9c37a'}" stroke="${v === 100 ? '#d9c37a' : '#c9cfd4'}" stroke-width="3"/>` : ''}${txt(x + r, y + r + 1, euro ? `${v / 100} €` : `${v} c`, { taille: euro ? 13 : 11, gras: true, c: '#2b2118' })}`;
      x += 2 * r + 10; hLigne = Math.max(hLigne, 2 * r);
    }
  });
  return svgArdoise(W + 14, y + hLigne + 16, s, 'Des billets et des pièces');
}

/* --- un polygone avec la longueur de ses côtés --- */
function figPolygone(P, longueurs, o = {}) {
  const cx = P.reduce((t, p) => t + p[0], 0) / P.length, cy = P.reduce((t, p) => t + p[1], 0) / P.length;
  let s = `<polygon points="${pts(P)}" fill="rgba(255,255,255,.06)" stroke="${CRAIE}" stroke-width="3.5" stroke-linejoin="round"/>`;
  if (longueurs) P.forEach((A, i) => {
    const B = P[(i + 1) % P.length], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2;
    const dx = mx - cx, dy = my - cy, l = Math.hypot(dx, dy) || 1;
    if (longueurs[i] != null) s += txt(mx + (dx / l) * 22, my + (dy / l) * 16, longueurs[i], { taille: 16, gras: true, c: JAUNE });
  });
  (o.droits || []).forEach((k) => { s += marqueDroit(P[(k + P.length - 1) % P.length], P[k], P[(k + 1) % P.length], 12, o.couleurDroit || CRAIE); });
  return svgArdoise(o.w || 320, o.h || 240, s, o.label || 'Une figure');
}
/* un triangle dont les côtés mesurent a, b, c (en cm), dessiné à l'échelle */
function pointsTriangle(a, b, c, echelle) {
  /* A en (0,0), B en (c,0), C trouvé par la loi des cosinus */
  const x = (b * b + c * c - a * a) / (2 * c), y = Math.sqrt(Math.max(0, b * b - x * x));
  return [[0, 0], [c * echelle, 0], [x * echelle, -y * echelle]];
}
function centre(P, W, H) {
  const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
  const dx = (W - (Math.max(...xs) + Math.min(...xs))) / 2, dy = (H - (Math.max(...ys) + Math.min(...ys))) / 2;
  return P.map(([x, y]) => [x + dx, y + dy]);
}

/* --- les solides, en perspective (les arêtes cachées en pointillés) --- */
function figSolide(type) {
  const cache = `stroke="${CRAIE}" stroke-width="2" stroke-dasharray="6 6" fill="none"`;
  const vu = `stroke="${CRAIE}" stroke-width="3.5" fill="rgba(255,255,255,.07)" stroke-linejoin="round"`;
  let s = '';
  if (type === 'cube' || type === 'pave') {
    const w = type === 'cube' ? 110 : 170, h = 110, p = type === 'cube' ? 110 : 70, dx = p * 0.45, dy = p * 0.4;
    const x0 = 160 - (w + dx) / 2, y0 = 70 + (110 - h) / 2 + dy / 2 - 20;
    const A = [x0, y0 + dy], B = [x0 + w, y0 + dy], C = [x0 + w, y0 + dy + h], D = [x0, y0 + dy + h];
    const E = [x0 + dx, y0], F = [x0 + w + dx, y0], G = [x0 + w + dx, y0 + h], Hh = [x0 + dx, y0 + h];
    s += `<path d="M${Hh} L${E} M${Hh} L${G} M${Hh} L${D}" ${cache}/>`;
    s += `<polygon points="${pts([A, B, C, D])}" ${vu}/><polygon points="${pts([A, E, F, B])}" ${vu}/><polygon points="${pts([B, F, G, C])}" ${vu}/>`;
  } else if (type === 'boule') {
    s += `<circle cx="160" cy="110" r="80" ${vu}/><path d="M80 110 A80 24 0 0 0 240 110" stroke="${CRAIE}" stroke-width="2.5" fill="none"/><path d="M80 110 A80 24 0 0 1 240 110" ${cache}/>`;
    s += `<ellipse cx="128" cy="78" rx="18" ry="10" fill="rgba(255,255,255,.25)" transform="rotate(-30 128 78)"/>`;
  } else if (type === 'cylindre') {
    s += `<path d="M95 50 L95 170 A65 20 0 0 0 225 170 L225 50" ${vu}/><ellipse cx="160" cy="50" rx="65" ry="20" ${vu}/><path d="M95 170 A65 20 0 0 1 225 170" ${cache}/>`;
  } else if (type === 'cone') {
    s += `<path d="M160 30 L92 170 A68 20 0 0 0 228 170 Z" ${vu}/><path d="M92 170 A68 20 0 0 1 228 170" ${cache}/>`;
  } else if (type === 'pyramide') {
    const S = [160, 28], A = [90, 175], B = [205, 185], C = [240, 150], D = [125, 140];
    s += `<path d="M${D} L${A} M${D} L${C} M${D} L${S}" ${cache}/>`;
    s += `<polygon points="${pts([S, A, B])}" ${vu}/><polygon points="${pts([S, B, C])}" ${vu}/>`;
  }
  return svgArdoise(320, 220, s, 'Un solide');
}

/* --- un angle : deux demi-droites de même origine ; avec l'équerre en pointillés pour la correction --- */
function figAngle(deg, rot, avecEquerre) {
  const O = [130, 165], L = 150;
  const bout = (a) => [O[0] + L * Math.cos((a * Math.PI) / 180), O[1] - L * Math.sin((a * Math.PI) / 180)];
  const A = bout(rot), B = bout(rot + deg);
  let s = `<path d="M${A[0]} ${A[1]} L${O[0]} ${O[1]} L${B[0]} ${B[1]}" fill="none" stroke="${CRAIE}" stroke-width="4" stroke-linecap="round"/>`;
  const r = 30, a0 = (rot * Math.PI) / 180, a1 = ((rot + deg) * Math.PI) / 180;
  s += `<path d="M${O[0] + r * Math.cos(a0)} ${O[1] - r * Math.sin(a0)} A${r} ${r} 0 0 0 ${O[0] + r * Math.cos(a1)} ${O[1] - r * Math.sin(a1)}" fill="none" stroke="${JAUNE}" stroke-width="3"/>`;
  s += `<circle cx="${O[0]}" cy="${O[1]}" r="4" fill="${CRAIE}"/>`;
  if (avecEquerre) {
    const E1 = [O[0] + 95 * Math.cos(a0), O[1] - 95 * Math.sin(a0)], E2 = [O[0] + 95 * Math.cos(a0 + Math.PI / 2), O[1] - 95 * Math.sin(a0 + Math.PI / 2)];
    s += `<polygon points="${pts([O, E1, E2])}" fill="rgba(143,211,255,.18)" stroke="${BLEU}" stroke-width="2.5" stroke-dasharray="7 5"/>${marqueDroit(E1, O, E2, 14, BLEU)}`;
  }
  return svgArdoise(300, 200, s, 'Un angle');
}

/* --- le quadrillage : cases coloriées et axe en pointillés --- */
function figQuadrillage(nc, nl, cases, o = {}) {
  const t = Math.min(34, Math.floor(300 / nc)), W = nc * t + 2 * 30, H = nl * t + 2 * 30, x0 = 30, y0 = 24;
  let s = '';
  for (let i = 0; i <= nc; i += 1) s += `<line x1="${x0 + i * t}" y1="${y0}" x2="${x0 + i * t}" y2="${y0 + nl * t}" stroke="rgba(244,241,230,.35)" stroke-width="1.2"/>`;
  for (let j = 0; j <= nl; j += 1) s += `<line x1="${x0}" y1="${y0 + j * t}" x2="${x0 + nc * t}" y2="${y0 + j * t}" stroke="rgba(244,241,230,.35)" stroke-width="1.2"/>`;
  cases.forEach(([c, l, coul]) => { s += `<rect x="${x0 + c * t + 2}" y="${y0 + l * t + 2}" width="${t - 4}" height="${t - 4}" rx="3" fill="${coul || JAUNE}" fill-opacity=".8"/>`; });
  (o.erreurs || []).forEach(([c, l]) => { s += `<rect x="${x0 + c * t + 1}" y="${y0 + l * t + 1}" width="${t - 2}" height="${t - 2}" rx="3" fill="none" stroke="${ROUGE}" stroke-width="3.5"/>`; });
  if (o.axeV != null) s += `<line x1="${x0 + o.axeV * t}" y1="${y0 - 14}" x2="${x0 + o.axeV * t}" y2="${y0 + nl * t + 14}" stroke="${ROSE}" stroke-width="3.5" stroke-dasharray="9 6"/>`;
  if (o.axeH != null) s += `<line x1="${x0 - 14}" y1="${y0 + o.axeH * t}" x2="${x0 + nc * t + 14}" y2="${y0 + o.axeH * t}" stroke="${ROSE}" stroke-width="3.5" stroke-dasharray="9 6"/>`;
  if (o.reperes) {
    for (let i = 0; i < nc; i += 1) s += txt(x0 + i * t + t / 2, y0 + nl * t + 15, 'ABCDEFGH'[i], { taille: 15, gras: true, c: JAUNE });
    for (let j = 0; j < nl; j += 1) s += txt(x0 - 14, y0 + j * t + t / 2, nl - j, { taille: 15, gras: true, c: JAUNE });
  }
  (o.icones || []).forEach(([c, l, ic]) => { s += txt(x0 + c * t + t / 2, y0 + l * t + t / 2 + 1, ic, { taille: t * 0.62 }); });
  (o.chemin || []).length > 1 && (s += `<polyline points="${o.chemin.map(([c, l]) => `${x0 + c * t + t / 2},${y0 + l * t + t / 2}`).join(' ')}" fill="none" stroke="${VERT}" stroke-width="3.5" stroke-dasharray="6 5" stroke-linecap="round"/>`);
  return svgArdoise(W, H + 6, s, 'Un quadrillage');
}

/* --- le cercle : centre, rayon, diamètre --- */
function figCercle(element, rot) {
  const cx = 150, cy = 110, R = 85, a = (rot * Math.PI) / 180;
  const P = [cx + R * Math.cos(a), cy - R * Math.sin(a)], Q = [cx - R * Math.cos(a), cy + R * Math.sin(a)];
  let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="rgba(255,255,255,.05)" stroke="${CRAIE}" stroke-width="3.5"/>`;
  if (element === 'rayon') s += `<line x1="${cx}" y1="${cy}" x2="${P[0]}" y2="${P[1]}" stroke="${JAUNE}" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="3" fill="${CRAIE}"/>`;
  if (element === 'diametre') s += `<line x1="${Q[0]}" y1="${Q[1]}" x2="${P[0]}" y2="${P[1]}" stroke="${JAUNE}" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="3" fill="${CRAIE}"/>`;
  if (element === 'centre') s += `<circle cx="${cx}" cy="${cy}" r="8" fill="${JAUNE}"/><path d="M${cx - 16} ${cy - 16} l-14 -14" stroke="${JAUNE}" stroke-width="3" stroke-linecap="round"/>`;
  return svgArdoise(300, 220, s, 'Un cercle');
}

/* --- les instruments de géométrie (pour les choix) --- */
const INSTRUMENTS = {
  'la règle': `<svg class="mm-ico" viewBox="0 0 120 40"><rect x="4" y="10" width="112" height="22" rx="3" fill="#f2c94c" stroke="#8a6d1f" stroke-width="2"/>${[...Array(11)].map((_, i) => `<line x1="${10 + i * 10}" y1="10" x2="${10 + i * 10}" y2="${i % 5 ? 17 : 21}" stroke="#8a6d1f" stroke-width="1.5"/>`).join('')}</svg>`,
  'l\'équerre': `<svg class="mm-ico" viewBox="0 0 60 60"><path d="M6 6 L6 54 L54 54 Z M14 24 L14 46 L36 46 Z" fill="#8fd3ff" fill-rule="evenodd" stroke="#2c6f96" stroke-width="2" stroke-linejoin="round"/></svg>`,
  'le compas': `<svg class="mm-ico" viewBox="0 0 60 60"><line x1="30" y1="10" x2="16" y2="54" stroke="#7f8a94" stroke-width="4" stroke-linecap="round"/><line x1="30" y1="10" x2="44" y2="54" stroke="#7f8a94" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="9" r="5" fill="#f2c94c" stroke="#8a6d1f" stroke-width="1.5"/></svg>`,
};

/* --- une petite opération posée, pour les explications --- */
function opPosee(a, b, signe, res, retenues) {
  const L = Math.max(String(a).length, String(b).length + 1, String(res).length);
  const ligne = (s, pre = '') => `<tr><td class="op-signe">${pre}</td>${String(s).padStart(L, ' ').split('').map((c) => `<td>${c.trim()}</td>`).join('')}</tr>`;
  const ret = retenues ? `<tr class="op-ret"><td></td>${retenues.padStart(L, ' ').split('').map((c) => `<td>${c.trim()}</td>`).join('')}</tr>` : '';
  return `<table class="op-posee">${ret}${ligne(a)}${ligne(b, signe)}<tr class="op-trait"><td colspan="${L + 1}"></td></tr>${ligne(res)}</table>`;
}
/* --- le tableau des milliers, centaines, dizaines, unités --- */
function tableauNum(x, surligne) {
  const ch = String(x).padStart(4, '0').split(''), noms = ['milliers', 'centaines', 'dizaines', 'unités'];
  const debut = String(x).length >= 4 ? 0 : 4 - String(x).length;
  return `<table class="tab-num"><tr>${noms.slice(debut).map((n, i) => `<th class="${surligne === i + debut ? 'on' : ''}">${n}</th>`).join('')}</tr><tr>${ch.slice(debut).map((c, i) => `<td class="${surligne === i + debut ? 'on' : ''}">${c}</td>`).join('')}</tr></table>`;
}

/* ============================================================
   MNEMORTHO : LE TIRAGE DES QUESTIONS
   ============================================================ */
const GEN = {};
/* le trou dans une phrase */
const T = '<span class="mm-trou">…</span>';

/* --- Le tirage dans une banque ---
   Chaque question de banque : { q: énoncé, r: bonne réponse, f: [mauvaises réponses], e: explication,
   n: 0 (facile, 1re année du cycle) ou 1 (plus difficile, 2e année), v: phrase lue,
   mot: true pour une réponse à écrire (dictée de mots), aussi: [autres graphies acceptées] }.
   Au début de la partie on tire surtout des questions faciles, à la fin surtout des difficiles. */
function genBanque(B, notion) {
  /* la banque se souvient des questions qu'elle vient de poser, pour ne pas les reposer de sitôt */
  let recents = [];
  return (p) => {
    const neuf = (L) => L.filter((x) => !recents.includes(x));
    const faciles = B.filter((x) => !x.n), dures = B.filter((x) => x.n);
    const voulu = p < 0.45 ? faciles : dures;
    let L = neuf(voulu);
    if (!L.length || Math.random() < 0.15) L = neuf(B);
    if (!L.length) L = B;
    const x = pick(L);
    recents = [...recents, x].slice(-(B.length - 1));
    return depuisBanque(x, notion);
  };
}
function depuisBanque(x, notion) {
  const base = { enonce: x.q, explication: x.e, oral: x.o, notion, voix: x.v, img: x.img, court: x.q.replace(/<[^>]+>/g, '').slice(0, 90) };
  if (x.mot) return { ...base, saisie: { type: 'mot', bonnes: [x.r, ...(x.aussi || [])] }, dire: x.dire, rep: x.r };
  if (typeof x.r === 'number') return { ...base, saisie: { type: 'nombre', bonne: x.r, unite: x.u, neg: x.r < 0, tol: x.tol }, rep: `${fmtN(x.r)}${x.u ? ` ${x.u}` : ''}` };
  return { ...base, choix: shuffle([x.r, ...x.f]).map((v) => ({ v, html: v })), bonne: x.r, rep: x.r };
}
/* une partie avec des questions fabriquées (fonction) et des questions de banque, mélangées */
function genMixte(B, notion, fab, part = 0.4) {
  const g = genBanque(B, notion);
  return (p) => (Math.random() >= part ? g(p) : fab(p));
}
/* comparer deux écritures : on ignore les espaces en trop, la majuscule du début et la forme de l'apostrophe,
   mais pas les accents ni les lettres (c'est justement ce qu'on apprend) */
const normMot = (s) => String(s || '').normalize('NFC').replace(/[’ʼ`´]/g, '\'').replace(/\s+/g, ' ').trim().replace(/^./, (c) => c.toLowerCase());
/* ============================================================
   CE1 – CE2 · ORTHOGRAPHE LEXICALE
   ============================================================ */

/* --- La lettre muette à la fin du mot : on la trouve grâce à un mot de la même famille ---
   [mot, lettre muette, mots de la famille où on l'entend, phrase où le mot est employé, difficile ?] */
const MUETTES = [
  ['grand', 'd', 'grande, grandir', 'Mon frère est très'],
  ['lait', 't', 'laitier, laitage', 'Je bois un bol de'],
  ['dent', 't', 'dentiste, dentier', 'Le loup a une grande'],
  ['bras', 's', 'brassard, brassée', 'Elle porte son chat dans ses'],
  ['tard', 'd', 'tarder, en retard', 'Il est déjà'],
  ['gros', 's', 'grosse, grossir', 'Le chat est très'],
  ['petit', 't', 'petite, petitesse', 'Le chaton est tout'],
  ['chat', 't', 'chatte, chaton', 'La souris a peur du'],
  ['long', 'g', 'longue, longueur', 'Le serpent est très'],
  ['rond', 'd', 'ronde, arrondir', 'Le ballon est'],
  ['vert', 't', 'verte', 'Le pré est'],
  ['lent', 't', 'lente, lentement', 'L\'escargot est'],
  ['saut', 't', 'sauter, sauteur', 'Le kangourou fait un grand'],
  ['chaud', 'd', 'chaude, chaudière', 'En été, il fait'],
  ['froid', 'd', 'froide, froideur', 'En hiver, il fait'],
  ['haut', 't', 'haute, hauteur', 'Le mur est très'],
  ['bavard', 'd', 'bavarde, bavarder', 'Ce perroquet est très'],
  ['regard', 'd', 'regarder', 'Le chien a un gentil'],
  ['renard', 'd', 'renarde, renardeau', 'Le corbeau a parlé au'],
  ['lourd', 'd', 'lourde, alourdir', 'Mon cartable est'],
  ['tricot', 't', 'tricoter', 'Mamie fait du'],
  ['début', 't', 'débuter', 'Je lis le livre depuis le'],
  ['fruit', 't', 'fruitier', 'La pomme est un'],
  ['toit', 't', 'toiture', 'Le chat dort sur le'],
  ['galop', 'p', 'galoper', 'Le cheval part au'],
  ['sirop', 'p', 'sirupeux', 'Je bois de l\'eau avec du', 1],
  ['drap', 'p', 'draper, drapeau', 'Je dors sous un'],
  ['repos', 's', 'reposer, se reposer', 'Après le sport, c\'est l\'heure du'],
  ['tapis', 's', 'tapisser, tapisserie', 'Le chien dort sur le'],
  ['bord', 'd', 'border, bordure', 'Le bateau est au'],
  ['abricot', 't', 'abricotier', 'Je mange un', 1],
  ['chocolat', 't', 'chocolatier, chocolaterie', 'Le gâteau est au', 1],
  ['marchand', 'd', 'marchande, marchandise', 'J\'achète des fruits chez le', 1],
  ['champ', 'p', 'champêtre', 'Le fermier laboure son', 1],
  ['camp', 'p', 'camper, campement', 'Les scouts installent leur', 1],
  ['gentil', 'l', 'gentille, gentillesse', 'Mon chien est très', 1],
  ['rang', 'g', 'ranger, rangée', 'Les élèves se mettent en', 1],
  ['sang', 'g', 'sanguin, saigner', 'Le cœur pompe le', 1],
  ['plomb', 'b', 'plombier', 'Ce bateau est lourd comme du', 1],
  ['gris', 's', 'grise, grisaille', 'Le ciel est tout', 1],
  ['dos', 's', 'dossier, adosser', 'Il porte son sac sur le', 1],
  ['bond', 'd', 'bondir', 'Le tigre fait un', 1],
  ['éclat', 't', 'éclater', 'Le diamant brille d\'un bel', 1],
];
const AUTRES_MUETTES = ['d', 't', 's', 'p', 'g', 'x'];
/* v11 : dans un mot de la famille, la lettre muette (devenue sonore) en rouge : tar[d]er, en retar[d] */
function rougitMuette(w, m, l) {
  const R = `<b class="lettre-rouge">${l}</b>`;
  const k = w.indexOf(m);
  if (k >= 0) return w.slice(0, k + m.length - 1) + R + w.slice(k + m.length);
  const pref = m.slice(0, -1), p = w.indexOf(pref.slice(0, Math.max(2, pref.length - 1)));
  if (p >= 0) { const j = w.indexOf(l, p + 1); if (j >= 0) return w.slice(0, j) + R + w.slice(j + 1); }
  return w;
}
const B_MUETTE = MUETTES.map(([m, l, fam, ph, dur]) => {
  const pref = m.slice(0, -1), faux = shuffle(AUTRES_MUETTES.filter((x) => x !== l)).slice(0, 2);
  const mot = m;
  return {
    q: `${ph} <strong>${pref}…</strong><br><span class="mm-aide">Quelle lettre muette termine ce mot ?${dur ? '' : ` Pense à : <em>${fam.split(', ')[0]}</em>.`}</span>`,
    v: `${ph} ${mot}. Quelle lettre muette termine le mot ${m} ?${dur ? '' : ` Pense à : ${fam.split(', ')[0]}.`}`,
    r: l, f: faux, n: dur ? 1 : 0,
    o: `Le mot ${m} se termine par une lettre muette, le ${l} : on l'écrit, mais on ne l'entend pas. Pour la trouver, on cherche un mot de la même famille, qui a le même radical. Dans ${fam.split(', ').join(', ou dans ')}, on entend bien le ${l}. C'est pour cela qu'on écrit ${m} avec un ${l} à la fin.`,
    /* v11 : le mot cité entre guillemets, en jaune, et la lettre muette en rouge dans tous les mots de la famille */
    e: `Le mot « <strong>${rougitMuette(m, m, l)}</strong> » se termine par une lettre muette : le <b class="lettre-rouge">${l}</b>, qu'on écrit mais qu'on n'entend pas. Pour la trouver, on cherche un mot de la même famille, qui a le même radical : dans ${fam.split(', ').map((w) => `« <strong>${rougitMuette(w, m, l)}</strong> »`).join(' et ')}, on entend le <b class="lettre-rouge">${l}</b>.`,
  };
});
GEN.muette = genBanque(B_MUETTE, 'La lettre muette à la fin du mot');

/* --- Les familles de mots, les préfixes et les suffixes --- */
const B_FAMILLES = [
  { q: 'Quel mot est de la même famille que <strong>dent</strong> ?', r: 'dentiste', f: ['danse', 'dindon'], e: '<em>dent, dentiste, dentier, dentifrice</em> ont le même radical : <strong>dent</strong>. C\'est grâce à eux qu\'on entend le t de <em>dent</em>.' },
  { q: 'Quel mot est de la même famille que <strong>terre</strong> ?', r: 'terrier', f: ['tirer', 'tête'], e: 'Le terrier est un trou creusé dans la <strong>terre</strong>. Même radical, même double r : <em>terre, terrier, terrain, enterrer</em>.' },
  { q: 'Quel mot est de la même famille que <strong>lait</strong> ?', r: 'laitier', f: ['laid', 'laisser'], e: '<em>lait, laitier, laitage, allaiter</em> : le radical <strong>lait</strong> garde son t.' },
  { q: 'Quel mot est de la même famille que <strong>chant</strong> ?', r: 'chanteur', f: ['champ', 'chantier'], e: '<em>chant, chanter, chanteur, chanson</em> : on chante. Le <em>champ</em> du fermier n\'a rien à voir (il est de la famille de <em>champêtre</em>).' },
  { q: 'Quel mot est de la même famille que <strong>jardin</strong> ?', r: 'jardinier', f: ['jarre', 'jaune'], e: '<em>jardin, jardinier, jardiner, jardinage</em>.' },
  { q: 'Quel mot est de la même famille que <strong>fleur</strong> ?', r: 'fleuriste', f: ['fleuve', 'flûte'], e: '<em>fleur, fleuriste, fleurir, fleuri</em>. Attention : le <em>fleuve</em> ressemble, mais ce n\'est pas la même famille.' },
  { q: 'Quel mot est de la même famille que <strong>poisson</strong> ?', r: 'poissonnier', f: ['poison', 'pois'], e: '<em>poisson, poissonnier, poissonnerie</em>. Le <em>poison</em>, avec un seul s, fait mourir : rien à voir !' },
  { q: 'Quel mot est de la même famille que <strong>cheval</strong> ?', r: 'chevalier', f: ['cheveu', 'chevreuil'], e: 'Le chevalier montait à <strong>cheval</strong> : <em>cheval, chevalier, chevaucher</em>.' },
  { q: 'Quel mot est de la même famille que <strong>long</strong> ?', r: 'longueur', f: ['loup', 'loin'], e: '<em>long, longue, longueur, allonger</em> : on y entend le g de <em>long</em>.' },
  { q: 'Quel mot est de la même famille que <strong>froid</strong> ?', r: 'refroidir', f: ['fromage', 'frite'], e: '<em>froid, froide, refroidir, froideur</em> : le d s\'entend.' },
  { q: 'Quel mot est de la même famille que <strong>dormir</strong> ?', r: 'dortoir', f: ['dorer', 'dos'], e: 'Le dortoir est la salle où l\'on <strong>dort</strong> : <em>dormir, dortoir, endormi</em>.' },
  { q: 'Quel mot est de la même famille que <strong>boulanger</strong> ?', r: 'boulangerie', f: ['boule', 'bouleau'], e: '<em>boulanger, boulangère, boulangerie</em>.' },
  { q: 'Le <strong>radical</strong> de <em>chanteur, chanson, chanter</em> est…', r: 'chant', f: ['chan', 'eur'], e: 'Le radical est la partie commune à tous les mots de la famille : <strong>chant</strong>.', n: 1 },
  { q: 'Le <strong>radical</strong> de <em>dentiste, dentier, édenté</em> est…', r: 'dent', f: ['den', 'iste'], e: 'Le radical commun est <strong>dent</strong>, avec son t.', n: 1 },
  { q: 'Le contraire de <strong>faire</strong>, avec un préfixe, c\'est…', r: 'défaire', f: ['refaire', 'parfaire'], e: 'Le préfixe <strong>dé-</strong> veut dire le contraire : faire → <strong>défaire</strong>, coller → décoller.' },
  { q: '<strong>Refaire</strong>, c\'est…', r: 'faire de nouveau', f: ['ne pas faire', 'faire mal'], e: 'Le préfixe <strong>re-</strong> veut dire « encore une fois » : refaire, relire, revoir.' },
  { q: 'Le contraire de <strong>coller</strong>, c\'est…', r: 'décoller', f: ['recoller', 'encoller'], e: 'Le préfixe <strong>dé-</strong> : coller → <strong>décoller</strong>, boutonner → déboutonner.' },
  { q: 'Le contraire de <strong>poli</strong>, c\'est…', r: 'impoli', f: ['inpoli', 'dépoli'], e: 'Le préfixe <strong>in-</strong> (le contraire) devient <strong>im-</strong> devant p, b, m : <em>impoli, impossible, imbuvable</em>.', n: 1 },
  { q: 'Le contraire de <strong>possible</strong>, c\'est…', r: 'impossible', f: ['inpossible', 'dépossible'], e: 'Devant p, on écrit <strong>m</strong> : <em>in-</em> devient <strong>im-</strong>.', n: 1 },
  { q: 'Le contraire de <strong>content</strong>, c\'est…', r: 'mécontent', f: ['incontent', 'recontent'], e: 'Avec le préfixe <strong>mé-</strong> : <em>content → mécontent</em>, <em>connu → méconnu</em>.', n: 1 },
  { q: 'Le contraire de <strong>patient</strong>, c\'est…', r: 'impatient', f: ['inpatient', 'dépatient'], e: '<strong>in-</strong> devient <strong>im-</strong> devant p : <em>impatient</em>.', n: 1 },
  { q: 'Celui qui chante est un…', r: 'chanteur', f: ['chantier', 'chantage'], e: 'Le suffixe <strong>-eur</strong> désigne celui qui fait l\'action : chanteur, danseur, nageur.' },
  { q: 'Celui qui nage est un…', r: 'nageur', f: ['nageoire', 'nageage'], e: 'Suffixe <strong>-eur</strong> : <em>nager → nageur</em>.' },
  { q: 'L\'arbre qui donne des pommes est un…', r: 'pommier', f: ['pommeur', 'pommage'], e: 'Le suffixe <strong>-ier</strong> donne le nom de l\'arbre : pommier, poirier, cerisier.' },
  { q: 'L\'arbre qui donne des cerises est un…', r: 'cerisier', f: ['cerisette', 'ceriseur'], e: 'Suffixe <strong>-ier</strong> : <em>cerise → cerisier</em>.' },
  { q: 'Une petite maison est une…', r: 'maisonnette', f: ['maisonnier', 'maisonneur'], e: 'Le suffixe <strong>-ette</strong> veut dire « petit » : maisonnette, fillette. Le n se double : maison<strong>n</strong>ette.', n: 1 },
  { q: 'Une petite fille est une…', r: 'fillette', f: ['fillier', 'filleuse'], e: 'Le suffixe <strong>-ette</strong> : <em>fillette</em>.' },
  { q: 'L\'action de laver, c\'est le…', r: 'lavage', f: ['laveur', 'lavier'], e: 'Le suffixe <strong>-age</strong> donne le nom de l\'action : lavage, nettoyage, bricolage.' },
  { q: 'Ce qu\'on peut laver est…', r: 'lavable', f: ['laveur', 'lavage'], e: 'Le suffixe <strong>-able</strong> veut dire « qu\'on peut » : lavable, mangeable, jouable.', n: 1 },
  { q: 'Ce qu\'on peut manger est…', r: 'mangeable', f: ['mangable', 'mangeur'], e: '<strong>mangeable</strong> : on garde le e après le g pour qu\'il se prononce [j] (comme dans <em>mangeons</em>).', n: 1 },
  { q: 'Le petit du chat est le…', r: 'chaton', f: ['chatier', 'chateur'], e: 'Le suffixe <strong>-on</strong> désigne souvent le petit : chaton, ourson, aiglon.' },
  { q: '<strong>dé</strong> + <strong>plier</strong> donne…', r: 'déplier', f: ['réplier', 'deplier'], e: 'Préfixe <strong>dé-</strong> + radical <strong>plier</strong> = <em>déplier</em> (avec l\'accent).' },
];
GEN.familles = genBanque(B_FAMILLES, 'Les familles de mots, préfixes et suffixes');

/* --- Un son, plusieurs écritures --- */
const SON = (q, r, f, e, n, v) => ({ q, r, f, e, n, v });
const B_SONS = [
  SON('un bat<strong>…</strong>', 'eau', ['o', 'au'], 'On écrit <strong>bateau</strong> : à la fin d\'un nom, [o] s\'écrit souvent <strong>eau</strong> (gâteau, chapeau, oiseau).', 0, 'Comment s\'écrit le son o à la fin du mot bateau ?'),
  SON('un ois<strong>…</strong>', 'eau', ['o', 'au'], 'On écrit <strong>oiseau</strong>, comme bateau, gâteau, chapeau.', 0, 'Comment s\'écrit le son o à la fin du mot oiseau ?'),
  SON('une r<strong>…</strong>se', 'o', ['au', 'eau'], 'On écrit <strong>rose</strong> : ici, un simple <strong>o</strong>.', 0, 'Comment s\'écrit le son o dans le mot rose ?'),
  SON('la couleur j<strong>…</strong>ne', 'au', ['o', 'eau'], 'On écrit <strong>jaune</strong>, avec <strong>au</strong>.', 0, 'Comment s\'écrit le son o dans le mot jaune ?'),
  SON('un gât<strong>…</strong>', 'eau', ['o', 'au'], 'On écrit <strong>gâteau</strong>.', 0, 'Comment s\'écrit le son o à la fin du mot gâteau ?'),
  SON('un pian<strong>…</strong>', 'o', ['au', 'eau'], 'On écrit <strong>piano</strong> : un mot venu de l\'italien, avec un simple o.', 1, 'Comment s\'écrit le son o à la fin du mot piano ?'),
  SON('un c<strong>…</strong>chemar', 'au', ['o', 'eau'], 'On écrit <strong>cauchemar</strong> (et sans d ni t à la fin !).', 1, 'Comment s\'écrit le son o dans le mot cauchemar ?'),
  SON('un poi<strong>…</strong>on qui nage', 'ss', ['s', 'c'], 'Le <strong>poisson</strong> nage : deux s, pour entendre [s]. Avec un seul s, entre deux voyelles, on entendrait [z] : le <em>poison</em> !', 0, 'Le poisson nage. Comment s\'écrit le son s dans poisson ?'),
  SON('une mai<strong>…</strong>on', 's', ['ss', 'z'], 'Entre deux voyelles, un seul <strong>s</strong> se prononce [z] : <strong>maison</strong>, rose, cerise.', 0, 'Comment s\'écrit le son z dans le mot maison ?'),
  SON('un gar<strong>…</strong>on', 'ç', ['c', 's'], 'Devant a, o, u, le c se prononce [k] : pour entendre [s], on met une cédille : <strong>garçon</strong>.', 0, 'Comment s\'écrit le son s dans le mot garçon ?'),
  SON('une le<strong>…</strong>on', 'ç', ['c', 'ss'], 'Devant o, il faut la cédille pour entendre [s] : <strong>leçon</strong>.', 0, 'Comment s\'écrit le son s dans le mot leçon ?'),
  SON('la gla<strong>…</strong>e', 'c', ['ç', 's'], 'Devant e et i, le c se prononce déjà [s] : <strong>glace</strong>, pas besoin de cédille.', 1, 'Comment s\'écrit le son s dans le mot glace ?'),
  SON('un pi<strong>…</strong>on', 'ge', ['g', 'j'], 'Devant o, le g se prononce [g] : pour entendre [j], on ajoute un e : <strong>pigeon</strong>.', 1, 'Comment s\'écrit le son j dans le mot pigeon ?'),
  SON('une ba<strong>…</strong>e', 'gu', ['g', 'ge'], 'Devant e, le g se prononce [j] : pour entendre [g], on ajoute un u : <strong>bague</strong>.', 1, 'Comment s\'écrit le son g dans le mot bague ?'),
  SON('une <strong>…</strong>irafe', 'g', ['j', 'gu'], 'Devant i, le g se prononce [j] : <strong>girafe</strong>.', 0, 'Comment s\'écrit le son j dans le mot girafe ?'),
  SON('une j<strong>…</strong>be', 'am', ['an', 'en'], 'Devant <strong>m, b, p</strong>, on écrit <strong>m</strong> : <strong>jambe</strong>.', 0, 'Comment s\'écrit le son an dans le mot jambe ?'),
  SON('une l<strong>…</strong>pe', 'am', ['an', 'em'], 'Devant p, on écrit <strong>m</strong> : <strong>lampe</strong>.', 0, 'Comment s\'écrit le son an dans le mot lampe ?'),
  SON('une ch<strong>…</strong>bre', 'am', ['an', 'em'], 'Devant b, on écrit <strong>m</strong> : <strong>chambre</strong>.', 0, 'Comment s\'écrit le son an dans le mot chambre ?'),
  SON('un t<strong>…</strong>bre', 'im', ['in', 'ain'], 'Devant b, on écrit <strong>m</strong> : <strong>timbre</strong>.', 0, 'Comment s\'écrit le son in dans le mot timbre ?'),
  SON('un p<strong>…</strong>pier', 'om', ['on', 'ont'], 'Devant p, on écrit <strong>m</strong> : <strong>pompier</strong>.', 0, 'Comment s\'écrit le son on dans le mot pompier ?'),
  SON('le v<strong>…</strong>t qui souffle', 'en', ['an', 'em'], 'On écrit <strong>vent</strong> avec <strong>en</strong>, et un t muet, comme dans les autres mots de la même famille : <em>venter, venteux, éventail</em>. Dans tous ces mots, on retrouve le même radical, <strong>vent</strong>, avec <strong>en</strong>.', 1, 'Comment s\'écrit le son an dans le mot vent ?'),
  SON('un enf<strong>…</strong>t', 'an', ['en', 'am'], 'On écrit <strong>enfant</strong> : <strong>en</strong> au début, <strong>an</strong> à la fin. Un mot à bien regarder !', 1, 'Comment s\'écrit le son an à la fin du mot enfant ?'),
  SON('le p<strong>…</strong> du boulanger', 'ain', ['in', 'ein'], 'On écrit <strong>pain</strong>, avec <strong>ain</strong> (comme dans <em>copain, demain</em>).', 0, 'Comment s\'écrit le son in dans le mot pain ?'),
  SON('la p<strong>…</strong>ture', 'ein', ['ain', 'in'], 'On écrit <strong>peinture</strong>, avec <strong>ein</strong> (comme dans <em>peindre, plein</em>).', 1, 'Comment s\'écrit le son in dans le mot peinture ?'),
  SON('un l<strong>…</strong>in', 'ap', ['app', 'ape'], 'On écrit <strong>lapin</strong>, avec un seul p.', 0, 'Comment s\'écrit le mot lapin ?'),
  SON('une for<strong>…</strong>', 'êt', ['ait', 'et'], 'On écrit <strong>forêt</strong> : un accent circonflexe, et un t qu\'on entend dans <em>forestier</em>.', 1, 'Comment s\'écrit la fin du mot forêt ?'),
  SON('un poul<strong>…</strong>', 'et', ['ait', 'ai'], 'On écrit <strong>poulet</strong> : <strong>et</strong> (le t s\'entend dans <em>poulette</em>).', 1, 'Comment s\'écrit la fin du mot poulet ?'),
  SON('la m<strong>…</strong>son', 'ai', ['è', 'ei'], 'On écrit <strong>maison</strong>, avec <strong>ai</strong>.', 0, 'Comment s\'écrit le son è dans le mot maison ?'),
  SON('Devant <strong>m</strong>, <strong>b</strong> et <strong>p</strong>, on écrit…', 'm', ['n', 'n ou m'], 'Devant m, b, p, on écrit toujours <strong>m</strong> : <em>jambe, lampe, emmener, timbre, pompier</em>. Seules exceptions : <em>bonbon, bonbonne, néanmoins</em>.', 0, 'Devant m, b et p, on écrit quelle lettre, m ou n ?'),
  SON('Entre deux voyelles, un seul <strong>s</strong> se prononce…', '[z], comme dans « rose »', ['[s], comme dans « poisson »'], 'Entre deux voyelles, <strong>s</strong> se prononce [z] : <em>rose, maison</em>. Pour entendre [s], on double : <em>poisson, tasse</em>.', 1),
];
GEN.sons = genBanque(B_SONS, 'Un son, plusieurs façons de l\'écrire');

/* --- Le h, le ph et l'accent circonflexe : la mémoire des mots --- */
const HIS = (ph, r, f, e, n) => ({ q: 'Quelle est la bonne écriture ?<br>' + ph, r, f, e, n, v: ph.replace('…', r) + ' Quelle est la bonne écriture ?' });
const B_HISTOIRE = [
  { q: 'Quelle est la bonne écriture ?<br>Il est huit …', r: 'heures', f: ['eures', 'heurres'], e: '<strong>heure</strong> vient du latin <em>hora</em>, comme <em>horloge</em> et <em>horaire</em> : le h est resté.', v: 'Il est huit heures. Quelle est la bonne écriture du mot heures ?' },
  { q: 'Quelle est la bonne écriture ?<br>Un … et une femme.', r: 'homme', f: ['omme', 'home'], e: '<strong>homme</strong> vient du latin <em>homo</em> : le h est resté, et il y a deux m.', v: 'Un homme et une femme. Quelle est la bonne écriture du mot homme ?' },
  { q: 'Quelle est la bonne écriture ?<br>En …, il neige.', r: 'hiver', f: ['iver', 'hivert'], e: '<strong>hiver</strong> vient du latin <em>hibernum</em> : on retrouve le h dans <em>hiberner</em>.', v: 'En hiver, il neige. Quelle est la bonne écriture du mot hiver ?' },
  { q: 'Quelle est la bonne écriture ?<br>La vache mange de l\'…', r: 'herbe', f: ['erbe', 'herbbe'], e: '<strong>herbe</strong> vient du latin <em>herba</em> : on retrouve le h dans <em>herbivore</em>.', v: 'La vache mange de l\'herbe. Quelle est la bonne écriture du mot herbe ?' },
  { q: 'Quelle est la bonne écriture ?<br>Raconte-moi une …', r: 'histoire', f: ['istoire', 'histoir'], e: '<strong>histoire</strong> vient du grec et du latin <em>historia</em> : le h vient de là.', v: 'Raconte-moi une histoire. Quelle est la bonne écriture du mot histoire ?' },
  { q: 'Quelle est la bonne écriture ?<br>Le … chante la nuit.', r: 'hibou', f: ['ibou', 'hibout'], e: 'Le mot <strong>hibou</strong> imite le cri de l\'oiseau dans la nuit : c\'est une <strong>onomatopée</strong>. Comme beaucoup de mots qui imitent un bruit, il commence par un h, qu\'on écrit mais qu\'on n\'entend pas. D\'autres mots qui imitent un bruit ont aussi un h : le <em><b class="lettre-rouge">h</b>oquet</em>, <em><b class="lettre-rouge">h</b>ennir</em> (le cri du cheval), <em><b class="lettre-rouge">h</b>uer</em>.', img: 'hibou', v: 'Le hibou chante la nuit. Quelle est la bonne écriture du mot hibou ?' },
  { q: 'Quelle est la bonne écriture ?<br>J\'ai un nouvel …', r: 'ami', f: ['hami', 'amit'], e: '<strong>ami</strong> s\'écrit sans h : tous les mots qui commencent par une voyelle n\'ont pas de h.', v: 'J\'ai un nouvel ami. Quelle est la bonne écriture du mot ami ?' },
  { q: 'Quelle est la bonne écriture ?<br>Je mange une …', r: 'orange', f: ['horange', 'oranje'], e: '<strong>orange</strong> s\'écrit sans h.', v: 'Je mange une orange. Quelle est la bonne écriture du mot orange ?' },
  { q: 'Quelle est la bonne écriture ?<br>Le malade va à l\'…', r: 'hôpital', f: ['ôpital', 'hopitale'], e: '<strong>hôpital</strong> : le h vient du latin <em>hospitalis</em>, et l\'accent remplace un s qu\'on retrouve dans <em>hospitalier</em>.', n: 1, v: 'Le malade va à l\'hôpital. Quelle est la bonne écriture du mot hôpital ?' },
  { q: 'Quelle est la bonne écriture ?<br>Une araignée a … pattes.', r: 'huit', f: ['uit', 'huite'], e: '<strong>huit</strong> : autrefois, on écrivait u et v de la même façon. Le h a été ajouté pour qu\'on ne lise pas « vit ». C\'est la même chose pour <em>huile</em> et <em>huître</em>.', n: 1, v: 'Une araignée a huit pattes. Quelle est la bonne écriture du mot huit ?' },
  { q: 'Quelle est la bonne écriture ?<br>Je prends une …', r: 'photo', f: ['foto', 'photto'], e: '<strong>photo</strong> vient du grec <em>phôs, phôtos</em>, « la lumière » : en grec, la lettre φ s\'écrit <strong>ph</strong> en français.', v: 'Je prends une photo. Quelle est la bonne écriture du mot photo ?' },
  { q: 'Quelle est la bonne écriture ?<br>L\'… a une trompe.', r: 'éléphant', f: ['éléfant', 'éléphan'], e: '<strong>éléphant</strong> vient du grec <em>elephas</em> : <strong>ph</strong>, et un t qu\'on entend dans <em>éléphanteau</em>.', v: 'L\'éléphant a une trompe. Quelle est la bonne écriture du mot éléphant ?' },
  { q: 'Quelle est la bonne écriture ?<br>Le … saute dans les vagues.', r: 'dauphin', f: ['daufin', 'dofin'], e: 'On écrit <strong>dauphin</strong>, avec <strong>au</strong> et <strong>ph</strong> (du grec <em>delphis</em>).', n: 1, v: 'Le dauphin saute dans les vagues. Quelle est la bonne écriture du mot dauphin ?' },
  { q: 'Quelle est la bonne écriture ?<br>Toute la … est réunie.', r: 'famille', f: ['phamille', 'famile'], e: '<strong>famille</strong> vient du latin : f, pas ph. Le ph est réservé aux mots venus du grec.', v: 'Toute la famille est réunie. Quelle est la bonne écriture du mot famille ?' },
  { q: 'Quelle est la bonne écriture ?<br>Un … fait peur aux enfants.', r: 'fantôme', f: ['phantôme', 'fantome'], e: '<strong>fantôme</strong> vient du grec <em>phantasma</em>, mais il est passé par le vieux français, qui l\'a écrit avec un f. Seuls les mots savants, fabriqués plus tard, ont gardé le ph grec : <em>fantasme</em>, mais <em>phénomène</em>.', n: 1, v: 'Un fantôme fait peur aux enfants. Quelle est la bonne écriture du mot fantôme ?' },
  { q: 'Quelle est la bonne écriture ?<br>C\'est mon anniversaire : c\'est la …', r: 'fête', f: ['fète', 'feste'], e: '<strong>fête</strong> : l\'accent circonflexe remplace un <strong>s</strong> qui a disparu. On le retrouve dans <em>festival</em> et <em>festin</em>.', v: 'C\'est mon anniversaire, c\'est la fête. Quelle est la bonne écriture du mot fête ?' },
  { q: 'Quelle est la bonne écriture ?<br>Le loup vit dans la …', r: 'forêt', f: ['forét', 'forèt'], e: '<strong>forêt</strong> : l\'accent remplace un s disparu, qu\'on retrouve dans <em>forestier</em>.', v: 'Le loup vit dans la forêt. Quelle est la bonne écriture du mot forêt ?' },
  { q: 'Quelle est la bonne écriture ?<br>Le roi habite un …', r: 'château', f: ['chateau', 'châtau'], e: '<strong>château</strong> : l\'accent remplace le s de l\'ancien mot <em>chastel</em> (en latin <em>castellum</em>).', v: 'Le roi habite un château. Quelle est la bonne écriture du mot château ?' },
  { q: 'Quelle est la bonne écriture ?<br>Maman a fait un …', r: 'gâteau', f: ['gateau', 'gâtau'], e: '<strong>gâteau</strong> s\'écrivait autrefois <em>gastel</em> : l\'accent circonflexe remplace le s qui a disparu, et le l est devenu <em>eau</em>, comme dans <em>château</em> (ancien <em>chastel</em>).', v: 'Maman a fait un gâteau. Quelle est la bonne écriture du mot gâteau ?' },
  { q: 'Quelle est la bonne écriture ?<br>J\'ouvre la …', r: 'fenêtre', f: ['fenètre', 'fenétre'], e: '<strong>fenêtre</strong> vient du latin <em>fenestra</em> : l\'accent remplace le s. On le retrouve dans <em>défenestrer</em>.', n: 1, v: 'J\'ouvre la fenêtre. Quelle est la bonne écriture du mot fenêtre ?' },
  { q: 'Quelle est la bonne écriture ?<br>Le loup est une … sauvage.', r: 'bête', f: ['bète', 'béte'], e: '<strong>bête</strong> vient du latin <em>bestia</em> : le s disparu se retrouve dans <em>bestiole</em>.', n: 1, v: 'Le loup est une bête sauvage. Quelle est la bonne écriture du mot bête ?' },
  { q: 'Quelle est la bonne écriture ?<br>Robinson vit sur une …', r: 'île', f: ['ile', 'hîle'], e: '<strong>île</strong> vient du latin <em>insula</em> : le s disparu, on le retrouve dans <em>insulaire</em> (on peut aussi écrire <em>ile</em> depuis la réforme de 1990).', n: 1, v: 'Robinson vit sur une île. Quelle est la bonne écriture du mot île ?' },
  { q: 'L\'accent circonflexe de <strong>forêt</strong> remplace…', r: 'un s disparu', f: ['un e disparu', 'rien du tout'], e: 'Autrefois on écrivait <em>forest</em> : le s s\'est effacé, l\'accent est resté. On le retrouve dans <em>forestier</em>.', n: 1 },
  { q: 'Le <strong>ph</strong> de <em>photo</em> ou d\'<em>éléphant</em> montre que le mot vient…', r: 'du grec', f: ['de l\'anglais', 'du latin'], e: 'Les mots écrits avec <strong>ph</strong> viennent du <strong>grec</strong> : photo, éléphant, dauphin, alphabet.', n: 1 },
  /* v5 : ajouts pour arriver à une trentaine de questions */
  HIS("Le cadran de l'… marque midi.", "horloge", ["orloge", "horloje"], "<strong>horloge</strong>, comme <em>heure</em> : du latin <em>hora</em>, le h est resté.", 0),
  HIS("Le … éclaire les bateaux la nuit.", "phare", ["fare", "phard"], "<strong>phare</strong> vient du grec <em>Pharos</em>, l'île du grand phare d'Alexandrie : ph comme dans <em>photo</em>.", 0),
  HIS("Écris une … dans ton cahier.", "phrase", ["frase", "phraze"], "<strong>phrase</strong> vient du grec <em>phrasis</em> : ph.", 0),
  HIS("J'ai mis de l'… dans la salade.", "huile", ["uile", "huil"], "Le h de <strong>huile</strong> a été ajouté au Moyen Âge pour qu'on ne lise pas « vile » : on écrivait u et v de la même façon.", 1),
  HIS("Nous dormons à l'… .", "hôtel", ["hotel", "ôtel"], "<strong>hôtel</strong> s'écrivait autrefois <em>hostel</em> : l'accent remplace le s, qu'on retrouve dans <em>hospitalité</em>. Et le h vient du latin <em>hospes</em>.", 1),
  HIS("Le bateau longe la … .", "côte", ["cote", "caute"], "<strong>côte</strong> vient du latin <em>costa</em> : le s disparu se retrouve dans <em>accoster</em> (aborder la côte).", 1),
];
GEN.histoire = genBanque(B_HISTOIRE, 'Le h, le ph et l\'accent circonflexe');

/* --- Les mots qui se prononcent pareil (homophones lexicaux) --- */
const HOMO = (ph, r, f, e, n) => ({ q: ph.replace('…', T), r, f, e, n, v: ph.replace('…', ` ${r} `) + ' Quel mot faut-il écrire ?' });
const B_HOMOLEX = [
  HOMO('Le … de terre se cache dans le jardin.', 'ver', ['vert', 'verre'], 'Le <strong>ver</strong> de terre, sans rien après le r. <em>vert</em> est la couleur (verte), <em>verre</em> l\'objet pour boire.'),
  HOMO('Je bois un … d\'eau.', 'verre', ['ver', 'vert'], 'Le <strong>verre</strong> pour boire, avec deux r et un e.'),
  HOMO('Le pré est tout …', 'vert', ['ver', 'verre'], 'La couleur <strong>vert</strong> : le t s\'entend au féminin, <em>verte</em>.'),
  HOMO('Ma … prépare le dîner.', 'mère', ['mer', 'maire'], 'La <strong>mère</strong> (la maman), avec un accent grave et un e.'),
  HOMO('Nous nageons dans la …', 'mer', ['mère', 'maire'], 'La <strong>mer</strong> : l\'eau salée (<em>marin, maritime</em>).'),
  HOMO('Le … de la ville a inauguré l\'école.', 'maire', ['mer', 'mère'], 'Le <strong>maire</strong> dirige la commune (la <em>mairie</em>).', 1),
  HOMO('Le boulanger vend du …', 'pain', ['pin', 'peint'], 'Le <strong>pain</strong>, avec <strong>ain</strong>.'),
  HOMO('Le … est un arbre qui garde ses aiguilles.', 'pin', ['pain', 'peint'], 'Le <strong>pin</strong>, l\'arbre (une pomme de pin).'),
  HOMO('La girafe a un très long …', 'cou', ['coup', 'coût'], 'Le <strong>cou</strong>, la partie du corps, sans lettre muette.'),
  HOMO('Il a donné un … de pied dans le ballon.', 'coup', ['cou', 'coût'], 'Le <strong>coup</strong> de pied : le p s\'entend dans <em>couper</em>.'),
  HOMO('Le fermier laboure son …', 'champ', ['chant', 'chan'], 'Le <strong>champ</strong> du fermier : le p se retrouve dans <em>champêtre</em>.'),
  HOMO('On entend le … des oiseaux.', 'chant', ['champ', 'chan'], 'Le <strong>chant</strong> : le t se retrouve dans <em>chanter, chanteur</em>.'),
  HOMO('Le boxeur ferme le …', 'poing', ['point', 'poin'], 'Le <strong>poing</strong> : le g se retrouve dans <em>poignée, poignet</em>.', 1),
  HOMO('Mets un … à la fin de la phrase.', 'point', ['poing', 'poin'], 'Le <strong>point</strong> : le t se retrouve dans <em>pointu, pointer</em>.'),
  HOMO('Le … coule de la blessure.', 'sang', ['cent', 'sans'], 'Le <strong>sang</strong> : le g se retrouve dans <em>sanguin, saigner</em>.', 1),
  HOMO('Mon arrière-grand-mère a presque … ans.', 'cent', ['sang', 'sans'], 'Le nombre <strong>cent</strong> (100) : le t se retrouve dans <em>centaine, centime</em>.'),
  HOMO('Je bois mon chocolat … sucre.', 'sans', ['sang', 'cent'], '<strong>sans</strong>, le contraire de <em>avec</em>.'),
  HOMO('Il met du … sur ses frites.', 'sel', ['selle', 'celle'], 'Le <strong>sel</strong> qu\'on met dans les plats (<em>salé, salière</em>).'),
  HOMO('Le cavalier pose la … sur le cheval.', 'selle', ['sel', 'celle'], 'La <strong>selle</strong> du cheval (ou du vélo), avec deux l et un e.', 1),
  HOMO('J\'entends la … de maman.', 'voix', ['voie', 'vois'], 'La <strong>voix</strong> qui parle et qui chante : un x, comme dans <em>vocal</em>.'),
  HOMO('Le train roule sur la … ferrée.', 'voie', ['voix', 'vois'], 'La <strong>voie</strong> : le chemin (comme une <em>voiture</em> sur la voie).', 1),
  HOMO('Le raisin sert à faire du …', 'vin', ['vingt', 'vain'], 'Le <strong>vin</strong> (le <em>vignoble</em>).', 1),
  HOMO('Dix et dix font …', 'vingt', ['vin', 'vain'], '<strong>vingt</strong> (20) : le g et le t se retrouvent dans <em>vingtaine</em>.', 1),
  HOMO('Le chien remue sa …', 'queue', ['queu', 'que'], 'La <strong>queue</strong> du chien : <strong>ueue</strong>, un mot à bien retenir !', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  HOMO("Le … de confiture est vide.", "pot", ["peau", "pau"], "Le <strong>pot</strong> : le t s'entend dans <em>potier</em>, celui qui fait les pots.", 0),
  HOMO("La … du serpent est toute lisse.", "peau", ["pot", "pau"], "La <strong>peau</strong>, avec eau.", 0),
  HOMO("L'oiseau construit son … dans l'arbre.", "nid", ["ni", "nie"], "Le <strong>nid</strong> : le d s'entend dans <em>nidifier</em> (faire son nid).", 1),
  HOMO("Le … est un gros poisson de mer.", "thon", ["ton", "tond"], "Le <strong>thon</strong>, le poisson, avec th. <em>ton</em> : ton livre ; <em>tond</em> : il tond la pelouse.", 1),
  HOMO("Je fais un … en soufflant les bougies.", "vœu", ["veux", "veut"], "Le <strong>vœu</strong>, avec œ (des vœux). <em>veux, veut</em> : le verbe vouloir.", 1),
  HOMO("La … de la récréation dure quinze minutes.", "pause", ["pose"], "La <strong>pause</strong> = un arrêt. <em>pose</em> : il pose son sac.", 1),
];
GEN.homolex = genBanque(B_HOMOLEX, 'Les mots qui se prononcent pareil');
/* ============================================================
   v8 : LES EXPLICATIONS DES DICTÉES DE MOTS, RÉDIGÉES EN PHRASES
   Chaque explication dit d'où vient le mot (son étymologie) ou comment il est formé
   (radical, préfixe, suffixe, mot composé), pour comprendre son orthographe.
   Elles remplacent les explications courtes des listes MOTS_CE, MOTS_CM, MOTS_65, MOTS_43.
   ============================================================ */
const EXPLIC_MOTS = {
  /* ---------- CE ---------- */
  "toujours": "<strong>toujours</strong> est un mot composé : <em>tous</em> + <em>jours</em>, « tous les jours ». C'est pour cela qu'il garde un s à la fin. C'est un mot invariable.",
  "jamais": "<strong>jamais</strong> vient du vieux français <em>ja</em> (déjà) + <em>mais</em> (plus) : on retrouve les lettres <em>ai</em> de <em>mais</em>. C'est un mot invariable.",
  "souvent": "<strong>souvent</strong> vient du latin <em>subinde</em>. Il se termine par <em>ent</em>, comme <em>vent</em> et <em>dent</em>. C'est un mot invariable.",
  "beaucoup": "<strong>beaucoup</strong> est un mot composé : <em>beau</em> + <em>coup</em>, « un beau coup », une grande quantité. On retrouve le p muet de <em>coup</em>.",
  "maintenant": "<strong>maintenant</strong> est formé de <em>main</em> + <em>tenant</em> : « en tenant la main », c'est-à-dire tout de suite. Il se termine par <em>ant</em>, comme un participe présent.",
  "aujourd'hui": "<strong>aujourd'hui</strong> est formé de <em>au jour de hui</em> : <em>hui</em> voulait déjà dire « ce jour » (latin <em>hodie</em>). D'où l'apostrophe et le h.",
  "demain": "<strong>demain</strong> vient du latin <em>de mane</em>, « à partir du matin ». C'est un mot invariable.",
  "hier": "<strong>hier</strong> vient du latin <em>heri</em>, qui avait déjà un h : le h latin est resté dans l'orthographe lexicale.",
  "longtemps": "<strong>longtemps</strong> est un mot composé : <em>long</em> + <em>temps</em>. Il garde le g de <em>long</em> et le p et le s de <em>temps</em>.",
  "bientôt": "<strong>bientôt</strong> est un mot composé : <em>bien</em> + <em>tôt</em>, avec l'accent circonflexe de <em>tôt</em>.",
  "ensuite": "<strong>ensuite</strong> est formé de <em>en</em> + <em>suite</em> : « à la suite ». Les deux mots se sont soudés.",
  "depuis": "<strong>depuis</strong> est formé de <em>de</em> + <em>puis</em>, en un seul mot, avec le s muet de <em>puis</em>.",
  "pendant": "<strong>pendant</strong> vient du verbe <em>pendre</em> : c'est un ancien participe présent, d'où la terminaison <em>ant</em>.",
  "avant": "<strong>avant</strong> vient du latin <em>ab ante</em>, « devant ». Il s'écrit avec <em>an</em>, comme <em>antérieur</em>.",
  "après": "<strong>après</strong> est formé de <em>à</em> + <em>près</em> : il garde l'accent grave et le s muet de <em>près</em>.",
  "avec": "<strong>avec</strong> se termine par un c qu'on prononce. C'est un mot invariable très fréquent : il faut le reconnaître d'un coup d'œil.",
  "chez": "<strong>chez</strong> vient du latin <em>casa</em>, « la maison » : « chez moi », c'est « dans ma maison ». Il s'écrit avec un z muet.",
  "dans": "<strong>dans</strong> vient du latin <em>de intus</em>, « de l'intérieur ». Il se termine par un s muet.",
  "sans": "<strong>sans</strong> vient du latin <em>sine</em>. Il se termine par un s muet, comme <em>dans</em>.",
  "sous": "<strong>sous</strong> vient du latin <em>subtus</em>, « en dessous », qu'on retrouve dans <em>sous-marin</em> et <em>souterrain</em>. Il se termine par un s muet.",
  "vers": "<strong>vers</strong> vient du latin <em>versus</em>, « tourné vers ». Il se termine par un s muet.",
  "très": "<strong>très</strong> vient du latin <em>trans</em>, « au-delà ». Le s s'est conservé, et l'accent grave note le son [è].",
  "trop": "<strong>trop</strong> se termine par un p muet. On l'entend parfois devant une voyelle : « trop‿aimable ».",
  "assez": "<strong>assez</strong> vient du latin <em>ad satis</em>, « jusqu'à suffisance ». Il s'écrit avec deux s et un z final muet.",
  "encore": "<strong>encore</strong> vient du latin <em>hinc ad horam</em>, « d'ici jusqu'à l'heure ». Il se termine par un e.",
  "déjà": "<strong>déjà</strong> est formé de <em>dès</em> + <em>ja</em> (déjà, en vieux français) : il porte deux accents.",
  "dehors": "<strong>dehors</strong> est formé de <em>de</em> + <em>hors</em> : il garde le h et le s de <em>hors</em>.",
  "ici": "<strong>ici</strong> vient du latin <em>ecce hic</em>, « voici ici ». C'est un mot invariable de trois lettres.",
  "parce que": "<strong>parce que</strong> s'écrit en deux mots : <em>par ce que</em>, « pour cette raison que ». Ne pas confondre avec <em>par ce que</em>…",
  "quand": "<strong>quand</strong> vient du latin <em>quando</em>, « lorsque » : il garde le d du latin. On l'entend devant une voyelle : « quand‿il ».",
  "combien": "<strong>combien</strong> est formé de <em>com</em> (comme) + <em>bien</em>. On écrit <em>m</em> devant le b.",
  "pourquoi": "<strong>pourquoi</strong> est un mot composé : <em>pour</em> + <em>quoi</em>, en un seul mot.",
  "autour": "<strong>autour</strong> est formé de <em>au</em> + <em>tour</em> : « faire le tour ».",
  "loin": "<strong>loin</strong> vient du latin <em>longe</em>, de la même famille que <em>long</em> : on écrit <em>oin</em>, comme dans <em>lointain</em>.",
  "pomme": "<strong>pomme</strong> vient du latin <em>pomum</em> (le fruit). On écrit deux m, comme dans les mots de sa famille : <em>pommier, pommade</em>.",
  "homme": "<strong>homme</strong> vient du latin <em>homo</em> : on garde le h du latin, et on double le m.",
  "femme": "<strong>femme</strong> vient du latin <em>femina</em> : on écrit e, mais on prononce [a], et le m est doublé.",
  "ballon": "<strong>ballon</strong> est formé sur le radical <em>balle</em> + le suffixe <em>on</em> : il garde les deux l de <em>balle</em>.",
  "terre": "<strong>terre</strong> vient du latin <em>terra</em>, qui avait déjà deux r. On les retrouve dans la famille : <em>terrain, terrier, enterrer</em>.",
  "pierre": "<strong>pierre</strong> vient du latin <em>petra</em>. On écrit deux r, comme dans <em>pierreux</em> et <em>empierrer</em>.",
  "lettre": "<strong>lettre</strong> vient du latin <em>littera</em>, avec deux t. Devant les deux t, le e n'a pas d'accent.",
  "carotte": "<strong>carotte</strong> vient du grec <em>karôton</em>. Elle s'écrit avec un r et deux t.",
  "assiette": "<strong>assiette</strong> vient du verbe <em>asseoir</em> : c'était la place où l'on était assis à table. Elle a gardé les deux s, et prend deux t avec le suffixe <em>ette</em>.",
  "poisson": "<strong>poisson</strong> vient du latin <em>piscis</em>. On écrit deux s pour entendre [s] entre deux voyelles (avec un seul s, ce serait <em>poison</em>).",
  "tasse": "<strong>tasse</strong> vient de l'arabe <em>tassa</em>. On écrit deux s pour entendre [s] entre deux voyelles.",
  "ville": "<strong>ville</strong> vient du latin <em>villa</em>, la grande maison de campagne. Les deux l se prononcent [l], comme dans <em>village</em>.",
  "fille": "<strong>fille</strong> vient du latin <em>filia</em>. Ici, <em>ill</em> se prononce [ij], comme dans <em>famille</em>.",
  "personne": "<strong>personne</strong> vient du latin <em>persona</em>. On double le n, comme dans <em>personnage</em> et <em>personnel</em>.",
  "nouvelle": "<strong>nouvelle</strong> est le féminin de <em>nouveau</em> : au féminin, le l est doublé, comme dans <em>belle</em>.",
  "flamme": "<strong>flamme</strong> vient du latin <em>flamma</em>, avec deux m : <em>flamber</em> et <em>flamboyant</em> sont de la même famille.",
  "sonnette": "<strong>sonnette</strong> est formé sur le radical <em>sonner</em> + le suffixe <em>ette</em> : deux n comme <em>sonner</em>, deux t comme le suffixe.",
  "temps": "<strong>temps</strong> vient du latin <em>tempus</em> : le p et le s sont muets, mais on les entend dans le mot savant <em>temporaire</em>.",
  "corps": "<strong>corps</strong> vient du latin <em>corpus</em> : le p et le s sont muets, mais on entend le p dans <em>corporel</em>.",
  "doigt": "<strong>doigt</strong> vient du latin <em>digitus</em> : le g est muet, mais on l'entend dans le mot savant <em>digital</em>.",
  "heure": "L'étymologie de <strong>heure</strong> est le mot latin <em>hora</em>. Le <em>h</em> du latin est resté dans l'orthographe lexicale française, pour bien montrer qu'on passe du latin au français, comme dans les mots de la même famille : <em>horaire, horloge, horoscope</em>…",
  "hiver": "<strong>hiver</strong> vient du latin <em>hibernum</em> : on garde le h, comme dans <em>hiberner</em>.",
  "herbe": "<strong>herbe</strong> vient du latin <em>herba</em> : on garde le h, comme dans <em>herbier</em> et <em>herbivore</em>.",
  "photo": "<strong>photo</strong> est l'abréviation de <em>photographie</em>, du grec <em>phôs</em> (la lumière) + <em>graphein</em> (écrire) : le ph est grec.",
  "éléphant": "<strong>éléphant</strong> vient du grec <em>elephas</em> : le ph reproduit la lettre grecque phi.",
  "forêt": "<strong>forêt</strong> s'écrivait autrefois <em>forest</em> : l'accent circonflexe remplace le s disparu, qu'on retrouve dans <em>forestier</em>.",
  "fête": "<strong>fête</strong> s'écrivait autrefois <em>feste</em> : l'accent circonflexe remplace le s disparu, qu'on retrouve dans <em>festival</em> et <em>festin</em>.",
  "château": "<strong>château</strong> vient du latin <em>castellum</em> et s'écrivait autrefois <em>chastel</em> : l'accent circonflexe remplace le s, qu'on retrouve dans <em>châtelain</em> et <em>castel</em>.",
  "tête": "<strong>tête</strong> vient du latin <em>testa</em> et s'écrivait autrefois <em>teste</em> : l'accent circonflexe remplace le s disparu.",
  "fenêtre": "<strong>fenêtre</strong> vient du latin <em>fenestra</em> : l'accent circonflexe remplace le s, qu'on retrouve dans <em>défenestrer</em>.",
  "oiseau": "<strong>oiseau</strong> vient du latin <em>avicellus</em>, « petit oiseau ». Il se termine par <em>eau</em>, comme beaucoup de noms : <em>bateau, chapeau</em>.",
  "monsieur": "<strong>monsieur</strong> est formé de <em>mon</em> + <em>sieur</em> (seigneur). On prononce « messieu », mais on écrit les deux mots soudés.",
  "sœur": "<strong>sœur</strong> vient du latin <em>soror</em>. Les lettres <strong>œ</strong> sont collées : on les retrouve dans <em>cœur</em> et <em>œuf</em>.",
  "œuf": "<strong>œuf</strong> vient du latin <em>ovum</em>. Il commence par les lettres collées <strong>œ</strong>, comme <em>œil</em>.",
  "cœur": "<strong>cœur</strong> vient du latin <em>cor</em>. On écrit <strong>œ</strong> collés ; le mot savant <em>cordial</em> (qui vient du cœur) est de la même famille.",
  "yeux": "<strong>yeux</strong> est le pluriel très irrégulier de <em>œil</em> : il commence par un y et se termine par un x.",
  "automne": "<strong>automne</strong> vient du latin <em>autumnus</em> : le m est muet, mais on l'entend dans l'adjectif <em>automnal</em>.",
  "monde": "<strong>monde</strong> vient du latin <em>mundus</em>. Il s'écrit avec <em>on</em> et se termine par un e.",
  "maison": "<strong>maison</strong> vient du latin <em>mansio</em>, « le lieu où l'on reste ». Un seul s entre deux voyelles : on entend [z].",
  /* ---------- CM ---------- */
  "cependant": "<strong>cependant</strong> est un mot composé : <em>ce</em> + <em>pendant</em>, « pendant ce temps ». Les deux mots sont soudés.",
  "pourtant": "<strong>pourtant</strong> est formé de <em>pour</em> + <em>tant</em>, en un seul mot, avec le t final de <em>tant</em>.",
  "d'abord": "<strong>d'abord</strong> est formé de <em>de</em> + <em>abord</em> (l'arrivée, de la famille d'<em>aborder</em>) : une apostrophe, et un d muet comme dans <em>bord</em>.",
  "lorsque": "<strong>lorsque</strong> est formé de <em>lors</em> (alors) + <em>que</em>, en un seul mot. Devant une voyelle, il s'élide : <em>lorsqu'il</em>.",
  "puisque": "<strong>puisque</strong> est formé de <em>puis</em> + <em>que</em>, en un seul mot. Devant une voyelle : <em>puisqu'il</em>.",
  "tandis que": "<strong>tandis que</strong> s'écrit en deux mots. <em>tandis</em> vient du latin <em>tamdiu</em>, « aussi longtemps » : le s final est muet.",
  "quelquefois": "<strong>quelquefois</strong> est un mot composé : <em>quelque</em> + <em>fois</em>, en un seul mot. À ne pas confondre avec <em>quelques fois</em> (plusieurs fois).",
  "parfois": "<strong>parfois</strong> est formé de <em>par</em> + <em>fois</em>, en un seul mot, avec le s de <em>fois</em>.",
  "autrefois": "<strong>autrefois</strong> est formé de <em>autre</em> + <em>fois</em>, « une autre fois, dans le passé ».",
  "aussitôt": "<strong>aussitôt</strong> est formé de <em>aussi</em> + <em>tôt</em> : il garde l'accent circonflexe de <em>tôt</em>.",
  "plutôt": "<strong>plutôt</strong> est formé de <em>plus</em> + <em>tôt</em>, en un seul mot quand il veut dire « de préférence ». En deux mots, <em>plus tôt</em> est le contraire de <em>plus tard</em>.",
  "désormais": "<strong>désormais</strong> est formé de <em>dès</em> + <em>or</em> (maintenant) + <em>mais</em> (plus) : « à partir de maintenant ».",
  "malgré": "<strong>malgré</strong> est formé de <em>mal</em> + <em>gré</em> (la volonté) : « contre la volonté de ». D'où l'accent aigu de <em>gré</em>.",
  "parmi": "<strong>parmi</strong> est formé de <em>par</em> + <em>mi</em> (le milieu) : « au milieu de ». Il ne prend jamais de s.",
  "environ": "<strong>environ</strong> est formé de <em>en</em> + <em>viron</em> (le tour) : « tout autour », d'où <em>les environs</em>.",
  "partout": "<strong>partout</strong> est formé de <em>par</em> + <em>tout</em>, en un seul mot, avec le t muet de <em>tout</em>.",
  "volontiers": "<strong>volontiers</strong> vient du latin <em>voluntarie</em>, de la famille de <em>volonté</em> : il se termine par un s, même au singulier.",
  "néanmoins": "<strong>néanmoins</strong> est formé de <em>néant</em> (rien) + <em>moins</em> : « rien de moins ». Le t de <em>néant</em> a disparu, le s de <em>moins</em> est resté.",
  "davantage": "<strong>davantage</strong> vient de <em>d'avantage</em> (de supplément), soudé en un seul mot pour dire « plus ».",
  "appeler": "<strong>appeler</strong> vient du latin <em>appellare</em>, avec le préfixe <em>ad</em> (vers) : le d est devenu p, d'où les deux p. Un seul l à l'infinitif, deux dans <em>j'appelle</em>.",
  "apprendre": "<strong>apprendre</strong> est formé du préfixe <em>ad</em> (vers) et du radical <em>prendre</em> : le d est devenu p, d'où les deux p.",
  "attention": "<strong>attention</strong> vient du latin <em>attentio</em>, formé du préfixe <em>ad</em> et du radical <em>tendere</em> (tendre vers) : deux t, puis le suffixe <em>tion</em>.",
  "arrêter": "<strong>arrêter</strong> est formé du préfixe <em>ad</em> et du radical <em>rester</em> : deux r. L'accent circonflexe remplace un ancien s (<em>arrester</em>).",
  "accrocher": "<strong>accrocher</strong> est formé du préfixe <em>ad</em> et du radical <em>croc</em> (le crochet) : le d est devenu c, d'où les deux c.",
  "accident": "<strong>accident</strong> vient du latin <em>accidere</em>, formé du préfixe <em>ad</em> et de <em>cadere</em> (tomber) : ce qui « tombe » sur quelqu'un. Deux c : le premier se dit [k], le second [s].",
  "occasion": "<strong>occasion</strong> vient du latin <em>occasio</em>, formé du préfixe <em>ob</em> et de <em>cadere</em> (tomber) : ce qui tombe bien. Deux c, un seul s.",
  "difficile": "<strong>difficile</strong> est formé du préfixe <em>dis</em> (le contraire) et du radical <em>facile</em> : le s est devenu f, d'où les deux f.",
  "effort": "<strong>effort</strong> est formé du préfixe <em>ex</em> (hors de) et du radical <em>fort</em> : le x est devenu f, d'où les deux f. Pas d'accent sur le e devant ff.",
  "terrible": "<strong>terrible</strong> vient du latin <em>terribilis</em>, de la famille de <em>terreur</em> : deux r, et le suffixe <em>ible</em>.",
  "honneur": "<strong>honneur</strong> vient du latin <em>honor</em> : il s'écrit avec un h et deux n, mais attention, <em>honorer</em> et <em>honorable</em> n'ont qu'un n !",
  "couronne": "<strong>couronne</strong> vient du latin <em>corona</em> : on écrit deux n, comme dans <em>couronner</em>.",
  "nourrir": "<strong>nourrir</strong> vient du latin <em>nutrire</em> : deux r, comme dans <em>nourriture</em>. (Mais <em>courir</em> n'en a qu'un.)",
  "courir": "<strong>courir</strong> vient du latin <em>currere</em> : il n'a qu'un r, alors que <em>je courrai</em> (au futur) en a deux.",
  "commencer": "<strong>commencer</strong> vient du latin populaire <em>cominitiare</em>, avec le préfixe <em>com</em> : deux m.",
  "comment": "<strong>comment</strong> est formé de <em>comme</em> + le suffixe <em>ment</em> : il garde les deux m de <em>comme</em>.",
  "immense": "<strong>immense</strong> vient du latin <em>immensus</em>, formé du préfixe <em>in</em> (pas) et du radical <em>mensus</em> (mesuré) : « qu'on ne peut pas mesurer ». Le n est devenu m, d'où les deux m.",
  "sculpteur": "<strong>sculpteur</strong> vient du latin <em>sculptor</em> : le p est muet, mais il est resté dans l'orthographe lexicale, comme dans <em>sculpture</em> et <em>sculpter</em>.",
  "compter": "<strong>compter</strong> vient du latin <em>computare</em> : le p est muet, mais on l'entend dans le mot savant <em>computer</em> (ordinateur, en anglais) et on le voit dans <em>comptable</em>.",
  "respect": "<strong>respect</strong> vient du latin <em>respectus</em> : le c et le t sont muets, mais on les entend dans <em>respecter</em>.",
  "fusil": "<strong>fusil</strong> vient du latin populaire <em>focile</em>, la pierre qui fait du feu : le l final est muet.",
  "outil": "<strong>outil</strong> vient du latin <em>utensilia</em> (les ustensiles) : le l final est muet.",
  "géographie": "<strong>géographie</strong> vient du grec : <em>gê</em> (la terre) + <em>graphein</em> (écrire, décrire). Le ph reproduit la lettre grecque phi.",
  "téléphone": "<strong>téléphone</strong> vient du grec : <em>têle</em> (loin) + <em>phônê</em> (la voix). La voix qui va loin, avec un ph grec.",
  "théâtre": "<strong>théâtre</strong> vient du grec <em>theatron</em>, « le lieu où l'on regarde » : le th est grec ; l'accent circonflexe sur le a est à retenir.",
  "rythme": "<strong>rythme</strong> vient du grec <em>rhuthmos</em> : il garde le y et le th du grec.",
  "orchestre": "<strong>orchestre</strong> vient du grec <em>orkhêstra</em> : le ch se prononce [k], comme la lettre grecque khi.",
  "chorale": "<strong>chorale</strong> vient du grec <em>khoros</em> (le chœur) : le ch se prononce [k].",
  "hippopotame": "<strong>hippopotame</strong> vient du grec : <em>hippos</em> (le cheval) + <em>potamos</em> (le fleuve), « le cheval du fleuve ». D'où le h et les deux p.",
  "bibliothèque": "<strong>bibliothèque</strong> vient du grec : <em>biblion</em> (le livre) + <em>thêkê</em> (le coffre). Le th est grec.",
  "ennemi": "<strong>ennemi</strong> vient du latin <em>inimicus</em>, formé du préfixe <em>in</em> (pas) et du radical <em>amicus</em> (ami) : « celui qui n'est pas un ami ». Deux n, et le premier e se dit [è].",
  "solennel": "<strong>solennel</strong> vient du latin <em>sollemnis</em> : deux n, deux l à la fin, et le premier e se prononce [a]. Un piège célèbre !",
  "oignon": "<strong>oignon</strong> vient du latin <em>unio</em>. On prononce [o], mais on écrit <em>oi</em> (une ancienne graphie). Depuis 1990, on peut aussi écrire <em>ognon</em>.",
  "second": "<strong>second</strong> vient du latin <em>secundus</em> : on prononce [g], mais on garde le c du latin.",
  "août": "<strong>août</strong> vient du latin <em>augustus</em>, le mois de l'empereur Auguste. L'accent circonflexe sur le u est facultatif depuis 1990 (<em>aout</em>).",
  "dixième": "<strong>dixième</strong> est formé du radical <em>dix</em> et du suffixe <em>ième</em> : le x de <em>dix</em> se prononce ici [z].",
  /* ---------- 6e – 5e ---------- */
  "dorénavant": "<strong>dorénavant</strong> est formé de <em>d'or en avant</em>, c'est-à-dire « à partir de cette heure (or) et en avant ». Les mots se sont soudés.",
  "auparavant": "<strong>auparavant</strong> est formé de <em>au</em> + <em>par</em> + <em>avant</em>, soudés en un seul mot.",
  "à travers": "<strong>à travers</strong> s'écrit en deux mots ; <em>travers</em>, de la famille de <em>traverser</em>, garde son s final.",
  "au-dessus": "<strong>au-dessus</strong> est formé de <em>au</em> + <em>dessus</em> (de + sus, « en haut ») : un trait d'union et deux s.",
  "accueillir": "<strong>accueillir</strong> est formé du préfixe <em>ad</em> et du radical <em>cueillir</em> : deux c, puis <em>ue</em> pour que le c se prononce [k] devant le e.",
  "acquérir": "<strong>acquérir</strong> vient du latin <em>acquirere</em>, formé du préfixe <em>ad</em> et de <em>quaerere</em> (chercher) : le d est devenu c, d'où <em>cq</em>.",
  "aggraver": "<strong>aggraver</strong> est formé du préfixe <em>ad</em> et du radical <em>grave</em> : rendre plus grave. Le d est devenu g, d'où les deux g.",
  "agrandir": "<strong>agrandir</strong> est formé du préfixe <em>a</em> et du radical <em>grand</em>, mais avec un seul g : une exception à retenir, à côté de <em>aggraver</em> !",
  "apparaître": "<strong>apparaître</strong> est formé du préfixe <em>ad</em> et du radical <em>paraître</em> : deux p. L'accent circonflexe sur le i est facultatif depuis 1990.",
  "appartement": "<strong>appartement</strong> vient de l'italien <em>appartamento</em>, formé sur <em>a parte</em> (à part) : deux p, puis le suffixe <em>ment</em>.",
  "atmosphère": "<strong>atmosphère</strong> vient du grec : <em>atmos</em> (la vapeur) + <em>sphaira</em> (la boule). Le ph est grec, comme dans <em>sphère</em>.",
  "bizarre": "<strong>bizarre</strong> vient de l'italien <em>bizzarro</em> (coléreux) : un z et deux r.",
  "chiffre": "<strong>chiffre</strong> vient de l'arabe <em>sifr</em> (le zéro), passé par le latin : il s'écrit avec deux f.",
  "échelle": "<strong>échelle</strong> vient du latin <em>scala</em> : le é initial remplace le s. Deux l, donc pas d'accent sur le e qui les précède.",
  "professeur": "<strong>professeur</strong> vient du latin <em>professor</em>, formé du préfixe <em>pro</em> et du verbe <em>fateri</em> (déclarer) : un f, deux s.",
  "tranquille": "<strong>tranquille</strong> vient du latin <em>tranquillus</em> : <em>qu</em>, et deux l qui se prononcent [l], comme dans <em>tranquillité</em>.",
  "mille": "<strong>mille</strong> vient du latin <em>mille</em> : deux l prononcés [l], et jamais de s, car c'est un nombre.",
  "exagérer": "<strong>exagérer</strong> vient du latin <em>exaggerare</em> (entasser), qui avait deux g, mais le français n'en a gardé qu'un : un piège !",
  "excellent": "<strong>excellent</strong> vient du latin <em>excellens</em>, formé du préfixe <em>ex</em> (hors de) : <em>xc</em>, deux l, et le suffixe <em>ent</em>.",
  "excuses": "<strong>excuse</strong> vient du latin <em>excusare</em>, formé du préfixe <em>ex</em> (hors de) et de <em>causa</em> (l'accusation) : « mettre hors de cause ». D'où <em>xc</em>.",
  "succès": "<strong>succès</strong> vient du latin <em>successus</em>, formé du préfixe <em>sub</em> : le b est devenu c, d'où les deux c (le premier [k], le second [s]).",
  "symbole": "<strong>symbole</strong> vient du grec <em>sumbolon</em>, formé du préfixe <em>sun</em> (avec) : y grec, et m devant le b.",
  "système": "<strong>système</strong> vient du grec <em>sustêma</em>, « un ensemble » : y grec et accent grave.",
  "hygiène": "<strong>hygiène</strong> vient du grec <em>hugieinon</em> (la santé) ; Hygie était la déesse grecque de la santé : h, y et accent grave.",
  "schéma": "<strong>schéma</strong> vient du grec <em>skhêma</em> (la forme, la figure) : <em>sch</em> se prononce [sk].",
  "chaos": "<strong>chaos</strong> vient du grec <em>khaos</em>, le grand vide d'avant la création du monde : le ch se prononce [k].",
  "oxygène": "<strong>oxygène</strong> vient du grec : <em>oxus</em> (acide) + <em>gennân</em> (produire). D'où le x et le y.",
  "psychologie": "<strong>psychologie</strong> vient du grec : <em>psukhê</em> (l'âme, l'esprit) + <em>logos</em> (l'étude). D'où <em>ps</em>, y, et ch prononcé [k].",
  "symptôme": "<strong>symptôme</strong> vient du grec <em>sumptôma</em>, « ce qui arrive en même temps » : y, m devant p, et un accent circonflexe.",
  "cauchemar": "<strong>cauchemar</strong> est formé de l'ancien verbe <em>caucher</em> (presser) et de <em>mare</em> (un fantôme qui étouffe les dormeurs). Pas de d ni de t à la fin.",
  "hasard": "<strong>hasard</strong> vient de l'arabe <em>az-zahr</em>, le dé à jouer : un h, un s prononcé [z], et un d final muet.",
  "échec": "<strong>échec</strong> vient du persan <em>shâh</em> (le roi), par le jeu d'échecs : « échec au roi ! ». Le c final se prononce.",
  "aspect": "<strong>aspect</strong> vient du latin <em>aspectus</em> (le regard) : <em>ct</em> muets, comme dans <em>respect</em>.",
  "instinct": "<strong>instinct</strong> vient du latin <em>instinctus</em> (l'impulsion) : <em>ct</em> muets, qu'on entend dans l'adjectif <em>instinctif</em>.",
  "poids": "<strong>poids</strong> vient du latin <em>pensum</em> (ce qui est pesé), de la famille de <em>peser</em>. Le d a été ajouté à la Renaissance, par erreur, en croyant que le mot venait de <em>pondus</em>.",
  "siècle": "<strong>siècle</strong> vient du latin <em>saeculum</em>, qui a aussi donné le mot savant <em>séculaire</em> (qui a cent ans). Accent grave sur le e.",
  "ancêtre": "<strong>ancêtre</strong> vient du latin <em>antecessor</em> (celui qui marche devant) ; l'accent circonflexe remplace un ancien s, qu'on retrouve dans <em>ancestral</em>.",
  "baptême": "<strong>baptême</strong> vient du grec <em>baptisma</em> (l'immersion dans l'eau) : le p est muet, et l'accent circonflexe remplace un ancien s.",
  "gentiment": "<strong>gentiment</strong> est formé sur l'adjectif <em>gentil</em> et le suffixe <em>ment</em>, mais sans l : une exception à retenir.",
  "vraiment": "<strong>vraiment</strong> est formé sur l'adjectif <em>vrai</em> et le suffixe <em>ment</em> : après une voyelle, le e du féminin disparaît (comme <em>poliment, joliment</em>).",
  "orgueil": "<strong>orgueil</strong> vient d'un mot germanique, <em>urgoli</em> : <em>ue</em> après le g, pour qu'il se prononce [g] devant le e, comme dans <em>accueil</em>.",
  "conscience": "<strong>conscience</strong> vient du latin <em>conscientia</em>, formé du préfixe <em>cum</em> (avec) et de <em>scire</em> (savoir) : d'où <em>sc</em>, comme dans <em>science</em>.",
  "langage": "<strong>langage</strong> est formé du radical <em>langue</em> et du suffixe <em>age</em>, mais il perd le u de <em>langue</em>.",
  "quatre-vingts": "<strong>quatre-vingts</strong> : <em>vingt</em> est multiplié par quatre et termine le nombre, il prend donc un s (mais <em>quatre-vingt-deux</em>).",
  "parallèle": "<strong>parallèle</strong> vient du grec <em>para allêlôn</em>, « l'une à côté de l'autre » : un r, deux l, puis un seul l. Un piège célèbre !",
  "dilemme": "<strong>dilemme</strong> vient du grec : <em>di</em> (deux) + <em>lêmma</em> (la proposition), d'où les deux m. On doit choisir entre deux choses.",
  "vieillesse": "<strong>vieillesse</strong> est formé du radical <em>vieil</em> (vieux) et du suffixe <em>esse</em> : <em>ill</em>, puis deux s.",
  "abîme": "<strong>abîme</strong> vient du latin <em>abyssus</em>, du grec <em>abussos</em> (sans fond), qui a aussi donné <em>abysse</em>. L'accent circonflexe est facultatif depuis 1990.",
  /* ---------- 4e – 3e ---------- */
  "accommoder": "<strong>accommoder</strong> est formé du préfixe <em>ad</em> et du radical <em>commode</em> : deux c (le d est devenu c), et deux m comme dans <em>commode</em>.",
  "acquiescer": "<strong>acquiescer</strong> vient du latin <em>acquiescere</em>, formé du préfixe <em>ad</em> et de <em>quiescere</em> (se reposer) : <em>cq</em>, puis <em>sc</em>.",
  "agressif": "<strong>agressif</strong> vient du latin <em>aggredi</em> (attaquer), mais le français ne garde qu'un g (l'anglais <em>aggressive</em> en a deux) ; deux s, et le suffixe <em>if</em>.",
  "apercevoir": "<strong>apercevoir</strong> est formé du préfixe <em>a</em> et du verbe <em>percevoir</em>, avec un seul p, alors que <em>apparaître</em> en a deux.",
  "carrousel": "<strong>carrousel</strong> vient de l'italien <em>carosello</em> : deux r, et un s qui se prononce [z].",
  "connexion": "<strong>connexion</strong> vient du latin <em>connexio</em>, formé du préfixe <em>cum</em> (avec) et de <em>nectere</em> (lier) : deux n et un x, comme <em>connexe</em>.",
  "développement": "<strong>développement</strong> est formé du préfixe <em>dé</em> et du radical <em>velopper</em> (envelopper), avec le suffixe <em>ment</em> : un l, deux p.",
  "envelopper": "<strong>envelopper</strong> est formé du préfixe <em>en</em> et du même radical que <em>développer</em> : un l, deux p.",
  "occurrence": "<strong>occurrence</strong> vient du latin <em>occurrere</em>, formé du préfixe <em>ob</em> et de <em>currere</em> (courir) : deux c, deux r.",
  "personnalité": "<strong>personnalité</strong> est formé du radical <em>personnel</em> et du suffixe <em>ité</em> : il garde les deux n de <em>personne</em>.",
  "rationnel": "<strong>rationnel</strong> est formé du radical <em>ration</em> (la raison, latin <em>ratio</em>) et du suffixe <em>el</em> : deux n. Mais <em>rationalité</em> n'en a qu'un !",
  "succinct": "<strong>succinct</strong> vient du latin <em>succinctus</em> (retroussé, court) : deux c, et <em>ct</em> à la fin.",
  "traditionnel": "<strong>traditionnel</strong> est formé du radical <em>tradition</em> et du suffixe <em>el</em> : le n est doublé, comme dans <em>exceptionnel</em>.",
  "ressusciter": "<strong>ressusciter</strong> vient du latin <em>resuscitare</em>, formé du préfixe <em>re</em> et de <em>suscitare</em> (réveiller) : <em>ss</em>, puis <em>sc</em>.",
  "abasourdi": "<strong>abasourdi</strong> vient de l'argot <em>basourdir</em> (tuer), rapproché de <em>sourd</em> : un s qui se prononce [z].",
  "ambiguïté": "<strong>ambiguïté</strong> est formé de l'adjectif <em>ambigu</em> et du suffixe <em>ité</em> : le tréma sur le i montre qu'on prononce le u (on peut aussi l'écrire sur le u depuis 1990 : <em>ambigüité</em>).",
  "amphithéâtre": "<strong>amphithéâtre</strong> vient du grec : le préfixe <em>amphi</em> (autour) + <em>theatron</em> (le théâtre). Les gradins tout autour de la scène.",
  "anonyme": "<strong>anonyme</strong> vient du grec : le préfixe privatif <em>an</em> (sans) + <em>onoma</em> (le nom). D'où le y.",
  "catastrophe": "<strong>catastrophe</strong> vient du grec <em>katastrophê</em> (le renversement), formé du préfixe <em>kata</em> (vers le bas) : un ph grec.",
  "chrysanthème": "<strong>chrysanthème</strong> vient du grec : <em>khrusos</em> (l'or) + <em>anthemon</em> (la fleur), « la fleur d'or ». D'où ch prononcé [k], y et th.",
  "enthousiasme": "<strong>enthousiasme</strong> vient du grec <em>enthousiasmos</em>, formé de <em>en</em> (dans) et <em>theos</em> (dieu) : être inspiré par un dieu. D'où le th.",
  "hypothèse": "<strong>hypothèse</strong> vient du grec : le préfixe <em>hupo</em> (sous) + <em>thesis</em> (ce qu'on pose). D'où le h, le y et le th.",
  "mythologie": "<strong>mythologie</strong> vient du grec : <em>muthos</em> (le récit) + <em>logos</em> (l'étude). D'où le y et le th.",
  "paralysie": "<strong>paralysie</strong> vient du grec <em>paralusis</em>, formé du préfixe <em>para</em> et de <em>luein</em> (délier) : d'où le y.",
  "phénomène": "<strong>phénomène</strong> vient du grec <em>phainomenon</em>, « ce qui apparaît » : un ph grec, puis deux accents différents.",
  "psychiatre": "<strong>psychiatre</strong> vient du grec : <em>psukhê</em> (l'âme) + <em>iatros</em> (le médecin), « le médecin de l'âme ». Ici, ch se prononce [k].",
  "rhétorique": "<strong>rhétorique</strong> vient du grec <em>rhêtorikê</em>, l'art de bien parler (<em>rhêtôr</em>, l'orateur) : rh grec.",
  "synonyme": "<strong>synonyme</strong> vient du grec : le préfixe <em>sun</em> (avec) + <em>onoma</em> (le nom). D'où les deux y.",
  "théorème": "<strong>théorème</strong> vient du grec <em>theôrêma</em>, « ce que l'on contemple » : th grec, et deux accents.",
  "labyrinthe": "<strong>labyrinthe</strong> vient du grec <em>laburinthos</em>, le palais du Minotaure en Crète : un y, puis un i, et th.",
  "aiguille": "<strong>aiguille</strong> vient du latin <em>acucula</em> (petite pointe) : <em>gui</em>, où le u se prononce.",
  "asthme": "<strong>asthme</strong> vient du grec <em>asthma</em> (le souffle court) : le th est muet en français !",
  "condamner": "<strong>condamner</strong> vient du latin <em>condemnare</em>, formé du préfixe <em>cum</em> et de <em>damnare</em> : le m est muet, mais on l'entend dans <em>damnation</em>.",
  "exaucer": "<strong>exaucer</strong> est une ancienne forme de <em>exhausser</em> (élever) : exaucer un vœu, c'est l'élever jusqu'à le réaliser. Sans h, sans double s.",
  "gageure": "<strong>gageure</strong> est formé du radical <em>gager</em> (parier) et du suffixe <em>ure</em> : le e sert seulement à faire dire [j] au g ; on prononce « gajure ».",
  "heureusement": "<strong>heureusement</strong> est formé sur le féminin <em>heureuse</em> et le suffixe <em>ment</em> : on garde le e du féminin.",
  "magnétique": "<strong>magnétique</strong> vient du grec <em>magnês</em>, la pierre d'aimant de Magnésie : <em>gn</em>, et le suffixe <em>ique</em>.",
  "mœurs": "<strong>mœurs</strong> vient du latin <em>mores</em> (les coutumes) : <strong>œ</strong>, et un s car le mot s'emploie toujours au pluriel.",
  "paraître": "<strong>paraître</strong> vient du latin <em>parere</em> (apparaître) : l'accent circonflexe sur le i devant t est facultatif depuis 1990.",
  "poêle": "<strong>poêle</strong> vient du latin <em>patella</em> (le petit plat) : on prononce « poile », mais on écrit <em>oê</em>.",
  "sculpture": "<strong>sculpture</strong> vient du latin <em>sculptura</em> : le p est muet, mais il est resté dans l'orthographe lexicale.",
  "tempérament": "<strong>tempérament</strong> vient du latin <em>temperamentum</em> (le bon mélange), de la famille de <em>tempérer</em> : un p, un accent aigu.",
  "vaccin": "<strong>vaccin</strong> vient du latin <em>vacca</em> (la vache) : le premier vaccin, contre la variole, venait d'une maladie des vaches. Deux c.",
  "accueil": "<strong>accueil</strong> est le nom de la famille d'<em>accueillir</em> : deux c, puis <em>ue</em> pour garder le son [k], et <em>il</em>.",
  "bénéfique": "<strong>bénéfique</strong> vient du latin <em>beneficus</em>, formé de <em>bene</em> (bien) et <em>facere</em> (faire) : « qui fait du bien ».",
  "exhaustif": "<strong>exhaustif</strong> vient du latin <em>exhaurire</em> (épuiser), formé du préfixe <em>ex</em> : un h après le x.",
  "exigence": "<strong>exigence</strong> vient du verbe <em>exiger</em>, avec le suffixe <em>ence</em> (attention : l'adjectif s'écrit <em>exigeant</em>, avec un e).",
  "indispensable": "<strong>indispensable</strong> est formé du préfixe <em>in</em> (pas), du radical <em>dispens(er)</em> et du suffixe <em>able</em> : dont on ne peut pas se passer.",
  "négligence": "<strong>négligence</strong> vient du latin <em>negligentia</em>, avec le suffixe <em>ence</em> (mais le participe s'écrit <em>négligeant</em> et l'adjectif <em>négligent</em>).",
  "occasionnel": "<strong>occasionnel</strong> est formé du radical <em>occasion</em> et du suffixe <em>el</em> : deux c, un s, deux n.",
  "plébiscite": "<strong>plébiscite</strong> vient du latin <em>plebiscitum</em>, formé de <em>plebs</em> (le peuple) et <em>scitum</em> (décision) : <em>sc</em>.",
  "quiproquo": "<strong>quiproquo</strong> vient du latin <em>quid pro quo</em>, « une chose pour une autre » : les trois mots latins sont soudés en un seul.",
  "récurrent": "<strong>récurrent</strong> vient du latin <em>recurrere</em>, formé du préfixe <em>re</em> et de <em>currere</em> (courir) : deux r, comme dans <em>courrier</em>.",
  "subtil": "<strong>subtil</strong> vient du latin <em>subtilis</em> (fin, délicat) : un l final, et <em>subtile</em> au féminin.",
  "vraisemblable": "<strong>vraisemblable</strong> est formé de <em>vrai</em> + <em>semblable</em> : le s se prononce [s], car c'est le début du mot <em>semblable</em>.",
};
/* ============================================================
   CE1 – CE2 · LES MOTS À RETENIR (dictée de mots)
   La voix dit le mot dans une phrase ; l'élève l'écrit. Après la réponse, une explication l'aide à le retenir :
   la famille du mot, son histoire (latin, grec), ou un « truc » de mémoire quand il n'y a pas d'explication.
   [mot, phrase (~ = le mot), explication, difficile ?, autres graphies acceptées]
   Ces listes seront complétées jusqu'à environ 200 mots pour le CE (1000 mots du CE1 à la 3e).
   ------------------------------------------------------------ */
const MOTS_CE = [
  /* les mots invariables */
  ['toujours', 'Mon chat dort ~ sur le canapé.', 'tous les <strong>jours</strong> : <strong>toujours</strong> finit par un s, comme <em>jours</em>.'],
  ['jamais', 'Je ne mange ~ d\'épinards.', '<strong>jamais</strong> finit par <strong>ais</strong>, comme <em>mais</em>.'],
  ['souvent', 'Il pleut ~ en automne.', '<strong>souvent</strong> : <strong>ou</strong>, puis <strong>en</strong>, puis un t muet, comme le <em>vent</em>.'],
  ['beaucoup', 'J\'ai ~ de billes.', '<strong>beaucoup</strong> = <em>beau</em> + <em>coup</em> : <strong>eau</strong>, puis le p muet du coup.'],
  ['maintenant', 'Range ta chambre ~ !', '<strong>maintenant</strong> : <em>main</em> + <em>tenant</em> (au départ : ce qu\'on tient en main).'],
  ['aujourd\'hui', 'Il fait beau ~.', '<strong>aujourd\'hui</strong> : au jour d\'<em>hui</em> (un vieux mot qui voulait dire « ce jour »). Une apostrophe et un h !'],
  ['demain', 'Nous partirons en vacances ~.', '<strong>demain</strong> s\'écrit avec <strong>ain</strong>, comme <em>main</em>.'],
  ['hier', '~, il a neigé.', '<strong>hier</strong> commence par un h muet.', 1],
  ['longtemps', 'J\'ai attendu ~.', '<strong>longtemps</strong> = <em>long</em> + <em>temps</em> : le g de long et le ps de temps sont muets.', 1],
  ['bientôt', 'Ce sera ~ Noël.', '<strong>bientôt</strong> = <em>bien</em> + <em>tôt</em>, avec l\'accent circonflexe de <em>tôt</em>.', 1],
  ['ensuite', 'Je me lave, ~ je m\'habille.', '<strong>ensuite</strong> = <em>en</em> + <em>suite</em>, en un seul mot.'],
  ['depuis', 'J\'attends ~ ce matin.', '<strong>depuis</strong> : <em>de</em> + <em>puis</em>, avec un s muet.'],
  ['pendant', 'Je lis ~ les vacances.', '<strong>pendant</strong> : <strong>en</strong> puis <strong>an</strong>, et un t muet.', 1],
  ['avant', 'Lave-toi les mains ~ de manger.', '<strong>avant</strong> se termine par un t muet (on l\'entend dans <em>avantage</em>).'],
  ['après', 'Je joue ~ l\'école.', '<strong>après</strong> : un accent grave et un s muet, comme <em>près</em>.'],
  ['avec', 'Je joue ~ mon frère.', '<strong>avec</strong> se termine par un c, qu\'on entend.'],
  ['chez', 'Je vais ~ ma grand-mère.', '<strong>chez</strong> se termine par un z muet.'],
  ['dans', 'Le chat est ~ la boîte.', '<strong>dans</strong> se termine par un s muet.'],
  ['sans', 'Il est parti ~ son manteau.', '<strong>sans</strong> (le contraire d\'<em>avec</em>) se termine par un s.'],
  ['sous', 'Le chien dort ~ la table.', '<strong>sous</strong> se termine par un s muet, comme <em>dessous</em>.'],
  ['vers', 'L\'oiseau vole ~ le nid.', '<strong>vers</strong> se termine par un s muet.'],
  ['très', 'Ce gâteau est ~ bon.', '<strong>très</strong> : un accent grave et un s muet.'],
  ['trop', 'J\'ai ~ mangé.', '<strong>trop</strong> se termine par un p muet.'],
  ['assez', 'J\'ai ~ dormi.', '<strong>assez</strong> : deux s, et un z muet à la fin.', 1],
  ['encore', 'Raconte-moi ~ une histoire !', '<strong>encore</strong> commence par <strong>en</strong>.'],
  ['déjà', 'Il est ~ midi.', '<strong>déjà</strong> a deux accents : un aigu sur le é, un grave sur le à.', 1],
  ['dehors', 'Les enfants jouent ~.', '<strong>dehors</strong> : un h au milieu, comme dans <em>hors</em>, et un s muet.', 1],
  ['ici', 'Viens ~ !', '<strong>ici</strong> : deux i, sans lettre muette.'],
  ['parce que', 'Je mets mon bonnet ~ il fait froid.', '<strong>parce que</strong> s\'écrit en deux mots.', 1],
  ['quand', '~ il pleut, je prends mon parapluie.', '<strong>quand</strong> (à quel moment ?) : <strong>qu</strong> au début et un <strong>d</strong> muet à la fin.', 1],
  ['combien', '~ coûte ce livre ?', '<strong>combien</strong> : <strong>om</strong> devant b, puis <strong>ien</strong>.', 1],
  ['pourquoi', '~ pleures-tu ?', '<strong>pourquoi</strong> = <em>pour</em> + <em>quoi</em>, en un seul mot.'],
  ['autour', 'Le chien court ~ de la maison.', '<strong>autour</strong> = <em>au</em> + <em>tour</em>, en un seul mot.'],
  ['loin', 'L\'école est ~ de chez moi.', '<strong>loin</strong> : <strong>oin</strong>, comme dans <em>coin</em>.'],
  /* les doubles consonnes */
  ['pomme', 'Je croque une ~.', '<strong>pomme</strong> : deux m (le <em>pommier</em> aussi).'],
  ['homme', 'Cet ~ est très grand.', '<strong>homme</strong> : un h (latin <em>homo</em>) et deux m.'],
  ['femme', 'Une ~ lit le journal.', '<strong>femme</strong> : deux m, et on prononce « fame » : le e se dit a !', 1],
  ['ballon', 'Le ~ roule dans la cour.', '<strong>ballon</strong> : deux l, comme <em>balle</em>.'],
  ['terre', 'Le ver vit dans la ~.', '<strong>terre</strong> : deux r, comme <em>terrier, terrain</em>.'],
  ['pierre', 'Il lance une ~ dans l\'eau.', '<strong>pierre</strong> : deux r.'],
  ['lettre', 'J\'écris une ~ à mamie.', '<strong>lettre</strong> : deux t.'],
  ['carotte', 'Le lapin mange une ~.', '<strong>carotte</strong> : un seul r, deux t.', 1],
  ['assiette', 'Je pose mon ~ sur la table.', '<strong>assiette</strong> : deux s et deux t !', 1],
  ['poisson', 'Le ~ rouge tourne dans son bocal.', '<strong>poisson</strong> : deux s pour entendre [s] (avec un seul s : <em>poison</em>).'],
  ['tasse', 'Je bois une ~ de lait.', '<strong>tasse</strong> : deux s.'],
  ['ville', 'J\'habite dans une grande ~.', '<strong>ville</strong> : deux l, mais on dit [l], comme dans <em>village</em>.'],
  ['fille', 'Cette petite ~ s\'appelle Léa.', '<strong>fille</strong> : <strong>ille</strong> fait le son [ij].'],
  ['personne', 'Il n\'y a ~ dans la rue.', '<strong>personne</strong> : deux n.', 1],
  ['nouvelle', 'J\'ai une ~ trousse.', '<strong>nouvelle</strong> : deux l au féminin (<em>nouveau, nouvelle</em>).', 1],
  ['flamme', 'La ~ de la bougie danse.', '<strong>flamme</strong> : deux m.', 1],
  ['sonnette', 'Il appuie sur la ~.', '<strong>sonnette</strong> : deux n (comme <em>sonner</em>) et deux t (comme <em>fillette</em>).', 1],
  /* les lettres qui gardent l'histoire du mot */
  ['temps', 'Quel ~ fait-il ?', '<strong>temps</strong> vient du latin <em>tempus</em> : le p se retrouve dans <em>temporaire</em>.', 1],
  ['corps', 'Le ~ humain a deux bras.', '<strong>corps</strong> vient du latin <em>corpus</em> : on retrouve le p dans <em>corporel</em>.', 1],
  ['doigt', 'Je me suis coupé le ~.', '<strong>doigt</strong> vient du latin <em>digitus</em> : le g est resté (comme dans <em>digital</em>).', 1],
  ['heure', 'Il est quelle ~ ?', '<strong>heure</strong> : le h du latin <em>hora</em>, comme <em>horloge</em>.'],
  ['hiver', 'L\'~ est froid.', '<strong>hiver</strong> : le h de <em>hiberner</em>.'],
  ['herbe', 'Le mouton broute l\'~.', '<strong>herbe</strong> : le h de <em>herbivore</em>.'],
  ['photo', 'Prends une ~ !', '<strong>photo</strong> : le ph grec de la lumière.'],
  ['éléphant', 'L\'~ lève sa trompe.', '<strong>éléphant</strong> : ph grec, et un t muet (<em>éléphanteau</em>).'],
  ['forêt', 'Le loup sort de la ~.', '<strong>forêt</strong> : l\'accent remplace un s (<em>forestier</em>).'],
  ['fête', 'Bonne ~, maman !', '<strong>fête</strong> : l\'accent remplace un s (<em>festin, festival</em>).'],
  ['château', 'Le roi vit dans un ~.', '<strong>château</strong> : l\'accent remplace un s (<em>castel</em>), et <strong>eau</strong> à la fin.', 1],
  ['tête', 'J\'ai mal à la ~.', '<strong>tête</strong> : un accent circonflexe sur le e.'],
  ['fenêtre', 'Le chat regarde par la ~.', '<strong>fenêtre</strong> : l\'accent remplace un s (<em>défenestrer</em>).', 1],
  ['oiseau', 'L\'~ fait son nid.', '<strong>oiseau</strong> : <strong>oi</strong>, puis <strong>eau</strong>.'],
  ['monsieur', 'Bonjour ~ !', '<strong>monsieur</strong> = <em>mon</em> + <em>sieur</em> (seigneur) : on dit « messieu », mais on écrit <strong>on</strong> et un r muet !', 1],
  ['sœur', 'Ma ~ a six ans.', '<strong>sœur</strong> : <strong>œ</strong>, les lettres o et e collées.', 1, ['soeur']],
  ['œuf', 'Je mange un ~ à la coque.', '<strong>œuf</strong> : <strong>œ</strong>, les lettres o et e collées.', 1, ['oeuf']],
  ['cœur', 'Mon ~ bat très vite.', '<strong>cœur</strong> : <strong>œ</strong>, comme <em>sœur</em>.', 1, ['coeur']],
  ['yeux', 'Le chat a de grands ~ verts.', '<strong>yeux</strong> : le pluriel d\'<em>œil</em> ! Un y, et un x à la fin.', 1],
  ['automne', 'Les feuilles tombent en ~.', '<strong>automne</strong> : <strong>au</strong>, et un m muet qu\'on entend dans <em>automnal</em>.', 1],
  ['monde', 'Il y a du ~ dans la rue.', '<strong>monde</strong> : <strong>on</strong> devant d (pas de m : ce n\'est ni m, ni b, ni p).'],
  ['maison', 'Ma ~ a un jardin.', '<strong>maison</strong> : <strong>ai</strong>, et un seul s qui chante [z].'],
];
const fabriqueMots = (L) => L.map(([w, ph, e0, dur, aussi]) => {
  const e = (typeof EXPLIC_MOTS !== 'undefined' && EXPLIC_MOTS[w]) || e0;   /* v8 : l'explication rédigée, si elle existe */
  const phrase = ph.replace('~', w).replace(/^./, (c) => c.toUpperCase());
  return {
    mot: true, r: w, aussi, n: dur ? 1 : 0,
    q: `<span class="mm-dictee">${ph.replace('~', T).replace(/^(<span[^>]*>…<\/span>)/, '$1')}</span>`,   /* v7 : la consigne est déjà écrite à côté */
    v: `${w}. ${phrase} ${w}.`, dire: `${w}. ${phrase} ${w}.`,
    e,   /* v7 : la phrase est déjà sur le tableau, avec le mot écrit : seule l'explication s'ajoute */
  };
});
const B_MOTSCE = fabriqueMots(MOTS_CE);
GEN.motsce = genBanque(B_MOTSCE, 'Les mots à retenir');
/* ============================================================
   CE1 – CE2 · ORTHOGRAPHE GRAMMATICALE
   Les phrases à compléter se lisent à voix haute avec la bonne réponse : ce sont des homophones,
   on les entend pareil, il faut réfléchir à l'écriture.
   ============================================================ */
const PH = (ph, r, f, e, n) => ({ q: ph.replace('…', T), r, f, e, n, v: ph.replace('…', ` ${r} `) });

/* --- Les homophones de base : a/à, et/est, on/ont, son/sont --- */
const B_HOMO = [
  PH('Léo … un chien.', 'a', ['à'], 'On peut dire « Léo <em>avait</em> un chien » : c\'est le verbe avoir, <strong>a</strong> sans accent.'),
  PH('Je vais … la piscine.', 'à', ['a'], 'On ne peut pas dire « je vais <em>avait</em> la piscine » : c\'est <strong>à</strong>, avec un accent.'),
  PH('Elle … faim.', 'a', ['à'], '« Elle <em>avait</em> faim » : verbe avoir, <strong>a</strong>.'),
  PH('Il joue … la balle.', 'à', ['a'], '« Il joue <em>avait</em> la balle » ne veut rien dire : <strong>à</strong>.'),
  PH('Mon père … une voiture rouge.', 'a', ['à'], '« Mon père <em>avait</em> une voiture » : <strong>a</strong>.'),
  PH('Nous rentrons … la maison.', 'à', ['a'], '<strong>à</strong> la maison : on ne peut pas dire « avait la maison ».'),
  PH('Le chat … attrapé une souris.', 'a', ['à'], '« Le chat <em>avait</em> attrapé » : <strong>a</strong>, l\'auxiliaire avoir.', 1),
  PH('C\'est un moulin … vent.', 'à', ['a'], 'Un moulin <strong>à</strong> vent : impossible de dire « avait ».', 1),
  PH('Le chien … le chat jouent ensemble.', 'et', ['est'], 'On peut dire « le chien <em>et puis</em> le chat » : <strong>et</strong>, le mot qui relie.'),
  PH('Le ciel … bleu.', 'est', ['et'], '« Le ciel <em>était</em> bleu » : c\'est le verbe être, <strong>est</strong>.'),
  PH('Ma sœur … malade.', 'est', ['et'], '« Ma sœur <em>était</em> malade » : <strong>est</strong>.'),
  PH('J\'aime les pommes … les poires.', 'et', ['est'], 'Les pommes <em>et puis</em> les poires : <strong>et</strong>.'),
  PH('Il … tard, je vais dormir.', 'est', ['et'], '« Il <em>était</em> tard » : <strong>est</strong>.'),
  PH('Papa … maman sont partis.', 'et', ['est'], 'Papa <em>et puis</em> maman : <strong>et</strong>.'),
  PH('Ce gâteau … délicieux … tout chaud.', 'est', ['et'], 'Le premier mot manquant : « ce gâteau <em>était</em> délicieux » : <strong>est</strong> (le second serait <em>et</em>).', 1),
  PH('… joue dans la cour.', 'On', ['Ont'], '« <em>Il</em> joue dans la cour » : <strong>on</strong>, comme il.'),
  PH('Les élèves … fini leur travail.', 'ont', ['on'], '« Les élèves <em>avaient</em> fini » : verbe avoir, <strong>ont</strong>.'),
  PH('Mes cousins … un grand jardin.', 'ont', ['on'], '« Mes cousins <em>avaient</em> un jardin » : <strong>ont</strong>.'),
  PH('Ce soir, … mange des crêpes.', 'on', ['ont'], '« Ce soir, <em>il</em> mange » : <strong>on</strong>.'),
  PH('Ils … peur du noir.', 'ont', ['on'], '« Ils <em>avaient</em> peur » : <strong>ont</strong>.'),
  PH('… a gagné le match !', 'On', ['Ont'], '« <em>Il</em> a gagné » : <strong>on</strong>.', 1),
  PH('Les oiseaux … quitté leur nid.', 'ont', ['on'], '« Les oiseaux <em>avaient</em> quitté » : <strong>ont</strong>.', 1),
  PH('Paul range … cartable.', 'son', ['sont'], '« Paul range <em>mon</em> cartable » : un déterminant, <strong>son</strong>.'),
  PH('Les enfants … dans la cour.', 'sont', ['son'], '« Les enfants <em>étaient</em> dans la cour » : verbe être, <strong>sont</strong>.'),
  PH('Lili cherche … chat.', 'son', ['sont'], '« Lili cherche <em>mon</em> chat » : <strong>son</strong>.'),
  PH('Ces fleurs … belles.', 'sont', ['son'], '« Ces fleurs <em>étaient</em> belles » : <strong>sont</strong>.'),
  PH('Mes amis … partis en vacances.', 'sont', ['son'], '« Mes amis <em>étaient</em> partis » : <strong>sont</strong>.', 1),
  PH('Le chien a mangé … os.', 'son', ['sont'], '« Le chien a mangé <em>mon</em> os » : <strong>son</strong>.', 1),
  PH('Mon frère … ma sœur … à l\'école.', 'et', ['est'], 'Le premier mot manquant : mon frère <em>et puis</em> ma sœur : <strong>et</strong> (le second serait <em>sont</em>).', 1),
  PH('Il … couru … la boulangerie.', 'a', ['à'], 'Le premier mot manquant : « il <em>avait</em> couru » : <strong>a</strong> (le second serait <em>à</em>).', 1),
];
GEN.homo = genBanque(B_HOMO, 'Les homophones a/à, et/est, on/ont, son/sont');

/* --- Règle 1 au CE : é ou er ? (le truc : vendu / vendre) --- */
const B_R1CE = [
  PH('Le chat va … sa pâtée.', 'manger', ['mangé'], 'On peut dire « le chat va <em>vendre</em> » : <strong>er</strong>, l\'infinitif.'),
  PH('Le chat a … sa pâtée.', 'mangé', ['manger'], 'On peut dire « le chat a <em>vendu</em> » : <strong>é</strong>, le participe passé.'),
  PH('J\'aime … dans la piscine.', 'nager', ['nagé'], '« J\'aime <em>vendre</em> » : <strong>er</strong>.'),
  PH('Nous avons … toute la journée.', 'joué', ['jouer'], '« Nous avons <em>vendu</em> » : <strong>é</strong>.'),
  PH('Il faut … la table.', 'ranger', ['rangé'], '« Il faut <em>vendre</em> » : <strong>er</strong>.'),
  PH('Tu as … ta chambre ?', 'rangé', ['ranger'], '« Tu as <em>vendu</em> » : <strong>é</strong>.'),
  PH('Maman veut … un gâteau.', 'acheter', ['acheté'], '« Maman veut <em>vendre</em> » : <strong>er</strong>.'),
  PH('Papa a … du pain.', 'acheté', ['acheter'], '« Papa a <em>vendu</em> » : <strong>é</strong>.'),
  PH('Je commence à … .', 'dessiner', ['dessiné'], '« Je commence à <em>vendre</em> » : <strong>er</strong>. Après <em>à</em> ou <em>de</em>, le verbe est à l\'infinitif.'),
  PH('Elle a … une jolie maison.', 'dessiné', ['dessiner'], '« Elle a <em>vendu</em> » : <strong>é</strong>.'),
  PH('Le bébé s\'est … .', 'réveillé', ['réveiller'], '« Il s\'est <em>vendu</em> » : <strong>é</strong> (après le verbe être, on a le participe passé).'),
  PH('Il est l\'heure de se … .', 'réveiller', ['réveillé'], '« Il est l\'heure de se <em>vendre</em> » : <strong>er</strong>.'),
  PH('Le chien aime … dans le jardin.', 'creuser', ['creusé'], '« Il aime <em>vendre</em> » : <strong>er</strong>.'),
  PH('Le chien a … un trou.', 'creusé', ['creuser'], '« Il a <em>vendu</em> » : <strong>é</strong>.'),
  PH('Je vais … mes amis.', 'inviter', ['invité'], '« Je vais <em>vendre</em> » : <strong>er</strong>.'),
  PH('J\'ai … mes amis.', 'invité', ['inviter'], '« J\'ai <em>vendu</em> » : <strong>é</strong>.'),
  PH('Pour … , il faut un ballon.', 'jouer', ['joué'], '« Pour <em>vendre</em> » : <strong>er</strong> (après <em>pour</em>, l\'infinitif).', 1),
  PH('Le train est … en retard.', 'arrivé', ['arriver'], '« Le train est <em>vendu</em> » : <strong>é</strong>.', 1),
  PH('Mamie m\'a … une histoire.', 'raconté', ['raconter'], '« Mamie m\'a <em>vendu</em> » : <strong>é</strong>.', 1),
  PH('Peux-tu me … une histoire ?', 'raconter', ['raconté'], '« Peux-tu me <em>vendre</em> » : <strong>er</strong>.', 1),
  PH('Les oiseaux se sont … sur le toit.', 'posés', ['poser'], '« Ils se sont <em>vendus</em> » : on entend « vendu », donc c\'est le participe passé (ici au pluriel : <strong>posés</strong>).', 1),
  PH('Ne laisse pas … le lait !', 'déborder', ['débordé'], '« Ne laisse pas <em>vendre</em> » : <strong>er</strong>.', 1),
  PH('J\'ai fini de … mes devoirs.', 'recopier', ['recopié'], '« J\'ai fini de <em>vendre</em> » : <strong>er</strong>.', 1),
  PH('Vous … les mains avant de manger.', 'lavez', ['laver', 'lavé'], 'Avec <em>vous</em>, le verbe se termine par <strong>ez</strong> : vous lavez.', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  PH("Le maître va … la leçon.", "expliquer", ["expliqué"], "« Le maître va <em>vendre</em> » : <strong>er</strong>.", 0),
  PH("Le maître a … la leçon.", "expliqué", ["expliquer"], "« Le maître a <em>vendu</em> » : <strong>é</strong>.", 0),
  PH("Attention, tu vas … !", "tomber", ["tombé"], "« Tu vas <em>vendre</em> » : <strong>er</strong>.", 0),
  PH("Mon frère est … de vélo.", "tombé", ["tomber"], "« Il est <em>vendu</em> » : <strong>é</strong>.", 1),
  PH("Nous avons … des coquillages.", "ramassé", ["ramasser"], "« Nous avons <em>vendu</em> » : <strong>é</strong>.", 1),
  PH("Il est temps de … les jouets.", "ramasser", ["ramassé"], "« Il est temps de <em>vendre</em> » : <strong>er</strong>.", 1),
];
GEN.r1ce = genBanque(B_R1CE, 'Règle 1 : é/er/ez/imparfait');

/* --- Règle 2 au CE : l'accord du verbe avec son sujet --- */
const B_R2CE = [
  PH('Les enfants … dans la cour.', 'jouent', ['joue', 'joues'], 'Le sujet est <em>les enfants</em> (= ils) : le verbe prend <strong>-ent</strong>.'),
  PH('Le chat … sur le lit.', 'dort', ['dors', 'dorment'], 'Le sujet est <em>le chat</em> (= il) : <strong>il dort</strong>.'),
  PH('Tu … très bien.', 'chantes', ['chante', 'chantent'], 'Avec <em>tu</em>, le verbe se termine par <strong>s</strong> : tu chantes.'),
  PH('Nous … à la mer.', 'allons', ['allez', 'vont'], 'Avec <em>nous</em>, le verbe se termine par <strong>-ons</strong> : nous allons.'),
  PH('Vous … vos manteaux.', 'mettez', ['mettons', 'mettent'], 'Avec <em>vous</em>, le verbe se termine par <strong>-ez</strong> : vous mettez.'),
  PH('Mes parents … le journal.', 'lisent', ['lit', 'lis'], '<em>Mes parents</em> = ils : <strong>ils lisent</strong>.'),
  PH('Je … mon goûter.', 'mange', ['manges', 'mangent'], 'Avec <em>je</em>, un verbe en -er se termine par <strong>e</strong> au présent : je mange.'),
  PH('Les oiseaux … dans le ciel.', 'volent', ['vole', 'voles'], '<em>Les oiseaux</em> = ils : <strong>-ent</strong>, qui ne s\'entend pas.'),
  PH('Ma sœur … ses devoirs.', 'fait', ['fais', 'font'], '<em>Ma sœur</em> = elle : <strong>elle fait</strong>.'),
  PH('Les filles … à la corde.', 'sautent', ['saute', 'sautes'], '<em>Les filles</em> = elles : <strong>-ent</strong>.'),
  PH('Tu … un gâteau.', 'veux', ['veut', 'veulent'], 'Avec <em>tu</em> : <strong>tu veux</strong> (un x, comme <em>je veux</em>).', 1),
  PH('Le vent … fort.', 'souffle', ['souffles', 'soufflent'], '<em>Le vent</em> = il : <strong>il souffle</strong>.'),
  PH('Léo et Lina … au ballon.', 'jouent', ['joue', 'jouons'], 'Deux sujets, <em>Léo et Lina</em> = ils : <strong>-ent</strong>.', 1),
  PH('Toi et moi, nous … amis.', 'sommes', ['sont', 'êtes'], 'Avec <em>nous</em> : <strong>nous sommes</strong>.', 1),
  PH('Les pommes que je cueille … rouges.', 'sont', ['est', 'es'], 'Ce qui est rouge, ce sont <em>les pommes</em> (pas « je ») : <strong>sont</strong>. Attention au sujet éloigné !', 1),
  PH('Dans le jardin … les fleurs.', 'poussent', ['pousse', 'pousses'], 'Qui pousse ? <em>les fleurs</em> : le sujet est après le verbe, mais il est au pluriel : <strong>poussent</strong>.', 1),
  PH('Les chiens du voisin … toute la nuit.', 'aboient', ['aboie', 'aboies'], 'Qui aboie ? <em>les chiens</em> (pas le voisin) : <strong>aboient</strong>.', 1),
  PH('Demain, ils … à la piscine.', 'iront', ['ira', 'irons'], 'Avec <em>ils</em>, au futur : <strong>-ont</strong> : ils iront.', 1),
  PH('Hier, les enfants … beaucoup.', 'riaient', ['riait', 'riais'], 'Avec <em>les enfants</em> (ils), à l\'imparfait : <strong>-aient</strong>.', 1),
  PH('Tu … ton lit.', 'fais', ['fait', 'font'], 'Avec <em>tu</em> : <strong>tu fais</strong>, avec un s.'),
  PH('Elles … un bonhomme de neige.', 'font', ['fait', 'fais'], 'Avec <em>elles</em> : <strong>elles font</strong>.', 1),
  PH('Mon chien et mon chat … ensemble.', 'dorment', ['dort', 'dors'], 'Deux sujets = ils : <strong>ils dorment</strong>.', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  PH("Le maître … une histoire.", "raconte", ["racontes", "racontent"], "Le sujet est <em>le maître</em> (= il) : <strong>il raconte</strong>.", 0),
  PH("Les vaches … dans le pré.", "mangent", ["mange", "manges"], "Le sujet est <em>les vaches</em> (= elles) : <strong>-ent</strong>.", 0),
  PH("Nous … nos chaussures.", "mettons", ["mettent", "mettez"], "Avec <em>nous</em>, le verbe se termine par <strong>-ons</strong>.", 0),
  PH("Vous … trop fort !", "criez", ["crient", "cries"], "Avec <em>vous</em>, le verbe se termine par <strong>-ez</strong>.", 0),
  PH("Je … à l'école à pied.", "vais", ["va", "vas"], "Avec <em>je</em> : je <strong>vais</strong> (tu vas, il va).", 1),
  PH("Mes amis et moi … du vélo.", "faisons", ["font", "fais"], "<em>Mes amis et moi</em>, c'est <em>nous</em> : <strong>nous faisons</strong>.", 1),
  PH("Sur la branche … deux oiseaux.", "chantent", ["chante", "chantes"], "Le sujet est après le verbe : qui est-ce qui chante ? <em>deux oiseaux</em> : <strong>-ent</strong>.", 1),
  PH("Le chien et le chat … dans la même gamelle.", "mangent", ["mange", "manges"], "Deux sujets, c'est <em>ils</em> : <strong>-ent</strong>.", 1),
];
GEN.r2ce = genBanque(B_R2CE, 'Règle 2 : accord sujet/verbe');

/* --- Règle 3 au CE : les accords dans le groupe du nom --- */
const B_R3CE = [
  PH('des chats …', 'noirs', ['noir', 'noire'], '<em>des chats</em> est au pluriel : l\'adjectif prend un <strong>s</strong> : noirs.'),
  PH('une robe …', 'bleue', ['bleu', 'bleus'], '<em>une robe</em> est au féminin : l\'adjectif prend un <strong>e</strong> : bleue.'),
  PH('les petites …', 'filles', ['fille', 'filless'], 'Au pluriel, le nom prend un <strong>s</strong> : les petites filles.'),
  PH('des … chevaux', 'beaux', ['beau', 'beaus'], 'Avec <em>des chevaux</em>, <em>beau</em> devient <strong>beaux</strong> (avec un x).'),
  PH('une … maison', 'grande', ['grand', 'grands'], '<em>une maison</em> est au féminin : <strong>grande</strong> (et on entend le d !).'),
  PH('les … arbres', 'grands', ['grand', 'grandes'], '<em>les arbres</em> : masculin pluriel, <strong>grands</strong>.'),
  PH('des fleurs …', 'jaunes', ['jaune', 'jaunent'], '<em>des fleurs</em> : pluriel, <strong>jaunes</strong>. (« jaunent » serait un verbe !)'),
  PH('un gâteau …', 'délicieux', ['délicieu', 'délicieus'], 'Au masculin singulier : <strong>délicieux</strong>, qui se termine toujours par un x.', 1),
  PH('des …', 'chapeaux', ['chapeaus', 'chapeau'], 'Les noms en <strong>-eau</strong> prennent un <strong>x</strong> au pluriel : chapeaux, gâteaux, bateaux.'),
  PH('des …', 'bijoux', ['bijous', 'bijou'], 'Sept noms en -ou prennent un <strong>x</strong> : bijou, caillou, chou, genou, hibou, joujou, pou.', 1),
  PH('des …', 'chevaux', ['chevals', 'cheval'], 'Les noms en <strong>-al</strong> font souvent <strong>-aux</strong> au pluriel : cheval → chevaux.', 1),
  PH('mes … amies', 'meilleures', ['meilleurs', 'meilleure'], '<em>mes amies</em> : féminin pluriel, <strong>meilleures</strong> (e + s).', 1),
  PH('une … voiture', 'petite', ['petit', 'petits'], '<em>une voiture</em> : <strong>petite</strong>.'),
  PH('des yeux …', 'verts', ['vert', 'vertes'], '<em>des yeux</em> : masculin pluriel, <strong>verts</strong>.'),
  PH('la … neige', 'blanche', ['blanc', 'blancs'], '<em>blanc</em> fait <strong>blanche</strong> au féminin.', 1),
  PH('une soupe …', 'chaude', ['chaud', 'chauds'], '<em>une soupe</em> : <strong>chaude</strong>.'),
  PH('des …', 'gâteaux', ['gâteaus', 'gâteau'], '<strong>-eau</strong> → <strong>-eaux</strong> au pluriel.'),
  PH('les …', 'souris', ['souriss', 'souri'], 'Les noms terminés par <strong>s</strong>, <strong>x</strong> ou <strong>z</strong> ne changent pas au pluriel : une souris, des souris.', 1),
  PH('des … souliers', 'vieux', ['vieu', 'vieus'], '<strong>vieux</strong> se termine toujours par un x.', 1),
  PH('une … nouvelle', 'bonne', ['bon', 'bone'], '<em>bon</em> devient <strong>bonne</strong> au féminin : deux n.', 1),
  PH('les élèves sont …', 'contents', ['content', 'contentent'], '<em>Les élèves sont contents</em> : l\'adjectif s\'accorde aussi après le verbe être.', 1),
  PH('la porte est …', 'ouverte', ['ouvert', 'ouverts'], '<em>la porte</em> : féminin, <strong>ouverte</strong>.', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  PH("des pommes …", "rouges", ["rouge", "rougent"], "<em>des pommes</em> est au pluriel : l'adjectif prend un <strong>s</strong>.", 0),
  PH("une … fille", "jolie", ["joli", "jolis"], "<em>une fille</em> est au féminin : l'adjectif prend un <strong>e</strong>.", 0),
  PH("une tarte …", "sucrée", ["sucré", "sucrés"], "<em>une tarte</em> est au féminin : <strong>sucrée</strong>.", 0),
  PH("des … jouets", "nouveaux", ["nouveau", "nouveaus"], "<em>nouveau</em> fait <strong>nouveaux</strong> au pluriel, avec un x, comme <em>beaux</em>.", 1),
  PH("une chemise …", "blanche", ["blanc", "blanches"], "Le féminin de <em>blanc</em>, c'est <strong>blanche</strong>.", 1),
  PH("les … chiens", "gros", ["grosse", "groses"], "<em>gros</em> finit déjà par un s : il ne change pas au pluriel.", 1),
  PH("des …", "journaux", ["journals", "journaus"], "Les noms en <em>-al</em> font souvent <strong>-aux</strong> au pluriel : un journal, des journaux.", 1),
  PH("Les cerises sont …", "mûres", ["mûre", "mûr"], "Après <em>sont</em>, l'adjectif s'accorde aussi : les cerises (féminin pluriel) sont <strong>mûres</strong>.", 1),
];
GEN.r3ce = genBanque(B_R3CE, 'Règle 3 : accord adjectif/nom');

/* --- Règle 5 au CE : ses ou ces ? --- */
const B_R5CE = [
  PH('Le chat lèche … pattes.', 'ses', ['ces'], 'Les pattes du chat, les siennes : <strong>ses</strong>.'),
  PH('Regarde … nuages, là-haut !', 'ces', ['ses'], 'Je montre les nuages : <strong>ces</strong> (ces nuages-là).'),
  PH('Léo prête … jouets à sa sœur.', 'ses', ['ces'], 'Les jouets de Léo : <strong>ses</strong>.'),
  PH('Qui a laissé … chaussettes ici ?', 'ces', ['ses'], 'Je montre les chaussettes : <strong>ces</strong>.'),
  PH('Mamie a perdu … lunettes.', 'ses', ['ces'], 'Les lunettes de mamie : <strong>ses</strong>.'),
  PH('… fleurs sentent bon.', 'Ces', ['Ses'], 'Je montre les fleurs : <strong>ces</strong> fleurs-là.'),
  PH('L\'oiseau nourrit … petits.', 'ses', ['ces'], 'Les petits de l\'oiseau : <strong>ses</strong>.'),
  PH('Tu vois … deux chiens ?', 'ces', ['ses'], 'Je montre les chiens : <strong>ces</strong>.'),
  PH('Lina range … crayons dans sa trousse.', 'ses', ['ces'], 'Les crayons de Lina : <strong>ses</strong>.'),
  PH('J\'adore … bonbons à la fraise.', 'ces', ['ses'], 'Ces bonbons-là, que je montre : <strong>ces</strong>.'),
  PH('Le roi parle à … soldats.', 'ses', ['ces'], 'Les soldats du roi : <strong>ses</strong>.', 1),
  PH('Toutes … étoiles brillent cette nuit.', 'ces', ['ses'], 'Les étoiles que je montre : <strong>ces</strong>.', 1),
  PH('Le chien enterre … os dans le jardin.', 'ses', ['ces'], 'Les os du chien : <strong>ses</strong>.', 1),
  PH('Range … livres, qui traînent par terre !', 'ces', ['ses'], 'Les livres que je montre : <strong>ces</strong> livres-là.', 1),
  PH('Mon frère a cassé … lunettes.', 'ses', ['ces'], 'Les lunettes de mon frère : <strong>ses</strong>.', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  PH("Le lapin mange … carottes.", "ses", ["ces"], "Les carottes du lapin, les siennes : <strong>ses</strong>.", 0),
  PH("Tu as vu … oiseaux sur le fil ?", "ces", ["ses"], "Je montre les oiseaux : <strong>ces</strong>.", 0),
  PH("Papa cherche … clés partout.", "ses", ["ces"], "Les clés de papa : <strong>ses</strong>.", 0),
  PH("… gâteaux-là sont pour le goûter.", "Ces", ["Ses"], "« ces gâteaux-là » : je montre : <strong>ces</strong>.", 0),
  PH("Lina met … bottes pour sortir.", "ses", ["ces"], "Les bottes de Lina : <strong>ses</strong>.", 0),
  PH("Qui a dessiné … jolis bateaux ?", "ces", ["ses"], "Je montre les dessins : <strong>ces</strong>.", 1),
  PH("Le bébé tend … petits bras vers sa maman.", "ses", ["ces"], "Les bras du bébé : <strong>ses</strong>.", 0),
  PH("Je ne connais pas … enfants, là-bas.", "ces", ["ses"], "Les enfants que je vois là-bas : <strong>ces</strong>.", 1),
  PH("Le fermier rentre … vaches à l'étable.", "ses", ["ces"], "Les vaches du fermier : <strong>ses</strong>.", 0),
  PH("Prends … ciseaux, sur la table.", "ces", ["ses"], "Je montre les ciseaux : <strong>ces</strong>.", 0),
  PH("Le loup montre … dents pointues.", "ses", ["ces"], "Les dents du loup : <strong>ses</strong>.", 1),
  PH("Écoute … musiciens : ils jouent bien !", "ces", ["ses"], "Je montre les musiciens : <strong>ces</strong>.", 0),
  PH("Léo a oublié … affaires de piscine.", "ses", ["ces"], "Les affaires de Léo : <strong>ses</strong>.", 0),
  PH("… jours-ci, il fait très chaud.", "Ces", ["Ses"], "« ces jours-ci » : on montre un moment : <strong>ces</strong>.", 1),
  PH("Ma voisine arrose … tomates tous les soirs.", "ses", ["ces"], "Les tomates de ma voisine : <strong>ses</strong>.", 1),
];
GEN.r5ce = genBanque(B_R5CE, 'Règle 5 : ses/ces');
/* ============================================================
   CM1 – CM2 · ORTHOGRAPHE LEXICALE
   ============================================================ */
const QX = (q, r, f, e, n, v) => ({ q, r, f, e, n, v });

/* --- Les préfixes et les suffixes : quand le préfixe change l'écriture --- */
const B_AFFIXES = [
  QX('Le contraire de <strong>lisible</strong>, c\'est…', 'illisible', ['inlisible', 'ilisible'], 'Le préfixe <strong>in-</strong> devient <strong>il-</strong> devant un l : <em>il</em> + <em>lisible</em> = <strong>illisible</strong>, d\'où les deux l.'),
  QX('Le contraire de <strong>réel</strong>, c\'est…', 'irréel', ['inréel', 'iréel'], '<strong>in-</strong> devient <strong>ir-</strong> devant un r : <em>ir</em> + <em>réel</em> = <strong>irréel</strong>, deux r.'),
  QX('Le contraire de <strong>mobile</strong>, c\'est…', 'immobile', ['inmobile', 'imobile'], '<strong>in-</strong> devient <strong>im-</strong> devant m, b, p : <em>im</em> + <em>mobile</em> = <strong>immobile</strong>, deux m.'),
  QX('Le contraire de <strong>mangeable</strong>, c\'est…', 'immangeable', ['inmangeable', 'imangeable'], '<em>im</em> + <em>mangeable</em> = <strong>immangeable</strong>.'),
  QX('Le contraire de <strong>prudent</strong>, c\'est…', 'imprudent', ['inprudent', 'déprudent'], 'Devant p : <strong>im-</strong>. <em>imprudent</em>, <em>impoli</em>, <em>impossible</em>.'),
  QX('Le contraire de <strong>connu</strong>, c\'est…', 'inconnu', ['imconnu', 'inconu'], 'Devant c, <strong>in-</strong> ne change pas : <em>inconnu</em> (et un seul n à <em>connu</em> : deux n en tout).'),
  QX('Le contraire de <strong>légal</strong>, c\'est…', 'illégal', ['inlégal', 'ilégal'], '<strong>il-</strong> + <em>légal</em> = <strong>illégal</strong>.', 1),
  QX('Le contraire de <strong>régulier</strong>, c\'est…', 'irrégulier', ['inrégulier', 'irégulier'], '<strong>ir-</strong> + <em>régulier</em> = <strong>irrégulier</strong>.', 1),
  QX('<strong>a</strong> + <strong>porter</strong> donne…', 'apporter', ['aporter', 'emporter'], 'Le préfixe latin <strong>ad-</strong> (« vers ») s\'est transformé devant p : <em>ad + porter</em> → <strong>apporter</strong>, avec deux p. Même chose pour <em>apprendre, applaudir</em>.'),
  QX('<strong>a</strong> + <strong>courir</strong> donne…', 'accourir', ['acourir', 'encourir'], '<em>ad + courir</em> → <strong>accourir</strong> : le d s\'est changé en c, d\'où les deux c (comme <em>accompagner, accrocher</em>).'),
  QX('<strong>a</strong> + <strong>tacher</strong> (fixer) donne…', 'attacher', ['atacher', 'ataché'], '<em>ad + tacher</em> → <strong>attacher</strong>, deux t (comme <em>attendre, attraper</em>).'),
  QX('<strong>a</strong> + <strong>ranger</strong> donne…', 'arranger', ['aranger', 'arrenger'], '<em>ad + ranger</em> → <strong>arranger</strong>, deux r (comme <em>arriver, arrêter</em>).', 1),
  QX('Mais <strong>a</strong> + <strong>grand</strong> donne…', 'agrandir', ['aggrandir', 'agrandire'], 'Attention : <strong>agrandir</strong> a été fabriqué en français, avec <em>a-</em> et non <em>ad-</em> : un seul g. Tandis qu\'<em>aggraver</em> vient du latin <em>aggravare</em>, avec deux g.', 1),
  QX('Le nom de la même famille qu\'<strong>admettre</strong>, c\'est…', 'admission', ['admition', 'admision'], 'Les verbes en <strong>-mettre</strong> donnent des noms en <strong>-mission</strong> : <em>admettre → admission, permettre → permission, émettre → émission</em>.'),
  QX('Le nom de la même famille que <strong>permettre</strong>, c\'est…', 'permission', ['permition', 'permision'], '<em>permettre → permission</em>, avec <strong>ssion</strong>.'),
  QX('Le nom de la même famille qu\'<strong>inventer</strong>, c\'est…', 'invention', ['invension', 'inventtion'], 'Les verbes en <strong>-ter</strong> donnent souvent des noms en <strong>-tion</strong> : <em>inventer → invention, adopter → adoption</em>. Le t de la famille reste.'),
  QX('Le nom de la même famille que <strong>discuter</strong>, c\'est…', 'discussion', ['discution', 'discusion'], 'Exception à retenir : <em>discuter → discussion</em>, avec <strong>ssion</strong>.', 1),
  QX('Le nom de la même famille que <strong>beau</strong>, qui désigne la qualité, c\'est…', 'beauté', ['beautée', 'beautez'], 'Le suffixe <strong>-té</strong> forme des noms féminins qui se terminent par <strong>é</strong> sans e : <em>beauté, bonté, liberté</em> (sauf les noms de contenu : <em>une pelletée, une assiettée</em>).'),
  QX('Le nom de la même famille que <strong>libre</strong>, c\'est…', 'liberté', ['libertée', 'librété'], 'Les noms en <strong>-té</strong> s\'écrivent sans e final : <em>liberté, fierté, santé</em>.'),
  QX('L\'adverbe formé à partir de l\'adjectif <strong>doux</strong>, c\'est…', 'doucement', ['doussement', 'doucemment'], 'On forme l\'adverbe sur le <strong>féminin</strong> de l\'adjectif : <em>douce</em> + <strong>-ment</strong> = <em>doucement</em>.'),
  QX('L\'adverbe formé à partir de l\'adjectif <strong>vrai</strong>, c\'est…', 'vraiment', ['vraiement', 'vrément'], 'Après une voyelle, on ajoute <strong>-ment</strong> au masculin : <em>vrai → vraiment, poli → poliment</em>.', 1),
  QX('L\'adverbe formé à partir de l\'adjectif <strong>lent</strong>, c\'est…', 'lentement', ['lentment', 'lentemment'], 'Sur le féminin <em>lente</em> + <strong>-ment</strong> : <em>lentement</em>.'),
  QX('L\'appareil qui sert à arroser, c\'est un…', 'arrosoir', ['arrosoire', 'arroseur'], 'Les noms masculins en <strong>-oir</strong> (des objets) s\'écrivent sans e : <em>arrosoir, couloir, tiroir, miroir</em>. Exceptions : <em>un laboratoire, un répertoire</em>…', 1),
  QX('La femme qui chante, c\'est une…', 'chanteuse', ['chanteure', 'chanteuze'], 'Le féminin de <strong>-eur</strong> est souvent <strong>-euse</strong> : <em>chanteur → chanteuse, danseur → danseuse</em>.'),
  QX('Celui qui conduit, c\'est un…', 'conducteur', ['conduiseur', 'conducteure'], '<em>conduire</em> vient du latin <em>conducere</em> : <strong>conducteur</strong>, comme <em>conduction</em>. Le c latin réapparaît !', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  QX("Le contraire de <strong>patient</strong>, c'est…", "impatient", ["inpatient", "imppatient"], "<strong>in-</strong> devient <strong>im-</strong> devant p : <strong>impatient</strong>, comme <em>impossible</em>.", 0),
  QX("Le contraire de <strong>logique</strong>, c'est…", "illogique", ["inlogique", "ilogique"], "<strong>in-</strong> devient <strong>il-</strong> devant un l : deux l, comme <em>illisible</em>.", 1),
  QX("Le contraire de <strong>responsable</strong>, c'est…", "irresponsable", ["inresponsable", "iresponsable"], "<strong>in-</strong> devient <strong>ir-</strong> devant un r : deux r, comme <em>irréel</em>.", 1),
  QX("<em>a</em> + <em>firmer</em> (rendre ferme) donne…", "affirmer", ["afirmer", "acfirmer"], "Le préfixe latin <em>ad-</em> devient <strong>af-</strong> devant un f : <strong>affirmer</strong>, <em>affronter</em>, <em>affaiblir</em>.", 1),
  QX("Le nom de la même famille que <strong>transmettre</strong>, c'est…", "transmission", ["transmition", "transmision"], "Les verbes en <em>-mettre</em> donnent des noms en <strong>-mission</strong> : <em>permettre, permission</em>.", 1),
];
GEN.affixes = genBanque(B_AFFIXES, 'Les préfixes et les suffixes');

/* --- Les mots venus du latin --- */
const B_LATIN = [
  QX('Le p muet de <strong>temps</strong> s\'entend dans…', 'temporaire', ['tempête', 'tentative'], 'Du latin <em>tempus</em> : <em>temps, temporaire, contemporain</em>.'),
  QX('Le p muet de <strong>corps</strong> s\'entend dans…', 'corporel', ['corbeau', 'corne'], 'Du latin <em>corpus</em> : <em>corps, corporel, corpulent</em>.'),
  QX('Le g muet de <strong>doigt</strong> s\'entend dans…', 'digital', ['doigté', 'dormir'], 'Du latin <em>digitus</em> : <em>doigt, digital</em> (une empreinte digitale).'),
  QX('Le p muet de <strong>sept</strong> s\'entend dans…', 'septembre', ['semaine', 'serpent'], 'Du latin <em>septem</em> : <em>septembre</em> était le septième mois de l\'ancien calendrier romain.', 1),
  QX('Le mot <strong>manuel</strong> (qui se fait avec les mains) vient du latin…', 'manus, la main', ['mens, l\'esprit', 'mare, la mer'], '<em>manus</em> : la main. D\'où <em>manuel, manier, manucure, manuscrit</em> (écrit à la main).'),
  QX('Un <strong>aquarium</strong>, une <strong>aquarelle</strong> : <em>aqua</em> veut dire…', 'l\'eau', ['le ciel', 'la couleur'], '<em>aqua</em>, en latin, c\'est l\'eau : <em>aquarium, aquatique, aquarelle</em> (peinture à l\'eau).'),
  QX('<strong>Pédale</strong>, <strong>piéton</strong>, <strong>pédestre</strong> viennent du latin <em>pes, pedis</em>, qui veut dire…', 'le pied', ['la pédale', 'le père'], '<em>pes, pedis</em> : le pied. Le pédalier, le piédestal, la randonnée pédestre…'),
  QX('<strong>Scribe</strong>, <strong>inscription</strong>, <strong>manuscrit</strong> viennent du latin <em>scribere</em>, qui veut dire…', 'écrire', ['dessiner', 'crier'], '<em>scribere</em> : écrire. Le mot <em>écrire</em> lui-même en vient : le s latin est tombé, il reste <em>é</em>.', 1),
  QX('<strong>Château</strong> vient du latin <em>castellum</em>. L\'accent circonflexe remplace…', 'le s de castellum', ['le l de castellum', 'rien'], '<em>castellum</em> → <em>chastel</em> → <strong>château</strong> : le s a disparu, l\'accent le rappelle. On le retrouve dans <em>châtelain</em>… et dans l\'anglais <em>castle</em> !'),
  QX('Le s disparu de <strong>hôpital</strong> se retrouve dans…', 'hospitalier', ['hôpitaux', 'hôte'], 'Du latin <em>hospitalis</em> : <em>hôpital, hospitalier, hospitaliser</em>.'),
  QX('Le s disparu de <strong>bête</strong> se retrouve dans…', 'bestiole', ['bêtise', 'betterave'], 'Du latin <em>bestia</em> : <em>bête, bestiole, bestial</em>.'),
  QX('Le s disparu de <strong>tempête</strong> se retrouve dans…', 'tempétueux', ['temporaire', 'tempérer'], 'Autrefois <em>tempeste</em> : le s de l\'anglais <em>tempest</em> !', 1),
  QX('<strong>Compter</strong> s\'écrit avec un p muet, comme…', 'comptable', ['comte', 'conte'], 'Du latin <em>computare</em> (qui a aussi donné l\'anglais <em>computer</em>) : <em>compter, comptable, compteur</em>.'),
  QX('Le m muet de <strong>automne</strong> s\'entend dans…', 'automnal', ['automate', 'autobus'], 'Du latin <em>autumnus</em> : <em>automne, automnal</em>.', 1),
  QX('Le h de <strong>homme</strong> vient du latin <em>homo</em>, comme dans…', 'humain', ['homard', 'hommage'], '<em>homo, hominis</em> : <em>homme, humain, humanité</em> (le h est resté partout).', 1),
  QX('Les mots populaires et les mots savants : <em>caput</em> (la tête) a donné le mot populaire <strong>chef</strong> et le mot savant…', 'capitale', ['chapeau', 'cheval'], 'Le même mot latin a donné un mot <strong>populaire</strong>, qui a beaucoup changé (<em>chef</em>), et un mot <strong>savant</strong>, fabriqué plus tard et resté proche du latin (<em>capitale, capital</em>).', 1),
  QX('Le mot savant formé sur le même mot latin que <strong>doigt</strong> (<em>digitus</em>), c\'est…', 'digital', ['doigté', 'dague'], '<em>doigt</em> est le mot populaire, <em>digital</em> le mot savant : il a gardé le g et le t du latin.', 1),
  QX('Le mot savant formé sur le même mot latin que <strong>eau</strong> (<em>aqua</em>), c\'est…', 'aquatique', ['eaux', 'oiseau'], 'Le mot populaire <em>eau</em> a perdu toutes ses lettres latines ; le mot savant <em>aquatique</em> les a gardées.', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  QX("Le t muet de <strong>lit</strong> s'entend dans…", "literie", ["lisible", "lion"], "Du latin <em>lectus</em> : <em>lit, literie, alité</em> (couché dans son lit).", 0),
  QX("Le d muet de <strong>froid</strong> s'entend dans…", "froideur", ["froissé", "fromage"], "<em>froid, froide, froideur</em> : la famille fait entendre le d.", 0),
  QX("Le s disparu de <strong>forêt</strong> se retrouve dans…", "forestier", ["fortune", "fourmi"], "<strong>forêt</strong> s'écrivait <em>forest</em> : l'accent remplace le s, qu'on entend dans <em>forestier</em>.", 0),
  QX("Le mot savant formé sur le même mot latin que <strong>mère</strong> (<em>mater</em>), c'est…", "maternel", ["marée", "matelas"], "<em>mater</em> a donné <em>mère</em> (mot populaire) et <em>maternel, maternité</em> (mots savants).", 0),
  QX("Le mot savant formé sur le même mot latin que <strong>père</strong> (<em>pater</em>), c'est…", "paternel", ["parent", "patte"], "<em>pater</em> a donné <em>père</em> et <em>paternel</em>.", 0),
  QX("Un <strong>bilingue</strong> parle deux langues. Le latin <em>lingua</em> veut dire…", "la langue", ["le lien", "la ligne"], "<em>lingua</em> : <em>langue, linguistique, bilingue</em>.", 0),
  QX("Le s disparu de <strong>fenêtre</strong> se retrouve dans…", "défenestrer", ["fendre", "fenouil"], "Du latin <em>fenestra</em> : <em>défenestrer</em>, jeter par la fenêtre.", 1),
  QX("Le s disparu de <strong>maître</strong> se retrouve dans…", "magistral", ["maintenir", "maîtresse"], "Du latin <em>magister</em> : un cours <em>magistral</em>, un <em>magistrat</em>.", 1),
  QX("Le s disparu de <strong>île</strong> se retrouve dans…", "insulaire", ["illustre", "idole"], "Du latin <em>insula</em> : un <em>insulaire</em> habite une île.", 1),
  QX("Le mot savant formé sur le même mot latin que <strong>froid</strong> (<em>frigidus</em>), c'est…", "frigorifique", ["frisson", "fraîcheur"], "<em>frigidus</em> a donné <em>froid</em> (populaire) et <em>frigorifique, frigo</em> (savants).", 1),
  QX("Le mot savant formé sur le même mot latin que <strong>œil</strong> (<em>oculus</em>), c'est…", "oculaire", ["oignon", "ovale"], "<em>oculus</em> a donné <em>œil</em> et <em>oculaire, oculiste</em>.", 1),
  QX("Le mot savant formé sur le même mot latin que <strong>nuit</strong> (<em>nox, noctis</em>), c'est…", "nocturne", ["noisette", "note"], "<em>nox, noctis</em> a donné <em>nuit</em> et <em>nocturne</em> (qui se passe la nuit).", 1),
];
GEN.latin = genBanque(B_LATIN, 'Les mots venus du latin');

/* --- Les mots venus du grec --- */
const B_GREC = [
  QX('<strong>Géographie</strong> : <em>gê</em> (la terre) + <em>graphein</em>, qui veut dire…', 'écrire, dessiner', ['marcher', 'mesurer'], 'La géographie « écrit » (décrit) la Terre. <em>graph-</em> : orthographe, photographie, autographe.'),
  QX('<strong>Téléphone</strong> : <em>tele</em> (loin) + <em>phônê</em>, qui veut dire…', 'la voix, le son', ['la lumière', 'la main'], 'Le téléphone porte la voix au loin. <em>phon-</em> : microphone, phonétique, saxophone.'),
  QX('<strong>Photographie</strong> : <em>phôs, phôtos</em> veut dire…', 'la lumière', ['la peinture', 'le papier'], 'La photographie « écrit avec la lumière ».'),
  QX('<strong>Chronomètre</strong> : <em>chronos</em> veut dire…', 'le temps', ['la course', 'le nombre'], 'Le chronomètre mesure (<em>metron</em>) le temps (<em>chronos</em>). Le <strong>ch</strong> se prononce [k], comme dans tous les mots grecs : <em>chronologie, chœur, orchestre</em>.'),
  QX('<strong>Biologie</strong> : <em>bios</em> (la vie) + <em>logos</em>, qui veut dire…', 'la parole, l\'étude', ['la loi', 'le lieu'], 'La biologie est l\'étude de la vie. <em>-logie</em> : géologie, zoologie, astrologie.'),
  QX('<strong>Hippopotame</strong> : <em>hippos</em> (le cheval) + <em>potamos</em>…', 'le fleuve', ['la bouche', 'la boue'], 'L\'hippopotame est le « cheval du fleuve ». Hippique, hippodrome : le cheval.'),
  QX('<strong>Thermomètre</strong> : <em>thermos</em> veut dire…', 'chaud', ['froid', 'eau'], 'Le thermomètre mesure le chaud. Le <strong>th</strong> est une lettre grecque (θ, thêta) : <em>thermos, théâtre, thé</em>.'),
  QX('<strong>Microscope</strong> : <em>mikros</em> (petit) + <em>skopein</em>, qui veut dire…', 'regarder', ['grossir', 'éclairer'], 'Le microscope sert à regarder les petites choses. <em>-scope</em> : télescope, périscope.'),
  QX('<strong>Automobile</strong> : <em>autos</em> veut dire…', 'soi-même', ['la route', 'la roue'], 'L\'automobile se déplace par elle-même : <em>autos</em> (soi-même, en grec) + <em>mobilis</em> (latin, qui bouge). <em>Autoportrait, autographe</em>.', 1),
  QX('Quelle lettre est une lettre grecque dans les mots <strong>cycle</strong>, <strong>rythme</strong>, <strong>lyre</strong> ?', 'le y', ['le c', 'le r'], 'Le <strong>y</strong> est l\'« i grec » : il remplace la lettre grecque υ (upsilon) dans les mots savants : <em>cycle, rythme, lyre, hypothèse</em>.', 1),
  QX('Dans <strong>orchestre</strong>, <strong>chœur</strong>, <strong>chronologie</strong>, le <strong>ch</strong> se prononce…', '[k]', ['[ch]', '[s]'], 'Dans les mots venus du grec, <strong>ch</strong> se prononce [k] : c\'est la lettre χ (khi).', 1),
  QX('Le mot <strong>rhume</strong> s\'écrit avec un h parce qu\'il vient du grec <em>rheuma</em>, qui veut dire…', 'écoulement', ['froid', 'nez'], 'Le rhume fait couler le nez. Le <strong>rh</strong> est grec : <em>rhinocéros</em> (<em>rhis</em>, le nez), <em>rhumatisme</em>.', 1),
  QX('<strong>Orthographe</strong> : <em>orthos</em> veut dire…', 'droit, correct', ['rapide', 'beau'], 'L\'orthographe, c\'est la manière correcte d\'écrire les mots. On retrouve <em>orthos</em> dans <em>orthophoniste</em> (qui aide à bien parler) et <em>orthodontiste</em> (qui redresse les dents).'),
  QX('Quel mot vient du grec ?', 'pharmacie', ['farine', 'fenêtre'], '<strong>ph</strong> trahit le grec : <em>pharmakon</em>, le remède. <em>Farine</em> et <em>fenêtre</em> viennent du latin, avec un f.'),
  QX('Quel mot vient du grec ?', 'théâtre', ['tête', 'terre'], 'Le <strong>th</strong> trahit le grec : <em>theatron</em>, le lieu d\'où l\'on regarde.'),
  QX('Quel mot vient du grec ?', 'dinosaure', ['dimanche', 'dîner'], '<em>deinos</em> (terrible) + <em>sauros</em> (lézard) : le « terrible lézard ».', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  QX("<strong>Télévision</strong>, <strong>télescope</strong> : <em>tele</em> veut dire…", "loin", ["image", "grand"], "<em>tele</em> = loin : on voit, on entend de loin.", 0),
  QX("<strong>Bibliothèque</strong> : <em>biblion</em> veut dire…", "le livre", ["la lettre", "le bureau"], "La bibliothèque est le « coffre à livres » (<em>thêkê</em> = le coffre).", 0),
  QX("<strong>Hexagone</strong> : <em>hex</em> veut dire…", "six", ["huit", "cinq"], "L'hexagone a six côtés : la France a à peu près cette forme.", 0),
  QX("<strong>Monologue</strong>, <strong>monorail</strong> : <em>monos</em> veut dire…", "seul, un seul", ["deux", "beaucoup"], "<em>mono-</em> = un seul : <em>monologue</em> (on parle seul), <em>monotone</em>.", 0),
  QX("<strong>Kilomètre</strong>, <strong>thermomètre</strong> : <em>metron</em> veut dire…", "la mesure", ["la mer", "la marche"], "Tous les <em>-mètre</em> mesurent quelque chose.", 0),
  QX("<strong>Zoo</strong>, <strong>zoologie</strong> : <em>zôon</em> veut dire…", "l'animal", ["le jardin", "la cage"], "La zoologie étudie les animaux.", 0),
  QX("<strong>Pharmacie</strong> s'écrit avec ph parce que…", "le mot vient du grec <em>pharmakon</em>, le remède", ["ph est plus joli", "le f n'existait pas"], "Le <strong>ph</strong> reproduit la lettre grecque <em>phi</em>.", 0),
  QX("Quel mot vient du grec ?", "physique", ["fusil", "facile"], "<strong>physique</strong> : ph et y, du grec <em>phusis</em>, la nature.", 0),
  QX("<strong>Démocratie</strong> : <em>dêmos</em> veut dire…", "le peuple", ["le diable", "la maison"], "La démocratie, c'est le pouvoir (<em>kratos</em>) du peuple.", 1),
  QX("<strong>Dinosaure</strong> : <em>deinos</em> (terrible) + <em>sauros</em>, qui veut dire…", "le lézard", ["le dragon", "l'oiseau"], "Le dinosaure est un « lézard terrible ».", 1),
  QX("<strong>Polygone</strong> : <em>polus</em> veut dire…", "nombreux", ["pointu", "petit"], "Un polygone a plusieurs angles ; un polyglotte parle plusieurs langues.", 1),
  QX("<strong>Pentagone</strong> : <em>pente</em> veut dire…", "cinq", ["six", "sept"], "Le pentagone a cinq côtés.", 1),
  QX("Quel mot vient du grec ?", "rhinocéros", ["rivière", "renard"], "<strong>rhinocéros</strong> : <em>rhinos</em> (le nez) + <em>keras</em> (la corne), d'où le rh.", 1),
  QX("Quel mot vient du grec ?", "athlète", ["atelier", "attente"], "<strong>athlète</strong> : le th vient du grec <em>athlon</em>, le combat, le prix.", 1),
  QX("<strong>Hippodrome</strong>, <strong>aérodrome</strong> : <em>dromos</em> veut dire…", "la course, la piste", ["le dromadaire", "le toit"], "L'hippodrome est la piste où courent les chevaux (<em>hippos</em>).", 1),
];
GEN.grec = genBanque(B_GREC, 'Les mots venus du grec');

/* --- Les consonnes doubles --- */
const DB = (ph, r, f, e, n) => QX('Quelle est la bonne écriture ?<br>' + ph, r, f, e, n, ph.replace('…', r) + ' Quelle est la bonne écriture ?');
const B_DOUBLES = [
  QX('Quelle est la bonne écriture ?<br>J\'… mon chien.', 'appelle', ['apelle', 'appèle'], '<strong>appeler</strong> : deux p (préfixe <em>ad-</em>), et le l se double devant un e muet : <em>j\'appelle</em>.', 0, 'J\'appelle mon chien. Quelle est la bonne écriture ?'),
  QX('Quelle est la bonne écriture ?<br>Nous allons … le bus.', 'attendre', ['atendre', 'attandre'], '<strong>attendre</strong> : deux t (<em>ad + tendre</em>).', 0, 'Nous allons attendre le bus. Quelle est la bonne écriture ?'),
  QX('Quelle est la bonne écriture ?<br>Le train va …', 'arriver', ['ariver', 'arrivé'], '<strong>arriver</strong> : deux r (<em>ad + rive</em> : venir à la rive).', 0, 'Le train va arriver. Quelle est la bonne écriture ?'),
  QX('Quelle est la bonne écriture ?<br>Il a eu un … de vélo.', 'accident', ['acident', 'accidant'], '<strong>accident</strong> : deux c (le premier se dit [k], le second [s]).', 0, 'Il a eu un accident de vélo. Quelle est la bonne écriture ?'),
  QX('Quelle est la bonne écriture ?<br>C\'est une bonne …', 'occasion', ['ocasion', 'occassion'], '<strong>occasion</strong> : deux c, mais un seul s (qui se dit [z]).', 1, 'C\'est une bonne occasion. Quelle est la bonne écriture ?'),
  QX('Quelle est la bonne écriture ?<br>Cet exercice est …', 'difficile', ['dificile', 'difficille'], '<strong>difficile</strong> : deux f (du latin <em>difficilis</em>), un seul l.', 0, 'Cet exercice est difficile. Quelle est la bonne écriture ?'),
  QX('Quelle est la bonne écriture ?<br>Nos goûts sont …', 'différents', ['diférents', 'différants'], '<strong>différent</strong> : deux f, et <strong>-ent</strong> (comme <em>différence</em>).', 1, 'Nos goûts sont différents. Quelle est la bonne écriture ?'),
  QX('Quelle est la bonne écriture ?<br>Il fait un gros …', 'effort', ['éffort', 'efort'], '<strong>effort</strong> : deux f, et pas d\'accent sur le e : on ne met jamais d\'accent sur un e placé devant une consonne double.', 0, 'Il fait un gros effort. Quelle est la bonne écriture ?'),
  QX('Quelle est la bonne écriture ?<br>Le roi porte une …', 'couronne', ['courone', 'courrone'], '<strong>couronne</strong> : deux n.', 0, 'Le roi porte une couronne. Quelle est la bonne écriture ?'),
  QX('Quelle est la bonne écriture ?<br>C\'est un grand …', 'honneur', ['honeur', 'honnheur'], '<strong>honneur</strong> : deux n. Mais attention, <em>honorer</em> et <em>honorable</em> n\'en ont qu\'un !', 1, 'C\'est un grand honneur. Quelle est la bonne écriture ?'),
  QX('Quelle est la bonne écriture ?<br>Le chat va … la souris.', 'attraper', ['atraper', 'attrapper'], '<strong>attraper</strong> : deux t (<em>a + trappe</em>), un seul p.', 0, 'Le chat va attraper la souris. Quelle est la bonne écriture ?'),
  QX('Quelle est la bonne écriture ?<br>Les spectateurs …', 'applaudissent', ['aplaudissent', 'applodissent'], '<strong>applaudir</strong> : deux p (<em>ad + plaudere</em>).', 1, 'Les spectateurs applaudissent. Quelle est la bonne écriture ?'),
  QX('Quelle est la bonne écriture ?<br>Une grosse …', 'carotte', ['carrotte', 'carote'], '<strong>carotte</strong> : un seul r, deux t.', 0, 'Une grosse carotte. Quelle est la bonne écriture ?'),
  QX('Quelle est la bonne écriture ?<br>Un … de bois.', 'chariot', ['charriot', 'charrio'], '<strong>chariot</strong> : un seul r… alors que <em>charrette</em> en a deux ! (Depuis 1990, on peut aussi écrire <em>charriot</em>.)', 1, 'Un chariot de bois. Quelle est la bonne écriture ?'),
  QX('Devant une consonne double (ll, tt, ss…), le e…', 'ne prend pas d\'accent', ['prend un accent aigu', 'prend un accent grave'], 'On écrit <em>terre, belle, effort, dessin</em> : jamais d\'accent sur le e devant une consonne double.', 1),
  QX('Pourquoi <strong>apporter</strong>, <strong>attendre</strong>, <strong>arriver</strong> ont-ils une consonne double ?', 'à cause du préfixe latin ad-', ['par hasard', 'parce que ce sont des verbes'], 'Le <strong>d</strong> du préfixe <em>ad-</em> s\'est transformé en la consonne suivante : <em>ad-porter → apporter</em>.', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  DB("Le jardinier va … les fleurs.", "arroser", ["aroser", "arrosser"], "<strong>arroser</strong> : deux r (préfixe <em>ad-</em>), et un seul s qui se dit [z].", 0),
  DB("Peux-tu … la lumière ?", "allumer", ["alumer", "allummer"], "<strong>allumer</strong> : deux l, un seul m.", 0),
  DB("Je vais t'… un cadeau.", "offrir", ["ofrir", "offrire"], "<strong>offrir</strong> : deux f (préfixe latin <em>ob-</em>).", 0),
  DB("Il faut … les bougies.", "souffler", ["soufler", "souffller"], "<strong>souffler</strong> : deux f, comme <em>souffle</em>.", 0),
  DB("J'envoie une … à mon cousin.", "lettre", ["létre", "lètre"], "<strong>lettre</strong> : deux t, donc pas d'accent sur le e.", 0),
  DB("La cloche va …", "sonner", ["soner", "sonnner"], "<strong>sonner</strong> : deux n, comme <em>sonnerie</em>.", 0),
  DB("Il pose la … sur la soucoupe.", "tasse", ["tase", "tâsse"], "<strong>tasse</strong> : deux s pour faire [s] entre deux voyelles.", 0),
  DB("On a planté un … dans la cour.", "pommier", ["pomier", "pommié"], "<strong>pommier</strong> : deux m, comme <em>pomme</em>.", 0),
  DB("Je fais une … : 3 + 4.", "addition", ["adition", "addittion"], "<strong>addition</strong> : deux d (<em>ad-</em> + <em>dare</em>, « donner en plus »).", 1),
  DB("J'ai vu une … pour le cirque.", "affiche", ["afiche", "affishe"], "<strong>affiche</strong> : deux f (<em>ad-</em> + <em>ficher</em>, fixer).", 1),
  DB("La maîtresse va … le tableau.", "effacer", ["éffacer", "efacer"], "<strong>effacer</strong> : deux f, et pas d'accent sur le e devant la consonne double.", 1),
  DB("Ce jeu est …", "passionnant", ["passionant", "pasionnant"], "<strong>passionnant</strong> : deux s et deux n, comme <em>passion, passionner</em>.", 1),
  DB("Il faut … la table.", "mettre", ["métre", "mètre"], "<strong>mettre</strong> : deux t, donc pas d'accent. (Le <em>mètre</em>, la mesure, n'a qu'un t.)", 1),
  DB("Le village est au pied de la …", "colline", ["coline", "collinne"], "<strong>colline</strong> : deux l, un n.", 1),
];
GEN.doubles = genBanque(B_DOUBLES, 'Les consonnes doubles');

/* --- Les homophones lexicaux du CM --- */
const B_HOMOLEX2 = [
  HOMO('Grand-père me raconte un … de fées.', 'conte', ['compte', 'comte'], 'Le <strong>conte</strong> qu\'on raconte (<em>conter, conteur</em>).'),
  HOMO('Le banquier vérifie mon … en banque.', 'compte', ['conte', 'comte'], 'Le <strong>compte</strong> : on compte (<em>comptable</em>, du latin <em>computare</em>).'),
  HOMO('Le … et la comtesse habitent le château.', 'comte', ['conte', 'compte'], 'Le <strong>comte</strong> : un titre de noblesse (féminin : <em>comtesse</em>).', 1),
  HOMO('Ma … m\'a offert un livre.', 'tante', ['tente'], 'La <strong>tante</strong>, la sœur de mon père ou de ma mère.'),
  HOMO('Nous dormons sous la …', 'tente', ['tante'], 'La <strong>tente</strong> du camping (on la <em>tend</em>).'),
  HOMO('Je te l\'ai dit cent …', 'fois', ['foi', 'foie'], 'Une <strong>fois</strong>, deux fois : le nombre de fois.'),
  HOMO('Le … est un organe du corps.', 'foie', ['fois', 'foi'], 'Le <strong>foie</strong> : l\'organe.', 1),
  HOMO('Il a perdu la … en ses amis.', 'foi', ['fois', 'foie'], 'La <strong>foi</strong> : la confiance, la croyance (<em>fidèle</em>).', 1),
  HOMO('Les élèves jouent dans la …', 'cour', ['cours', 'court'], 'La <strong>cour</strong> de récréation.'),
  HOMO('Le maître fait son … de français.', 'cours', ['cour', 'court'], 'Le <strong>cours</strong> : la leçon (et le cours d\'eau).'),
  HOMO('Son pantalon est trop …', 'court', ['cour', 'cours'], '<strong>court</strong>, le contraire de long : le t s\'entend dans <em>courte</em>.'),
  HOMO('Le … chargé de glands se dresse au milieu du pré.', 'chêne', ['chaîne'], 'Le <strong>chêne</strong>, l\'arbre.'),
  HOMO('Le vélo a perdu sa …', 'chaîne', ['chêne'], 'La <strong>chaîne</strong> du vélo (on peut aussi écrire <em>chaine</em> depuis 1990).'),
  HOMO('Le cuisinier prépare un bon …', 'plat', ['plas', 'pla'], 'Le <strong>plat</strong> : le t s\'entend dans <em>plateau, aplatir</em>.'),
  HOMO('Pour la soupe, j\'ai acheté des petits …', 'pois', ['poids', 'poix'], 'Les petits <strong>pois</strong>, le légume.', 1),
  HOMO('Le … de ce sac est de deux kilos.', 'poids', ['pois', 'poix'], 'Le <strong>poids</strong> : le d a été ajouté au Moyen Âge, parce qu\'on croyait (à tort) que le mot venait du latin <em>pondus</em>.', 1),
  HOMO('Les arbres fleurissent au mois de …', 'mai', ['mais', 'mets'], 'Le mois de <strong>mai</strong>.'),
  HOMO('La tarte aux fraises est mon … préféré.', 'mets', ['mai', 'mais'], 'Un <strong>mets</strong> : un plat (on le <em>met</em> sur la table).', 1),
  HOMO('Il a fait un beau … pour la fête des mères.', 'dessin', ['dessein'], 'Le <strong>dessin</strong> qu\'on dessine.'),
  HOMO('Le loup avait le … de manger la chèvre.', 'dessein', ['dessin'], 'Un <strong>dessein</strong> : un projet, une intention (vieilli).', 1),
  HOMO('Le chat boit du … dans son bol.', 'lait', ['laid', 'lai'], 'Le <strong>lait</strong> (<em>laitier</em>).'),
  HOMO('Ce crapaud n\'est pas beau, il est …', 'laid', ['lait', 'lai'], '<strong>laid</strong>, le contraire de beau : le d s\'entend dans <em>laide, laideur</em>.'),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  HOMO("Je remplis mon … d'eau.", "seau", ["saut", "sot"], "Le <strong>seau</strong> pour porter l'eau, avec eau.", 0),
  HOMO("Le cheval fait un … par-dessus la barrière.", "saut", ["seau", "sot"], "Le <strong>saut</strong> : de <em>sauter</em>, d'où le t.", 1),
  HOMO("Le roi a mis son … sur la lettre.", "sceau", ["seau", "saut"], "Le <strong>sceau</strong> : le cachet du roi, qu'on <em>scelle</em> sur la lettre.", 1),
  HOMO("La … du vélo est crevée.", "roue", ["roux", "rouent"], "La <strong>roue</strong> : le e final, comme dans <em>rouer</em>.", 0),
  HOMO("Il a les cheveux …", "roux", ["roue", "rous"], "<strong>roux</strong>, au féminin <em>rousse</em> : le x.", 0),
  HOMO("Le … tète sa mère.", "veau", ["vos", "vaut"], "Le <strong>veau</strong>, le petit de la vache, avec eau.", 0),
  HOMO("Le … brame dans la forêt.", "cerf", ["serre", "sert"], "Le <strong>cerf</strong>, avec un f muet.", 1),
  HOMO("Le jardinier fait pousser des tomates dans une …", "serre", ["cerf", "sert"], "La <strong>serre</strong>, où l'on garde les plantes au chaud : deux r, un e.", 1),
];
GEN.homolex2 = genBanque(B_HOMOLEX2, 'Les homophones lexicaux');
/* ============================================================
   CM1 – CM2 · LES MOTS À RETENIR (dictée de mots)
   [mot, phrase (~ = le mot), explication, difficile ?, autres graphies acceptées]
   ============================================================ */
const MOTS_CM = [
  /* les mots invariables */
  ['cependant', 'Il pleut ; ~, nous sortons.', '<strong>cependant</strong> = <em>ce</em> + <em>pendant</em>, en un seul mot.'],
  ['pourtant', 'Il a travaillé, ~ il a échoué.', '<strong>pourtant</strong> = <em>pour</em> + <em>tant</em>, avec un t final.'],
  ['d\'abord', '~, lis la consigne.', '<strong>d\'abord</strong> : une apostrophe, et un d muet comme dans <em>bord</em>.'],
  ['ensuite', 'Lis, ~ réponds.', '<strong>ensuite</strong> : <em>en</em> + <em>suite</em>.'],
  ['lorsque', '~ il fait beau, je vais au parc.', '<strong>lorsque</strong> = <em>lors</em> + <em>que</em>, en un seul mot (<em>lorsqu\'il</em> devant une voyelle).'],
  ['puisque', 'Reste ici, ~ tu es malade.', '<strong>puisque</strong> = <em>puis</em> + <em>que</em>, en un seul mot.'],
  ['tandis que', 'Il lit ~ je dessine.', '<strong>tandis que</strong> : deux mots, et un s muet à <em>tandis</em>.', 1],
  ['quelquefois', 'Je vais ~ au cinéma.', '<strong>quelquefois</strong> = <em>quelque</em> + <em>fois</em>, en un seul mot.', 1],
  ['parfois', '~, il neige en avril.', '<strong>parfois</strong> = <em>par</em> + <em>fois</em>.'],
  ['autrefois', '~, les enfants écrivaient à la plume.', '<strong>autrefois</strong> = <em>autre</em> + <em>fois</em>.'],
  ['aussitôt', 'Il est parti ~.', '<strong>aussitôt</strong> = <em>aussi</em> + <em>tôt</em>, avec l\'accent de <em>tôt</em>.', 1],
  ['plutôt', 'Je préfère ~ les pommes.', '<strong>plutôt</strong> = <em>plus</em> + <em>tôt</em> (le s est tombé) : accent circonflexe, comme <em>tôt</em>.', 1],
  ['désormais', '~, tu rangeras ta chambre.', '<strong>désormais</strong> : <em>dès</em> + <em>or</em> + <em>mais</em> (à partir de maintenant).', 1],
  ['malgré', 'Il sort ~ la pluie.', '<strong>malgré</strong> = <em>mal</em> + <em>gré</em> (contre son gré).'],
  ['parmi', 'Il est ~ les meilleurs.', '<strong>parmi</strong> : pas de s à la fin.'],
  ['environ', 'Il y a ~ cent élèves.', '<strong>environ</strong> : <em>en</em> + <em>viron</em> (autour : <em>les environs</em>).'],
  ['partout', 'Il y a des feuilles ~.', '<strong>partout</strong> = <em>par</em> + <em>tout</em>.'],
  ['volontiers', 'Je viendrai ~.', '<strong>volontiers</strong> : un s final, toujours.', 1],
  ['néanmoins', 'C\'est difficile ; ~, j\'y arriverai.', '<strong>néanmoins</strong> : <em>né</em> + <em>an</em> + <em>moins</em>. Une des rares exceptions : n devant m !', 1],
  ['davantage', 'Il faut travailler ~.', '<strong>davantage</strong> = <em>d\'avantage</em> soudé, en un seul mot.', 1],
  ['quelquefois', 'J\'oublie ~ mon cahier.', '<strong>quelquefois</strong> : en un seul mot.', 1],
  /* les consonnes doubles */
  ['appeler', 'Il faut ~ le médecin.', '<strong>appeler</strong> : deux p (préfixe latin <em>ad-</em>), un seul l à l\'infinitif.'],
  ['apprendre', 'J\'aime ~ ma leçon.', '<strong>apprendre</strong> : deux p, comme <em>apporter</em>.'],
  ['attention', 'Fais ~ en traversant !', '<strong>attention</strong> : deux t au début (<em>ad + tendre</em>), <strong>tion</strong> à la fin.'],
  ['arrêter', 'Il faut ~ de bavarder.', '<strong>arrêter</strong> : deux r, et un accent circonflexe.', 1],
  ['accrocher', 'Je vais ~ mon manteau.', '<strong>accrocher</strong> : deux c (<em>a + croc</em>).'],
  ['accident', 'Il y a eu un ~ sur la route.', '<strong>accident</strong> : deux c.'],
  ['occasion', 'J\'ai acheté un vélo d\'~.', '<strong>occasion</strong> : deux c, un seul s.', 1],
  ['difficile', 'Ce problème est ~.', '<strong>difficile</strong> : deux f, un seul l.'],
  ['effort', 'Il fait un ~.', '<strong>effort</strong> : deux f, pas d\'accent.'],
  ['terrible', 'Un orage ~ a éclaté.', '<strong>terrible</strong> : deux r (comme <em>terreur</em>).'],
  ['personne', 'Une ~ attend devant la porte.', '<strong>personne</strong> : deux n.'],
  ['honneur', 'C\'est un ~ de vous recevoir.', '<strong>honneur</strong> : deux n, mais <em>honorer</em> n\'en a qu\'un.', 1],
  ['couronne', 'La reine porte une ~.', '<strong>couronne</strong> : deux n.'],
  ['nourrir', 'Il faut ~ les poules.', '<strong>nourrir</strong> : deux r. Mais <em>courir</em> n\'en a qu\'un !', 1],
  ['courir', 'J\'aime ~ dans le parc.', '<strong>courir</strong> : un seul r au milieu… mais deux au futur : <em>je courrai</em>.', 1],
  ['commencer', 'Le film va ~.', '<strong>commencer</strong> : deux m.'],
  ['comment', '~ t\'appelles-tu ?', '<strong>comment</strong> : deux m, un t muet.'],
  ['immense', 'La mer est ~.', '<strong>immense</strong> : <em>im</em> + <em>mense</em> (latin <em>mensus</em>, mesuré) : ce qu\'on ne peut pas mesurer.', 1],
  /* les mots qui gardent l'histoire */
  ['sculpteur', 'Le ~ taille la pierre.', '<strong>sculpteur</strong> : un p muet, du latin <em>sculpere</em>.', 1],
  ['compter', 'J\'apprends à ~ jusqu\'à mille.', '<strong>compter</strong> : un p muet (latin <em>computare</em>, comme <em>comptable</em>).'],
  ['respect', 'Le ~ des autres est important.', '<strong>respect</strong> : <em>ct</em> muets à la fin, qu\'on entend dans <em>respecter</em>.', 1],
  ['fusil', 'Le chasseur porte un ~.', '<strong>fusil</strong> : un l muet à la fin.', 1],
  ['outil', 'Le marteau est un ~.', '<strong>outil</strong> : un l muet (on l\'entend dans <em>outillage</em>).', 1],
  ['géographie', 'J\'aime la ~.', '<strong>géographie</strong> : <em>gê</em> (terre) + <em>graphein</em> (écrire) : ph grec.'],
  ['téléphone', 'Le ~ sonne.', '<strong>téléphone</strong> : <em>tele</em> (loin) + <em>phônê</em> (voix).'],
  ['théâtre', 'Nous allons au ~.', '<strong>théâtre</strong> : <strong>th</strong> grec, et un accent circonflexe.', 1],
  ['rythme', 'Danse en suivant le ~.', '<strong>rythme</strong> : un y et deux h (grec <em>rhuthmos</em>) !', 1],
  ['orchestre', 'L\'~ joue une symphonie.', '<strong>orchestre</strong> : <strong>ch</strong> se dit [k], comme dans les mots grecs.', 1],
  ['chorale', 'Je chante dans une ~.', '<strong>chorale</strong> : <strong>ch</strong> se dit [k] (grec <em>khoros</em>, comme <em>chœur</em>).', 1],
  ['hippopotame', 'L\'~ se baigne dans le fleuve.', '<strong>hippopotame</strong> : deux p, puis un seul (<em>hippos</em> + <em>potamos</em>).', 1],
  ['bibliothèque', 'J\'emprunte un livre à la ~.', '<strong>bibliothèque</strong> : <em>biblion</em> (livre) + <em>thêkê</em> (coffre) : th grec.', 1],
  ['ennemi', 'Le chat est l\'~ de la souris.', '<strong>ennemi</strong> : deux n (latin <em>in + amicus</em>, « pas ami »), et le e se dit [è].', 1],
  ['femme', 'Cette ~ est médecin.', '<strong>femme</strong> : deux m, et le e se prononce [a].'],
  ['solennel', 'C\'est un moment ~.', '<strong>solennel</strong> : deux n, deux l, et le e se dit [a] : un piège célèbre !', 1],
  ['monsieur', 'Bonjour, ~ le maire.', '<strong>monsieur</strong> : on dit « messieu » mais on écrit <em>mon-sieur</em>.'],
  ['oignon', 'Je pleure en épluchant un ~.', '<strong>oignon</strong> : on dit [o], mais on écrit <strong>oi</strong>. Depuis 1990, on peut aussi écrire <em>ognon</em>.', 1, ['ognon']],
  ['second', 'Il est arrivé ~.', '<strong>second</strong> : on dit [g] mais on écrit c (latin <em>secundus</em>).', 1],
  ['août', 'Nous partons en vacances en ~.', '<strong>août</strong> : on dit [ou] ou [out], mais on écrit <strong>aoû</strong> (latin <em>augustus</em>). Depuis 1990, on peut écrire <em>aout</em>.', 1, ['aout']],
  ['aujourd\'hui', 'Quelle date sommes-nous ~ ?', '<strong>aujourd\'hui</strong> : apostrophe et h.'],
  ['dixième', 'Il est arrivé ~.', '<strong>dixième</strong> : le x de <em>dix</em> se prononce [z].', 1],
];
const B_MOTSCM = fabriqueMots(MOTS_CM.filter((x, k, L) => L.findIndex((y) => y[0] === x[0]) === k));
GEN.motscm = genBanque(B_MOTSCM, 'Les mots à retenir (CM)');
/* ============================================================
   CM1 – CM2 · ORTHOGRAPHE GRAMMATICALE
   ============================================================ */

/* --- Les homophones grammaticaux du CM --- */
const B_HOMO2 = [
  PH('Veux-tu du thé … du café ?', 'ou', ['où'], '<strong>ou</strong> = <em>ou bien</em> (un choix).'),
  PH('… habites-tu ?', 'Où', ['Ou'], '<strong>où</strong>, avec un accent, indique le lieu (ou le moment) : on ne peut pas dire « ou bien ».'),
  PH('La maison … je suis né est en Bretagne.', 'où', ['ou'], '<strong>où</strong> : le lieu.'),
  PH('Pose ton sac …, sur la chaise.', 'là', ['la', 'l\'a'], '<strong>là</strong>, avec un accent : le lieu (on peut dire « ici »).'),
  PH('Mon frère prend … route du retour.', 'la', ['là', 'l\'a'], '<strong>la</strong>, devant un nom : on peut dire « une route ».'),
  PH('Sa trottinette ? Il … oubliée au parc.', 'l\'a', ['la', 'là'], '<strong>l\'a</strong> : on peut dire « il <em>l\'avait</em> oubliée ».', 1),
  PH('J\'ai … de temps.', 'peu', ['peut', 'peux'], '<strong>peu</strong> : le contraire de <em>beaucoup</em>.'),
  PH('Il … venir demain.', 'peut', ['peu', 'peux'], '<strong>peut</strong> : verbe pouvoir (il pouvait).'),
  PH('Tu … m\'aider ?', 'peux', ['peut', 'peu'], 'Avec <em>tu</em>, verbe pouvoir : <strong>peux</strong>, avec un x.'),
  PH('Les enfants ont rangé … chambre.', 'leur', ['leurs'], 'Chacun a une seule chambre : <strong>leur</strong> chambre (au singulier).', 1),
  PH('Les oiseaux nourrissent … petits.', 'leurs', ['leur'], 'Plusieurs petits : <strong>leurs</strong>, avec un s (déterminant pluriel).'),
  PH('J\'ai parlé à mes parents : je … ai tout raconté.', 'leur', ['leurs'], 'Devant un verbe, <strong>leur</strong> est un pronom (= à eux) : il ne prend <strong>jamais</strong> de s.', 1),
  PH('Je n\'aime … le froid … la pluie.', 'ni', ['n\'y'], '<strong>ni</strong> : « ni ceci, ni cela ».', 1),
  PH('Ce jardin ? Je … vais jamais.', 'n\'y', ['ni'], '<strong>n\'y</strong> = <em>ne</em> + <em>y</em> (là-bas) : je n\'y vais pas.', 1),
  PH('Ta sœur ? Je crois … est partie.', 'qu\'elle', ['quelle', 'quel'], '<strong>qu\'elle</strong> : on peut dire « qu\'<em>il</em> est parti ».', 1),
  PH('… belle journée !', 'Quelle', ['Qu\'elle', 'Quel'], '<strong>quelle</strong>, devant un nom féminin (une journée).'),
  PH('Il est parti … dire au revoir.', 'sans', ['s\'en'], '<strong>sans</strong>, le contraire d\'<em>avec</em>.'),
  PH('Le chat a vu la souris, il … approche.', 's\'en', ['sans'], '<strong>s\'en</strong> = <em>se</em> + <em>en</em> (il s\'approche d\'elle) : on peut dire « je <em>m\'en</em> approche ».', 1),
  PH('J\'ai rangé … affaires.', 'mes', ['mais', 'met'], '<strong>mes</strong> : les miennes.'),
  PH('Il fait beau, … il fait froid.', 'mais', ['mes', 'met'], '<strong>mais</strong> : une opposition.'),
  PH('Il … la table.', 'met', ['mes', 'mais'], '<strong>met</strong> : verbe mettre (il mettait).'),
  PH('On … mangé des crêpes.', 'a', ['à', 'as'], '<strong>On a</strong> : verbe avoir (on avait). Avec <em>on</em>, le verbe est au singulier.'),
  PH('Ils … partis tôt.', 'sont', ['son'], '<strong>sont</strong> : ils <em>étaient</em> partis.'),
  PH('Mes amis … gagné.', 'ont', ['on'], '<strong>ont</strong> : mes amis <em>avaient</em> gagné.'),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  PH("Je ne sais pas … est mon livre.", "où", ["ou"], "Le lieu : <strong>où</strong>, avec un accent. On ne peut pas dire « ou bien ».", 0),
  PH("Tu préfères la mer … la montagne ?", "ou", ["où"], "On peut dire <em>ou bien</em> : <strong>ou</strong>, sans accent.", 0),
  PH("Nous avons … de pain.", "peu", ["peut", "peux"], "Le contraire de <em>beaucoup</em> : <strong>peu</strong>.", 0),
  PH("Le chat ? Le chien … poursuivi.", "l'a", ["la", "là"], "On peut dire « l'<em>avait</em> poursuivi » : <strong>l'a</strong>.", 1),
  PH("Ils ont oublié … cartables.", "leurs", ["leur"], "Plusieurs cartables (on peut dire <em>ses</em> cartables) : <strong>leurs</strong>.", 1),
  PH("Il … a pas de vent aujourd'hui.", "n'y", ["ni"], "« Il <strong>n'y</strong> a pas » : la négation <em>ne</em> + <em>y</em>.", 1),
];
GEN.homo2 = genBanque(B_HOMO2, 'Les homophones grammaticaux');

/* --- Règle 1 : é/er/ez/imparfait --- */
const B_R1CM = [
  PH('Hier, je … un film quand le téléphone a sonné.', 'regardais', ['regardé', 'regarder'], 'Une action qui dure dans le passé, à l\'imparfait : on entend [è], <strong>-ais</strong>.'),
  PH('Nous avons … les vitres.', 'lavé', ['laver', 'lavez'], '« Nous avons <em>vendu</em> » : <strong>é</strong>.'),
  PH('Vous … trop vite.', 'parlez', ['parler', 'parlé'], 'Avec <em>vous</em> : <strong>-ez</strong>.'),
  PH('Je vous entends …', 'chanter', ['chanté', 'chantez'], '« Je vous entends <em>vendre</em> » : <strong>er</strong>.'),
  PH('… la porte, s\'il vous plaît !', 'Fermez', ['Fermer', 'Fermé'], 'Un ordre donné à <em>vous</em> : <strong>-ez</strong> (impératif).'),
  PH('Elle était … dans un roman.', 'plongée', ['plonger', 'plongeait'], '« Elle était <em>vendue</em> » : participe passé, accordé avec <em>elle</em> : <strong>plongée</strong>.', 1),
  PH('Autrefois, les enfants … à l\'école à pied.', 'allaient', ['allé', 'aller'], 'Une habitude dans le passé, à l\'imparfait : <strong>-aient</strong>.', 1),
  PH('Il faut … avant de traverser.', 'regarder', ['regardé', 'regardez'], '« Il faut <em>vendre</em> » : <strong>er</strong>.'),
  PH('Le chien … quand le facteur est arrivé.', 'aboyait', ['aboyé', 'aboyer'], 'À l\'imparfait (il aboyait, « il vendait ») : <strong>-ait</strong>.', 1),
  PH('Les feuilles … tombent en automne.', 'séchées', ['sécher', 'séchez'], '« Les feuilles <em>vendues</em> » : participe passé employé comme adjectif, accordé : <strong>séchées</strong>.', 1),
  PH('J\'ai envie de …', 'danser', ['dansé', 'dansais'], '« J\'ai envie de <em>vendre</em> » : <strong>er</strong>.'),
  PH('Tu as … ton goûter ?', 'mangé', ['manger', 'mangeais'], '« Tu as <em>vendu</em> » : <strong>é</strong>.'),
  PH('Pendant que tu …, je rangeais.', 'jouais', ['joué', 'jouer'], 'À l\'imparfait, avec <em>tu</em> : <strong>-ais</strong>.', 1),
  PH('Nous allons … ensemble.', 'travailler', ['travaillé', 'travaillez'], '« Nous allons <em>vendre</em> » : <strong>er</strong>.'),
  PH('Ce gâteau a été … par mamie.', 'préparé', ['préparer', 'préparait'], '« A été <em>vendu</em> » : <strong>é</strong>.', 1),
  PH('Sans …, il a pris mon stylo.', 'demander', ['demandé', 'demandait'], 'Après <em>sans</em> : l\'infinitif (« sans <em>vendre</em> »).', 1),
  PH('Je l\'ai entendu …', 'crier', ['crié', 'criait'], '« Je l\'ai entendu <em>vendre</em> » : <strong>er</strong>.', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  PH("Le chat s'est … sous le lit.", "caché", ["cacher", "cachait"], "« Il s'est <em>vendu</em> » : <strong>é</strong>.", 0),
  PH("Elle aime … le soir.", "marcher", ["marché", "marchait"], "« Elle aime <em>vendre</em> » : <strong>er</strong>.", 0),
  PH("Les enfants ont … la maîtresse.", "écouté", ["écouter", "écoutaient"], "« Ils ont <em>vendu</em> » : <strong>é</strong>.", 0),
  PH("Quand j'étais petit, je … souvent.", "tombais", ["tombé", "tomber"], "Une habitude dans le passé, à l'imparfait : on entend [è], <strong>-ais</strong>.", 0),
  PH("Elle a … le bus.", "raté", ["rater", "ratait"], "« Elle a <em>vendu</em> » : <strong>é</strong>.", 0),
  PH("Va … ton frère !", "chercher", ["cherché", "cherchez"], "« Va <em>vendre</em> » : <strong>er</strong>.", 0),
  PH("Arrête de … !", "bavarder", ["bavardé", "bavardez"], "« Arrête de <em>vendre</em> » : <strong>er</strong>.", 0),
  PH("Il est parti sans …", "déjeuner", ["déjeuné", "déjeunait"], "Après <em>sans</em> : l'infinitif, <strong>er</strong>.", 1),
  PH("Vous … la vaisselle ?", "essuyez", ["essuyer", "essuyé"], "Avec <em>vous</em> : <strong>-ez</strong>.", 1),
  PH("Les élèves … quand la cloche a sonné.", "travaillaient", ["travaillé", "travailler"], "Une action qui dure dans le passé, à l'imparfait : <strong>-aient</strong>.", 1),
  PH("Avez-vous … vos devoirs ?", "terminé", ["terminer", "terminez"], "« Avez-vous <em>vendu</em> » : <strong>é</strong>.", 1),
  PH("Vous allez … le train !", "rater", ["raté", "ratez"], "« Vous allez <em>vendre</em> » : <strong>er</strong>. Le verbe conjugué avec <em>vous</em>, c'est <em>allez</em>.", 1),
  PH("Les maisons … au bord de la mer sont belles.", "situées", ["situer", "situaient"], "« Les maisons <em>vendues</em> » : <strong>é</strong>, accordé avec <em>maisons</em>.", 1),
  PH("Pendant les vacances, nous … à la pêche.", "allions", ["allé", "aller"], "Une habitude dans le passé, à l'imparfait : <strong>nous allions</strong>.", 1),
];
GEN.r1cm = genBanque(B_R1CM, 'Règle 1 : é/er/ez/imparfait');

/* --- Règle 2 : l'accord sujet/verbe --- */
const B_R2CM = [
  PH('Ce sont mes parents qui … le repas.', 'préparent', ['prépare', 'prépares'], 'Le sujet de <em>préparer</em> est <em>qui</em>, mis pour <em>mes parents</em> : <strong>préparent</strong>.', 1),
  PH('C\'est moi qui … la vaisselle.', 'fais', ['fait', 'font'], '<em>qui</em> est mis pour <em>moi</em> : je fais → <strong>c\'est moi qui fais</strong>.', 1),
  PH('Mes cousins, je les … souvent.', 'vois', ['voient', 'voit'], 'Le sujet est <em>je</em> (pas <em>les</em>, qui est un pronom complément) : <strong>je les vois</strong>.', 1),
  PH('Les bonbons, il les … tous.', 'mange', ['mangent', 'manges'], 'Le sujet est <em>il</em> : <strong>il les mange</strong>. Le pronom <em>les</em> fait écran : attention !', 1),
  PH('Au loin … les cloches du village.', 'sonnent', ['sonne', 'sonnes'], 'Qui sonne ? <em>les cloches</em> : sujet placé après le verbe.', 1),
  PH('Le chien des voisins … toute la nuit.', 'aboie', ['aboient', 'aboies'], 'Qui aboie ? <em>le chien</em> (pas les voisins) : <strong>aboie</strong>.'),
  PH('Les chiens de mon voisin … toute la nuit.', 'aboient', ['aboie', 'aboit'], 'Qui aboie ? <em>les chiens</em> : <strong>aboient</strong>.'),
  PH('Tout le monde … content.', 'est', ['sont', 'es'], '<em>Tout le monde</em> est un sujet au singulier : <strong>est</strong>.', 1),
  PH('La foule des supporteurs … de joie.', 'crie', ['crient', 'cries'], 'Le noyau du sujet est <em>la foule</em>, au singulier : <strong>crie</strong>.', 1),
  PH('Toi et ta sœur, vous … très gentils.', 'êtes', ['sont', 'est'], '<em>Toi et ta sœur</em> = vous : <strong>vous êtes</strong>.', 1),
  PH('Demain, nous …', 'partirons', ['partiront', 'partirez'], 'Avec <em>nous</em>, au futur : <strong>-ons</strong>.'),
  PH('Hier, les élèves … un exposé.', 'présentèrent', ['présenta', 'présentât'], 'Avec un sujet pluriel, au passé simple : <strong>-èrent</strong>.', 1),
  PH('Mon frère et moi … au foot.', 'jouons', ['jouent', 'joue'], '<em>Mon frère et moi</em> = nous : <strong>jouons</strong>.'),
  PH('Vous … vos devoirs.', 'faites', ['faisez', 'fait'], 'Verbe faire avec <em>vous</em> : <strong>vous faites</strong> (pas « faisez » !).', 1),
  PH('Je … ce que tu penses.', 'sais', ['sait', 'sai'], 'Verbe savoir avec <em>je</em> : <strong>je sais</strong>.'),
  PH('Il … beau aujourd\'hui.', 'fait', ['fais', 'font'], '<strong>il fait</strong>.'),
  PH('Les fleurs que tu m\'as offertes … bon.', 'sentent', ['sent', 'sens'], 'Qui sent bon ? <em>les fleurs</em> : <strong>sentent</strong>.', 1),
  PH('Ni Paul ni Lina ne … venir.', 'peuvent', ['peut', 'peux'], 'Deux sujets : <strong>peuvent</strong>.', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  PH("Les feuilles de l'arbre … en automne.", "tombent", ["tombe", "tombes"], "Qui est-ce qui tombe ? <em>les feuilles</em> (et pas <em>l'arbre</em>) : <strong>-ent</strong>.", 0),
  PH("Nous … nos vélos.", "réparons", ["réparent", "répare"], "Avec <em>nous</em> : <strong>-ons</strong>.", 0),
  PH("Tu … toujours en retard.", "arrives", ["arrive", "arrivent"], "Avec <em>tu</em> : <strong>-s</strong>.", 0),
  PH("Les élèves de la classe … à la cantine.", "déjeunent", ["déjeune", "déjeunes"], "Qui est-ce qui déjeune ? <em>les élèves</em> : <strong>-ent</strong>.", 0),
  PH("Mon père et ma mère … au cinéma.", "vont", ["va", "vas"], "Deux sujets, c'est <em>ils</em> : <strong>ils vont</strong>.", 0),
  PH("Le bruit des vagues … le bébé.", "berce", ["bercent", "berces"], "Qui est-ce qui berce ? <em>le bruit</em> (et pas <em>les vagues</em>) : <strong>il berce</strong>.", 1),
  PH("Ses livres, Lina les … tous les soirs.", "lit", ["lisent", "lis"], "<em>les</em> fait écran : le sujet est <em>Lina</em> : <strong>elle lit</strong>.", 1),
  PH("Mes amis, je leur … une lettre.", "écris", ["écrivent", "écrit"], "<em>leur</em> fait écran : le sujet est <em>je</em> : <strong>j'écris</strong>.", 1),
  PH("Dans la mare … des grenouilles.", "coassent", ["coasse", "coasses"], "Le sujet est après le verbe : qui coasse ? <em>des grenouilles</em> : <strong>-ent</strong>.", 1),
  PH("C'est toi qui … raison.", "as", ["a", "ont"], "<em>qui</em> reprend <em>toi</em> : toi, tu <strong>as</strong> raison.", 1),
  PH("Chacun … ses affaires.", "range", ["rangent", "ranges"], "<em>chacun</em>, c'est <em>il</em> : <strong>il range</strong>.", 1),
  PH("Le troupeau de moutons … dans la montagne.", "monte", ["montent", "montes"], "Qui est-ce qui monte ? <em>le troupeau</em> (il) : <strong>il monte</strong>.", 1),
];
GEN.r2cm = genBanque(B_R2CM, 'Règle 2 : accord sujet/verbe');

/* --- Règle 3 : l'accord adjectif/nom --- */
const B_R3CM = [
  PH('Les rues, toutes … , étaient désertes.', 'mouillées', ['mouillé', 'mouillés'], 'Qu\'est-ce qui est mouillé ? <em>les rues</em> : féminin pluriel, <strong>mouillées</strong>, même loin du nom.'),
  PH('Cette histoire est vraiment …', 'amusante', ['amusant', 'amusantes'], 'Avec le verbe être, l\'adjectif (attribut) s\'accorde avec le sujet : <em>cette histoire</em>, <strong>amusante</strong>.'),
  PH('Mes deux sœurs sont …', 'grandes', ['grande', 'grands'], 'Attribut du sujet <em>mes sœurs</em> : <strong>grandes</strong>.'),
  PH('Il a les yeux et les cheveux …', 'noirs', ['noir', 'noires'], 'Un nom masculin (yeux) et un nom masculin (cheveux) : masculin pluriel, <strong>noirs</strong>.', 1),
  PH('Une jupe et un pull …', 'blancs', ['blanches', 'blanc'], 'Un nom féminin et un nom masculin : on accorde au <strong>masculin pluriel</strong>, <strong>blancs</strong>.', 1),
  PH('les … saisons', 'quatre', ['quatres', 'quatrent'], 'Les adjectifs numéraux sont invariables : <strong>quatre</strong>, jamais de s.'),
  PH('des robes vert …', 'clair', ['claires', 'clairs'], 'Les adjectifs de couleur composés sont invariables : <strong>vert clair</strong>.', 1),
  PH('des chaussures …', 'marron', ['marrons', 'marronnes'], 'Les couleurs qui viennent d\'un nom (un marron, une orange) restent invariables : <strong>des chaussures marron</strong>. Exceptions : rose, mauve, fauve.', 1),
  PH('des jupes …', 'roses', ['rose', 'rosent'], '<em>rose</em> fait exception : il s\'accorde, <strong>roses</strong>.', 1),
  PH('La neige est tombée, … et légère.', 'fraîche', ['frais', 'fraîches'], '<em>frais</em> devient <strong>fraîche</strong> au féminin.', 1),
  PH('des journaux …', 'locaux', ['locals', 'local'], '<em>local</em> fait <strong>locaux</strong> au masculin pluriel (comme <em>journal → journaux</em>).', 1),
  PH('des vœux … pour la nouvelle année', 'sincères', ['sincère', 'sincèrent'], '<em>des vœux</em> : pluriel, <strong>sincères</strong>.'),
  PH('Les lionnes … dorment au soleil.', 'repues', ['repus', 'repue'], '<em>Les lionnes</em> : féminin pluriel, <strong>repues</strong>.', 1),
  PH('Les … bateaux du port', 'vieux', ['vieils', 'vieus'], '<strong>vieux</strong> (mais : un <em>vieil</em> arbre, devant une voyelle).', 1),
  PH('une … nouvelle', 'mauvaise', ['mauvais', 'mauvaises'], '<em>une nouvelle</em> : féminin singulier, <strong>mauvaise</strong>.'),
  PH('des pommes …', 'mûres', ['mûrs', 'mûre'], '<em>des pommes</em> : féminin pluriel, <strong>mûres</strong>.'),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  PH("des fleurs …", "fanées", ["fané", "fanés"], "<em>des fleurs</em> : féminin pluriel, <strong>-ées</strong>.", 0),
  PH("des pantalons …", "bleus", ["bleu", "bleue"], "<em>des pantalons</em> : masculin pluriel, <strong>s</strong>.", 0),
  PH("des chevaux …", "sauvages", ["sauvage", "sauvagent"], "Pluriel : <strong>s</strong>.", 0),
  PH("les … vacances", "grandes", ["grande", "grands"], "<em>les vacances</em> : féminin pluriel.", 0),
  PH("Ma grand-mère est …", "heureuse", ["heureux", "heureuses"], "Après <em>est</em>, l'adjectif s'accorde avec le sujet : féminin, <strong>heureuse</strong>.", 0),
  PH("des hiboux …", "gris", ["grises", "griss"], "<em>gris</em> finit déjà par un s : il ne change pas au masculin pluriel.", 0),
  PH("les … rois", "premiers", ["premier", "premières"], "<em>les rois</em> : masculin pluriel.", 0),
  PH("une voix …", "douce", ["doux", "douse"], "Le féminin de <em>doux</em>, c'est <strong>douce</strong>.", 1),
  PH("Ces gâteaux sont …", "délicieux", ["délicieuxs", "délicieus"], "Les adjectifs en <em>-eux</em> ne changent pas au masculin pluriel.", 1),
  PH("des chemises …", "orange", ["oranges", "orangent"], "<em>orange</em> est le nom d'un fruit utilisé comme couleur : il reste <strong>invariable</strong>, comme <em>marron</em>.", 1),
  PH("une lettre et un colis …", "lourds", ["lourdes", "lourd"], "Un nom féminin et un nom masculin : l'adjectif se met au <strong>masculin pluriel</strong>.", 1),
  PH("des récits …", "originaux", ["originals", "originauxs"], "Les adjectifs en <em>-al</em> font <strong>-aux</strong> au masculin pluriel.", 1),
  PH("des lunettes …", "neuves", ["neufs", "neuve"], "Le féminin de <em>neuf</em>, c'est <em>neuve</em> ; au pluriel, <strong>neuves</strong>.", 1),
  PH("Elle porte une robe et un chapeau …", "noirs", ["noires", "noir"], "Un nom féminin et un nom masculin : <strong>masculin pluriel</strong>.", 1),
];
GEN.r3cm = genBanque(B_R3CM, 'Règle 3 : accord adjectif/nom');

/* --- Règle 4 : se/ce --- */
const B_R4CM = [
  PH('Il … lave les mains.', 'se', ['ce'], 'Devant un verbe pronominal (se laver) : <strong>se</strong>, on peut dire « je <em>me</em> lave ».'),
  PH('… chien est gentil.', 'Ce', ['Se'], 'Devant un nom : <strong>ce</strong> (déterminant démonstratif).'),
  PH('… qui me plaît, c\'est la mer.', 'Ce', ['Se'], 'Devant <em>qui</em>, <em>que</em>, <em>dont</em> : <strong>ce</strong> (ce qui, ce que…).'),
  PH('Les enfants … disputent.', 'se', ['ce'], '<em>se disputer</em> : <strong>se</strong> (ils se disputent, nous nous disputons).'),
  PH('Dis-moi … que tu veux.', 'ce', ['se'], '<strong>ce que</strong> : ce devant que.'),
  PH('… matin, il pleut.', 'Ce', ['Se'], 'Devant le nom <em>matin</em> : <strong>ce</strong>.'),
  PH('Elle … souvient de ses vacances.', 'se', ['ce'], '<em>se souvenir</em> : <strong>se</strong> (je <em>me</em> souviens).'),
  PH('… sera difficile.', 'Ce', ['Se'], 'Devant le verbe être : <strong>ce</strong> (c\'est, ce sera, ce fut).', 1),
  PH('Voici … dont je t\'ai parlé.', 'ce', ['se'], '<strong>ce dont</strong>.', 1),
  PH('Le soleil … couche derrière la colline.', 'se', ['ce'], '<em>se coucher</em> : <strong>se</strong>.'),
  PH('Ils … sont trompés de chemin.', 'se', ['ce'], '<em>se tromper</em> : <strong>se</strong> (nous nous sommes trompés).', 1),
  PH('… à quoi je pense, c\'est aux vacances.', 'Ce', ['Se'], '<strong>ce à quoi</strong>.', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  PH("Le chat … cache sous le lit.", "se", ["ce"], "Un verbe pronominal : il <strong>se</strong> cache (je <em>me</em> cache).", 0),
  PH("… livre est passionnant.", "Ce", ["Se"], "Devant le nom <em>livre</em> : <strong>ce</strong>.", 0),
  PH("Les oiseaux … posent sur le fil.", "se", ["ce"], "Ils <strong>se</strong> posent (je <em>me</em> pose).", 0),
  PH("… soir, nous irons au cinéma.", "Ce", ["Se"], "Devant le nom <em>soir</em> : <strong>ce</strong>.", 0),
  PH("Il … promène dans la forêt.", "se", ["ce"], "Il <strong>se</strong> promène (je <em>me</em> promène).", 0),
  PH("Elle … brosse les dents.", "se", ["ce"], "Elle <strong>se</strong> brosse (je <em>me</em> brosse).", 0),
  PH("… garçon court vite.", "Ce", ["Se"], "Devant le nom <em>garçon</em> : <strong>ce</strong>.", 0),
  PH("… pays est très beau.", "Ce", ["Se"], "Devant le nom <em>pays</em> : <strong>ce</strong>.", 0),
  PH("Mon frère … lève tôt.", "se", ["ce"], "Il <strong>se</strong> lève (je <em>me</em> lève).", 0),
  PH("Je ne sais pas … qu'il veut.", "ce", ["se"], "Devant <em>que</em> : <strong>ce que</strong>.", 1),
  PH("… n'est pas grave.", "Ce", ["Se"], "Devant le verbe <em>être</em> : <strong>ce</strong> n'est pas.", 0),
  PH("… dont tu parles est vrai.", "Ce", ["Se"], "Devant <em>dont</em> : <strong>ce dont</strong>.", 1),
  PH("Tout … qui brille n'est pas or.", "ce", ["se"], "Devant <em>qui</em> : <strong>ce qui</strong>.", 1),
  PH("Les enfants … sont bien amusés.", "se", ["ce"], "Ils <strong>se</strong> sont amusés (je <em>me</em> suis amusé).", 1),
  PH("Il faut … dépêcher.", "se", ["ce"], "<em>se dépêcher</em> : il faut que je <em>me</em> dépêche.", 1),
  PH("Range … que tu as sorti.", "ce", ["se"], "Devant <em>que</em> : <strong>ce que</strong>.", 1),
  PH("… fut une belle journée.", "Ce", ["Se"], "Devant le verbe <em>être</em> (fut) : <strong>ce</strong>.", 1),
  PH("Elle … demande quelle heure il est.", "se", ["ce"], "Elle <strong>se</strong> demande (je <em>me</em> demande).", 1),
];
GEN.r4cm = genBanque(B_R4CM, 'Règle 4 : se/ce');

/* --- Règle 5 : ses/ces, c'est/s'est --- */
const B_R5CM = [
  PH('Il a rangé … livres.', 'ses', ['ces', 'c\'est'], 'Les livres à lui : <strong>ses</strong>.'),
  PH('Regarde … montagnes !', 'ces', ['ses', 's\'est'], 'Je montre : <strong>ces</strong>.'),
  PH('… mon meilleur ami.', 'C\'est', ['S\'est', 'Ces'], '<strong>c\'est</strong> = <em>cela est</em> (on peut dire « c\'était »).'),
  PH('Elle … levée tôt.', 's\'est', ['c\'est', 'ses'], '<strong>s\'est</strong> : verbe pronominal se lever (je <em>me</em> suis levée).'),
  PH('… à toi de jouer.', 'C\'est', ['S\'est', 'Ses'], '<strong>c\'est</strong> : « cela est à toi ».'),
  PH('Le chat … caché sous le lit.', 's\'est', ['c\'est', 'ces'], '<strong>s\'est</strong> caché : se cacher (je <em>me</em> suis caché).'),
  PH('Mamie a appelé … petits-enfants.', 'ses', ['ces', 's\'est'], 'Les petits-enfants de mamie : <strong>ses</strong>.'),
  PH('Tous … arbres ont été plantés hier.', 'ces', ['ses', 'c\'est'], '<strong>ces</strong> arbres-là.', 1),
  PH('Il … blessé en tombant.', 's\'est', ['c\'est', 'ses'], '<strong>s\'est</strong> blessé : se blesser.'),
  PH('… vraiment trop bon !', 'C\'est', ['S\'est', 'Ses'], '<strong>c\'est</strong> = cela est.'),
  PH('Paul et … parents sont partis.', 'ses', ['ces', 'c\'est'], 'Les parents de Paul : <strong>ses</strong>.'),
  PH('… dans … moments-là qu\'on voit ses vrais amis.', 'C\'est', ['S\'est', 'Ses'], 'Le premier mot manquant : <strong>c\'est</strong> (le second : <em>ces</em> moments-là).', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  PH("Le chien remue … oreilles.", "ses", ["ces"], "Les oreilles du chien : <strong>ses</strong> (les siennes).", 0),
  PH("… chaussures-là sont trop petites.", "Ces", ["Ses"], "Je montre : <strong>ces</strong> chaussures-là.", 0),
  PH("… la fête !", "C'est", ["S'est", "Ces"], "On peut dire <em>cela est</em> la fête : <strong>c'est</strong>.", 0),
  PH("Le bébé … endormi.", "s'est", ["c'est", "ces"], "Un verbe pronominal : il <strong>s'est</strong> endormi (je <em>me</em> suis endormi).", 0),
  PH("… l'heure de partir.", "C'est", ["S'est", "Ses"], "<em>Cela est</em> l'heure : <strong>c'est</strong>.", 0),
  PH("Lina a invité tous … amis.", "ses", ["ces"], "Les amis de Lina : <strong>ses</strong>.", 0),
  PH("Tu as vu … nuages noirs ?", "ces", ["ses"], "Je montre les nuages : <strong>ces</strong>.", 0),
  PH("Le soleil … couché.", "s'est", ["c'est"], "Il <strong>s'est</strong> couché (je <em>me</em> suis couché).", 0),
  PH("Le peintre range … pinceaux.", "ses", ["ces"], "Les pinceaux du peintre : <strong>ses</strong>.", 0),
  PH("… bien, continue !", "C'est", ["S'est"], "<em>Cela est</em> bien : <strong>c'est</strong>.", 0),
  PH("L'oiseau a perdu … plumes.", "ses", ["ces"], "Les plumes de l'oiseau : <strong>ses</strong>.", 0),
  PH("Mon frère … coupé le doigt.", "s'est", ["c'est"], "Il <strong>s'est</strong> coupé (je <em>me</em> suis coupé).", 1),
  PH("… mon frère qui a gagné.", "C'est", ["S'est"], "<em>Cela est</em> mon frère qui a gagné : <strong>c'est</strong>.", 1),
  PH("… pour toi, ce cadeau.", "C'est", ["S'est"], "<em>Cela est</em> pour toi : <strong>c'est</strong>.", 1),
  PH("Elle … trompée de route.", "s'est", ["c'est"], "Elle <strong>s'est</strong> trompée (je <em>me</em> suis trompée).", 1),
  PH("… enfants-là sont mes voisins.", "Ces", ["Ses"], "Je montre : <strong>ces</strong> enfants-là.", 1),
  PH("Qui … assis à ma place ?", "s'est", ["c'est"], "Qui <strong>s'est</strong> assis ? (je <em>me</em> suis assis).", 1),
  PH("… vrai, je te le promets.", "C'est", ["S'est"], "<em>Cela est</em> vrai : <strong>c'est</strong>.", 1),
];
GEN.r5cm = genBanque(B_R5CM, 'Règle 5 : ses/ces');

/* --- Règle 7 : ai/ais --- */
const B_R7CM = [
  PH('Demain, je … au cinéma.', 'irai', ['irais'], 'Une action sûre dans l\'avenir : le <strong>futur</strong>, <strong>-ai</strong> (on dit [é]). Truc : remplace par <em>nous</em> : « nous irons » (futur).'),
  PH('Si j\'avais le temps, j\'… au cinéma.', 'irais', ['irai'], 'Une condition (si…) : le <strong>conditionnel</strong>, <strong>-ais</strong> (on dit [è]). « Nous irions ».'),
  PH('Je … te voir, si tu veux bien.', 'voudrais', ['voudrai'], 'Une demande polie : le <strong>conditionnel</strong>, <strong>-ais</strong> (« nous voudrions »).'),
  PH('L\'année prochaine, je … en CM2.', 'serai', ['serais'], 'Une certitude dans l\'avenir : le futur, <strong>-ai</strong> (« nous serons »).'),
  PH('Je t\'… si j\'avais une voiture.', 'emmènerais', ['emmènerai'], 'Avec <em>si j\'avais</em> : conditionnel, <strong>-ais</strong> (« nous emmènerions »).'),
  PH('Quand je serai grand, je … pompier.', 'deviendrai', ['deviendrais'], 'Futur (« nous deviendrons ») : <strong>-ai</strong>.'),
  PH('Je … bien une glace !', 'mangerais', ['mangerai'], 'Un souhait : conditionnel, <strong>-ais</strong> (« nous mangerions bien »).', 1),
  PH('Je te promets que je … sage.', 'serai', ['serais'], 'Une promesse pour l\'avenir : futur, <strong>-ai</strong>.', 1),
  PH('Hier, je … un bruit étrange et je sortis.', 'entendis', ['entendais'], 'Une action brève du premier plan, au passé simple (« nous entendîmes »). Au 1er groupe, le passé simple fait <strong>-ai</strong> : je chantai.', 1),
  PH('Hier soir, je … tranquillement quand l\'orage éclata.', 'lisais', ['lis', 'lus'], 'L\'action qui dure en arrière-plan : l\'<strong>imparfait</strong>, <strong>-ais</strong> (« nous lisions »).', 1),
  PH('Ce matin-là, je … la porte et je vis le loup.', 'fermai', ['fermais'], 'Une action brève : passé simple du 1er groupe, <strong>-ai</strong> (« nous fermâmes »).', 1),
  PH('Chaque été, je … chez ma grand-mère.', 'passais', ['passai'], 'Une habitude dans le passé : imparfait, <strong>-ais</strong> (« nous passions »).', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  PH("Demain, je … mes grands-parents.", "verrai", ["verrais"], "Au futur, on entend [é] : <strong>-ai</strong>. Truc : avec <em>nous</em>, on dit « nous verrons » (pas « -ions »).", 0),
  PH("Si j'étais riche, j'… un château.", "achèterais", ["achèterai"], "Au conditionnel, on entend [è] : <strong>-ais</strong>. Truc : avec <em>nous</em>, on dit « nous achèterions ».", 0),
  PH("Je … ce livre la semaine prochaine.", "finirai", ["finirais"], "Au futur, on entend [é] : <strong>-ai</strong>. Truc : avec <em>nous</em>, on dit « nous finirons » (pas « -ions »).", 0),
  PH("J'… bien avoir un chien !", "aimerais", ["aimerai"], "Un souhait : le conditionnel, <strong>-ais</strong>. Truc : « nous aimerions ».", 0),
  PH("Je te … demain.", "téléphonerai", ["téléphonerais"], "Au futur, on entend [é] : <strong>-ai</strong>. Truc : avec <em>nous</em>, on dit « nous téléphonerons » (pas « -ions »).", 0),
  PH("Dans dix ans, j'… vingt ans.", "aurai", ["aurais"], "Au futur, on entend [é] : <strong>-ai</strong>. Truc : avec <em>nous</em>, on dit « nous aurons » (pas « -ions »).", 0),
  PH("Je … à la maison à six heures, c'est promis.", "rentrerai", ["rentrerais"], "Au futur, on entend [é] : <strong>-ai</strong>. Truc : avec <em>nous</em>, on dit « nous rentrerons » (pas « -ions »).", 0),
  PH("Tous les matins, je … le bus de huit heures.", "prenais", ["prenai"], "Une habitude dans le passé : l'imparfait, <strong>-ais</strong>.", 0),
  PH("Si j'avais des ailes, je …", "volerais", ["volerai"], "Au conditionnel, on entend [è] : <strong>-ais</strong>. Truc : avec <em>nous</em>, on dit « nous volerions ».", 0),
  PH("L'an prochain, j'… à nager.", "apprendrai", ["apprendrais"], "Au futur, on entend [é] : <strong>-ai</strong>. Truc : avec <em>nous</em>, on dit « nous apprendrons » (pas « -ions »).", 0),
  PH("Quand j'étais petit, je … dans ce parc.", "jouais", ["jouai"], "Une habitude dans le passé : l'imparfait, <strong>-ais</strong>.", 1),
  PH("Soudain, je … un cri.", "poussai", ["poussais"], "Une action soudaine et courte, dans un récit : le passé simple, <strong>-ai</strong>.", 1),
  PH("Si tu voulais, je t'…", "aiderais", ["aiderai"], "Après <em>si</em> + imparfait : le conditionnel, <strong>-ais</strong>. Truc : « nous aiderions ».", 1),
  PH("Pendant des heures, je … les étoiles.", "regardais", ["regardai"], "Une action qui dure : l'imparfait, <strong>-ais</strong>.", 1),
  PH("À ta place, je … prudent.", "serais", ["serai"], "Une supposition : le conditionnel, <strong>-ais</strong>. Truc : « nous serions ».", 1),
  PH("Je m'… et je partis sans un mot.", "levai", ["levais"], "Des actions qui se suivent dans un récit : le passé simple, <strong>-ai</strong>.", 1),
  PH("Je … volontiers un morceau de gâteau.", "prendrais", ["prendrai"], "Une demande polie : le conditionnel, <strong>-ais</strong>. Truc : « nous prendrions ».", 1),
  PH("J'arrivai au château et je … à la porte.", "frappai", ["frappais"], "Une action après l'autre, au passé simple : <strong>-ai</strong>.", 1),
];
GEN.r7cm = genBanque(B_R7CM, 'Règle 7 : ai/ais');

/* --- Règles 8 et 9 au CM : l'orthographe et l'accord du participe passé --- */
const B_R9CM = [
  PH('Les filles sont …', 'parties', ['parti', 'partis'], 'Avec <strong>être</strong>, le participe passé s\'accorde avec le sujet : <em>les filles</em>, <strong>parties</strong>.'),
  PH('Ma tante est … hier.', 'arrivée', ['arrivé', 'arriver'], 'Avec <strong>être</strong> : accord avec <em>ma tante</em>, <strong>arrivée</strong>.'),
  PH('Les garçons sont … au cinéma.', 'allés', ['allé', 'aller'], 'Avec <strong>être</strong> : <em>les garçons</em>, <strong>allés</strong>.'),
  PH('Elles ont … une chanson.', 'chanté', ['chantées', 'chantés'], 'Avec <strong>avoir</strong>, le participe passé ne s\'accorde pas avec le sujet : <strong>chanté</strong>.'),
  PH('Ma sœur a … ses devoirs.', 'fini', ['finie', 'finis'], 'Avec <strong>avoir</strong> : pas d\'accord avec le sujet, <strong>fini</strong>.'),
  PH('La tarte ? Je l\'ai …', 'mangée', ['mangé', 'manger'], 'Avec <strong>avoir</strong>, le participe s\'accorde avec le COD s\'il est placé <strong>avant</strong> : <em>l\'</em> (la tarte) est avant, <strong>mangée</strong>.', 1),
  PH('Les fleurs que j\'ai … sont fanées.', 'cueillies', ['cueilli', 'cueillis'], 'COD <em>que</em> (mis pour <em>les fleurs</em>) placé avant : <strong>cueillies</strong>.', 1),
  PH('Il a … son vélo.', 'repeint', ['repeind', 'repein'], 'Règle 8 : on met au féminin pour entendre la dernière lettre : <em>une porte repeinte</em> → <strong>repeint</strong>, avec un t.', 1),
  PH('Tu as … ta leçon ?', 'appris', ['apprit', 'appri'], 'Règle 8 : <em>une leçon apprise</em> → <strong>appris</strong>, avec un s.'),
  PH('Il a … la vérité.', 'dit', ['dis', 'di'], 'Règle 8 : <em>une chose dite</em> → <strong>dit</strong>, avec un t.'),
  PH('Nous avons … le gâteau.', 'pris', ['prit', 'prie'], 'Règle 8 : <em>une chose prise</em> → <strong>pris</strong>, avec un s.'),
  PH('Ils ont … la porte.', 'ouvert', ['ouvers', 'ouver'], 'Règle 8 : <em>une porte ouverte</em> → <strong>ouvert</strong>.', 1),
  PH('Hier, il … ses affaires et partit.', 'prit', ['pris', 'prie'], 'Règle 8 : pas d\'auxiliaire, ce n\'est pas un participe : c\'est le verbe au passé simple, <strong>il prit</strong> (accord sujet/verbe).', 1),
  PH('Les enfants se sont …', 'amusés', ['amusé', 'amuser'], 'Avec <strong>être</strong> (verbe pronominal) : ici, accord avec le sujet, <strong>amusés</strong>.', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  PH("Les invités sont … à midi.", "arrivés", ["arrivé", "arrivées"], "Avec <em>être</em>, le participe s'accorde avec le sujet <em>les invités</em> : masculin pluriel.", 0),
  PH("Ma mère a … un gâteau.", "préparé", ["préparée", "préparer"], "Avec <em>avoir</em>, le participe ne s'accorde pas avec le sujet : <strong>préparé</strong>.", 0),
  PH("La porte est …", "fermée", ["fermé", "fermer"], "Avec <em>être</em> : accord avec <em>la porte</em>, <strong>fermée</strong>.", 0),
  PH("Elles sont … de vacances.", "revenues", ["revenu", "revenus"], "Avec <em>être</em> : accord avec <em>elles</em>, féminin pluriel.", 0),
  PH("Nous avons … un bon film.", "vu", ["vus", "vue"], "Avec <em>avoir</em> : pas d'accord avec le sujet.", 0),
  PH("Le chat a … le lait.", "bu", ["bus", "but"], "Avec <em>avoir</em> : <strong>bu</strong> (une boisson <em>bue</em> : pas de lettre muette).", 0),
  PH("Ils ont … la lettre.", "lu", ["lus", "lut"], "Avec <em>avoir</em> : pas d'accord ; une lettre <em>lue</em> : pas de lettre muette.", 0),
  PH("Elle a … la vérité.", "dit", ["dite", "dis"], "Règle 8 : une chose <em>dite</em> → <strong>dit</strong>, avec un t. Avec <em>avoir</em> : pas d'accord avec le sujet.", 0),
  PH("Mes sœurs ont … le bus.", "pris", ["prises", "pri"], "Avec <em>avoir</em> : pas d'accord avec <em>mes sœurs</em>. Règle 8 : une chose <em>prise</em> → <strong>pris</strong>.", 1),
  PH("La lettre est …", "écrite", ["écrit", "écris"], "Avec <em>être</em> : accord avec <em>la lettre</em>. Règle 8 : <strong>écrite</strong>, avec un t.", 1),
  PH("Il a … ses devoirs.", "fait", ["fais", "faits"], "Règle 8 : une chose <em>faite</em> → <strong>fait</strong>. Le COD est après : pas d'accord.", 1),
  PH("La chanson qu'il a … est jolie.", "écrite", ["écrit", "écris"], "Le COD <em>qu'</em> (= la chanson) est placé avant <em>avoir</em> : accord, <strong>écrite</strong>.", 1),
  PH("Les pommes ? Je les ai …", "cueillies", ["cueilli", "cueillis"], "Le COD <em>les</em> (= les pommes) est placé avant : accord, féminin pluriel.", 1),
  PH("La fenêtre a été …", "ouverte", ["ouvert", "ouverts"], "<em>a été</em>, c'est le verbe <em>être</em> : accord avec <em>la fenêtre</em>.", 1),
  PH("Lina s'est …", "réveillée", ["réveillé", "réveillés"], "Verbe pronominal : <em>Lina</em> s'est réveillée elle-même : accord, <strong>réveillée</strong>.", 1),
  PH("La maison a été … en un an.", "construite", ["construit", "construits"], "Avec <em>a été</em> : accord avec <em>la maison</em>. Règle 8 : <strong>construite</strong>, avec un t.", 1),
];
GEN.r9cm = genBanque(B_R9CM, 'Règles 8 et 9 : le participe passé');
/* ============================================================
   6e – 5e · ORTHOGRAPHE LEXICALE (MNEMORTHO v6)
   Radicaux savants, suffixes, accents, paronymes, pluriels difficiles.
   ============================================================ */

/* --- Les radicaux latins et grecs : comprendre un mot savant --- */
const B_RADICAUX = [
  QX("Un <strong>herbivore</strong> mange de l'herbe. Le suffixe latin <em>-vore</em> veut dire…", "qui mange", ["qui vit", "qui aime"], "<em>vorare</em>, dévorer : <em>carnivore, omnivore, insectivore</em>.", 0),
  QX("Un <strong>insecticide</strong> tue les insectes. Le suffixe <em>-cide</em> veut dire…", "qui tue", ["qui soigne", "qui attire"], "Du latin <em>caedere</em>, tuer : <em>pesticide, herbicide</em>.", 0),
  QX("Une <strong>aquarelle</strong>, un <strong>aqueduc</strong> : <em>aqua</em> veut dire…", "l'eau", ["l'air", "la couleur"], "<em>aqua</em> : l'eau. L'aqueduc conduit (<em>ducere</em>) l'eau.", 0),
  QX("<strong>Hydravion</strong>, <strong>hydrater</strong> : le grec <em>hudôr</em> veut dire…", "l'eau", ["l'hélice", "la vitesse"], "<em>hydr-</em> (avec y) : l'eau, en grec. <em>aqua</em> est son équivalent latin.", 0),
  QX("<strong>Biologie</strong>, <strong>biographie</strong> : <em>bios</em> veut dire…", "la vie", ["la terre", "le livre"], "La biographie écrit la vie de quelqu'un.", 0),
  QX("Un <strong>agriculteur</strong> cultive le champ. Le latin <em>ager, agri</em> veut dire…", "le champ", ["l'aigle", "l'âge"], "<em>agri-</em> : le champ ; <em>agricole, agronome</em>.", 0),
  QX("<strong>Manuscrit</strong> : écrit avec…", "la main", ["la plume", "la tête"], "<em>manus</em> (la main) + <em>scriptus</em> (écrit).", 0),
  QX("<strong>Microphone</strong> : <em>micro</em> + <em>phônê</em>. Le mot veut dire…", "petite voix (qu'on rend plus forte)", ["voix lointaine", "téléphone de poche"], "<em>mikros</em> = petit, <em>phônê</em> = la voix, le son.", 0),
  QX("<strong>Autobiographie</strong> : <em>autos</em> veut dire…", "soi-même", ["la voiture", "l'auteur"], "L'autobiographie : sa propre vie écrite par soi-même.", 0),
  QX("Un <strong>quadrupède</strong> marche sur…", "quatre pieds", ["quatre roues", "deux pieds"], "<em>quadru-</em> (quatre) + <em>pes, pedis</em> (le pied). Un <em>bipède</em> : deux pieds.", 0),
  QX("<strong>Centenaire</strong>, <strong>centimètre</strong> : <em>centum</em> veut dire…", "cent", ["le centre", "dix"], "<em>centum</em> : cent ; un centimètre est la centième partie du mètre.", 0),
  QX("<strong>Philosophe</strong> : <em>philos</em> (qui aime) + <em>sophia</em>, qui veut dire…", "la sagesse", ["la musique", "la science des nombres"], "Le philosophe aime la sagesse. <em>-phile</em> : qui aime (<em>cinéphile</em>).", 0),
  QX("<strong>Anthropologie</strong>, <strong>philanthrope</strong> : <em>anthrôpos</em> veut dire…", "l'être humain", ["l'animal", "la plante"], "Le philanthrope aime les êtres humains (et les aide).", 1),
  QX("<strong>Chlorophylle</strong> : <em>khlôros</em> (vert) + <em>phullon</em>, qui veut dire…", "la feuille", ["la fleur", "le soleil"], "La chlorophylle colore les feuilles en vert. Notez ch [k], ph et y.", 1),
  QX("<strong>Hémorragie</strong>, <strong>hématome</strong> : <em>haima</em> veut dire…", "le sang", ["la douleur", "la peau"], "<em>hém(at)-</em> : le sang. L'hémorragie, c'est le sang qui jaillit (<em>rhêgnunai</em>, d'où rr et h).", 1),
  QX("<strong>Orthophoniste</strong> : il aide à…", "bien prononcer", ["bien écrire", "bien entendre"], "<em>orthos</em> (correct) + <em>phônê</em> (la voix). L'orthographe, c'est bien écrire.", 1),
  QX("<strong>Pédiatre</strong> soigne les enfants : <em>pais, paidos</em> veut dire…", "l'enfant", ["le pied", "la paix"], "Piège : <em>pédi-</em> grec (l'enfant) n'est pas <em>pédi-</em> latin (le pied, <em>pédicure</em>).", 1),
  QX("<strong>Géologie</strong> : science de…", "la terre", ["l'eau", "la géométrie"], "<em>gê</em> (la terre) + <em>logos</em> (l'étude).", 0),
  QX("<strong>Omnivore</strong> : <em>omnis</em> veut dire…", "tout", ["l'homme", "la viande"], "L'omnivore mange de tout. <em>omni-</em> : <em>omniprésent</em>.", 1),
  QX("<strong>Polyglotte</strong> : qui parle…", "plusieurs langues", ["plusieurs fois", "très fort"], "<em>polus</em> (nombreux) + <em>glôtta</em> (la langue).", 1),
  QX("<strong>Photosynthèse</strong> : <em>phôs, phôtos</em> veut dire…", "la lumière", ["la photographie", "la plante"], "La plante fabrique (<em>synthèse</em>) sa nourriture grâce à la lumière.", 1),
  QX("<strong>Amphibie</strong> : <em>amphi</em> (des deux côtés) + <em>bios</em>. Un animal amphibie vit…", "dans l'eau et sur terre", ["deux fois plus longtemps", "en troupeau"], "Comme la grenouille : deux vies (<em>bios</em>).", 1),
  QX("<strong>Archéologue</strong> : <em>arkhaios</em> veut dire…", "ancien", ["l'arche", "la flèche"], "L'archéologue étudie les choses anciennes. ch se dit [k].", 1),
  QX("<strong>Bienveillant</strong>, <strong>bénévole</strong> : <em>bene</em> veut dire…", "bien", ["beaucoup", "beau"], "Le bénévole veut (<em>volo</em>) le bien. Le contraire : <em>male</em>, mal (<em>malveillant</em>).", 1),
  QX("<strong>Équilatéral</strong> : <em>aequus</em> (égal) + <em>latus, lateris</em>, qui veut dire…", "le côté", ["le lait", "la latitude"], "Un triangle équilatéral a trois côtés égaux ; <em>latéral</em> : sur le côté.", 1),
  QX("<strong>Vélocité</strong> : <em>velox</em> veut dire…", "rapide", ["le vélo", "voilé"], "Le <em>vélocipède</em> (pied rapide) est l'ancêtre du vélo.", 1),
  QX("<strong>Sous-marin</strong>, <strong>submerger</strong> : <em>sub</em> veut dire…", "sous", ["sur", "avec"], "<em>sub-</em> : sous (<em>subaquatique, souterrain</em>).", 0),
  QX("<strong>Hypermarché</strong>, <strong>hypertension</strong> : <em>huper</em> veut dire…", "au-dessus, plus que", ["au-dessous", "à côté"], "Le contraire : <em>hupo</em>, au-dessous (<em>hypothermie</em>). Notez le y.", 1),
  QX("<strong>Rétroviseur</strong> : <em>retro</em> veut dire…", "en arrière", ["en avant", "de nouveau"], "Le rétroviseur montre ce qui est en arrière.", 0),
  QX("<strong>Transatlantique</strong>, <strong>transporter</strong> : <em>trans</em> veut dire…", "à travers, au-delà", ["sous", "avant"], "Traverser l'Atlantique ; porter d'un lieu à un autre.", 0),
];
GEN.radicaux = genBanque(B_RADICAUX, 'Les radicaux latins et grecs');

/* --- Les suffixes et leur orthographe --- */
const B_SUFFIXES = [
  QX("Le nom de la même famille que <strong>patient</strong>, c'est…", "patience", ["patiance", "pacience"], "<em>-ent</em> donne <strong>-ence</strong> : patient → patience, prudent → prudence.", 0),
  QX("Le nom de la même famille qu'<strong>élégant</strong>, c'est…", "élégance", ["élégence", "élégançe"], "<em>-ant</em> donne <strong>-ance</strong> : élégant → élégance, puissant → puissance.", 0),
  QX("Le nom de la même famille que <strong>différent</strong>, c'est…", "différence", ["différance", "diférence"], "<em>-ent</em> → <strong>-ence</strong>.", 0),
  QX("Le nom de la même famille qu'<strong>ignorant</strong>, c'est…", "ignorance", ["ignorence", "ignorançe"], "<em>-ant</em> → <strong>-ance</strong>.", 0),
  QX("L'adverbe formé à partir de l'adjectif <strong>prudent</strong>, c'est…", "prudemment", ["prudament", "prudamment"], "Adjectif en <em>-ent</em> → adverbe en <strong>-emment</strong> (qui se dit « -amment »).", 0),
  QX("L'adverbe formé à partir de l'adjectif <strong>courant</strong>, c'est…", "couramment", ["couremment", "courament"], "Adjectif en <em>-ant</em> → adverbe en <strong>-amment</strong>.", 0),
  QX("L'adverbe formé à partir de l'adjectif <strong>évident</strong>, c'est…", "évidemment", ["évidamment", "évidement"], "<em>-ent</em> → <strong>-emment</strong>.", 0),
  QX("L'adverbe formé à partir de l'adjectif <strong>bruyant</strong>, c'est…", "bruyamment", ["bruyemment", "bruyament"], "<em>-ant</em> → <strong>-amment</strong>.", 1),
  QX("L'adverbe formé à partir de l'adjectif <strong>gentil</strong>, c'est…", "gentiment", ["gentillement", "gentilment"], "Exception à retenir : <strong>gentiment</strong>, sans l.", 1),
  QX("L'adverbe formé à partir de l'adjectif <strong>vrai</strong>, c'est…", "vraiment", ["vraiement", "vraiemment"], "Après une voyelle, le e du féminin disparaît : <em>vraiment, poliment, joliment</em>.", 0),
  QX("L'adverbe formé à partir de l'adjectif <strong>énorme</strong>, c'est…", "énormément", ["énormement", "énormémment"], "Quelques adverbes prennent <strong>-ément</strong> : <em>énormément, précisément, profondément</em>.", 1),
  QX("Le nom de la même famille qu'<strong>agresser</strong>, c'est…", "agression", ["agrétion", "agréssion"], "<em>agresser</em> et <em>agression</em> ont le même radical, <strong>agress</strong> : on garde les deux s. (Mais <em>discuter</em> donne <em>discussion</em> : une exception.)", 0),
  QX("Le nom de la même famille que <strong>réfléchir</strong>, c'est…", "réflexion", ["réflection", "réfléction"], "On écrit <strong>réflexion</strong> avec x, comme <em>flexion, connexion</em>.", 1),
  QX("Le nom de la même famille qu'<strong>expliquer</strong>, c'est…", "explication", ["explicasion", "explicassion"], "<em>expliquer</em> et <em>explication</em> viennent du latin <em>explicare</em> (déplier) : le nom a gardé le c et le t du latin <em>explicatio</em>.", 0),
  QX("Le nom de la même famille qu'<strong>exploser</strong>, c'est…", "explosion", ["explotion", "explossion"], "<em>exploser</em> et <em>explosion</em> ont le même radical, <strong>explos</strong> : on garde le s, et on ajoute le suffixe <em>ion</em>.", 0),
  QX("Le nom de la même famille qu'<strong>inscrire</strong>, c'est…", "inscription", ["inscripsion", "inscrition"], "<em>inscrire, inscrit, inscription</em> : le radical latin est <em>script</em> (écrit), d'où le p et le t.", 1),
  QX("Les noms en <strong>-eur</strong> (la peur, la couleur, la douleur)…", "n'ont pas de e final, sauf l'heure, la demeure et le beurre", ["ont toujours un e final", "prennent un s"], "<em>la peur, la valeur, le bonheur</em> ; exceptions : <em>heure, demeure, beurre</em>.", 0),
  QX("On écrit…", "un travail, une trouvaille", ["un travaille, une trouvail", "un travaile, une trouvaile"], "Les noms masculins en [aj] s'écrivent <strong>-ail</strong> ; les féminins <strong>-aille</strong>.", 0),
  QX("On écrit…", "un réveil, une abeille", ["un réveille, une abeil", "un réveile, une abeile"], "Masculin <strong>-eil</strong>, féminin <strong>-eille</strong> (même chose : <em>un fauteuil, une feuille</em>).", 0),
  QX("On écrit…", "un fauteuil, une feuille", ["un fauteuille, une feuil", "un fauteil, une feuile"], "Masculin <strong>-euil</strong>, féminin <strong>-euille</strong>.", 0),
  QX("Le nom féminin de la même famille que <strong>sincère</strong>, c'est…", "sincérité", ["sincéritée", "sincèrité"], "Les noms féminins en <strong>-té</strong> et <strong>-tié</strong> n'ont pas de e final (sauf la dictée, la montée, la pâtée…).", 0),
  QX("Quel nom en -té prend un e final ?", "la dictée", ["la bonté", "la liberté"], "Les noms en <em>-tée</em> désignent souvent un contenu ou une action : <em>la dictée, la montée, la portée, une assiettée</em>.", 1),
  QX("On écrit…", "un trottoir, une baignoire", ["un trottoire, une baignoir", "un trotoir, une baignoir"], "Les noms masculins en [war] finissent par <strong>-oir</strong>, les féminins par <strong>-oire</strong> (avec des exceptions : <em>un laboratoire</em>).", 0),
  QX("Quel nom masculin s'écrit avec -oire ?", "un laboratoire", ["un couloir", "un miroir"], "Exceptions masculines en <strong>-oire</strong> : <em>laboratoire, observatoire, répertoire, territoire, mémoire</em> (un mémoire).", 1),
  QX("Le nom de la même famille que <strong>maigre</strong>, c'est…", "maigreur", ["maigreure", "maigrer"], "Le suffixe <strong>-eur</strong> de qualité : <em>maigreur, largeur, douceur</em>.", 0),
  QX("Les noms en <strong>-ure</strong> (la peinture, l'écriture)…", "ont toujours un e final", ["n'ont jamais de e final", "prennent un s"], "<em>la peinture, la nature, la voiture, un murmure</em> : toujours <strong>-ure</strong>.", 1),
  QX("Le nom de la même famille que <strong>lent</strong>, avec le suffixe -eur, c'est…", "lenteur", ["lanteur", "lenteure"], "<em>lent → lenteur</em> : le radical garde son e.", 0),
  QX("Le nom de la même famille que <strong>noble</strong>, c'est…", "noblesse", ["noblèsse", "noblaisse"], "Suffixe <strong>-esse</strong> : <em>noblesse, sagesse, jeunesse</em>, sans accent devant ss.", 0),
  QX("Le nom de la même famille qu'<strong>espérer</strong>, c'est…", "espérance", ["espérence", "espérançe"], "Verbe → nom en <strong>-ance</strong> : <em>espérer, espérance ; naître, naissance</em>.", 1),
  QX("Le nom de la même famille que <strong>violent</strong>, c'est…", "violence", ["violance", "viollence"], "<em>-ent</em> → <strong>-ence</strong>, comme <em>patient, patience</em>.", 1),
];
GEN.suffixes = genBanque(B_SUFFIXES, 'Les suffixes et leur orthographe');

/* --- Les accents, le tréma et la cédille --- */
const DQ = (ph, r, f, e, n) => QX('Quelle est la bonne écriture ?<br>' + ph, r, f, e, n, ph.replace('…', r) + ' Quelle est la bonne écriture ?');
const B_ACCENTS = [
  DQ("Il a eu un grand …", "succès", ["succés", "succes"], "Un e qui se prononce [è] en fin de mot devant un s : accent grave, <strong>succès</strong>, comme <em>procès, accès</em>.", 0),
  DQ("C'est un beau …", "poème", ["poéme", "poëme"], "Le e se dit [è] devant une syllabe muette (me) : accent grave, <strong>poème</strong>.", 0),
  DQ("Nous allons à la …", "forêt", ["foret", "forèt"], "<strong>forêt</strong> s'écrivait <em>forest</em> : l'accent circonflexe remplace le s (<em>forestier</em>). Un <em>foret</em> sans accent est un outil pour percer !", 0),
  DQ("Le … est fini.", "repas", ["répas", "rèpas"], "Pas d'accent : <strong>repas</strong> (le e se dit [e] muet).", 0),
  DQ("Je mange du …", "maïs", ["mais", "maïz"], "Le tréma montre que le i se prononce à part : <strong>ma-ïs</strong> (sinon on lirait « mais »).", 0),
  DQ("Le père … apporte des cadeaux.", "Noël", ["Noel", "Noêl"], "Le tréma sépare le o et le e : <strong>No-ël</strong>.", 0),
  DQ("Il est un peu …", "naïf", ["naif", "naîf"], "Le tréma : <strong>na-ïf</strong>, deux syllabes.", 0),
  DQ("Le petit … joue dans la rue.", "garçon", ["garcon", "garsson"], "Devant a, o, u, le c se dit [k] : la cédille le fait dire [s], <strong>garçon</strong>.", 0),
  DQ("Nous … nos chaussures.", "laçons", ["lacons", "lassons"], "<em>lacer</em> : devant o, il faut une cédille pour garder le son [s], <strong>nous laçons</strong>.", 0),
  DQ("J'ai … ta lettre.", "reçu", ["recu", "réçu"], "Devant u, cédille : <strong>reçu</strong>. Et pas d'accent sur le e de <em>re-</em>.", 0),
  DQ("Il fait un … pour sauter.", "effort", ["éffort", "èffort"], "Jamais d'accent sur le e devant une consonne double : <strong>effort</strong>.", 0),
  DQ("La … tombe.", "neige", ["néige", "nèige"], "Pas d'accent devant <em>i</em> dans <em>ei</em> : <strong>neige</strong>.", 0),
  DQ("C'est un grand …", "chêne", ["chène", "chéne"], "<strong>chêne</strong> : l'accent circonflexe garde le souvenir d'une lettre disparue (ancien <em>chesne</em>).", 0),
  DQ("J'ai une … mémoire.", "excellente", ["éxcellente", "excéllente"], "Pas d'accent devant x ni devant une consonne double : <strong>excellente</strong>.", 1),
  DQ("Il faut payer les …", "dépenses", ["depenses", "dèpenses"], "<em>dé-</em> préfixe : accent aigu, <strong>dépenses</strong>.", 0),
  DQ("C'est un … heureux.", "événement", ["évenement", "èvénement"], "<strong>événement</strong> (ou <em>évènement</em>, accepté depuis 1990).", 1),
  DQ("Le ciel est …", "étoilé", ["etoilé", "ètoilé"], "<em>é-</em> au début : <strong>étoilé</strong>, comme <em>étoile</em> (ancien <em>estoile</em>, le s est devenu é).", 0),
  DQ("Il ne faut pas être …", "égoïste", ["égoiste", "égoîste"], "Le tréma : <strong>égo-ïste</strong>.", 1),
  DQ("Le chat est sur le …", "côté", ["coté", "cotè"], "<strong>côté</strong> : circonflexe sur le o, aigu sur le e final.", 1),
  DQ("La … est terminée.", "récréation", ["recréation", "récrèation"], "<strong>récréation</strong> : deux accents aigus (de <em>récréer</em>, refaire ses forces).", 0),
  DQ("Le … du film est un aviateur.", "héros", ["héro", "hèros"], "<strong>héros</strong> : un s même au singulier, et un h aspiré (le héros, pas « l'héros »).", 1),
  DQ("Il a gagné une … d'or.", "médaille", ["medaille", "mèdaille"], "<strong>médaille</strong> : accent aigu.", 0),
  DQ("Le … du roi est en or.", "trône", ["trone", "tròne"], "<strong>trône</strong> : accent circonflexe (latin <em>thronus</em>).", 1),
  DQ("Je n'ai pas … mon cartable.", "aperçu", ["apercu", "aperssu"], "Devant u, cédille : <strong>aperçu</strong>.", 1),
  DQ("Les … de la ville.", "fêtes", ["fètes", "fétes"], "<strong>fête</strong> : circonflexe (le s de <em>festival</em>).", 0),
  DQ("C'est un … problème.", "véritable", ["veritable", "vèritable"], "<strong>véritable</strong> : de <em>vérité</em>, accent aigu.", 0),
  DQ("Une voix …", "aiguë", ["aigue", "aigüe"], "Le tréma montre qu'on prononce le u : <strong>aiguë</strong> (on peut aussi écrire <em>aigüe</em> depuis 1990).", 1),
  DQ("Il a eu de la …", "chance", ["chançe", "chanse"], "Devant e, pas de cédille : le c se dit déjà [s].", 1),
  DQ("Le … est plein de poissons.", "lac", ["lâc", "laç"], "Pas d'accent ni de cédille en fin de mot : <strong>lac</strong>.", 1),
  DQ("La … de l'escalier.", "rampe", ["râmpe", "rampée"], "Pas d'accent : <strong>rampe</strong>.", 1),
];
GEN.accents = genBanque(B_ACCENTS, 'Les accents, le tréma et la cédille');

/* --- Les paronymes et les homophones du collège --- */
const B_PARONYMES = [
  HOMO("Il est … arriver à huit heures.", "censé", ["sensé"], "<strong>censé</strong> = supposé (devoir). <em>sensé</em> = qui a du bon sens.", 0),
  HOMO("C'est une idée tout à fait …", "sensée", ["censée"], "<strong>sensée</strong> = qui a du bon sens (le <em>sens</em>).", 1),
  HOMO("Le … de l'église chante Noël.", "chœur", ["cœur", "cœurs"], "Le <strong>chœur</strong> des chanteurs (une <em>chorale</em>, ch grec). Le <em>cœur</em> bat.", 0),
  HOMO("J'ai fait une … sur ma chemise.", "tache", ["tâche"], "La <strong>tache</strong> d'encre, sans accent. La <em>tâche</em> = le travail.", 0),
  HOMO("Il accomplit sa … chaque jour.", "tâche", ["tache"], "La <strong>tâche</strong> = le travail à faire, avec un accent.", 0),
  HOMO("La … de mon anniversaire approche.", "date", ["datte"], "La <strong>date</strong> du calendrier. La <em>datte</em> est un fruit.", 0),
  HOMO("Les … sont des fruits du palmier.", "dattes", ["dates"], "La <strong>datte</strong>, le fruit, avec deux t.", 0),
  HOMO("Il y a un … entre les deux voisins.", "différend", ["différent"], "Un <strong>différend</strong> = une dispute (nom, avec d). <em>différent</em> = pas pareil (adjectif).", 1),
  HOMO("Ces deux maisons sont très …", "différentes", ["différendes"], "L'adjectif <strong>différent</strong>, avec un t.", 0),
  HOMO("Nous faisons une … en forêt.", "balade", ["ballade"], "La <strong>balade</strong> = la promenade (un l). La <em>ballade</em> = un poème ou une chanson (deux l).", 1),
  HOMO("La … parlementaire commence en octobre.", "session", ["cession"], "La <strong>session</strong> = la période de travail. La <em>cession</em> = l'action de céder.", 1),
  HOMO("La … d'un terrain se fait chez le notaire.", "cession", ["session"], "La <strong>cession</strong> vient de <em>céder</em>.", 1),
  HOMO("Le chevalier part pour la …", "quête", ["quète", "quêtte"], "La <strong>quête</strong>, de <em>quérir</em> (chercher), avec un accent circonflexe.", 0),
  HOMO("La … est une bonne nouvelle.", "paix", ["paie", "pais"], "La <strong>paix</strong> (latin <em>pax</em>, d'où le x : <em>pacifique</em>).", 0),
  HOMO("Le menuisier rabote une …", "planche", ["plancher"], "La <strong>planche</strong> de bois ; le <em>plancher</em> est le sol.", 0),
  HOMO("Le … du champ est gelé.", "sol", ["sole", "saule"], "Le <strong>sol</strong>. La <em>sole</em> est un poisson, le <em>saule</em> un arbre.", 0),
  HOMO("Le … pleureur se penche sur la rivière.", "saule", ["sol", "sole"], "Le <strong>saule</strong>, l'arbre, avec au.", 1),
  HOMO("Il habite au … de la rue.", "fond", ["fonds", "font"], "Le <strong>fond</strong> = la partie la plus éloignée (<em>profond</em>). Un <em>fonds</em> = un capital, un commerce.", 1),
  HOMO("Les bateaux entrent dans le … du Morbihan.", "golfe", ["golf"], "Le <strong>golfe</strong> : la mer qui entre dans la terre. Le <em>golf</em> : le sport.", 0),
  HOMO("C'est un vrai … de l'histoire.", "martyr", ["martyre"], "Le <strong>martyr</strong> est la personne ; le <em>martyre</em> est la souffrance qu'elle subit.", 1),
  HOMO("Le … de la flèche est empoisonné.", "bout", ["boue", "bous"], "Le <strong>bout</strong> (aboutir). La <em>boue</em> : la terre mouillée.", 0),
  HOMO("Les roues sont pleines de …", "boue", ["bout", "bous"], "La <strong>boue</strong> : terre mouillée, avec e.", 0),
  HOMO("Mon grand-père aime … la truite.", "pêcher", ["pécher"], "<strong>pêcher</strong> des poissons (la pêche). <em>pécher</em> = commettre un péché.", 0),
  HOMO("La police mène l'…", "enquête", ["enquète", "anquête"], "L'<strong>enquête</strong>, de la famille de <em>quête</em>, <em>quérir</em> : chercher.", 0),
  HOMO("Il a la … de jouer du piano.", "faculté", ["facultée"], "Nom féminin en <em>-té</em> : pas de e, <strong>faculté</strong>.", 1),
  HOMO("Sa voix … dans la grotte.", "résonne", ["raisonne"], "<strong>résonner</strong> = faire écho (la résonance). <em>raisonner</em> = réfléchir (la raison).", 1),
  HOMO("Les … sont venues de loin.", "hirondelles", ["irondelles", "hirrondelles"], "<strong>hirondelle</strong> : un h, un r, deux l.", 1),
  HOMO("Le fleuve se jette dans la …", "mer", ["mère", "maire"], "La <strong>mer</strong> (marin, maritime).", 0),
  HOMO("Ce texte est un … de Victor Hugo.", "extrait", ["extrais", "extré"], "Un <strong>extrait</strong> : ce qu'on a extrait, avec un t (<em>extraite</em>).", 1),
  HOMO("La sorcière prépare un … d'amour.", "philtre", ["filtre"], "Le <strong>philtre</strong> : la potion (grec <em>philein</em>, aimer). Le <em>filtre</em> à café.", 1),
];
GEN.paronymes = genBanque(B_PARONYMES, 'Les paronymes et les homophones');

/* --- Les pluriels difficiles --- */
const B_PLURIELS = [
  QX("Le pluriel de <strong>un cheval</strong>, c'est…", "des chevaux", ["des chevals", "des chevaus"], "Les noms en <em>-al</em> font <strong>-aux</strong>.", 0),
  QX("Le pluriel de <strong>un bal</strong>, c'est…", "des bals", ["des baux", "des bauxs"], "Exceptions en <em>-als</em> : <strong>bals, carnavals, chacals, festivals, récitals, régals</strong>.", 0),
  QX("Le pluriel de <strong>un festival</strong>, c'est…", "des festivals", ["des festivaux", "des festivales"], "<strong>festival</strong> fait partie des exceptions en <em>-als</em>.", 0),
  QX("Le pluriel de <strong>un travail</strong>, c'est…", "des travaux", ["des travails", "des travailles"], "Quelques noms en <em>-ail</em> font <strong>-aux</strong> : <em>travaux, coraux, émaux, vitraux, soupiraux</em>.", 0),
  QX("Le pluriel de <strong>un rail</strong>, c'est…", "des rails", ["des raux", "des railles"], "La plupart des noms en <em>-ail</em> prennent un <strong>s</strong> : <em>rails, éventails, détails</em>.", 0),
  QX("Le pluriel de <strong>un vitrail</strong>, c'est…", "des vitraux", ["des vitrails", "des vitrailx"], "<strong>vitrail</strong> fait <strong>vitraux</strong>.", 1),
  QX("Le pluriel de <strong>un caillou</strong>, c'est…", "des cailloux", ["des caillous", "des caillouxs"], "Les sept en <em>-oux</em> : <strong>bijoux, cailloux, choux, genoux, hiboux, joujoux, poux</strong>.", 0),
  QX("Le pluriel de <strong>un clou</strong>, c'est…", "des clous", ["des cloux", "des cloues"], "Les autres noms en <em>-ou</em> prennent un <strong>s</strong> : <em>clous, trous, fous</em>.", 0),
  QX("Le pluriel de <strong>un genou</strong>, c'est…", "des genoux", ["des genous", "des genouxs"], "<strong>genou</strong> est l'un des sept noms en <em>-oux</em>.", 0),
  QX("Le pluriel de <strong>un pneu</strong>, c'est…", "des pneus", ["des pneux", "des pneues"], "Exceptions en <em>-eus</em> : <strong>pneus, bleus, émeus</strong> (les autres : <em>jeux, feux, cheveux</em>).", 0),
  QX("Le pluriel de <strong>un jeu</strong>, c'est…", "des jeux", ["des jeus", "des jeuxs"], "Les noms en <em>-eu</em> prennent un <strong>x</strong>.", 0),
  QX("Le pluriel de <strong>un tuyau</strong>, c'est…", "des tuyaux", ["des tuyaus", "des tuyauxs"], "Les noms en <em>-au</em> et <em>-eau</em> prennent un <strong>x</strong> (sauf <em>landaus, sarraus</em>).", 0),
  QX("Le pluriel de <strong>un landau</strong>, c'est…", "des landaus", ["des landaux", "des landeaux"], "Exception : <strong>landaus</strong> (et <em>sarraus</em>).", 1),
  QX("Le pluriel de <strong>un nez</strong>, c'est…", "des nez", ["des nezs", "des nés"], "Les noms en <em>-s, -x, -z</em> ne changent pas au pluriel.", 0),
  QX("Le pluriel de <strong>un œil</strong>, c'est…", "des yeux", ["des œils", "des œuils"], "Pluriel très irrégulier : <strong>des yeux</strong>.", 0),
  QX("Le pluriel de <strong>un ciel</strong> (le ciel au-dessus de nous), c'est le plus souvent…", "des cieux", ["des ciels", "des ciaux"], "<strong>cieux</strong> ; <em>ciels</em> s'emploie pour la peinture (des ciels de Turner).", 1),
  QX("Le pluriel de <strong>une grand-mère</strong>, c'est…", "des grands-mères", ["des grand-mères", "des grands-mère"], "Nom + adjectif : les deux s'accordent, <strong>des grands-mères</strong> (on accepte aussi <em>des grand-mères</em>).", 1),
  QX("Le pluriel de <strong>un chou-fleur</strong>, c'est…", "des choux-fleurs", ["des chou-fleurs", "des choux-fleur"], "Nom + nom : les deux s'accordent.", 1),
  QX("Le pluriel de <strong>un arc-en-ciel</strong>, c'est…", "des arcs-en-ciel", ["des arcs-en-ciels", "des arc-en-ciels"], "Nom + préposition + nom : seul le premier nom s'accorde.", 1),
  QX("Le pluriel de <strong>un chef-d'œuvre</strong>, c'est…", "des chefs-d'œuvre", ["des chef-d'œuvres", "des chefs-d'œuvres"], "Seul <em>chef</em> s'accorde : <strong>des chefs-d'œuvre</strong>.", 1),
  QX("Le pluriel de <strong>un tire-bouchon</strong>, c'est…", "des tire-bouchons", ["des tires-bouchons", "des tire-bouchon"], "Verbe + nom : le verbe ne s'accorde jamais ; le nom prend la marque du pluriel (règle de 1990).", 1),
  QX("Le pluriel de <strong>un porte-monnaie</strong>, c'est…", "des porte-monnaies", ["des portes-monnaies", "des portes-monnaie"], "Verbe + nom : <strong>des porte-monnaies</strong> (depuis 1990 ; on trouve aussi <em>des porte-monnaie</em>).", 1),
  QX("Le pluriel de <strong>un bijou</strong>, c'est…", "des bijoux", ["des bijous", "des bijouxs"], "Un des sept noms en <em>-oux</em>.", 0),
  QX("Le pluriel de <strong>un trou</strong>, c'est…", "des trous", ["des troux", "des troues"], "Pas parmi les sept : <strong>trous</strong>.", 0),
  QX("Le pluriel de <strong>un journal</strong>, c'est…", "des journaux", ["des journals", "des journeaux"], "<em>-al</em> → <strong>-aux</strong>.", 0),
  QX("Le pluriel de <strong>un récital</strong>, c'est…", "des récitals", ["des récitaux", "des récitales"], "Exception en <em>-als</em>.", 1),
  QX("Le pluriel de <strong>un émail</strong>, c'est…", "des émaux", ["des émails", "des émailx"], "<strong>émail</strong> fait <strong>émaux</strong>.", 1),
  QX("Le pluriel de <strong>un prix</strong>, c'est…", "des prix", ["des prixs", "des pris"], "Terminé par x : invariable.", 0),
  QX("Le pluriel de <strong>un bleu</strong> (une marque sur la peau), c'est…", "des bleus", ["des bleux", "des bleuxs"], "Exception en <em>-eus</em>.", 1),
  QX("Le pluriel de <strong>un timbre-poste</strong>, c'est…", "des timbres-poste", ["des timbres-postes", "des timbre-postes"], "Ce sont des timbres pour la poste : seul <em>timbre</em> s'accorde.", 1),
];
GEN.pluriels = genBanque(B_PLURIELS, 'Les pluriels difficiles');
/* ============================================================
   6e – 5e · LES MOTS À RETENIR (dictée de mots) (MNEMORTHO v6)
   [mot, phrase (~ = le mot), explication, difficile ?, autres graphies acceptées]
   ============================================================ */
const MOTS_65 = [
  /* des mots invariables et des locutions */
  ['quelquefois', 'Je vais ~ au théâtre.', '<strong>quelquefois</strong> = <em>quelques fois</em>, en un seul mot.'],
  ['davantage', 'Il faut travailler ~.', '<strong>davantage</strong> = plus, en un seul mot (à ne pas confondre avec <em>d\'avantage</em>, de bénéfice).', 1],
  ['aussitôt', 'Il est parti ~.', '<strong>aussitôt</strong> = <em>aussi</em> + <em>tôt</em>, avec l\'accent de <em>tôt</em>.'],
  ['dorénavant', '~, tu feras attention.', '<strong>dorénavant</strong> = <em>d\'or en avant</em> (à partir de cette heure), en un seul mot.', 1],
  ['auparavant', 'Il faut ~ lire la consigne.', '<strong>auparavant</strong> = <em>au par avant</em>, en un seul mot.', 1],
  ['à travers', 'La lumière passe ~ les rideaux.', '<strong>à travers</strong> : deux mots, et un s final.'],
  ['au-dessus', 'L\'avion vole ~ des nuages.', '<strong>au-dessus</strong> : un trait d\'union, deux s.'],
  ['parmi', 'Il est ~ nous.', '<strong>parmi</strong> : jamais de s.'],
  ['malgré', 'Il sort ~ la pluie.', '<strong>malgré</strong> = <em>mal</em> + <em>gré</em> (contre la volonté).'],
  ['néanmoins', 'C\'est difficile ; ~, j\'essaierai.', '<strong>néanmoins</strong> : <em>néant</em> + <em>moins</em>, en un seul mot.', 1],
  /* les consonnes doubles et les lettres piégées */
  ['accueillir', 'Nous allons ~ nos amis.', '<strong>accueillir</strong> : deux c, et <strong>ue</strong> après le c (pour qu\'il se prononce [k]), comme <em>cueillir</em>.', 1],
  ['acquérir', 'Il veut ~ une maison.', '<strong>acquérir</strong> : <em>ac</em> + <em>quérir</em> (chercher) : <strong>cq</strong>.', 1],
  ['aggraver', 'Il ne faut pas ~ la situation.', '<strong>aggraver</strong> : deux g (<em>ad</em> + <em>grave</em>).', 1],
  ['agrandir', 'Ils vont ~ la maison.', '<strong>agrandir</strong> : un seul g, malgré <em>aggraver</em> !', 1],
  ['apparaître', 'Le soleil va ~.', '<strong>apparaître</strong> : deux p, un r (et l\'accent circonflexe de <em>paraître</em>, facultatif depuis 1990).', 1, ['apparaitre']],
  ['appartement', 'Ils habitent un ~ au troisième étage.', '<strong>appartement</strong> : deux p, un t au milieu.'],
  ['atmosphère', 'L\'~ de la Terre nous protège.', '<strong>atmosphère</strong> : <em>atmos</em> (vapeur) + <em>sphaira</em> (boule) : ph grec.', 1],
  ['bizarre', 'C\'est un bruit ~.', '<strong>bizarre</strong> : un z, deux r.'],
  ['chiffre', 'Écris ce ~ en lettres.', '<strong>chiffre</strong> : deux f.'],
  ['échelle', 'Il monte à l\'~.', '<strong>échelle</strong> : deux l, donc pas d\'accent sur le e qui précède.'],
  ['professeur', 'Le ~ corrige les copies.', '<strong>professeur</strong> : un f, deux s (latin <em>profiteri</em>).'],
  ['occasion', 'C\'est une bonne ~.', '<strong>occasion</strong> : deux c, un s.'],
  ['tranquille', 'Le chat dort, ~.', '<strong>tranquille</strong> : <strong>qu</strong>, et deux l qui se prononcent [l].'],
  ['mille', 'Il y a ~ étoiles dans le ciel.', '<strong>mille</strong> : deux l, et jamais de s (c\'est un nombre).'],
  ['ville', 'J\'habite en ~.', '<strong>ville</strong> : deux l qui se disent [l].'],
  ['exagérer', 'Il ne faut pas ~.', '<strong>exagérer</strong> : un seul g (latin <em>exaggerare</em>, mais le français n\'a gardé qu\'un g !).', 1],
  ['excellent', 'Ce gâteau est ~.', '<strong>excellent</strong> : <strong>xc</strong>, deux l, et <em>-ent</em>.', 1],
  ['excuses', 'Je te présente mes ~.', '<strong>excuses</strong> : <strong>xc</strong> qui se dit [ksk].', 0],
  ['succès', 'Le spectacle a eu un grand ~.', '<strong>succès</strong> : deux c (le premier se dit [k], le second [s]), et un s final.'],
  /* les lettres venues du grec */
  ['rythme', 'Il danse en ~.', '<strong>rythme</strong> : y et th, du grec <em>rhuthmos</em>.', 1],
  ['symbole', 'La colombe est le ~ de la paix.', '<strong>symbole</strong> : y grec, et <strong>m</strong> devant b.'],
  ['système', 'Le ~ solaire compte huit planètes.', '<strong>système</strong> : y grec, et accent grave.'],
  ['hygiène', 'L\'~ est importante pour la santé.', '<strong>hygiène</strong> : h, y et accent grave (Hygie, déesse grecque de la santé).', 1],
  ['schéma', 'Fais un ~ de l\'expérience.', '<strong>schéma</strong> : <strong>sch</strong> qui se dit [sk], du grec <em>skhêma</em>.', 1],
  ['chaos', 'Après la tempête, c\'est le ~.', '<strong>chaos</strong> : ch se dit [k] (grec <em>khaos</em>).', 1],
  ['orchestre', 'L\'~ joue une symphonie.', '<strong>orchestre</strong> : ch se dit [k].'],
  ['oxygène', 'Les plantes produisent de l\'~.', '<strong>oxygène</strong> : x et y, du grec <em>oxus</em> (acide) + <em>gennân</em> (produire).', 1],
  ['psychologie', 'Il étudie la ~.', '<strong>psychologie</strong> : <em>psukhê</em> (l\'âme) : ps, y, ch.', 1],
  ['symptôme', 'La fièvre est un ~ de la grippe.', '<strong>symptôme</strong> : y, m devant p, un p muet après, et accent circonflexe.', 1],
  ['cauchemar', 'J\'ai fait un ~.', '<strong>cauchemar</strong> : pas de d ni de t à la fin (malgré <em>cauchemarder</em>).', 1],
  /* les lettres muettes et les mots à piège */
  ['hasard', 'Je l\'ai trouvé par ~.', '<strong>hasard</strong> : un h et un d muets, un s qui se dit [z].'],
  ['échec', 'Ce fut un ~.', '<strong>échec</strong> : un c final qui se prononce.'],
  ['respect', 'Il faut avoir du ~ pour les autres.', '<strong>respect</strong> : <strong>ct</strong> muets à la fin, qu\'on entend dans <em>respecter</em>.'],
  ['aspect', 'Ce gâteau a un bel ~.', '<strong>aspect</strong> : <strong>ct</strong> muets, comme <em>respect</em>.', 1],
  ['instinct', 'Le chat chasse par ~.', '<strong>instinct</strong> : <strong>ct</strong> muets (on les entend dans <em>instinctif</em>).', 1],
  ['poids', 'Quel est le ~ de ce colis ?', '<strong>poids</strong> : un d et un s muets (latin <em>pensum</em> ; le d a été ajouté par erreur à la Renaissance !).', 1],
  ['corps', 'Le ~ humain est fascinant.', '<strong>corps</strong> : <strong>ps</strong> muets (corporel).'],
  ['siècle', 'Nous vivons au vingt et unième ~.', '<strong>siècle</strong> : accent grave (latin <em>saeculum</em>).'],
  ['ancêtre', 'Mon ~ était marin.', '<strong>ancêtre</strong> : accent circonflexe (ancien <em>ancestre</em> : <em>ancestral</em>).', 1],
  ['baptême', 'Le ~ du bébé a lieu dimanche.', '<strong>baptême</strong> : un p muet, et un accent circonflexe.', 1],
  ['gentiment', 'Il m\'a répondu ~.', '<strong>gentiment</strong> : sans l, malgré <em>gentille</em>.', 1],
  ['vraiment', 'C\'est ~ beau.', '<strong>vraiment</strong> : sans e, malgré <em>vraie</em>.'],
  ['orgueil', 'Son ~ l\'empêche de s\'excuser.', '<strong>orgueil</strong> : <strong>ue</strong> après le g, comme <em>accueil, cueillir</em>.', 1],
  ['conscience', 'Il a bonne ~.', '<strong>conscience</strong> : <strong>sc</strong>, du latin <em>scire</em>, savoir.', 1],
  ['langage', 'Le ~ des abeilles est une danse.', '<strong>langage</strong> : pas de u, malgré <em>langue</em>.', 1],
  ['quatre-vingts', 'Mon grand-père a ~ ans.', '<strong>quatre-vingts</strong> : un s quand rien ne suit <em>vingt</em> (mais <em>quatre-vingt-deux</em>).', 1, ['quatre vingts']],
  ['parallèle', 'Ces deux droites sont ~.', '<strong>parallèle</strong> : un r, deux l, puis un l : un piège célèbre ! (grec <em>para allêlôn</em>, l\'une à côté de l\'autre).', 1],
  ['dilemme', 'C\'est un vrai ~.', '<strong>dilemme</strong> : deux m (grec <em>di-</em>, deux, + <em>lêmma</em>).', 1],
  ['vieillesse', 'Il est mort de ~.', '<strong>vieillesse</strong> : <strong>ill</strong> et <strong>ss</strong>.'],
  ['abîme', 'Le bateau a sombré dans l\'~.', '<strong>abîme</strong> : accent circonflexe sur le i (facultatif depuis 1990).', 1, ['abime']],
];
const B_MOTS65 = fabriqueMots(MOTS_65.filter((x, k, L) => L.findIndex((y) => y[0] === x[0]) === k));
GEN.mots65 = genBanque(B_MOTS65, 'Les mots à retenir (6e – 5e)');
/* ============================================================
   6e – 5e · ORTHOGRAPHE GRAMMATICALE (MNEMORTHO v6)
   Les homophones du collège, les règles 1 à 5 plus difficiles,
   et deux nouvelles règles : 6 (singulier ou pluriel logique) et 10 (indicatif ou subjonctif).
   ============================================================ */

/* --- Les homophones du collège --- */
const B_HOMO3 = [
  PH("… il fait beau, nous sortons.", "Quand", ["Quant", "Qu'en"], "Un moment (<em>lorsque</em>) : <strong>quand</strong>.", 0),
  PH("… à moi, je reste ici.", "Quant", ["Quand", "Qu'en"], "<strong>quant à</strong> = en ce qui concerne : toujours suivi de <em>à, au, aux</em>.", 0),
  PH("Des bonbons ? Je n'… veux pas.", "en", ["an", "ans"], "Le pronom <strong>en</strong> (= des bonbons).", 0),
  PH("Des gâteaux ? … penses-tu ?", "Qu'en", ["Quand", "Quant"], "<strong>qu'en</strong> = que + en : « que penses-tu <em>de cela</em> ? ».", 1),
  PH("Je préfère le thé … le café.", "plutôt que", ["plus tôt que"], "<strong>plutôt</strong> en un mot = de préférence.", 0),
  PH("Il est arrivé … que prévu.", "plus tôt", ["plutôt"], "<strong>plus tôt</strong> en deux mots = le contraire de <em>plus tard</em>.", 0),
  PH("Il est … de six heures.", "près", ["prêt", "prés"], "<strong>près</strong> = proche (presque six heures). <em>prêt</em> = préparé.", 0),
  PH("Le dîner est …", "prêt", ["près", "prés"], "<strong>prêt</strong> = préparé (féminin <em>prête</em>).", 0),
  PH("Les vaches paissent dans les …", "prés", ["près", "prêts"], "Le <strong>pré</strong>, des <strong>prés</strong> : les prairies.", 1),
  PH("Il a … ses amis à la fête.", "tous", ["tout", "toute"], "Devant <em>ses amis</em> (masculin pluriel) : <strong>tous</strong>.", 0),
  PH("Elle a mangé … la tarte.", "toute", ["tout", "toutes"], "Devant <em>la tarte</em> (féminin singulier) : <strong>toute</strong>.", 0),
  PH("Ils sont … contents.", "tout", ["tous", "toute"], "<strong>tout</strong> = tout à fait, devant un adjectif masculin : invariable.", 1),
  PH("Elles sont … émues.", "tout", ["toutes", "tous"], "<strong>tout</strong> = tout à fait : il reste invariable devant un adjectif féminin qui commence par une voyelle (<em>tout émues</em>), mais s'accorde devant une consonne (<em>toutes contentes</em>).", 1),
  PH("Je … pas où il est.", "sais", ["sait", "c'est"], "Avec <em>je</em> : <strong>je sais</strong> (savoir).", 0),
  PH("Il … sa leçon par cœur.", "sait", ["sais", "s'est"], "Avec <em>il</em> : <strong>il sait</strong>.", 0),
  PH("Je ne sais pas … qu'il veut.", "ce", ["se"], "<strong>ce que</strong>.", 0),
  PH("… il y a une erreur, corrige-la.", "S'", ["Si "], "<strong>s'il</strong> : devant <em>il</em>, <em>si</em> perd son i.", 1),
  PH("Je … pense souvent, à ce voyage.", "y", ["i"], "Le pronom <strong>y</strong> = à cela.", 1),
  PH("Il n'a … faim … soif.", "ni", ["n'y"], "<strong>ni… ni</strong> : et pas.", 0),
  PH("Quelle que soit ta décision, je … respecterai.", "la", ["là", "l'a"], "Le pronom <strong>la</strong> (= ta décision).", 1),
  PH("… les jours, je cours.", "Tous", ["Tout", "Toux"], "<em>les jours</em> : masculin pluriel, <strong>tous</strong>.", 0),
  PH("Il … est rendu compte trop tard.", "s'en", ["sans", "c'en"], "<strong>s'en</strong> = se + en (je <em>m'en</em> suis rendu compte).", 1),
  PH("… est fini de rire !", "C'en", ["S'en", "Sans"], "<strong>c'en</strong> = cela + en : <em>c'en est fini</em>.", 1),
  PH("Tu … veux encore ?", "en", ["an"], "Le pronom <strong>en</strong>.", 0),
  PH("J'ai … envie de partir.", "davantage", ["d'avantage"], "<strong>davantage</strong> = plus.", 1),
  PH("Ce chemin n'a pas d'… sur l'autre.", "avantage", ["avantages"], "Un <strong>avantage</strong> : un nom, précédé de <em>d'</em> (de).", 1),
  PH("J'ai lu … livres cet été.", "quelques", ["quelque", "quels que"], "<strong>quelques</strong> = plusieurs, devant un nom pluriel.", 0),
  PH("… que soient tes notes, je suis fier de toi.", "Quelles", ["Quelle", "Qu'elles"], "<strong>quel que</strong> en deux mots, accordé avec le sujet <em>tes notes</em> : <strong>quelles que</strong>.", 1),
  PH("Il travaille … qu'il peut.", "autant", ["au temps", "aux temps"], "<strong>autant</strong> = la même quantité, en un seul mot.", 1),
  PH("Quoi … tu fasses, je t'aiderai.", "que", ["qu'"], "<strong>quoi que</strong> en deux mots = quelle que soit la chose que.", 1),
];

GEN.homo3 = genBanque(B_HOMO3, 'Les homophones du collège');

/* --- Règle 1 : é/er/ez/imparfait --- */
const B_R1_65 = [
  PH("Il a commencé à …", "neiger", ["neigé", "neigeait"], "Après <em>à</em>, l'infinitif : « il a commencé à <em>vendre</em> ».", 0),
  PH("J'ai entendu les oiseaux …", "chanter", ["chanté", "chantaient"], "« J'ai entendu les oiseaux <em>vendre</em> » : l'infinitif.", 0),
  PH("Elle s'est …", "réveillée", ["réveiller", "réveillait"], "« Elle s'est <em>vendue</em> » : participe, accordé.", 1),
  PH("Les enfants, … vos manteaux !", "enlevez", ["enlever", "enlevé"], "Un ordre à <em>vous</em> : <strong>-ez</strong>.", 0),
  PH("On l'a vu …", "passer", ["passé", "passait"], "« On l'a vu <em>vendre</em> » : infinitif.", 1),
  PH("Les fruits … au soleil sont sucrés.", "séchés", ["sécher", "séchaient"], "« Les fruits <em>vendus</em> » : participe passé, accordé.", 1),
  PH("Autrefois, les paysans … du blé.", "cultivaient", ["cultivé", "cultiver"], "Une habitude dans le passé : l'imparfait, <strong>-aient</strong>.", 0),
  PH("Il a fini par …", "accepter", ["accepté", "acceptait"], "Après <em>par</em> : l'infinitif.", 0),
  PH("Vous avez …", "gagné", ["gagner", "gagnez"], "« Vous avez <em>vendu</em> » : participe, <strong>é</strong>.", 0),
  PH("Vous … gagné !", "avez", ["avé", "aver"], "Le verbe <em>avoir</em> avec <em>vous</em> : <strong>avez</strong>.", 0),
  PH("Je ne sais pas quoi …", "penser", ["pensé", "pensez"], "« Je ne sais pas quoi <em>vendre</em> » : infinitif.", 0),
  PH("Il faisait froid et la neige …", "tombait", ["tombé", "tomber"], "Une description dans le passé : l'imparfait, <strong>-ait</strong>.", 0),
  PH("Cette lettre, je l'ai … hier.", "postée", ["poster", "postais"], "« Je l'ai <em>vendue</em> » : participe (accordé avec <em>l'</em> = la lettre).", 1),
  PH("Pourquoi … -vous ?", "pleurez", ["pleurer", "pleuré"], "Avec <em>vous</em> : <strong>-ez</strong>.", 0),
  PH("Elle se mit à …", "pleurer", ["pleuré", "pleurez"], "Après <em>à</em> : l'infinitif.", 0),
  PH("Il entend son père l'…", "appeler", ["appelé", "appelait"], "« Il entend son père le <em>vendre</em> » : infinitif.", 1),
  PH("Avant de …, réfléchis.", "parler", ["parlé", "parlez"], "Après <em>de</em> : l'infinitif.", 0),
  PH("Après avoir …, il est sorti.", "mangé", ["manger", "mangeait"], "« Après avoir <em>vendu</em> » : participe passé.", 1),
  PH("Il est allé se …", "coucher", ["couché", "couchait"], "« Il est allé se <em>vendre</em> » : infinitif.", 0),
  PH("Il est allé se coucher, …", "épuisé", ["épuiser", "épuisait"], "« <em>vendu</em> » : participe employé comme adjectif.", 1),
  PH("Ne vous … pas !", "inquiétez", ["inquiéter", "inquiété"], "Un ordre à <em>vous</em> : <strong>-ez</strong>.", 1),
  PH("Ils se sont … de route.", "trompés", ["tromper", "trompaient"], "« Ils se sont <em>vendus</em> » : participe.", 1),
  PH("Que faut-il … ?", "apporter", ["apporté", "apportez"], "« Que faut-il <em>vendre</em> ? » : infinitif.", 0),
  PH("Quand j'étais petit, j'… les dessins animés.", "adorais", ["adoré", "adorer"], "Une habitude dans le passé : <strong>-ais</strong>.", 0),
  PH("Le livre … sur la table est à moi.", "posé", ["poser", "posait"], "« Le livre <em>vendu</em> » : participe.", 0),
  PH("Je les ai vus …", "arriver", ["arrivés", "arrivaient"], "« Je les ai vus <em>vendre</em> » : infinitif.", 1),
  PH("Il ne cesse de …", "bavarder", ["bavardé", "bavardez"], "Après <em>de</em> : l'infinitif.", 0),
  PH("Laissez-moi …", "travailler", ["travaillé", "travaillez"], "« Laissez-moi <em>vendre</em> » : infinitif.", 1),
  PH("Le roi … ses sujets d'une main de fer.", "gouvernait", ["gouverné", "gouverner"], "Une action qui dure dans le passé : l'imparfait.", 1),
  PH("Ce que vous … est vrai.", "racontez", ["raconter", "raconté"], "Le sujet est <em>vous</em> : <strong>-ez</strong>.", 1),
];
GEN.r1_65 = genBanque(B_R1_65, 'Règle 1 : é/er/ez/imparfait');

/* --- Règle 2 : l'accord sujet/verbe --- */
const B_R2_65 = [
  PH("La plupart des élèves … la cantine.", "aiment", ["aime", "aimes"], "<em>la plupart des</em> : le verbe se met au pluriel.", 1),
  PH("Beaucoup de gens … en vacances en août.", "partent", ["part", "pars"], "<em>beaucoup de</em> + nom pluriel : verbe au pluriel.", 0),
  PH("Mon frère, avec ses amis, … au foot.", "joue", ["jouent", "joues"], "Le sujet est <em>mon frère</em> ; <em>avec ses amis</em> est un complément entre virgules.", 1),
  PH("C'est nous qui … le dessert.", "apportons", ["apportent", "apporte"], "<em>qui</em> reprend <em>nous</em> : <strong>nous apportons</strong>.", 1),
  PH("C'est vous qui …", "avez raison", ["ont raison", "a raison"], "<em>qui</em> reprend <em>vous</em> : <strong>vous avez</strong>.", 1),
  PH("Les cadeaux que tu m'… font plaisir.", "offres", ["offrent", "offre"], "Dans la relative, le sujet est <em>tu</em> : <strong>tu offres</strong>.", 1),
  PH("Le bruit des moteurs … les oiseaux.", "effraie", ["effraient", "effraies"], "Qui est-ce qui effraie ? <em>le bruit</em> : singulier.", 1),
  PH("Où … tes parents ?", "habitent", ["habite", "habites"], "Sujet inversé : <em>tes parents</em> habitent.", 0),
  PH("Les chiens, que le facteur …, aboient.", "effraie", ["effraient", "effraies"], "Dans la relative, le sujet est <em>le facteur</em> : singulier.", 1),
  PH("Toi et moi … partir.", "devons", ["doivent", "dois"], "Toi et moi = <em>nous</em> : <strong>nous devons</strong>.", 0),
  PH("Toi et lui … partir.", "devez", ["doivent", "doit"], "Toi et lui = <em>vous</em> : <strong>vous devez</strong>.", 1),
  PH("Chacun des joueurs … son maillot.", "porte", ["portent", "portes"], "<em>chacun</em> : singulier.", 0),
  PH("Je les … tous les jours.", "appelle", ["appellent", "appelles"], "<em>les</em> fait écran : le sujet est <em>je</em>.", 0),
  PH("Tu nous … beaucoup.", "manques", ["manquons", "manque"], "<em>nous</em> fait écran : le sujet est <em>tu</em>.", 1),
  PH("Dans la forêt … des loups.", "vivent", ["vit", "vis"], "Sujet inversé : <em>des loups</em> vivent.", 0),
  PH("Les enfants, que leur mère … , rentrent vite.", "appelle", ["appellent", "appelles"], "Dans la relative, le sujet est <em>leur mère</em> (singulier).", 1),
  PH("Le vent et la pluie … les vitres.", "fouettent", ["fouette", "fouettes"], "Deux sujets : pluriel.", 0),
  PH("Personne ne … la réponse.", "connaît", ["connaissent", "connais"], "<em>personne</em> : singulier.", 0),
  PH("Vous … trop.", "dites", ["disez", "dits"], "<em>dire</em> : <strong>vous dites</strong> (comme <em>vous faites, vous êtes</em>).", 1),
  PH("Les feuilles mortes … le sol.", "recouvrent", ["recouvre", "recouvres"], "Sujet pluriel : <strong>-ent</strong>.", 0),
  PH("Il … de pleuvoir.", "vient", ["viennent", "viens"], "<em>il</em> impersonnel : singulier.", 0),
  PH("Que … -tu ?", "veux", ["veut", "veulent"], "Avec <em>tu</em> : <strong>tu veux</strong>.", 0),
  PH("Le troupeau de chèvres … dans la montagne.", "monte", ["montent", "montes"], "Le noyau du sujet est <em>le troupeau</em> : singulier.", 0),
  PH("Tout le monde … présent.", "était", ["étaient", "étais"], "<em>tout le monde</em> : singulier.", 0),
  PH("Les élèves dont tu … sont absents.", "parles", ["parlent", "parle"], "Dans la relative, le sujet est <em>tu</em>.", 1),
  PH("Moi qui … tant aimé ce film !", "ai", ["a", "ont"], "<em>qui</em> reprend <em>moi</em> : <strong>j'ai</strong>.", 1),
  PH("Le directeur, ainsi que les professeurs, … la sortie.", "organise", ["organisent", "organises"], "<em>ainsi que les professeurs</em>, entre virgules, est une précision : le verbe s'accorde avec <em>le directeur</em>.", 1),
  PH("Mes parents et moi … à la montagne.", "allons", ["vont", "va"], "Mes parents et moi = <em>nous</em>.", 0),
  PH("Que tes amis … venir !", "puissent", ["puisse", "peuvent"], "Sujet <em>tes amis</em>, au subjonctif pluriel.", 1),
  PH("Ce sont mes amis qui me l'…", "ont dit", ["a dit", "on dit"], "<em>qui</em> reprend <em>mes amis</em> : pluriel.", 0),
];
GEN.r2_65 = genBanque(B_R2_65, 'Règle 2 : accord sujet/verbe');

/* --- Règle 3 : l'accord adjectif/nom --- */
const B_R3_65 = [
  PH("des chaussettes …", "bleu marine", ["bleues marines", "bleues marine"], "Couleur composée : <strong>invariable</strong>.", 1),
  PH("des robes …", "roses", ["rose", "rosent"], "<em>rose</em>, comme <em>mauve, fauve, écarlate</em>, s'accorde (exception aux noms de couleur).", 1),
  PH("des yeux …", "marron", ["marrons", "marronnes"], "<em>marron</em> est un nom de fruit : invariable.", 0),
  PH("une … heure", "demi-", ["demie", "demi"], "Devant le nom, <strong>demi-</strong> est invariable et suivi d'un trait d'union.", 1),
  PH("deux heures et …", "demie", ["demi", "demis"], "Après le nom, <strong>demi</strong> s'accorde en genre : <em>une heure</em> → <em>et demie</em>.", 1),
  PH("Il marche …-pieds.", "nu", ["nus", "nue"], "Devant le nom : <strong>nu-</strong>, invariable. Après : <em>pieds nus</em>.", 1),
  PH("Il marche pieds …", "nus", ["nu", "nue"], "Après le nom, <strong>nu</strong> s'accorde.", 1),
  PH("Les journées sont …", "longues", ["longue", "longs"], "Après <em>sont</em> : accord avec <em>les journées</em>.", 0),
  PH("Ma sœur et mon frère sont …", "gentils", ["gentilles", "gentil"], "Un nom féminin et un nom masculin : masculin pluriel.", 0),
  PH("des fillettes …", "joyeuses", ["joyeuse", "joyeux"], "<em>joyeux</em> → <em>joyeuse</em> au féminin.", 0),
  PH("des citrons …", "verts", ["vert", "vertes"], "Couleur simple : accord.", 0),
  PH("des citrons vert …", "foncé", ["foncés", "foncée"], "Couleur composée : invariable.", 1),
  PH("des plats …", "régionaux", ["régionals", "régionnaux"], "<em>-al</em> → <strong>-aux</strong>.", 0),
  PH("des chantiers …", "navals", ["navaux", "navales"], "Exception : <strong>naval</strong> fait <em>navals</em> (comme <em>banal, fatal, final</em>).", 1),
  PH("une … idée", "nouvelle", ["nouveau", "nouvel"], "Féminin : <strong>nouvelle</strong>.", 0),
  PH("un … ami", "nouvel", ["nouveau", "nouvelle"], "Devant une voyelle, au masculin : <strong>nouvel</strong> (comme <em>bel, vieil</em>).", 1),
  PH("un … homme", "vieil", ["vieux", "vieille"], "Devant une voyelle ou un h muet : <strong>vieil</strong>.", 1),
  PH("des lunettes …", "neuves", ["neufs", "neuve"], "<em>neuf</em> → <em>neuve</em>.", 0),
  PH("une réponse …", "exacte", ["exact", "exactes"], "Féminin : <strong>exacte</strong>.", 0),
  PH("des personnes …", "âgées", ["âgés", "âgé"], "<em>personne</em> est féminin : <strong>âgées</strong>.", 0),
  PH("Les fenêtres et les portes, … , laissaient entrer le vent.", "ouvertes", ["ouverts", "ouverte"], "Deux noms féminins : féminin pluriel.", 0),
  PH("Elle est …", "inquiète", ["inquiet", "inquiette"], "<em>inquiet</em> → <strong>inquiète</strong> (avec un accent grave).", 1),
  PH("une voix …", "grave", ["graves", "gravent"], "Singulier.", 0),
  PH("des chemises …", "orange", ["oranges", "orangent"], "<em>orange</em> : nom de fruit, invariable.", 0),
  PH("des cheveux …", "châtains", ["châtain", "châtaines"], "<em>châtain</em> s'accorde au pluriel.", 1),
  PH("des fleurs …", "violettes", ["violet", "violets"], "<em>violet</em> est un adjectif de couleur simple : il s'accorde.", 1),
  PH("des vagues …", "immenses", ["immense", "immensent"], "Pluriel.", 0),
  PH("les … siècles", "derniers", ["dernier", "dernières"], "Masculin pluriel.", 0),
  PH("une lettre …", "secrète", ["secret", "secrette"], "<em>secret</em> → <strong>secrète</strong>, comme <em>complet → complète</em>.", 1),
  PH("des pommes … et sucrées", "mûres", ["mûrs", "mûre"], "Féminin pluriel.", 0),
];
GEN.r3_65 = genBanque(B_R3_65, 'Règle 3 : accord adjectif/nom');

/* --- Règles 4 et 5 : se/ce, ses/ces, c'est/s'est, sais/sait --- */
const B_R45_65 = [
  PH("… que tu dis est vrai.", "Ce", ["Se"], "<strong>ce que</strong>.", 0),
  PH("Il … demande pourquoi.", "se", ["ce"], "Verbe pronominal : il <strong>se</strong> demande (je <em>me</em> demande).", 0),
  PH("… n'est pas ma faute.", "Ce", ["Se"], "Devant le verbe <em>être</em> : <strong>ce</strong>.", 0),
  PH("Tout … qui brille n'est pas or.", "ce", ["se"], "<strong>ce qui</strong>.", 0),
  PH("Il ne … souvient de rien.", "se", ["ce"], "Il <strong>se</strong> souvient (je <em>me</em> souviens).", 0),
  PH("… dont il rêve, c'est de voyager.", "Ce", ["Se"], "<strong>ce dont</strong>.", 1),
  PH("Pour … faire, il faut du courage.", "ce", ["se"], "<strong>ce</strong> = cela (pour faire cela).", 1),
  PH("Le chat lèche … pattes.", "ses", ["ces"], "Les siennes : <strong>ses</strong>.", 0),
  PH("… montagnes-là sont très hautes.", "Ces", ["Ses"], "Je montre : <strong>ces</strong>.", 0),
  PH("… à toi de jouer.", "C'est", ["S'est", "Ses"], "<em>Cela est</em> : <strong>c'est</strong>.", 0),
  PH("Elle … blessée en tombant.", "s'est", ["c'est", "ses"], "Verbe pronominal : elle <strong>s'est</strong> blessée.", 0),
  PH("Je … nager.", "sais", ["sait", "c'est"], "<em>je</em> : <strong>je sais</strong>.", 0),
  PH("Il … sa leçon.", "sait", ["sais", "c'est"], "<em>il</em> : <strong>il sait</strong>.", 0),
  PH("Qui … ? Peut-être demain.", "sait", ["sais", "s'est"], "<em>qui</em> : <strong>qui sait</strong> (il sait).", 1),
  PH("Le roi et … chevaliers partent en guerre.", "ses", ["ces"], "Les chevaliers du roi : <strong>ses</strong>.", 0),
  PH("Il … aperçu de son erreur.", "s'est", ["c'est"], "Il <strong>s'est</strong> aperçu (je <em>me</em> suis aperçu).", 1),
  PH("… en forgeant qu'on devient forgeron.", "C'est", ["S'est"], "<strong>c'est</strong> : cela est.", 0),
  PH("Tous … efforts ont été récompensés.", "ses", ["ces"], "Les efforts de quelqu'un : <strong>ses</strong>.", 1),
  PH("… jours-ci, il pleut beaucoup.", "Ces", ["Ses"], "On montre un moment : <strong>ces</strong>.", 1),
  PH("Elle … mise à rire.", "s'est", ["c'est"], "Elle <strong>s'est</strong> mise (je <em>me</em> suis mise).", 0),
  PH("… pourquoi je suis venu.", "C'est", ["S'est"], "<strong>c'est</strong> : cela est.", 0),
  PH("Je ne … pas quoi dire.", "sais", ["sait", "c'est"], "<em>je</em> : <strong>sais</strong>.", 0),
  PH("Le loup … approché de la bergerie.", "s'est", ["c'est"], "Il <strong>s'est</strong> approché.", 0),
  PH("Le loup … approche de la bergerie.", "s'", ["c'"], "Il <strong>s'</strong>approche (je <em>m'</em>approche).", 1),
  PH("Il faut … méfier des apparences.", "se", ["ce"], "<em>se méfier</em> (je <em>me</em> méfie).", 0),
  PH("Sur … , il partit.", "ce", ["se"], "<strong>sur ce</strong> = sur cela.", 1),
  PH("… que je préfère, ce sont les vacances.", "Ce", ["Se"], "<strong>ce que</strong>.", 0),
  PH("Ma grand-mère raconte … souvenirs.", "ses", ["ces"], "Les siens : <strong>ses</strong>.", 0),
  PH("Qui a écrit … poèmes que nous lisons ?", "ces", ["ses"], "Je montre les poèmes : <strong>ces</strong>.", 1),
  PH("On … bien amusés.", "s'est", ["c'est"], "<strong>on s'est</strong> amusés (nous nous sommes amusés).", 1),
];
GEN.r45_65 = genBanque(B_R45_65, 'Règles 4 et 5 : se/ce, ses/ces, c\'est/s\'est');

/* --- Règle 6 : singulier ou pluriel logique --- */
const B_R6 = [
  PH("un sac de …", "billes", ["bille"], "Il y a plusieurs billes dans le sac : <strong>pluriel</strong>.", 0),
  PH("un pot de …", "confiture", ["confitures"], "La confiture ne se compte pas : <strong>singulier</strong>.", 0),
  PH("une corbeille de …", "fruits", ["fruit"], "Plusieurs fruits : <strong>pluriel</strong>.", 0),
  PH("un litre de …", "lait", ["laits"], "La matière : <strong>singulier</strong>.", 0),
  PH("une tarte aux …", "fraises", ["fraise"], "Plusieurs fraises sur la tarte : <strong>pluriel</strong>.", 0),
  PH("une confiture de …", "fraises", ["fraise"], "Elle est faite de beaucoup de fraises : <strong>pluriel</strong>.", 1),
  PH("des paroles de …", "tendresse", ["tendresses"], "C'est la tendresse (une idée) qui fait parler : <strong>singulier</strong>.", 0),
  PH("un catalogue d'…", "objets", ["objet"], "Il y a plusieurs objets dans le catalogue : <strong>pluriel</strong>.", 0),
  PH("une boîte d'…", "allumettes", ["allumette"], "Plusieurs allumettes : <strong>pluriel</strong>.", 0),
  PH("un verre d'…", "eau", ["eaux"], "La matière : <strong>singulier</strong>.", 0),
  PH("un bouquet de …", "roses", ["rose"], "Plusieurs roses : <strong>pluriel</strong>.", 0),
  PH("une salle de …", "classe", ["classes"], "Une salle pour une classe : <strong>singulier</strong>.", 1),
  PH("un professeur d'…", "histoire", ["histoires"], "La matière enseignée : <strong>singulier</strong>.", 0),
  PH("un livre d'…", "images", ["image"], "Plusieurs images dans le livre : <strong>pluriel</strong>.", 0),
  PH("un cri de …", "joie", ["joies"], "Un sentiment : <strong>singulier</strong>.", 0),
  PH("une pluie d'…", "étoiles", ["étoile"], "Beaucoup d'étoiles : <strong>pluriel</strong>.", 1),
  PH("un chef de …", "gare", ["gares"], "Il dirige une gare : <strong>singulier</strong>.", 0),
  PH("un marchand de …", "journaux", ["journal"], "Il vend des journaux : <strong>pluriel</strong>.", 1),
  PH("un tableau de …", "maître", ["maîtres"], "Peint par un grand maître : <strong>singulier</strong>.", 1),
  PH("un homme de …", "courage", ["courages"], "Une qualité : <strong>singulier</strong>.", 0),
  PH("un tas de …", "feuilles", ["feuille"], "Plusieurs feuilles : <strong>pluriel</strong>.", 0),
  PH("un panier de …", "champignons", ["champignon"], "Plusieurs champignons : <strong>pluriel</strong>.", 0),
  PH("un champ de …", "blé", ["blés"], "Une matière, une plante en masse : <strong>singulier</strong>.", 0),
  PH("une forêt de …", "sapins", ["sapin"], "Plusieurs sapins : <strong>pluriel</strong>.", 0),
  PH("Il est sans …", "argent", ["argents"], "On ne compte pas l'argent : <strong>singulier</strong>.", 0),
  PH("Il est sans …", "amis", ["ami"], "Il n'a pas d'amis (en général, on en a plusieurs) : <strong>pluriel</strong>.", 1),
  PH("des gens de …", "talent", ["talents"], "Une qualité : <strong>singulier</strong>.", 1),
  PH("un repas sans …", "sel", ["sels"], "La matière : <strong>singulier</strong>.", 0),
  PH("un coup de …", "pied", ["pieds"], "Un seul pied : <strong>singulier</strong>.", 0),
  PH("un régime de …", "bananes", ["banane"], "Plusieurs bananes : <strong>pluriel</strong>.", 0),
];
GEN.r6 = genBanque(B_R6, 'Règle 6 : singulier ou pluriel logique');

/* --- Règle 7 : ai/ais --- */
const B_R7_65 = [
  PH("Demain, je vous … la vérité.", "dirai", ["dirais"], "Futur : on entend [é]. Truc : <em>nous dirons</em>.", 0),
  PH("Si je pouvais, je vous … la vérité.", "dirais", ["dirai"], "Conditionnel après <em>si</em> + imparfait : [è]. Truc : <em>nous dirions</em>.", 0),
  PH("Je … te voir demain, si tu es libre.", "viendrai", ["viendrais"], "Une certitude dans l'avenir : futur. Truc : <em>nous viendrons</em>.", 1),
  PH("Je … te voir, mais je suis malade.", "viendrais", ["viendrai"], "Une action qui ne se fera pas : conditionnel.", 1),
  PH("J'… aimé te voir.", "aurais", ["aurai"], "Un regret : conditionnel passé. Truc : <em>nous aurions</em> aimé.", 1),
  PH("Quand j'… fini, je sortirai.", "aurai", ["aurais"], "Futur antérieur : <em>quand nous aurons fini</em>.", 1),
  PH("Ce jour-là, je … le bus de justesse.", "ratai", ["ratais"], "Une action précise du récit : passé simple, [é].", 1),
  PH("Chaque jour, je … le bus de huit heures.", "prenais", ["prenai"], "Une habitude : imparfait, [è].", 0),
  PH("Je lui … qu'il avait raison, puis je partis.", "dis", ["dit", "disai"], "Passé simple de <em>dire</em> : <strong>je dis</strong> (comme au présent).", 1),
  PH("Ce soir-là, j'… une longue lettre, puis je me couchai.", "écrivis", ["écrivai", "écrivit"], "Passé simple des verbes en -ire : <strong>j'écrivis</strong>.", 1),
  PH("Je … content si tu venais.", "serais", ["serai"], "Conditionnel : <em>nous serions</em>.", 0),
  PH("Je … là à huit heures, promis.", "serai", ["serais"], "Futur : <em>nous serons</em>.", 0),
  PH("Je … volontiers un thé.", "boirais", ["boirai"], "Une demande polie : conditionnel.", 0),
  PH("Je … tous mes devoirs avant ce soir.", "finirai", ["finirais"], "Futur : <em>nous finirons</em>.", 0),
  PH("Il m'a dit qu'il … demain.", "viendrait", ["viendra", "viendrai"], "Un futur dans le passé, après <em>il a dit que</em> : conditionnel.", 1),
  PH("J'arrivai, je … la porte et j'entrai.", "poussai", ["poussais"], "Une suite d'actions au passé simple.", 0),
  PH("Pendant que je …, il dormait.", "travaillais", ["travaillai"], "Une action qui dure : imparfait.", 0),
  PH("Je … te le dire depuis longtemps.", "voulais", ["voulai"], "Imparfait : [è].", 0),
  PH("À ta place, je …", "partirais", ["partirai"], "Une supposition : conditionnel.", 0),
  PH("Quand je serai grand, je …", "voyagerai", ["voyagerais"], "Futur : <em>nous voyagerons</em>.", 0),
  PH("Si tu m'aides, je t'…", "aiderai", ["aiderais"], "<em>si</em> + présent → futur : <em>nous t'aiderons</em>.", 1),
  PH("Si tu m'aidais, je t'…", "aiderais", ["aiderai"], "<em>si</em> + imparfait → conditionnel : <em>nous t'aiderions</em>.", 1),
  PH("J'… bien faire le tour du monde.", "aimerais", ["aimerai"], "Un souhait : conditionnel.", 0),
  PH("Demain, je t'…", "appellerai", ["appellerais"], "Futur : <em>nous t'appellerons</em>.", 0),
  PH("Soudain, j'… un bruit.", "entendis", ["entendai", "entendais"], "Passé simple des verbes en -re : <strong>-is</strong>.", 1),
  PH("Je … sûr qu'il viendrait.", "étais", ["étai", "été"], "Imparfait d'<em>être</em>.", 0),
  PH("Je ne … jamais ce jour.", "oublierai", ["oublierais"], "Futur : <em>nous n'oublierons</em> jamais.", 0),
  PH("Je … te prêter mon vélo, s'il n'était pas cassé.", "pourrais", ["pourrai"], "Conditionnel : <em>nous pourrions</em>.", 1),
  PH("Ce soir-là, je … tard.", "rentrai", ["rentrais"], "Une action précise d'un récit : passé simple.", 1),
  PH("Le soir, je … souvent tard.", "rentrais", ["rentrai"], "Une habitude (souvent) : imparfait.", 1),
];
GEN.r7_65 = genBanque(B_R7_65, 'Règle 7 : ai/ais');

/* --- Règles 8 et 9 : le participe passé --- */
const B_R89_65 = [
  PH("Elle a … sa veste.", "mis", ["mise", "mit"], "Avec <em>avoir</em>, COD après : pas d'accord. Une chose <em>mise</em> → <strong>mis</strong>.", 0),
  PH("Sa veste, elle l'a …", "mise", ["mis", "mit"], "Le COD <em>l'</em> (= sa veste) est avant : accord, <strong>mise</strong>.", 1),
  PH("Il … sa veste et partit.", "mit", ["mis", "mi"], "Ce n'est pas un participe mais le passé simple : il <strong>mit</strong> (règle 8).", 1),
  PH("Les lettres que j'ai … sont parties.", "écrites", ["écrit", "écris"], "COD <em>que</em> (= les lettres) avant : accord, <strong>écrites</strong>.", 1),
  PH("J'ai … des lettres.", "écrit", ["écrites", "écris"], "COD après : pas d'accord.", 0),
  PH("Ils se sont …", "battus", ["battu", "battues"], "Verbe pronominal : accord avec le sujet.", 0),
  PH("Elles se sont … les mains.", "lavé", ["lavées", "laver"], "Le COD <em>les mains</em> est après : pas d'accord.", 1),
  PH("Elles se sont …", "lavées", ["lavé", "lavés"], "Elles ont lavé <em>elles-mêmes</em> (COD <em>se</em>) : accord.", 1),
  PH("Les fleurs sont …", "fanées", ["fané", "fanés"], "Avec <em>être</em> : accord avec le sujet.", 0),
  PH("Il a … la porte.", "ouvert", ["ouverte", "ouvrit"], "COD après : pas d'accord. Une porte <em>ouverte</em> → <strong>ouvert</strong>.", 0),
  PH("La porte qu'il a … grince.", "ouverte", ["ouvert", "ouverts"], "COD <em>qu'</em> (= la porte) avant : accord.", 1),
  PH("Nous avons … le train.", "pris", ["prit", "prient"], "<strong>pris</strong> : une chose prise.", 0),
  PH("Elle a … ses devoirs.", "fait", ["faite", "faits"], "COD après : pas d'accord.", 0),
  PH("Les gâteaux qu'il a … étaient délicieux.", "faits", ["fait", "faites"], "COD <em>qu'</em> (= les gâteaux) avant : accord, masculin pluriel.", 1),
  PH("Elle est … tôt.", "partie", ["parti", "partit"], "Avec <em>être</em> : accord.", 0),
  PH("Ils sont … à l'heure.", "arrivés", ["arrivé", "arrivées"], "Avec <em>être</em> : accord.", 0),
  PH("Il a … la vérité.", "dit", ["dite", "dis"], "Une chose dite → <strong>dit</strong>.", 0),
  PH("Cette histoire, il me l'a …", "dite", ["dit", "dites"], "COD <em>l'</em> (= cette histoire) avant : accord.", 1),
  PH("Ils ont … leur chance.", "saisi", ["saisis", "saisit"], "Une chance saisie → <strong>saisi</strong> ; COD après, pas d'accord.", 1),
  PH("Les enfants ont … .", "grandi", ["grandis", "grandit"], "Avec <em>avoir</em>, sans COD : pas d'accord.", 0),
  PH("Elle a été …", "surprise", ["surpris", "surprit"], "<em>a été</em> = <em>être</em> : accord.", 1),
  PH("Ils ont été …", "élus", ["élu", "élut"], "<em>ont été</em> = <em>être</em> : accord.", 1),
  PH("J'ai … un drôle de bruit.", "entendu", ["entendus", "entendue"], "COD après : pas d'accord.", 0),
  PH("Quelle peur j'ai …!", "eue", ["eu", "eut"], "COD <em>quelle peur</em> avant : accord, <strong>eue</strong>.", 1),
  PH("Elles se sont … de chemin.", "trompées", ["trompé", "trompés"], "Verbe pronominal : accord avec le sujet.", 0),
  PH("La maison a été … en un an.", "construite", ["construit", "construits"], "<em>a été</em> : accord. Une chose construite.", 0),
  PH("Ils se sont … des cadeaux.", "offert", ["offerts", "offerte"], "Le COD <em>des cadeaux</em> est après : pas d'accord.", 1),
  PH("Les cadeaux qu'ils se sont … étaient beaux.", "offerts", ["offert", "offertes"], "Le COD <em>qu'</em> (= les cadeaux) est avant : accord.", 1),
  PH("Nous avons … nos devoirs.", "fini", ["finis", "finit"], "COD après : pas d'accord. Une chose <em>finie</em> → <strong>fini</strong>.", 0),
  PH("La tarte que maman a … était délicieuse.", "cuite", ["cuit", "cuits"], "COD <em>que</em> (= la tarte) avant : accord, <strong>cuite</strong>.", 1),
];
GEN.r89_65 = genBanque(B_R89_65, 'Règles 8 et 9 : le participe passé');

/* --- Règle 10 : indicatif ou subjonctif ? --- */
const B_R10 = [
  PH("Il faut que tu … tes devoirs.", "fasses", ["fais", "fait"], "Après <em>il faut que</em> : le subjonctif, <strong>que tu fasses</strong>.", 0),
  PH("Je sais que tu … tes devoirs.", "fais", ["fasses", "fasse"], "Après <em>je sais que</em> (un fait réel) : l'indicatif.", 0),
  PH("Je veux que tu … là.", "sois", ["es", "est"], "Après <em>vouloir que</em> : le subjonctif.", 0),
  PH("Je pense que tu … là.", "es", ["sois", "soit"], "Après <em>je pense que</em> : l'indicatif.", 0),
  PH("Bien qu'il … froid, nous sortons.", "fasse", ["fait", "faisait"], "Après <em>bien que</em> : le subjonctif.", 1),
  PH("Parce qu'il … froid, nous restons.", "fait", ["fasse", "fassent"], "Après <em>parce que</em> (une cause réelle) : l'indicatif.", 0),
  PH("Il est possible qu'il …", "pleuve", ["pleut", "pleuvra"], "Une possibilité : le subjonctif.", 1),
  PH("Il est certain qu'il …", "pleuvra", ["pleuve", "pleuves"], "Une certitude : l'indicatif.", 1),
  PH("Pour que tu …, je parle fort.", "entendes", ["entends", "entend"], "Après <em>pour que</em> (un but) : le subjonctif.", 0),
  PH("Je parle fort, si bien que tu m'…", "entends", ["entendes", "entende"], "Après <em>si bien que</em> (une conséquence réelle) : l'indicatif.", 1),
  PH("J'ai peur qu'il ne …", "vienne", ["vient", "viendra"], "Après <em>avoir peur que</em> : le subjonctif.", 1),
  PH("Je crois qu'il …", "viendra", ["vienne", "viennes"], "Après <em>je crois que</em> : l'indicatif.", 0),
  PH("Je ne crois pas qu'il …", "vienne", ["viendra", "vient"], "Après <em>je ne crois pas que</em> (un doute) : le subjonctif.", 1),
  PH("Avant que tu …, range ta chambre.", "partes", ["pars", "part"], "Après <em>avant que</em> : le subjonctif.", 0),
  PH("Après que tu … parti, il est arrivé.", "es", ["sois", "soit"], "Après <em>après que</em> (un fait accompli) : l'indicatif !", 1),
  PH("Il faut que nous …", "partions", ["partons", "partirons"], "Subjonctif : <strong>que nous partions</strong> (comme l'imparfait).", 1),
  PH("Je souhaite que vous … heureux.", "soyez", ["êtes", "serez"], "Après <em>souhaiter que</em> : le subjonctif.", 0),
  PH("J'espère que vous … heureux.", "serez", ["soyez", "soyiez"], "Après <em>espérer que</em> : l'indicatif.", 1),
  PH("Il faut qu'il … le train.", "prenne", ["prend", "prendra"], "Subjonctif de <em>prendre</em> : <strong>qu'il prenne</strong>.", 0),
  PH("Je doute qu'il … la vérité.", "dise", ["dit", "dira"], "Après <em>douter que</em> : le subjonctif.", 1),
  PH("Je suis sûr qu'il … la vérité.", "dit", ["dise", "dises"], "Une certitude : l'indicatif.", 0),
  PH("Je suis content que tu … venu.", "sois", ["es", "est"], "Après un sentiment (<em>content que</em>) : le subjonctif.", 1),
  PH("Que tu le … ou non, c'est ainsi.", "veuilles", ["veux", "veut"], "Subjonctif de <em>vouloir</em> : <strong>que tu veuilles</strong>.", 1),
  PH("Il faut que tu … attention.", "fasses", ["fais", "fait"], "Subjonctif : <strong>que tu fasses</strong>.", 0),
  PH("On dit qu'il … très riche.", "est", ["soit", "sois"], "Après <em>on dit que</em> : l'indicatif.", 0),
  PH("Il est temps que nous …", "partions", ["partons", "partirons"], "Après <em>il est temps que</em> : le subjonctif.", 1),
  PH("Je cherche quelqu'un qui … parler chinois.", "sache", ["sait", "saura"], "Une personne qu'on n'est pas sûr de trouver : subjonctif.", 1),
  PH("Je connais quelqu'un qui … parler chinois.", "sait", ["sache", "saches"], "Une personne réelle : indicatif.", 1),
  PH("Pourvu qu'il … beau demain !", "fasse", ["fait", "fera"], "Un souhait (<em>pourvu que</em>) : le subjonctif.", 0),
  PH("Il faut que tu … à l'heure.", "sois", ["es", "soit"], "Subjonctif d'<em>être</em> : <strong>que tu sois</strong>.", 0),
];
GEN.r10 = genBanque(B_R10, 'Règle 10 : indicatif ou subjonctif');
/* ============================================================
   4e – 3e · ORTHOGRAPHE LEXICALE (MNEMORTHO v7)
   Doublets et étymologie, préfixes savants, familles irrégulières,
   paronymes, écriture des nombres.
   ============================================================ */

/* --- Étymologie : doublets et lettres étymologiques --- */
const B_ETYMO = [
  QX("<strong>hôtel</strong> et <strong>hôpital</strong> viennent du même mot latin <em>hospitale</em>. Ce sont…", "des doublets : un mot populaire et un mot savant", ["des synonymes", "des homophones"], "Le mot populaire (<em>hôtel</em>) a perdu le s, remplacé par un accent ; le mot savant (<em>hôpital</em>) l'a gardé dans <em>hospitalier</em>.", 0),
  QX("Le mot savant qui fait doublet avec <strong>frêle</strong> (latin <em>fragilis</em>), c'est…", "fragile", ["fraise", "fréquent"], "<em>fragilis</em> → <em>frêle</em> (populaire) et <em>fragile</em> (savant).", 0),
  QX("Le mot savant qui fait doublet avec <strong>loyal</strong> (latin <em>legalis</em>), c'est…", "légal", ["légume", "royal"], "<em>legalis</em> → <em>loyal</em> et <em>légal</em>.", 1),
  QX("Le mot savant qui fait doublet avec <strong>écouter</strong> (latin <em>auscultare</em>), c'est…", "ausculter", ["écuyer", "acoustique"], "Le médecin <em>ausculte</em> : il écoute le cœur.", 1),
  QX("Le mot savant qui fait doublet avec <strong>chose</strong> (latin <em>causa</em>), c'est…", "cause", ["chausse", "case"], "<em>causa</em> → <em>chose</em> (populaire) et <em>cause</em> (savant).", 0),
  QX("Le mot savant qui fait doublet avec <strong>entier</strong> (latin <em>integer</em>), c'est…", "intègre", ["intérieur", "entêté"], "<em>integer</em> → <em>entier</em>, <em>intègre</em>, <em>intégral</em>.", 1),
  QX("Le mot savant qui fait doublet avec <strong>sevrer</strong> (latin <em>separare</em>), c'est…", "séparer", ["sévère", "serrer"], "On sevre un bébé : on le sépare du lait de sa mère.", 1),
  QX("Le g muet de <strong>doigt</strong> vient du latin…", "digitus", ["dignitas", "dogma"], "<em>digitus</em> : <em>digital, digitale</em>.", 0),
  QX("Le p muet de <strong>sept</strong> vient du latin…", "septem", ["sapientia", "spectare"], "<em>septem</em> : <em>septembre</em> (autrefois le 7e mois), <em>septuagénaire</em>.", 0),
  QX("Le d de <strong>poids</strong> a été ajouté par erreur parce qu'on croyait que le mot venait de…", "pondus (le poids)", ["pes, pedis (le pied)", "podium"], "Le mot vient en réalité de <em>pensum</em> (ce qui est pesé) : le d est une fausse étymologie !", 1),
  QX("Le s muet de <strong>legs</strong> (ce qu'on lègue) vient…", "d'une confusion avec le latin legatum et le mot lais", ["du verbe léguer", "d'un pluriel ancien"], "<em>legs</em> vient de <em>laisser</em> (ancien <em>lais</em>) ; on l'a écrit avec g et s par confusion avec <em>léguer</em>.", 1),
  QX("Le h de <strong>huile</strong>, <strong>huit</strong>, <strong>huître</strong> a été ajouté pour…", "qu'on ne lise pas v (u et v s'écrivaient pareil)", ["faire joli", "marquer une origine grecque"], "Sans h, on aurait pu lire « vile », « vit ». Le latin disait <em>oleum, octo, ostrea</em>.", 1),
  QX("<strong>Nénuphar</strong> s'écrit avec ph (ou avec f depuis 1990) car on croyait que le mot venait…", "du grec, alors qu'il vient de l'arabe et du persan", ["du latin", "de l'anglais"], "Une fausse étymologie : <em>nénufar</em> est l'orthographe de 1990, plus fidèle à l'origine.", 1),
  QX("Le mot <strong>chef</strong> vient du latin <em>caput</em>. Quel est le mot savant de la même famille ?", "capitaine", ["chèvre", "chétif"], "<em>caput</em> (la tête) : <em>chef</em>, <em>capitaine</em>, <em>capital</em>, <em>décapiter</em>.", 0),
  QX("Le mot <strong>œil</strong> vient de <em>oculus</em>. Quel est le mot savant de la même famille ?", "oculiste", ["œillet", "occulte"], "<em>oculus</em> : <em>oculaire, oculiste, binoculaire</em>.", 0),
  QX("Le mot <strong>eau</strong> vient de <em>aqua</em>. Quel est le mot savant de la même famille ?", "aquatique", ["équateur", "acquitter"], "<em>aqua</em> : <em>aquarium, aquatique, aqueduc</em>.", 0),
  QX("Le mot <strong>lait</strong> vient de <em>lac, lactis</em>. Quel est le mot savant de la même famille ?", "lactose", ["lacet", "laitue"], "<em>lactis</em> : <em>lactique, lactose, allaiter</em> (le t !). (La <em>laitue</em> en vient aussi, mais c'est un mot populaire.)", 1),
  QX("Le mot <strong>nuit</strong> vient de <em>nox, noctis</em>. Quel est l’adjectif savant de la même famille ?", "nocturne", ["nuisible", "nocif"], "<em>noctis</em> : <em>nocturne, noctambule</em>.", 0),
  QX("Le mot <strong>mer</strong> vient de <em>mare</em>. Quel est l’adjectif savant de la même famille ?", "maritime", ["marron", "martial"], "<em>mare</em> : <em>marin, maritime, marée</em>.", 0),
  QX("Le mot <strong>dent</strong> vient de <em>dens, dentis</em>. Le mot grec équivalent donne…", "orthodontiste", ["dentiste", "dentelle"], "Grec <em>odous, odontos</em> : <em>orthodontiste</em> (qui redresse les dents).", 1),
  QX("Le mot <strong>évêque</strong> vient du grec <em>episkopos</em>. Quel est le mot savant de la même famille ?", "épiscopal", ["épisode", "épicier"], "<em>episkopos</em> → <em>évêque</em> (populaire) et <em>épiscopal</em> (savant).", 1),
  QX("Le circonflexe de <strong>hôpital</strong> remplace…", "un s (hospitalier)", ["un e", "un h"], "Ancien <em>hospital</em>.", 0),
  QX("Le circonflexe de <strong>bête</strong> remplace…", "un s (bestial)", ["un e", "un t"], "Ancien <em>beste</em> : <em>bestiole, bestiaire</em>.", 0),
  QX("Le circonflexe de <strong>croûte</strong> remplace…", "un s (crustacé)", ["un u", "un t"], "Latin <em>crusta</em> : <em>crustacé, incruster</em>.", 1),
  QX("Le circonflexe de <strong>âne</strong> remplace…", "un s (ancien asne)", ["un a", "un n"], "Latin <em>asinus</em> : <em>asinien</em>.", 1),
  QX("Le mot <strong>dîner</strong> s'écrit avec un accent circonflexe (facultatif depuis 1990) parce que…", "l'ancien français disait disner", ["le i est long", "il vient du grec"], "Le s a disparu, l'accent est resté (on peut écrire <em>diner</em>).", 1),
  QX("<strong>Orthographe</strong> vient du grec <em>orthos</em> (droit, correct) et…", "graphein (écrire)", ["graphis (le crayon)", "phônê (la voix)"], "Écrire correctement.", 0),
  QX("Le mot <strong>ennui</strong> vient du latin <em>in odio</em>, qui veut dire…", "en haine", ["en dedans", "sans vie"], "« J'ai cela en haine » : <em>ennui, ennuyer</em>. Le sens s'est beaucoup affaibli !", 1),
  QX("Le mot <strong>travail</strong> viendrait du latin <em>tripalium</em>, qui désignait…", "un instrument de torture à trois pieux", ["un outil de paysan", "une charrue"], "Le sens a beaucoup évolué ! (Les étymologistes en discutent encore.)", 1),
  QX("Le mot <strong>copain</strong> vient de <em>cum</em> (avec) + <em>panis</em>, qui veut dire…", "le pain", ["le pays", "la paix"], "Le copain, c'est celui avec qui on partage le pain (comme le <em>compagnon</em>).", 0),
];
GEN.etymo = genBanque(B_ETYMO, 'L\'étymologie : doublets et lettres étymologiques');

/* --- Les préfixes savants et leurs pièges --- */
const B_PREFIXES = [
  QX("Le contraire de <strong>moral</strong> (qui ne se soucie pas de la morale), c'est…", "amoral", ["ammoral", "anmoral"], "Le <strong>a-</strong> privatif grec : <em>amoral, apolitique</em> ; <strong>an-</strong> devant une voyelle : <em>anormal, analphabète</em>.", 0),
  QX("Qui ne sait ni lire ni écrire : un…", "analphabète", ["inalphabète", "aalphabète"], "<em>an-</em> (privatif grec, devant une voyelle) + <em>alphabet</em>.", 0),
  QX("Un mauvais fonctionnement, c'est un…", "dysfonctionnement", ["disfonctionnement", "difonctionnement"], "<strong>dys-</strong> (grec : mal, difficile) : <em>dyslexie, dysfonctionnement</em>. Ne pas confondre avec <em>dis-</em> (séparation : <em>disparaître</em>).", 1),
  QX("Mettre une date antérieure sur une lettre : …", "antidater", ["antédater", "antydater"], "Exception : <em>antidater</em> (anti- = avant ici). En général <strong>anté-</strong> = avant (<em>antérieur</em>), <strong>anti-</strong> = contre (<em>antivol</em>).", 1),
  QX("Un objet qui empêche le vol : un…", "antivol", ["antévol", "entivol"], "<strong>anti-</strong> = contre.", 0),
  QX("Ce qui vient avant, dans le temps : …", "antérieur", ["antirieur", "antérrieur"], "<strong>anté-</strong> = avant : <em>antérieur, antécédent</em> ; <strong>anti-</strong> = contre.", 0),
  QX("La moitié d'une sphère : un…", "hémisphère", ["démisphère", "émisphère"], "<strong>hémi-</strong> (grec : demi) : <em>hémisphère, hémicycle</em>.", 0),
  QX("Entre plusieurs nations : …", "international", ["intranational", "entrenational"], "<strong>inter-</strong> = entre ; <strong>intra-</strong> = à l'intérieur (<em>intraveineux</em>).", 0),
  QX("À l'intérieur d'un muscle : une piqûre…", "intramusculaire", ["intermusculaire", "intremusculaire"], "<strong>intra-</strong> = dedans.", 1),
  QX("Avec + <strong>porter</strong> donne…", "comporter", ["conporter", "cooporter"], "<strong>con-</strong> devient <strong>com-</strong> devant m, b, p : <em>combattre, comporter</em>.", 0),
  QX("Avec + <strong>laborer</strong> (travailler) donne…", "collaborer", ["colaborer", "conlaborer"], "<strong>con-</strong> devient <strong>col-</strong> devant l : deux l.", 0),
  QX("Avec + <strong>respondre</strong> donne…", "correspondre", ["corespondre", "conrespondre"], "<strong>con-</strong> devient <strong>cor-</strong> devant r : deux r.", 0),
  QX("Avec + <strong>exister</strong> donne…", "coexister", ["conexister", "coéxister"], "<strong>co-</strong> devant une voyelle : <em>coexister, coopérer</em>.", 1),
  QX("Rendre commode, ajuster : …", "accommoder", ["acommoder", "accomoder"], "<em>ad</em> + <em>commode</em> : deux c, deux m. Un piège célèbre !", 1),
  QX("Donner son accord : …", "acquiescer", ["aquiescer", "acquiesser"], "<em>ad</em> + <em>quiescere</em> (se reposer) : <strong>cq</strong>, et <strong>sc</strong>.", 1),
  QX("Enlever les arbres : …", "déboiser", ["déboisser", "desboiser"], "<strong>dé-</strong> (enlever) + <em>bois</em>.", 0),
  QX("Rendre lisible de nouveau ou lire une deuxième fois : …", "relire", ["rélire", "rrelire"], "<strong>re-</strong> sans accent devant une consonne : <em>relire, refaire</em> ; <strong>ré-</strong> devant une voyelle : <em>réécrire</em>.", 0),
  QX("Écrire de nouveau : …", "réécrire", ["reécrire", "récrire seulement"], "<strong>ré-</strong> devant une voyelle (on admet aussi <em>récrire</em>).", 1),
  QX("Pas content, mécontent ; mal adroit : …", "maladroit", ["malladroit", "méladroit"], "<strong>mal-</strong> : <em>maladroit, malhonnête</em> ; <strong>mé-</strong> : <em>mécontent, méconnaître</em>.", 0),
  QX("Ce qui entoure : le…", "périmètre", ["pérymètre", "parimètre"], "<strong>péri-</strong> (grec : autour) : <em>périphérie, périmètre</em>.", 0),
  QX("Placé au-dessus : …", "superposé", ["suprposé", "superposer"], "<strong>super-, supra-</strong> = au-dessus.", 0),
  QX("Mettre en ordre de nouveau : …", "réorganiser", ["reorganiser", "rorganiser"], "<strong>ré-</strong> devant une voyelle : accent aigu.", 0),
  QX("Qu'on ne peut pas lire : …", "illisible", ["inlisible", "ilisible"], "<em>in-</em> → <em>il-</em> devant l.", 0),
  QX("Qu'on ne peut pas réparer : …", "irréparable", ["inréparable", "iréparable"], "<em>in-</em> → <em>ir-</em> devant r.", 0),
  QX("Qui n'est pas mangeable : …", "immangeable", ["inmangeable", "imangeable"], "<em>in-</em> → <em>im-</em> devant m : deux m.", 0),
  QX("Mettre en terre : …", "enterrer", ["anterrer", "enterer"], "<strong>en-</strong> + <em>terre</em> : deux r.", 0),
  QX("Rendre plus beau : …", "embellir", ["enbellir", "embélir"], "<strong>en-</strong> devient <strong>em-</strong> devant b, m, p.", 0),
  QX("Sortir de l'eau, en émerger, c'est le contraire d'…", "immerger", ["imerger", "inmerger"], "<em>in</em> (dans) + <em>mergere</em> : <em>immerger</em> ; <em>e</em> (hors de) : <em>émerger</em>.", 1),
  QX("Avant l'histoire : la…", "préhistoire", ["prohistoire", "priistoire"], "<strong>pré-</strong> = avant (<em>préhistoire, prévoir</em>) ; <strong>pro-</strong> = en avant, pour (<em>projeter, promouvoir</em>).", 0),
  QX("Mettre hors de la loi : …", "proscrire", ["prescrire", "perscrire"], "<em>proscrire</em> = interdire ; <em>prescrire</em> = ordonner (le médecin prescrit).", 1),
];
GEN.prefixes = genBanque(B_PREFIXES, 'Les préfixes savants et leurs pièges');

/* --- Les familles irrégulières : une consonne ou deux ? --- */
const FQ = (ph, r, f, e, n) => QX('Quelle est la bonne écriture ?<br>' + ph, r, f, e, n, ph.replace('…', r) + ' Quelle est la bonne écriture ?');
const B_FAMILLES2 = [
  FQ("C'est un grand …", "honneur", ["honeur", "honnheur"], "<strong>honneur</strong> : deux n ; mais <em>honorer, honorable</em> : un seul !", 0),
  FQ("Il faut … nos ancêtres.", "honorer", ["honnorer", "honorrer"], "<strong>honorer</strong> : un seul n, malgré <em>honneur</em>.", 0),
  FQ("Le téléphone va …", "sonner", ["soner", "sonnner"], "<strong>sonner</strong> : deux n ; mais <em>sonore, sonorité</em> : un seul.", 0),
  FQ("Ce violon a un son très …", "sonore", ["sonnore", "sonor"], "<strong>sonore</strong> : un n.", 0),
  FQ("Le fermier pousse sa …", "charrette", ["charette", "chariette"], "<strong>charrette</strong> : deux r ; mais <em>chariot</em> : un seul !", 0),
  FQ("Le … fait ses comptes.", "comptable", ["contable", "comtable"], "<strong>comptable</strong> : le p de <em>compter</em> (latin <em>computare</em>).", 0),
  FQ("C'est un soldat très …", "combatif", ["combattif", "combatiff"], "<strong>combatif</strong> : un t, malgré <em>combattre</em>.", 1),
  FQ("Il faut … pour gagner.", "combattre", ["combatre", "conbattre"], "<strong>combattre</strong> : deux t, comme <em>battre</em>.", 0),
  FQ("Le directeur va … un nouveau chef.", "nommer", ["nomer", "nommmer"], "<strong>nommer</strong> : deux m ; mais <em>nominal, nomination</em> : un seul.", 0),
  FQ("Sa … a été annoncée.", "nomination", ["nommination", "nominasion"], "<strong>nomination</strong> : un m.", 1),
  FQ("Le chat essaie d'… la souris.", "attraper", ["attrapper", "atraper"], "<strong>attraper</strong> : deux t, un p ; mais <em>trappe</em> : deux p !", 1),
  FQ("Il est tombé dans la …", "trappe", ["trape", "trapppe"], "<strong>trappe</strong> : deux p.", 0),
  FQ("Il a eu un visage tout …", "boursouflé", ["boursoufflé", "bourssouflé"], "<strong>boursouflé</strong> : un f, malgré <em>souffler</em> (on accepte <em>boursoufflé</em> depuis 1990).", 1),
  FQ("Le vent va …", "souffler", ["soufler", "souffller"], "<strong>souffler</strong> : deux f.", 0),
  FQ("Ce dessert est un vrai …", "régal", ["réguale", "régale"], "Un <strong>régal</strong>, sans e.", 0),
  FQ("Il faut … ce texte.", "résumer", ["résummer", "rézumer"], "<strong>résumer</strong> : un m.", 0),
  FQ("Il y a de la … sur le pare-brise.", "buée", ["buë", "bué"], "<strong>buée</strong> : nom féminin en <em>-ée</em>.", 0),
  FQ("Il travaille de manière …", "traditionnelle", ["traditionelle", "traditionnele"], "<strong>traditionnel</strong> : deux n (comme <em>personnel, rationnel</em>).", 0),
  FQ("C'est une erreur …", "professionnelle", ["professionelle", "proffessionnelle"], "<strong>professionnel</strong> : un f, deux s, deux n, deux l au féminin.", 1),
  FQ("Il faut être …", "raisonnable", ["raisonable", "raisonnabble"], "<strong>raisonnable</strong> : deux n (<em>raisonner</em>).", 0),
  FQ("C'est un homme très …", "sympathique", ["sympatique", "simpathique"], "<strong>sympathique</strong> : y et th, du grec <em>sun + pathos</em> (souffrir avec).", 0),
  FQ("C'est un … ami.", "excellent", ["exellent", "excelent"], "<strong>excellent</strong> : xc, deux l.", 0),
  FQ("Il a eu un … de rire.", "accès", ["acès", "accé"], "<strong>accès</strong> : deux c, accent grave, s final.", 1),
  FQ("La … est fermée.", "patinoire", ["patinnoire", "patinoir"], "<strong>patinoire</strong> : nom féminin en <em>-oire</em>.", 0),
  FQ("Ce … est dangereux.", "carrefour", ["carefour", "carrefourre"], "<strong>carrefour</strong> : deux r, un f.", 0),
  FQ("Il faut … la date.", "rappeler", ["rapeler", "rappeller"], "<strong>rappeler</strong> : deux p (re + appeler), un l (mais <em>il rappelle</em>).", 1),
  FQ("C'est une … difficile.", "intervention", ["intervension", "intervantion"], "<strong>intervention</strong> : de <em>intervenir</em>, <em>-tion</em>.", 0),
  FQ("Il faut … les droits de chacun.", "respecter", ["réspecter", "respècter"], "Pas d'accent devant deux consonnes (<em>sp</em>) : <strong>respecter</strong>.", 1),
  FQ("Il a un … pour la peinture.", "talent", ["talant", "tallent"], "<strong>talent</strong> : <em>-ent</em>.", 0),
  FQ("Son … est remarquable.", "dévouement", ["dévoûment", "dévoument"], "<strong>dévouement</strong> : on garde le e muet (<em>dévouer</em>). (Mais <em>dénuement</em>, <em>remerciement</em>.)", 1),
];
GEN.familles2 = genBanque(B_FAMILLES2, 'Les familles irrégulières : une consonne ou deux ?');

/* --- Les paronymes du lycée --- */
const B_PARONYMES2 = [
  HOMO("Les policiers ont fait … dans la maison.", "irruption", ["éruption"], "<strong>irruption</strong> = entrée brusque (<em>in</em> + <em>rumpere</em>, rompre). Une <em>éruption</em> : sortie brusque (volcan, boutons).", 1),
  HOMO("Le volcan est entré en …", "éruption", ["irruption"], "<strong>éruption</strong> : <em>e</em> (hors de) + <em>rumpere</em>.", 0),
  HOMO("Le juge a puni ce voleur pour … ", "effraction", ["infraction"], "<strong>effraction</strong> = bris d'une serrure, d'une porte. Une <em>infraction</em> = une faute contre la loi.", 1),
  HOMO("Rouler trop vite est une … au code de la route.", "infraction", ["effraction"], "<strong>infraction</strong> = faute contre une règle.", 0),
  HOMO("Le danger est … : il faut partir tout de suite.", "imminent", ["éminent"], "<strong>imminent</strong> = qui va arriver très bientôt. <em>éminent</em> = remarquable.", 0),
  HOMO("C'est un … professeur de médecine.", "éminent", ["imminent"], "<strong>éminent</strong> = remarquable, supérieur.", 0),
  HOMO("Le professeur lui a … une punition.", "infligé", ["affligé"], "<strong>infliger</strong> une peine. <em>affliger</em> = rendre triste.", 1),
  HOMO("Cette triste nouvelle l'a …", "affligé", ["infligé"], "<strong>affliger</strong> = faire de la peine.", 1),
  HOMO("Ce jeune pianiste est un …", "prodige", ["prodigue"], "Un <strong>prodige</strong> = un enfant extraordinaire. <em>prodigue</em> = qui dépense trop (l'enfant prodigue).", 1),
  HOMO("Il dépense tout : il est très …", "prodigue", ["prodige"], "<strong>prodigue</strong> = qui gaspille.", 1),
  HOMO("Le malade a … la santé.", "recouvré", ["recouvert"], "<strong>recouvrer</strong> = retrouver (la santé, la vue). <em>recouvrir</em> = couvrir de nouveau.", 1),
  HOMO("La neige a … les champs.", "recouvert", ["recouvré"], "<strong>recouvrir</strong> : le participe est <em>recouvert</em>.", 0),
  HOMO("La … de deux trains a fait des blessés.", "collision", ["collusion"], "Une <strong>collision</strong> = un choc. Une <em>collusion</em> = une entente secrète.", 1),
  HOMO("Le match s'est terminé après les …", "prolongations", ["prolongements"], "Les <strong>prolongations</strong> = le temps ajouté. Le <em>prolongement</em> = ce qui allonge dans l'espace (le prolongement d'une route).", 1),
  HOMO("Le … de cette rue mène à la gare.", "prolongement", ["prolongation"], "Dans l'espace : <strong>prolongement</strong>.", 1),
  HOMO("Le président a prononcé une …", "allocution", ["allocation"], "Une <strong>allocution</strong> = un discours (latin <em>loqui</em>, parler). Une <em>allocation</em> = une somme d'argent versée.", 1),
  HOMO("La famille reçoit une … chaque mois.", "allocation", ["allocution"], "Une <strong>allocation</strong> = une somme allouée.", 0),
  HOMO("L'… du toit est très forte.", "inclinaison", ["inclination"], "L'<strong>inclinaison</strong> = la pente. L'<em>inclination</em> = un penchant, un goût.", 1),
  HOMO("Il a une … pour la musique.", "inclination", ["inclinaison"], "Une <strong>inclination</strong> = un goût, un penchant.", 1),
  HOMO("Le criminel a … un vol.", "perpétré", ["perpétué"], "<strong>perpétrer</strong> = commettre (un crime). <em>perpétuer</em> = faire durer.", 1),
  HOMO("Ce village … une vieille tradition.", "perpétue", ["perpètre"], "<strong>perpétuer</strong> = faire durer toujours (perpétuel).", 1),
  HOMO("Ce n'est qu'une … : rien n'est prouvé.", "conjecture", ["conjoncture"], "Une <strong>conjecture</strong> = une supposition. La <em>conjoncture</em> = la situation (économique).", 1),
  HOMO("La … économique est difficile.", "conjoncture", ["conjecture"], "La <strong>conjoncture</strong> = l'ensemble des circonstances.", 1),
  HOMO("Elle a … le souvenir de son grand-père.", "évoqué", ["invoqué"], "<strong>évoquer</strong> = rappeler à la mémoire. <em>invoquer</em> = appeler à l'aide (un dieu, une raison).", 1),
  HOMO("Il a … une excuse pour ne pas venir.", "invoqué", ["évoqué"], "<strong>invoquer</strong> une raison, un prétexte.", 1),
  HOMO("Son … de la défaite l'honore.", "acceptation", ["acception"], "L'<strong>acceptation</strong> = le fait d'accepter ; l'<em>acception</em> = un des sens d'un mot.", 1),
  HOMO("Ce mot a plusieurs …", "acceptions", ["acceptations"], "L'<strong>acception</strong> d'un mot = un de ses sens.", 1),
  HOMO("Il a l'air … : il ne fait rien.", "désœuvré", ["désoeuvrer"], "<strong>désœuvré</strong> = sans ouvrage (sans œuvre).", 1),
  HOMO("Il ne faut pas … les règles.", "enfreindre", ["enfraindre"], "<strong>enfreindre</strong> : comme <em>peindre, éteindre</em> (et l'<em>infraction</em>).", 1),
  HOMO("Il a … l'eau du verre.", "renversé", ["reversé"], "<strong>renverser</strong> = faire tomber ; <em>reverser</em> = verser de nouveau.", 1),
];
GEN.paronymes2 = genBanque(B_PARONYMES2, 'Les paronymes : éruption ou irruption ?');

/* --- L'écriture des nombres et des mots invariables --- */
const B_NOMBRES = [
  QX("80 s'écrit…", "quatre-vingts", ["quatre-vingt", "quatres-vingts"], "<strong>vingt</strong> prend un s quand il est multiplié et termine le nombre.", 0),
  QX("85 s'écrit…", "quatre-vingt-cinq", ["quatre-vingts-cinq", "quatre vingt cinq"], "Suivi d'un autre nombre, <strong>vingt</strong> ne prend pas de s. Depuis 1990, on met des traits d'union partout.", 0),
  QX("300 s'écrit…", "trois-cents", ["trois-cent", "trois cent"], "<strong>cent</strong> prend un s quand il est multiplié et termine le nombre (traits d'union : règle de 1990 ; on trouve aussi <em>trois cents</em>).", 0),
  QX("305 s'écrit…", "trois-cent-cinq", ["trois-cents-cinq", "trois-cent cinq"], "Suivi d'un autre nombre : <strong>cent</strong> sans s.", 0),
  QX("2 000 s'écrit…", "deux-mille", ["deux-milles", "deux-mil"], "<strong>mille</strong> est toujours invariable.", 0),
  QX("« la page quatre-vingt » : vingt ne prend pas de s car…", "le nombre est un numéro (la 80e page)", ["il est seul", "c'est une erreur"], "Quand le nombre sert de rang, il reste invariable : <em>page quatre-vingt, l'an mille neuf cent</em>.", 1),
  QX("21 s'écrit (orthographe de 1990)…", "vingt-et-un", ["vingt un", "vingts-et-un"], "Depuis 1990 : traits d'union partout, <em>vingt-et-un</em> (on trouve aussi <em>vingt et un</em>).", 1),
  QX("Deux millions s'écrit…", "deux millions", ["deux million", "deux-millions-s"], "<strong>million</strong> et <strong>milliard</strong> sont des noms : ils prennent un s.", 0),
  QX("« Ils sont arrivés à six heures et … »", "demie", ["demi", "demis"], "Après le nom, <strong>demi</strong> s'accorde en genre : <em>heure</em> est féminin.", 0),
  QX("« deux … -heures »", "demi", ["demie", "demies"], "Devant le nom : <strong>demi-</strong> invariable.", 0),
  QX("« Ils sont sortis … -tête »", "nu", ["nus", "nue"], "Devant le nom : <strong>nu-</strong> invariable.", 1),
  QX("Les habitants de la France : les …", "Français", ["français", "Françaises seulement"], "Nom d'habitant : majuscule. L'adjectif et la langue : minuscule (<em>le français, un livre français</em>).", 0),
  QX("« Il parle très bien le … »", "français", ["Français", "Francais"], "La langue : minuscule.", 0),
  QX("« un vin … »", "français", ["Français", "francais"], "Adjectif : minuscule, et cédille.", 0),
  QX("« Je les ai vus … deux. »", "tous", ["tout", "toutes"], "<strong>tous les deux</strong> : pronom, pluriel.", 0),
  QX("« Elles sont … étonnées. »", "tout", ["toutes", "tous"], "<strong>tout</strong> adverbe, invariable devant une voyelle.", 1),
  QX("« Elles sont … honteuses. »", "toutes", ["tout", "tous"], "Devant un adjectif féminin qui commence par un h aspiré ou une consonne : <strong>toutes</strong>.", 1),
  QX("« Il a … les qualités. »", "toutes", ["tout", "tous"], "Devant <em>les qualités</em> (féminin pluriel) : <strong>toutes</strong>.", 0),
  QX("« Ces fleurs sentent … »", "bon", ["bonnes", "bons"], "<strong>bon</strong> employé comme adverbe (sentir bon) : invariable.", 1),
  QX("« Ils parlent … »", "fort", ["forts", "fortes"], "<strong>fort</strong> employé comme adverbe : invariable.", 0),
  QX("« Elles coûtent … »", "cher", ["chères", "chers"], "<strong>cher</strong> adverbe : invariable.", 0),
  QX("« … de mille personnes » : on écrit…", "Près", ["Prêt", "Prés"], "<strong>près de</strong> = presque, environ.", 0),
  QX("« Ils ont … ans. »", "vingt", ["vingts", "vint"], "Vingt seul, non multiplié : pas de s.", 0),
  QX("1 000 000 000 s'écrit…", "un milliard", ["un mille-million", "un milliar"], "<strong>milliard</strong> : un nom, avec un d final (il prend un s au pluriel).", 0),
  QX("« … documents ci-joints » ou « ci-joint les documents » ?", "Veuillez trouver ci-joint les documents", ["Veuillez trouver ci-jointes les documents", "Veuillez trouver ci-joints les documents"], "En tête de phrase ou devant le nom sans déterminant, <strong>ci-joint</strong> est invariable ; après le nom, il s'accorde : <em>les documents ci-joints</em>.", 1),
  QX("« … les enfants, tout le monde est venu. »", "Excepté", ["Exceptés", "Exceptées"], "Placé devant le nom, <strong>excepté</strong> est invariable (comme <em>vu, passé, compris</em>).", 1),
  QX("« les … de la Seine »", "bords", ["Bords", "bord"], "Nom commun : minuscule ; <em>Seine</em> : nom propre.", 0),
  QX("« les … » (les habitants de Paris)", "Parisiens", ["parisiens", "Parisien"], "Nom d'habitant : majuscule.", 0),
  QX("« la … française » (le pays)", "République", ["république", "Republique"], "Le nom d'une institution unique : majuscule.", 1),
  QX("Le nom d'un jour de la semaine s'écrit…", "avec une minuscule : lundi", ["avec une majuscule : Lundi", "au pluriel : lundis"], "Les jours et les mois : minuscule (<em>lundi 3 mai</em>).", 0),
];
GEN.nombres = genBanque(B_NOMBRES, 'Les nombres, les majuscules et les mots invariables');
/* ============================================================
   4e – 3e · LES MOTS À RETENIR (dictée de mots) (MNEMORTHO v7)
   [mot, phrase (~ = le mot), explication, difficile ?, autres graphies acceptées]
   ============================================================ */
const MOTS_43 = [
  /* les pièges des consonnes doubles */
  ['accommoder', 'Il faut savoir s\'~ de tout.', '<strong>accommoder</strong> : deux c, deux m (<em>ad</em> + <em>commode</em>).', 1],
  ['acquiescer', 'Il fit un signe pour ~.', '<strong>acquiescer</strong> : <strong>cq</strong>, puis <strong>sc</strong>.', 1],
  ['agressif', 'Ce chien est ~.', '<strong>agressif</strong> : un seul g, deux s (en anglais <em>aggressive</em> : piège !).', 1],
  ['apercevoir', 'On peut ~ la mer.', '<strong>apercevoir</strong> : un seul p, malgré <em>apparaître</em>.', 1],
  ['appeler', 'Je vais t\'~ demain.', '<strong>appeler</strong> : deux p, un l (mais <em>j\'appelle</em>).'],
  ['carrousel', 'Les enfants tournent sur le ~.', '<strong>carrousel</strong> : deux r, un s qui se dit [z].', 1],
  ['connexion', 'La ~ internet est coupée.', '<strong>connexion</strong> : deux n, et x (comme <em>connexe</em>).', 1],
  ['développement', 'Le ~ durable est un enjeu.', '<strong>développement</strong> : un l, deux p.', 1],
  ['envelopper', 'Il faut ~ le cadeau.', '<strong>envelopper</strong> : un l, deux p (mais <em>enveloppe</em>, et <em>développer</em>).', 1],
  ['occurrence', 'En l\'~, il avait raison.', '<strong>occurrence</strong> : deux c, deux r.', 1],
  ['personnalité', 'Elle a une forte ~.', '<strong>personnalité</strong> : deux n (comme <em>personne</em>).'],
  ['rationnel', 'C\'est un choix ~.', '<strong>rationnel</strong> : deux n, mais <em>rationalité</em> : un seul !', 1],
  ['succinct', 'Fais un résumé ~.', '<strong>succinct</strong> : deux c, et <strong>ct</strong> final (latin <em>succinctus</em>).', 1],
  ['traditionnel', 'C\'est un plat ~.', '<strong>traditionnel</strong> : deux n.'],
  ['ressusciter', 'Le printemps fait ~ la nature.', '<strong>ressusciter</strong> : <strong>ss</strong>, puis <strong>sc</strong>.', 1],
  ['abasourdi', 'Il est resté ~.', '<strong>abasourdi</strong> : un s qui se dit [z].', 1],
  /* les lettres grecques et latines */
  ['ambiguïté', 'Il n\'y a aucune ~.', '<strong>ambiguïté</strong> : le tréma sur le i (ou sur le u depuis 1990 : <em>ambigüité</em>).', 1, ['ambigüité']],
  ['amphithéâtre', 'Le cours a lieu dans l\'~.', '<strong>amphithéâtre</strong> : ph, th, et l\'accent de <em>théâtre</em>.', 1],
  ['anonyme', 'Il a reçu une lettre ~.', '<strong>anonyme</strong> : <em>an-</em> (sans) + <em>onoma</em> (le nom) : y grec.'],
  ['catastrophe', 'Ce fut une ~.', '<strong>catastrophe</strong> : ph grec.'],
  ['chrysanthème', 'Il a posé un ~ sur la tombe.', '<strong>chrysanthème</strong> : ch [k], y, th (« fleur d\'or »).', 1],
  ['enthousiasme', 'Il parle avec ~.', '<strong>enthousiasme</strong> : th (grec <em>theos</em>, dieu : être inspiré par un dieu).', 1],
  ['hypothèse', 'Ce n\'est qu\'une ~.', '<strong>hypothèse</strong> : h, y, th.'],
  ['mythologie', 'Il aime la ~ grecque.', '<strong>mythologie</strong> : y et th (<em>muthos</em>).'],
  ['paralysie', 'Il souffre d\'une ~ des jambes.', '<strong>paralysie</strong> : y grec.', 1],
  ['phénomène', 'C\'est un ~ étrange.', '<strong>phénomène</strong> : ph, puis deux accents différents.', 1],
  ['psychiatre', 'Il consulte un ~.', '<strong>psychiatre</strong> : ps, y, ch [k] (<em>psukhê</em>, l\'âme + <em>iatros</em>, le médecin).', 1],
  ['rhétorique', 'Il maîtrise la ~.', '<strong>rhétorique</strong> : rh grec.', 1],
  ['synonyme', 'Trouve un ~ de « beau ».', '<strong>synonyme</strong> : deux y.'],
  ['théorème', 'Il a appris le ~ de Pythagore.', '<strong>théorème</strong> : th, et deux accents.'],
  ['labyrinthe', 'Thésée entra dans le ~.', '<strong>labyrinthe</strong> : y puis i, et th.', 1],
  /* les lettres muettes et les accents */
  ['aiguille', 'Je n\'arrive pas à enfiler l\'~.', '<strong>aiguille</strong> : <strong>gui</strong>, où le u se prononce.'],
  ['asthme', 'Il souffre d\'~.', '<strong>asthme</strong> : un th muet ! (grec <em>asthma</em>).', 1],
  ['automne', 'Les feuilles tombent en ~.', '<strong>automne</strong> : un m muet.'],
  ['condamner', 'Le juge va ~ l\'accusé.', '<strong>condamner</strong> : un m muet (latin <em>damnare</em>).', 1],
  ['exaucer', 'Le génie va ~ ton vœu.', '<strong>exaucer</strong> = réaliser un vœu (de <em>exhausser</em>, élever). À ne pas confondre avec <em>exhausser</em> (rendre plus haut).', 1],
  ['fusil', 'Le chasseur prend son ~.', '<strong>fusil</strong> : un l muet.'],
  ['gageure', 'C\'est une véritable ~.', '<strong>gageure</strong> : le e sert seulement à faire dire [j] au g (on prononce « gajure »).', 1, ['gageüre']],
  ['heureusement', '~, il est arrivé à temps.', '<strong>heureusement</strong> : le e du féminin <em>heureuse</em>.'],
  ['magnétique', 'Le nord ~ attire l\'aiguille.', '<strong>magnétique</strong> : gn, et un accent aigu.'],
  ['mœurs', 'Les ~ ont changé.', '<strong>mœurs</strong> : œ, et un s car le mot s\'emploie toujours au pluriel.', 1],
  ['paraître', 'Il veut ~ plus vieux.', '<strong>paraître</strong> : l\'accent circonflexe sur le i devant t (facultatif depuis 1990).', 1, ['paraitre']],
  ['poêle', 'Fais cuire l\'œuf dans la ~.', '<strong>poêle</strong> : un ê, alors qu\'on dit « poile ».', 1],
  ['sculpture', 'Cette ~ est en marbre.', '<strong>sculpture</strong> : un p muet (latin <em>sculpere</em>).', 1],
  ['tempérament', 'Il a un ~ calme.', '<strong>tempérament</strong> : un p, un accent aigu.'],
  ['vaccin', 'Le ~ protège contre la maladie.', '<strong>vaccin</strong> : deux c (le premier [k], le second [s]) ; du latin <em>vacca</em>, la vache.', 1],
  /* les mots savants et administratifs */
  ['accueil', 'Merci pour cet ~ chaleureux.', '<strong>accueil</strong> : <strong>ue</strong> après le c, puis <strong>il</strong>.'],
  ['bénéfique', 'Ce repos lui a été ~.', '<strong>bénéfique</strong> : trois accents aigus, et <em>-que</em>.'],
  ['exhaustif', 'Fais une liste ~.', '<strong>exhaustif</strong> : un h après le x.', 1],
  ['exigence', 'Il a beaucoup d\'~.', '<strong>exigence</strong> : <em>-ence</em> (de <em>exigeant</em> : attention, le e après le g dans <em>exigeant</em> !).', 1],
  ['indispensable', 'L\'eau est ~ à la vie.', '<strong>indispensable</strong> : <em>-able</em>, et <strong>n</strong> devant s.'],
  ['négligence', 'C\'est une ~ grave.', '<strong>négligence</strong> : <em>-ence</em> (mais <em>négligeant</em>, le participe, et <em>négligent</em>, l\'adjectif !).', 1],
  ['occasionnel', 'C\'est un travail ~.', '<strong>occasionnel</strong> : deux c, un s, deux n.', 1],
  ['plébiscite', 'Ce fut un vrai ~.', '<strong>plébiscite</strong> : <strong>sc</strong>.', 1],
  ['quiproquo', 'Ce malentendu est un ~.', '<strong>quiproquo</strong> : en un seul mot (latin « quid pro quo », une chose pour une autre).', 1],
  ['récurrent', 'C\'est un problème ~.', '<strong>récurrent</strong> : deux r au milieu.', 1],
  ['subtil', 'C\'est un parfum ~.', '<strong>subtil</strong> : un l final (au féminin <em>subtile</em>).'],
  ['vraisemblable', 'Cette histoire est ~.', '<strong>vraisemblable</strong> : un s qui se dit [s] car c\'est <em>vrai</em> + <em>semblable</em>.', 1],
];
const B_MOTS43 = fabriqueMots(MOTS_43.filter((x, k, L) => L.findIndex((y) => y[0] === x[0]) === k));
GEN.mots43 = genBanque(B_MOTS43, 'Les mots à retenir (4e – 3e)');
/* ============================================================
   4e – 3e · ORTHOGRAPHE GRAMMATICALE (MNEMORTHO v7)
   Les homophones difficiles et les dix règles, au niveau du brevet.
   ============================================================ */

/* --- Les homophones difficiles --- */
const B_HOMO4 = [
  PH("… soient tes raisons, tu dois t'excuser.", "Quelles que", ["Quelques", "Quelle que"], "<strong>quel que</strong> + être au subjonctif : deux mots, et <em>quel</em> s'accorde avec le sujet (<em>tes raisons</em>).", 1),
  PH("J'ai acheté … livres.", "quelques", ["quelque", "quels que"], "<strong>quelques</strong> = plusieurs, devant un nom pluriel.", 0),
  PH("Il y a … vingt ans.", "quelque", ["quelques", "quel que"], "Devant un nombre, <strong>quelque</strong> = environ : invariable.", 1),
  PH("… il soit fatigué, il continue.", "Quoiqu'", ["Quoi qu'"], "<strong>quoique</strong> en un mot = bien que.", 1),
  PH("… il arrive, je resterai calme.", "Quoi qu'", ["Quoiqu'"], "<strong>quoi que</strong> en deux mots = quelle que soit la chose qui.", 1),
  PH("… arrivé, il se mit au travail.", "Sitôt", ["Si tôt"], "<strong>sitôt</strong> en un mot = aussitôt.", 1),
  PH("Je ne pensais pas qu'il viendrait …", "si tôt", ["sitôt"], "<strong>si tôt</strong> = tellement tôt (le contraire : <em>si tard</em>).", 1),
  PH("Il viendra … demain.", "peut-être", ["peut être"], "<strong>peut-être</strong> = probablement, avec un trait d'union.", 0),
  PH("Cela … vrai.", "peut être", ["peut-être"], "Le verbe <em>pouvoir</em> + <em>être</em> : on peut dire « cela <em>pourrait</em> être vrai ».", 0),
  PH("Il a … travaillé qu'il est épuisé.", "tant", ["temps", "t'en"], "<strong>tant</strong> = tellement.", 0),
  PH("Va … chercher un autre.", "t'en", ["temps", "tant"], "<strong>t'en</strong> = te + en (je vais <em>m'en</em> chercher un).", 1),
  PH("La … des élèves a réussi.", "plupart", ["plus part", "pluspart"], "<strong>la plupart</strong>, en un seul mot.", 0),
  PH("Ce … entre voisins dure depuis des années.", "différend", ["différent"], "Un <strong>différend</strong> = un désaccord (nom, avec un d).", 1),
  PH("Il n'… parle jamais.", "en", ["an"], "<strong>n'en</strong> = ne + en (de cela).", 0),
  PH("Mes amis ? Je … donne des nouvelles.", "leur", ["leurs"], "<strong>leur</strong> devant un verbe = à eux : jamais de s.", 0),
  PH("Ils ont pris … affaires.", "leurs", ["leur"], "Plusieurs affaires à eux : <strong>leurs</strong>.", 0),
  PH("Il a agi … tenir compte des conseils.", "sans", ["s'en", "c'en"], "<strong>sans</strong> = le contraire de avec.", 0),
  PH("Il ne … soucie guère.", "s'en", ["sans", "c'en"], "<strong>s'en</strong> soucier (je <em>m'en</em> soucie).", 1),
  PH("… est trop ! Je pars.", "C'en", ["S'en", "Sans"], "<strong>c'en est trop</strong> = cela + en.", 1),
  PH("C'est un homme … il faut se méfier.", "dont", ["donc"], "<strong>dont</strong>, pronom relatif : se méfier <em>de</em> cet homme.", 1),
  PH("Il n'y … a plus.", "en", ["an"], "<strong>il n'y en a plus</strong> : ne + y + en.", 1),
  PH("C'est la maison … je t'ai parlé.", "dont", ["donc"], "<strong>dont</strong> : parler <em>de</em> la maison.", 0),
  PH("Je pense, … je suis.", "donc", ["dont"], "<strong>donc</strong> = par conséquent.", 0),
  PH("… à la suite, nous verrons.", "Quant", ["Quand", "Qu'en"], "<strong>quant à</strong> = en ce qui concerne.", 0),
  PH("… dira-t-on ?", "Qu'en", ["Quand", "Quant"], "<strong>qu'en</strong> = que + en (que dira-t-on <em>de cela</em> ?).", 1),
  PH("Il fait … chaud qu'on étouffe.", "si", ["s'y", "ci"], "<strong>si</strong> = tellement.", 0),
  PH("Il … connaît bien en musique.", "s'y", ["si", "ci"], "<strong>s'y connaître</strong> (je <em>m'y</em> connais).", 1),
  PH("Elle est … contente de son travail.", "plutôt", ["plus tôt"], "<strong>plutôt</strong> = assez, de préférence.", 1),
  PH("Il est rentré … que d'habitude.", "plus tôt", ["plutôt"], "<strong>plus tôt</strong> = le contraire de <em>plus tard</em>.", 0),
  PH("Il est arrivé … de midi.", "près", ["prêt", "prés"], "<strong>près de</strong> = presque.", 0),
];
GEN.homo4 = genBanque(B_HOMO4, 'Les homophones difficiles');

/* --- Règle 1 : é/er/ez/imparfait/ai --- */
const B_R1_43 = [
  PH("Je les ai entendus …", "chanter", ["chantés", "chantaient"], "« Je les ai entendus <em>vendre</em> » : l'infinitif.", 0),
  PH("Elle s'est fait …", "gronder", ["grondée", "grondé"], "« Elle s'est fait <em>battre</em> » : l'infinitif (et <em>fait</em> reste invariable).", 1),
  PH("Ils ont laissé … leur chien.", "échapper", ["échappé", "échappés"], "« laissé <em>vendre</em> » : l'infinitif.", 1),
  PH("Les décisions … par le conseil seront appliquées.", "adoptées", ["adopter", "adoptaient"], "« Les décisions <em>vendues</em> » : participe passé, accordé.", 1),
  PH("Pour …, il faut travailler.", "réussir", ["réussi", "réussit"], "Après <em>pour</em> : l'infinitif.", 0),
  PH("Vous … arriver à l'heure.", "devez", ["devé", "devoir"], "Avec <em>vous</em> : <strong>-ez</strong>.", 0),
  PH("Il ne fait que …", "râler", ["râlé", "râlait"], "« Il ne fait que <em>vendre</em> » : l'infinitif.", 0),
  PH("Ce soir-là, je … seul.", "dînai", ["dîner", "dîné"], "Une action précise d'un récit, à la 1re personne : passé simple, <strong>-ai</strong>.", 1),
  PH("Chaque soir, je … seul.", "dînais", ["dîner", "dînai"], "Une habitude : l'imparfait, <strong>-ais</strong>.", 1),
  PH("Les élèves … à la porte attendaient.", "massés", ["masser", "massaient"], "« Les élèves <em>vendus</em> à la porte » : participe passé employé comme adjectif.", 1),
  PH("Il faut … avant de parler.", "réfléchir", ["réfléchi", "réfléchit"], "Après <em>il faut</em> : l'infinitif.", 0),
  PH("Vous auriez dû …", "téléphoner", ["téléphoné", "téléphonez"], "« Vous auriez dû <em>vendre</em> » : l'infinitif.", 0),
  PH("Vous auriez … téléphoner.", "dû", ["du", "devoir"], "Le participe passé de <em>devoir</em> : <strong>dû</strong>, avec un accent (pour ne pas confondre avec <em>du</em>).", 1),
  PH("Il a passé la soirée à …", "lire", ["lu", "lisait"], "Après <em>à</em> : l'infinitif (lire, verbe du 3e groupe).", 0),
  PH("Fatigué d'…, il s'assit.", "marcher", ["marché", "marchait"], "Après <em>de</em> : l'infinitif.", 0),
  PH("…, il s'assit.", "Fatigué", ["Fatiguer", "Fatiguait"], "« <em>Vendu</em>, il s'assit » : participe passé.", 0),
  PH("Ils se sont … de partir.", "dépêchés", ["dépêcher", "dépêchaient"], "« Ils se sont <em>vendus</em> » : participe, accordé.", 0),
  PH("Ne vous … pas !", "énervez", ["énerver", "énervé"], "Un ordre à <em>vous</em> : <strong>-ez</strong>.", 0),
  PH("Il m'a semblé … un bruit.", "entendre", ["entendu", "entendait"], "« Il m'a semblé <em>vendre</em> » : l'infinitif.", 1),
  PH("Le soleil … à l'horizon quand nous partîmes.", "se levait", ["se levé", "se lever"], "Une action qui dure, dans un récit au passé : l'imparfait.", 0),
  PH("La lettre que j'ai … de t'écrire est partie.", "essayé", ["essayer", "essayée"], "« La lettre que j'ai <em>voulu</em> écrire » : participe ; il reste invariable car le COD de <em>essayer</em> est <em>de t'écrire</em>.", 1),
  PH("J'ai cessé de …", "fumer", ["fumé", "fumais"], "Après <em>de</em> : l'infinitif.", 0),
  PH("Autrefois, je … beaucoup.", "fumais", ["fumé", "fumer"], "Une habitude dans le passé : l'imparfait.", 0),
  PH("Avant de …, éteins la lumière.", "sortir", ["sorti", "sortit"], "Après <em>de</em> : l'infinitif.", 0),
  PH("Il est sorti sans …", "saluer", ["salué", "saluait"], "Après <em>sans</em> : l'infinitif.", 0),
  PH("Il est sorti sans être …", "salué", ["saluer", "saluait"], "« Sans être <em>vendu</em> » : participe passé (forme passive).", 1),
  PH("Les chiffres … dans ce rapport sont faux.", "publiés", ["publier", "publiaient"], "« Les chiffres <em>vendus</em> » : participe, accordé.", 0),
  PH("On a vu les prix …", "augmenter", ["augmentés", "augmentaient"], "« On a vu les prix <em>vendre</em> » : l'infinitif (ce sont les prix qui augmentent).", 1),
  PH("Les maisons qu'on a vu … étaient vieilles.", "démolir", ["démolies", "démoli"], "« On a vu <em>démolir</em> les maisons » : ce ne sont pas les maisons qui démolissent : l'infinitif, et <em>vu</em> reste invariable.", 1),
  PH("Que … -vous faire ?", "comptez", ["compter", "compté"], "Avec <em>vous</em> : <strong>-ez</strong>.", 0),
];
GEN.r1_43 = genBanque(B_R1_43, 'Règle 1 : é/er/ez/imparfait');

/* --- Règle 2 : l'accord sujet/verbe --- */
const B_R2_43 = [
  PH("Plus d'un élève … oublié son cahier.", "a", ["ont", "as"], "<em>plus d'un</em> : le verbe reste au <strong>singulier</strong>.", 1),
  PH("Moins de deux heures … suffi.", "ont", ["a", "as"], "<em>moins de deux</em> : <strong>pluriel</strong>.", 1),
  PH("C'est l'un des élèves qui … le mieux.", "travaillent", ["travaille", "travailles"], "<em>qui</em> reprend <em>des élèves</em> : plusieurs élèves travaillent bien, et lui est l'un d'eux.", 1),
  PH("Ce … mes parents qui m'ont appris.", "sont", ["est", "son"], "<em>ce sont</em> devant un nom pluriel.", 0),
  PH("C'est toi et moi qui … gagné.", "avons", ["ont", "a"], "Toi et moi = <em>nous</em> : <strong>nous avons</strong>.", 1),
  PH("Chacun de nous … ses défauts.", "a", ["avons", "ont"], "<em>chacun</em> : singulier.", 0),
  PH("Le nombre des accidents … augmenté.", "a", ["ont", "as"], "Le noyau du sujet est <em>le nombre</em> : singulier.", 1),
  PH("Que … les élèves de cette classe ?", "font", ["fait", "fais"], "Sujet inversé : <em>les élèves</em> font.", 0),
  PH("À quoi … ces boutons ?", "servent", ["sert", "sers"], "Sujet inversé : <em>ces boutons</em> servent.", 0),
  PH("Les conseils que me … mon père sont précieux.", "donne", ["donnent", "donnes"], "Dans la relative, le sujet est <em>mon père</em> (inversé) : singulier.", 1),
  PH("Ni toi ni moi ne … la réponse.", "connaissons", ["connaissent", "connaît"], "Toi et moi = <em>nous</em>.", 1),
  PH("Toi qui … tout, réponds !", "sais", ["sait", "savent"], "<em>qui</em> reprend <em>toi</em> : tu sais.", 1),
  PH("Vous et votre frère … invités.", "êtes", ["sont", "est"], "Vous et votre frère = <em>vous</em> : <strong>vous êtes</strong>.", 0),
  PH("Je vous … reconnus.", "ai", ["avez", "a"], "<em>vous</em> fait écran : le sujet est <em>je</em>.", 0),
  PH("Le directeur nous … convoqués.", "a", ["avons", "ont"], "<em>nous</em> fait écran : le sujet est <em>le directeur</em>.", 0),
  PH("Les uns et les autres … d'accord.", "sont", ["est", "es"], "Pluriel.", 0),
  PH("Il … des hommes qui savent tout.", "existe", ["existent", "existes"], "Tournure impersonnelle : <em>il existe</em>, toujours au singulier.", 1),
  PH("Il … tombé beaucoup de neige.", "est", ["sont", "es"], "Tournure impersonnelle : singulier.", 0),
  PH("Tout le monde … content.", "était", ["étaient", "étais"], "<em>tout le monde</em> : singulier.", 0),
  PH("C'est moi qui … le premier.", "suis arrivé", ["est arrivé", "es arrivé"], "<em>qui</em> reprend <em>moi</em> : <strong>je suis</strong>.", 0),
  PH("Les animaux que … le zoo sont soignés.", "nourrit", ["nourrissent", "nourris"], "Dans la relative, le sujet est <em>le zoo</em> (inversé).", 1),
  PH("Mes cousins, je les … rarement.", "vois", ["voient", "voit"], "<em>les</em> fait écran : le sujet est <em>je</em>.", 0),
  PH("Le bruit de leurs pas … dans le couloir.", "résonnait", ["résonnaient", "résonnais"], "Qui est-ce qui résonnait ? <em>le bruit</em> : singulier.", 0),
  PH("Où … les clés ?", "sont", ["est", "es"], "Sujet inversé <em>les clés</em> : pluriel.", 0),
  PH("Ce que … les spectateurs, c'est la fin.", "préfèrent", ["préfère", "préfères"], "Sujet inversé : <em>les spectateurs</em>.", 1),
  PH("Le loup, ainsi que ses petits, … dans la tanière.", "dormait", ["dormaient", "dormais"], "Entre virgules, <em>ainsi que ses petits</em> est une précision : accord avec <em>le loup</em>.", 1),
  PH("Beaucoup … venus.", "sont", ["est", "es"], "<em>beaucoup</em> employé seul (= beaucoup de gens) : <strong>pluriel</strong>.", 0),
  PH("Est-ce que tes parents … ce soir ?", "viennent", ["vient", "viens"], "Le sujet est <em>tes parents</em> : pluriel.", 0),
  PH("C'est vous qui … tort.", "avez", ["ont", "a"], "<em>qui</em> reprend <em>vous</em>.", 0),
  PH("Que nous … à l'heure !", "soyons", ["sommes", "soient"], "Sujet <em>nous</em>, au subjonctif.", 0),
];
GEN.r2_43 = genBanque(B_R2_43, 'Règle 2 : accord sujet/verbe');

/* --- Règle 3 : l'accord adjectif/nom --- */
const B_R3_43 = [
  PH("Les fenêtres sont … ouvertes.", "grandes", ["grand", "grands"], "Exception : dans <em>grand ouvert</em>, <strong>grand</strong> s'accorde (<em>des yeux grands ouverts</em>).", 1),
  PH("Ces fleurs sentent …", "bon", ["bonnes", "bons"], "Employé avec un verbe comme adverbe (<em>sentir bon</em>) : invariable.", 0),
  PH("Ces livres coûtent …", "cher", ["chers", "chères"], "<em>coûter cher</em> : adverbe, invariable.", 0),
  PH("Ces livres sont …", "chers", ["cher", "chères"], "Après <em>être</em>, <em>cher</em> est un adjectif : accord.", 0),
  PH("des étoffes …", "vert pomme", ["vertes pomme", "vertes pommes"], "Couleur composée : invariable.", 0),
  PH("des chemises …", "kaki", ["kakis", "kakies"], "<em>kaki</em> (un mot venu de l'hindi) : invariable.", 1),
  PH("des joues …", "écarlates", ["écarlate", "écarlatent"], "<em>écarlate</em> fait partie des couleurs qui s'accordent (avec <em>rose, mauve, pourpre, fauve</em>).", 1),
  PH("des cheveux …", "poivre et sel", ["poivres et sels", "poivre et sels"], "Couleur composée : invariable.", 1),
  PH("Ces élèves sont …", "attentifs", ["attentif", "attentives"], "Après <em>sont</em> : accord avec le sujet, masculin pluriel.", 0),
  PH("Ils sont arrivés les … .", "premiers", ["premier", "première"], "Masculin pluriel.", 0),
  PH("Il a lu toutes les pages … ", "possibles", ["possible"], "Sans <em>le plus</em>, <em>possible</em> s'accorde : <em>toutes les pages possibles</em>.", 1),
  PH("Il a lu le plus de pages …", "possible", ["possibles"], "Après <em>le plus de, le moins de</em>, <em>possible</em> reste invariable (= qu'il est possible de lire).", 1),
  PH("des … -sourds", "demi", ["demis", "demie"], "<strong>demi-</strong> devant : invariable.", 1),
  PH("Ils ont marché pieds …", "nus", ["nu", "nue"], "Après le nom : accord.", 0),
  PH("des robes …", "mauves", ["mauve", "mauvent"], "<em>mauve</em> s'accorde, comme <em>rose</em>.", 1),
  PH("La facture …", "ci-jointe", ["ci-joint", "ci-joints"], "Après le nom, <strong>ci-joint</strong> s'accorde.", 1),
  PH("des pantalons …", "marron", ["marrons", "marronnes"], "<em>marron</em>, nom de fruit employé comme couleur : invariable.", 0),
  PH("des chaussures …", "neuves", ["neufs", "neuve"], "<em>neuf</em> → <em>neuve</em> au féminin.", 0),
  PH("des enfants …", "nouveau-nés", ["nouveaux-nés", "nouveaux-né"], "<em>nouveau</em> = nouvellement, invariable.", 1),
  PH("des paroles … et justes", "sages", ["sage", "sagent"], "Pluriel.", 0),
  PH("une foule … et bruyante", "nombreuse", ["nombreux", "nombreuses"], "<em>foule</em> : féminin singulier.", 0),
  PH("Ils sont … partis.", "tout", ["tous", "toute"], "Adverbe = complètement : invariable. (<em>Ils sont tous partis</em> = chacun : autre sens !)", 1),
  PH("Elle est … émue.", "tout", ["toute", "tous"], "Devant une voyelle : <strong>tout</strong> invariable.", 0),
  PH("Elle est … pâle.", "toute", ["tout", "toutes"], "Devant un adjectif féminin commençant par une consonne : <strong>toute</strong>.", 1),
  PH("les … gens", "bonnes", ["bons", "bonne"], "Exception : un adjectif placé juste avant <em>gens</em> se met au féminin.", 1),
  PH("des gens …", "heureux", ["heureuses", "heureuse"], "Après <em>gens</em>, l'adjectif est au masculin.", 1),
  PH("Les Antiquités grecque et … ", "romaine", ["romaines", "romains"], "Chaque adjectif ne qualifie qu'une seule Antiquité : singulier.", 1),
  PH("des sons …", "aigus", ["aigüs", "aigües"], "<em>aigu</em>, <em>aigus</em> ; au féminin <em>aiguë</em> (ou <em>aigüe</em>).", 1),
  PH("des taxes …", "fiscales", ["fiscals", "fiscaux"], "Féminin pluriel : <strong>-ales</strong>.", 0),
  PH("des combats …", "navals", ["navaux", "navales"], "<em>naval</em> fait <em>navals</em> (comme <em>banal, fatal, final, natal</em>).", 1),
];
GEN.r3_43 = genBanque(B_R3_43, 'Règle 3 : accord adjectif/nom');

/* --- Règles 4 et 5 : ce/se/ceux, ses/ces/sais/sait/c'est/s'est --- */
const B_R45_43 = [
  PH("… qui ont fini peuvent sortir.", "Ceux", ["Ce", "Se"], "<strong>ceux</strong> = les personnes (pronom pluriel).", 0),
  PH("… qui compte, c'est d'essayer.", "Ce", ["Se", "Ceux"], "<strong>ce qui</strong> = la chose qui.", 0),
  PH("Il … rend compte de son erreur.", "se", ["ce"], "<strong>se rendre compte</strong> (je <em>me</em> rends compte).", 0),
  PH("Il ne … passe rien.", "se", ["ce"], "<strong>se passer</strong> : il <em>se</em> passe (pronominal).", 0),
  PH("… faisant, il commit une erreur.", "Ce", ["Se"], "<strong>ce faisant</strong> = en faisant cela.", 1),
  PH("Il faut … rendre à l'évidence.", "se", ["ce"], "<strong>se rendre</strong>.", 0),
  PH("Dis-moi … que tu penses.", "ce", ["se", "ceux"], "<strong>ce que</strong>.", 0),
  PH("Elle … est enfin décidée.", "s'", ["c'"], "<strong>se décider</strong> : elle <em>s'</em>est décidée.", 0),
  PH("… est en forgeant qu'on devient forgeron.", "C'", ["S'"], "<strong>c'est</strong> = cela est.", 0),
  PH("Je ne … plus où j'ai mis mes clés.", "sais", ["sait", "s'est"], "<em>je</em> : <strong>sais</strong>.", 0),
  PH("Qui … s'il viendra ?", "sait", ["sais", "s'est"], "<em>qui</em> = il : <strong>sait</strong>.", 0),
  PH("Il a rangé … affaires dans son sac.", "ses", ["ces"], "Les siennes : <strong>ses</strong>.", 0),
  PH("… paroles m'ont blessé.", "Ces", ["Ses"], "Les paroles dont on parle, qu'on désigne : <strong>ces</strong>.", 1),
  PH("Il n'a pas tenu … promesses.", "ses", ["ces"], "Ses promesses à lui : <strong>ses</strong>.", 0),
  PH("Qui a écrit … lignes admirables ?", "ces", ["ses"], "On désigne les lignes : <strong>ces</strong>.", 0),
  PH("Il … souvenu de tout.", "s'est", ["c'est"], "<strong>se souvenir</strong> : il <em>s'est</em> souvenu.", 0),
  PH("… à cette époque qu'il partit.", "C'est", ["S'est"], "<strong>c'est</strong> = cela est.", 0),
  PH("La nuit … faite.", "s'est", ["c'est"], "<strong>se faire</strong> : la nuit <em>s'est</em> faite.", 1),
  PH("… fait ! Le travail est terminé.", "C'est", ["S'est"], "<strong>c'est</strong> fait = cela est fait.", 1),
  PH("… à toi que je parle.", "C'est", ["S'est"], "<strong>c'est</strong>.", 0),
  PH("Le chat … faufilé sous la porte.", "s'est", ["c'est"], "<strong>se faufiler</strong>.", 0),
  PH("Elle … tout de lui.", "sait", ["sais", "s'est"], "<em>elle</em> : <strong>sait</strong>.", 0),
  PH("Tu … bien que j'ai raison.", "sais", ["sait", "c'est"], "<em>tu</em> : <strong>sais</strong>.", 0),
  PH("Il … tu depuis une heure.", "s'est", ["c'est", "sait"], "<strong>se taire</strong> : il <em>s'est</em> tu.", 1),
  PH("… que tu vois là-bas sont mes cousins.", "Ceux", ["Ce", "Se"], "<strong>ceux</strong> = les personnes.", 1),
  PH("Il ne sait pas … qu'il veut.", "ce", ["se", "ceux"], "<strong>ce que</strong>.", 0),
  PH("Parmi tous les candidats, … qui réussiront seront récompensés.", "ceux", ["ce", "se"], "<strong>ceux</strong> = les candidats.", 0),
  PH("Il … est fait mal.", "s'", ["c'"], "Il <em>s'</em>est fait mal (je <em>me</em> suis fait mal).", 0),
  PH("Je … qu'il ment.", "sais", ["sait", "c'est"], "<em>je</em> : <strong>sais</strong>.", 0),
  PH("… à eux de décider.", "C'est", ["S'est", "Ces"], "<strong>c'est</strong> à eux = cela est à eux.", 0),
];
GEN.r45_43 = genBanque(B_R45_43, 'Règles 4 et 5 : ce/se/ceux, ses/ces, c\'est/s\'est');

/* --- Règle 6 : singulier ou pluriel logique --- */
const B_R6_43 = [
  PH("des chefs d'…", "orchestre", ["orchestres"], "Chacun dirige un orchestre : <strong>singulier</strong>.", 0),
  PH("des pots de …", "confiture", ["confitures"], "La confiture, une matière : <strong>singulier</strong>.", 0),
  PH("des fruits sans …", "pépins", ["pépin"], "Un fruit a d'habitude plusieurs pépins : <strong>pluriel</strong>.", 1),
  PH("une maison sans …", "toit", ["toits"], "Une maison a un seul toit : <strong>singulier</strong>.", 0),
  PH("un repas sans …", "viande", ["viandes"], "La matière : <strong>singulier</strong>.", 0),
  PH("une salle de …", "spectacle", ["spectacles"], "Une salle faite pour le spectacle : <strong>singulier</strong>.", 1),
  PH("un livre de …", "recettes", ["recette"], "Plusieurs recettes dans le livre : <strong>pluriel</strong>.", 0),
  PH("des noyaux de …", "pêche", ["pêches"], "Chaque noyau vient d'une pêche : <strong>singulier</strong>.", 1),
  PH("un roman d'…", "aventures", ["aventure"], "Plusieurs aventures : <strong>pluriel</strong>.", 0),
  PH("une course d'…", "obstacles", ["obstacle"], "Plusieurs obstacles : <strong>pluriel</strong>.", 0),
  PH("un coup de …", "poing", ["poings"], "Un seul poing : <strong>singulier</strong>.", 0),
  PH("des coups de …", "poing", ["poings"], "Chaque coup est donné avec un poing : <strong>singulier</strong>.", 1),
  PH("une gelée de …", "groseilles", ["groseille"], "Faite de nombreuses groseilles : <strong>pluriel</strong>.", 1),
  PH("des hommes de …", "valeur", ["valeurs"], "Une qualité : <strong>singulier</strong>.", 0),
  PH("un marchand de …", "légumes", ["légume"], "Il vend plusieurs légumes : <strong>pluriel</strong>.", 0),
  PH("une boîte à …", "outils", ["outil"], "Plusieurs outils : <strong>pluriel</strong>.", 0),
  PH("une salle d'…", "attente", ["attentes"], "Pour attendre : <strong>singulier</strong>.", 0),
  PH("en … de chemise", "manches", ["manche"], "Une chemise a deux manches : <strong>pluriel</strong>.", 1),
  PH("des compagnons de …", "route", ["routes"], "Ils font la même route : <strong>singulier</strong>.", 1),
  PH("un arbre en …", "fleurs", ["fleur"], "Un arbre en fleurs en a beaucoup : <strong>pluriel</strong>.", 1),
  PH("un pré en …", "pente", ["pentes"], "Une seule pente : <strong>singulier</strong>.", 0),
  PH("une avalanche de …", "critiques", ["critique"], "Beaucoup de critiques : <strong>pluriel</strong>.", 0),
  PH("des cris de …", "douleur", ["douleurs"], "Un sentiment : <strong>singulier</strong>.", 0),
  PH("une armée de …", "fourmis", ["fourmi"], "Beaucoup de fourmis : <strong>pluriel</strong>.", 0),
  PH("un professeur de …", "mathématiques", ["mathématique"], "Le nom de la matière s'écrit au pluriel : <strong>mathématiques</strong>.", 1),
  PH("un champ de …", "blé", ["blés"], "Une plante en masse : <strong>singulier</strong>.", 0),
  PH("un champ de …", "fleurs", ["fleur"], "On compte les fleurs : <strong>pluriel</strong>.", 0),
  PH("des noms de …", "famille", ["familles"], "Chacun a un nom de famille : <strong>singulier</strong>.", 1),
  PH("un tas de …", "sable", ["sables"], "La matière : <strong>singulier</strong>.", 0),
  PH("une collection de …", "timbres", ["timbre"], "Plusieurs timbres : <strong>pluriel</strong>.", 0),
];
GEN.r6_43 = genBanque(B_R6_43, 'Règle 6 : singulier ou pluriel logique');

/* --- Règle 7 : ai/ais --- */
const B_R7_43 = [
  PH("Si j'avais su, je ne … pas venu.", "serais", ["serai"], "Conditionnel passé après <em>si</em> + plus-que-parfait. Truc : <em>nous ne serions pas venus</em>.", 0),
  PH("Quand j'… terminé, je te le dirai.", "aurai", ["aurais"], "Futur antérieur : <em>quand nous aurons terminé</em>.", 0),
  PH("Je … que tu viendrais.", "savais", ["savai"], "Imparfait.", 0),
  PH("Ce jour-là, je … mon premier poème.", "composai", ["composais"], "Une action unique d'un récit : passé simple.", 1),
  PH("Je lui ai promis que je … à l'heure.", "serais", ["serai"], "Un futur dans le passé (après <em>j'ai promis que</em>) : conditionnel.", 1),
  PH("Je lui promets que je … à l'heure.", "serai", ["serais"], "Après <em>je promets</em> (présent) : le futur.", 0),
  PH("Au cas où il pleuvrait, je … mon parapluie.", "prendrais", ["prendrai"], "<em>au cas où</em> + conditionnel : <strong>-ais</strong>.", 1),
  PH("J'… volontiers vous aider.", "aimerais", ["aimerai"], "Politesse : conditionnel.", 0),
  PH("J'… lu ce livre si j'avais eu le temps.", "aurais", ["aurai"], "Conditionnel passé : <em>nous aurions lu</em>.", 0),
  PH("Dès que j'… fini, je partirai.", "aurai", ["aurais"], "Futur antérieur.", 0),
  PH("Je … la porte, et la lumière entra.", "poussai", ["poussais"], "Passé simple : une action brève.", 0),
  PH("Pendant des années, je … ce chemin chaque matin.", "prenais", ["prenai"], "Habitude : imparfait.", 0),
  PH("Je ne … jamais pensé qu'il réussirait.", "aurais", ["aurai"], "Conditionnel passé : un regret, une supposition.", 1),
  PH("Il m'a dit : « Je … demain. »", "partirai", ["partirais"], "Discours direct au futur.", 0),
  PH("Il m'a dit qu'il … le lendemain.", "partirait", ["partira", "partirai"], "Discours indirect au passé : conditionnel.", 1),
  PH("Je … tous mes efforts pour réussir.", "ferai", ["ferais"], "Une promesse : futur.", 0),
  PH("Si je le pouvais, je … le tour du monde.", "ferais", ["ferai"], "<em>si</em> + imparfait → conditionnel.", 0),
  PH("Je … d'abord que c'était une plaisanterie.", "crus", ["crut", "crû"], "Passé simple de <em>croire</em> : <strong>je crus</strong>.", 1),
  PH("Je … dix ans quand il est né.", "avais", ["avai", "eus"], "Imparfait d'<em>avoir</em>.", 0),
  PH("Je … malade le jour de l'examen.", "tombai", ["tombais"], "Une action précise : passé simple.", 1),
  PH("Je … content de te revoir demain.", "serai", ["serais"], "Futur : <em>nous serons</em>.", 0),
  PH("Je … te dire quelque chose, si tu avais un moment.", "voudrais", ["voudrai"], "Politesse et condition : conditionnel.", 0),
  PH("Je … bientôt la réponse.", "recevrai", ["recevrais"], "Futur : <em>nous recevrons</em>.", 0),
  PH("Je … te le rendre, mais je l'ai perdu.", "devrais", ["devrai"], "Une obligation qui ne se réalisera pas : conditionnel.", 1),
  PH("J'… mon examen en juin.", "aurai", ["aurais"], "Futur : <em>nous aurons</em>.", 0),
  PH("Soudain, je … un bruit étrange.", "perçus", ["perçut", "percevais"], "Passé simple de <em>percevoir</em> : <strong>je perçus</strong>.", 1),
  PH("Je … ce que tu me demandes, à condition que tu sois sage.", "ferai", ["ferais"], "Une promesse : futur.", 1),
  PH("Que …-je à ta place ?", "ferais", ["ferai"], "Une hypothèse : conditionnel.", 0),
  PH("J'… préféré rester.", "aurais", ["aurai"], "Conditionnel passé.", 0),
  PH("Ce jour-là, j'… à Paris pour la première fois.", "allai", ["allais"], "Passé simple : une action unique d'un récit.", 1),
];
GEN.r7_43 = genBanque(B_R7_43, 'Règle 7 : ai/ais');

/* --- Règles 8 et 9 : le participe passé --- */
const B_R89_43 = [
  PH("Les efforts qu'il a … ont payé.", "faits", ["fait", "faites"], "COD <em>qu'</em> (= les efforts) avant : accord.", 0),
  PH("Les chanteurs que j'ai entendus … étaient excellents.", "chanter", ["chantés", "chanté"], "Infinitif : « j'ai entendu <em>vendre</em> ».", 1),
  PH("Les chanteurs que j'ai … chanter étaient excellents.", "entendus", ["entendu", "entendues"], "Ce sont les chanteurs qui chantent : le COD <em>que</em> fait l'action, le participe s'accorde.", 1),
  PH("La chanson que j'ai … chanter était belle.", "entendu", ["entendue", "entendus"], "Ce n'est pas la chanson qui chante : pas d'accord.", 1),
  PH("Elle s'est … couper les cheveux.", "fait", ["faite", "faits"], "<em>fait</em> suivi d'un infinitif : toujours invariable.", 1),
  PH("Les enfants qu'on a … partir étaient tristes.", "laissé", ["laissés", "laissées"], "Depuis 1990, <em>laissé</em> suivi d'un infinitif reste invariable (comme <em>fait</em>).", 1),
  PH("Des pommes, j'en ai …", "mangé", ["mangées", "mangés"], "Avec <em>en</em> COD, le participe reste invariable.", 1),
  PH("Les dix euros que ce livre m'a …", "coûté", ["coûtés", "coûtées"], "Avec <em>coûter, valoir, peser, mesurer</em> (sens propre), le complément n'est pas un COD : invariable.", 1),
  PH("Les efforts que ce travail m'a …", "coûtés", ["coûté", "coûtées"], "Au sens figuré (causé), <em>coûter</em> a un COD : accord.", 1),
  PH("Ils se sont … de leur erreur.", "aperçus", ["aperçu", "aperçues"], "Verbe toujours pronominal (<em>s'apercevoir</em>) : accord avec le sujet.", 0),
  PH("Ils se sont … la main.", "serré", ["serrés", "serrées"], "Le COD <em>la main</em> est après : invariable.", 0),
  PH("Elles se sont … des lettres.", "écrit", ["écrites", "écrits"], "Le COD <em>des lettres</em> est après : invariable.", 0),
  PH("Les lettres qu'elles se sont … sont perdues.", "écrites", ["écrit", "écrits"], "Le COD <em>qu'</em> (= les lettres) est avant : accord.", 1),
  PH("Elles se sont …", "parlé", ["parlées", "parlés"], "<em>parler à quelqu'un</em> : <em>se</em> est COI, pas d'accord.", 1),
  PH("Elles se sont … au jeu.", "plu", ["plues", "plus"], "<em>se plaire</em> : le participe <strong>plu</strong> reste invariable.", 1),
  PH("Ils se sont … pendant des années.", "succédé", ["succédés", "succédées"], "<em>succéder à quelqu'un</em> : <em>se</em> est COI, invariable.", 1),
  PH("Les pommes qu'il a … tomber.", "fait", ["faites", "faits"], "<em>fait</em> suivi d'un infinitif : toujours invariable.", 1),
  PH("Les chaleurs qu'il a … cet été !", "fait", ["faites", "faits"], "Impersonnel : invariable.", 1),
  PH("Les heures qu'il a … pour réussir.", "fallu", ["fallues", "fallus"], "<em>falloir</em> : toujours invariable.", 1),
  PH("Elle a … sa veste.", "remis", ["remise", "remit"], "Une chose remise → <strong>remis</strong> ; COD après : pas d'accord.", 0),
  PH("Elle est …", "assise", ["assis", "assit"], "Avec <em>être</em> : accord.", 0),
  PH("Ils ont … de partir.", "décidé", ["décidés", "décider"], "Avec <em>avoir</em>, sans COD placé avant : invariable.", 0),
  PH("Les fautes que tu as … sont nombreuses.", "commises", ["commis", "commise"], "COD <em>que</em> (= les fautes) avant : accord, féminin pluriel.", 0),
  PH("Elle a été …", "élue", ["élu", "élut"], "<em>a été</em> = être : accord.", 0),
  PH("Les fleurs, il les a …", "offertes", ["offert", "offerts"], "COD <em>les</em> (= les fleurs) avant : accord.", 0),
  PH("Combien de livres as-tu … ?", "lus", ["lu", "lues"], "COD <em>combien de livres</em> avant : accord.", 1),
  PH("La décision qu'il a … prendre était difficile.", "dû", ["due", "dûe"], "Le COD de <em>dû</em> est l'infinitif sous-entendu : invariable.", 1),
  PH("Les années qu'il a … à Paris.", "vécu", ["vécues", "vécus"], "<em>vivre</em> (pendant des années) : complément de temps, pas un COD : invariable.", 1),
  PH("Les dangers qu'il a … l'ont rendu prudent.", "vécus", ["vécu", "vécues"], "<em>vivre des dangers</em> : COD avant, accord.", 1),
  PH("Nous nous sommes …", "promenés", ["promené", "promenées"], "Verbe pronominal : accord avec le sujet (masculin pluriel).", 0),
];
GEN.r89_43 = genBanque(B_R89_43, 'Règles 8 et 9 : le participe passé');

/* --- Règle 10 : indicatif ou subjonctif ? --- */
const B_R10_43 = [
  PH("Quoiqu'il … malade, il est venu.", "soit", ["est", "était"], "Après <em>quoique</em> : le subjonctif.", 0),
  PH("Il est parti sans que je … le voir.", "puisse", ["peux", "pourrai"], "Après <em>sans que</em> : le subjonctif.", 0),
  PH("De crainte qu'il ne …, je l'ai prévenu.", "s'inquiète", ["s'inquiétait", "s'inquiétera"], "Après <em>de crainte que</em> : le subjonctif.", 1),
  PH("C'est le plus beau livre que j'… lu.", "aie", ["ai", "aies"], "Après un superlatif (<em>le plus beau… que</em>) : le subjonctif.", 1),
  PH("C'est le seul ami qui me … vraiment.", "comprenne", ["comprend", "comprendra"], "Après <em>le seul… qui</em> : le subjonctif.", 1),
  PH("Il semble qu'il … raison.", "ait", ["a", "aura"], "Après <em>il semble que</em> : le subjonctif.", 1),
  PH("Il me semble qu'il … raison.", "a", ["ait", "aies"], "Après <em>il me semble que</em> : l'indicatif !", 1),
  PH("Bien que tu … tort, je t'aime bien.", "aies", ["as", "auras"], "Après <em>bien que</em> : le subjonctif.", 0),
  PH("Je suis sûr que tu … tort.", "as", ["aies", "ait"], "Une certitude : l'indicatif.", 0),
  PH("Je ne suis pas sûr que tu … tort.", "aies", ["as", "auras"], "Un doute : le subjonctif.", 1),
  PH("En attendant qu'il …, lisons.", "revienne", ["revient", "reviendra"], "Après <em>en attendant que</em> : le subjonctif.", 0),
  PH("Pourvu qu'il ne … pas !", "pleuve", ["pleut", "pleuvra"], "Un souhait : le subjonctif.", 0),
  PH("Il est évident qu'il …", "ment", ["mente", "mentes"], "Une évidence : l'indicatif.", 0),
  PH("Il est étonnant qu'il …", "mente", ["ment", "mentira"], "Un sentiment (l'étonnement) : le subjonctif.", 1),
  PH("Je regrette que vous … partis.", "soyez", ["êtes", "serez"], "Après <em>regretter que</em> : le subjonctif.", 0),
  PH("Je constate que vous … partis.", "êtes", ["soyez", "soyiez"], "Un constat : l'indicatif.", 0),
  PH("Il faut que nous … ensemble.", "travaillions", ["travaillons", "travaillerons"], "Subjonctif : <strong>que nous travaillions</strong> (avec <em>-ions</em>).", 1),
  PH("Il faut que vous …", "voyiez", ["voyez", "verrez"], "Subjonctif de <em>voir</em> : <strong>que vous voyiez</strong>.", 1),
  PH("Avant qu'il ne …, prévenez-moi.", "parte", ["part", "partira"], "Après <em>avant que</em> : le subjonctif.", 0),
  PH("Après qu'il … parti, nous dînâmes.", "fut", ["fût", "soit"], "Après <em>après que</em> : l'indicatif (ici le passé antérieur, sans accent : <em>fut</em>).", 1),
  PH("Je doute qu'il … venir.", "puisse", ["peut", "pourra"], "Après <em>douter que</em> : le subjonctif.", 0),
  PH("Je crains qu'il ne … trop tard.", "soit", ["est", "sera"], "Après <em>craindre que</em> : le subjonctif.", 1),
  PH("Que tu … d'accord ou non, nous partirons.", "sois", ["es", "seras"], "<em>que… ou non</em> : le subjonctif.", 1),
  PH("Il exige que nous … à l'heure.", "soyons", ["sommes", "serons"], "Après <em>exiger que</em> : le subjonctif.", 0),
  PH("Il affirme que nous … à l'heure.", "sommes", ["soyons", "soyez"], "Après <em>affirmer que</em> : l'indicatif.", 0),
  PH("Il ordonne que nous … à l'heure.", "soyons", ["sommes", "serons"], "Après <em>ordonner que</em> : le subjonctif.", 0),
  PH("Il est temps que tu …", "comprennes", ["comprends", "comprendras"], "Après <em>il est temps que</em> : le subjonctif.", 0),
  PH("J'espère qu'il … beau.", "fera", ["fasse", "fasses"], "Après <em>espérer que</em> : l'indicatif.", 0),
  PH("Je souhaite qu'il … beau.", "fasse", ["fera", "fait"], "Après <em>souhaiter que</em> : le subjonctif.", 0),
  PH("Où que tu …, je te retrouverai.", "ailles", ["vas", "iras"], "<em>où que</em> : le subjonctif.", 1),
];
GEN.r10_43 = genBanque(B_R10_43, 'Règle 10 : indicatif ou subjonctif');
/* ============================================================
   LES TEXTES À CORRIGER (comme les textes de Steinbeck de Stéphane, mais d'après des œuvres du domaine public)
   [[forme fautive|bonne forme|code de la règle]] : la faute glissée dans le texte, sa correction (étiquette verte)
   et la règle qu'elle enfreint (étiquette rouge, voir REGLES).
   ============================================================ */
const TEXTES_CORRIGE = {
  ce: [
    { titre: 'Le Petit Chaperon rouge', source: 'd\'après Charles Perrault, <em>Contes</em> (1697)',
      texte: `Il était une fois une petite fille que tout le monde aimait. Sa grand-mère lui [[à|a|H|On peut dire « sa grand-mère lui <em>avait</em> fait » : c'est le verbe avoir, <strong>a</strong> sans accent.]] fait un joli chaperon rouge, et depuis, on l'appelle le Petit Chaperon rouge. Un jour, sa mère lui dit : « Va voir ta grand-mère, elle [[et|est|H|On peut dire « elle <em>était</em> malade » : c'est le verbe être, <strong>est</strong>.]] malade. Porte-lui cette galette [[est|et|H|On peut dire « cette galette <em>et puis</em> ce petit pot » : <strong>et</strong> relie deux choses.]] ce petit pot de beurre. » La petite fille part aussitôt. Dans le bois, elle rencontre le loup, qui voudrait bien la [[mangé|manger|R1|« Le loup voudrait bien la <em>mordre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>manger</strong>.]]. Mais il n'ose pas, car des bûcherons [[travaille|travaillent|R2|Qui est-ce qui travaille ? <em>des bûcherons</em> : ils sont plusieurs, le verbe prend <strong>-ent</strong>.]] tout près. « Où vas-tu ? » demande-t-il. « Je vais chez ma grand-mère, après les [[maison|maisons|R3|<em>les maisons</em> : il y en a plusieurs, le nom prend un <strong>s</strong>.]] du village. » La petite fille s'amuse à courir après les [[papillon|papillons|R3|<em>les papillons</em> : il y en a plusieurs, le nom prend un <strong>s</strong>.]] et accroche des fleurs dans [[ces|ses|R5|Les cheveux de la petite fille, les siens : <strong>ses</strong>.]] cheveux. Pendant ce temps, le loup [[à|a|H|On peut dire « le loup <em>avait</em> couru » : c'est le verbe avoir, <strong>a</strong>.]] couru jusqu'à la maison. Il [[frappes|frappe|R2|Qui est-ce qui frappe ? <em>il</em>, le loup : avec il, le verbe se termine par <strong>e</strong>, sans s.]] à la porte : toc, toc !` },
    { titre: 'La Chèvre de monsieur Seguin', source: 'd\'après Alphonse Daudet, <em>Lettres de mon moulin</em> (1869)',
      texte: `Monsieur Seguin n'a pas de chance avec [[ces|ses|R5|Les chèvres de monsieur Seguin, les siennes : <strong>ses</strong>.]] chèvres : elles s'en vont toutes dans la montagne, et le loup les mange. Alors il achète une [[petit|petite|R3|<em>une chèvre</em> est féminin : l'adjectif prend un <strong>e</strong>, <strong>petite</strong>.]] chèvre toute jeune, Blanquette. Elle [[à|a|H|On peut dire « elle <em>avait</em> des yeux doux » : c'est le verbe avoir, <strong>a</strong>.]] des yeux doux et des cornes [[noire|noires|R3|<em>des cornes</em> est au féminin pluriel : <strong>noires</strong>, avec un s.]]. Monsieur Seguin l'attache dans un pré, derrière la maison. Au début, Blanquette [[et|est|H|On peut dire « Blanquette <em>était</em> contente » : c'est le verbe être, <strong>est</strong>.]] contente. Elle broute l'herbe et elle [[joues|joue|R2|Qui est-ce qui joue ? <em>elle</em>, Blanquette : avec elle, le verbe se termine par <strong>e</strong>.]] avec le chien. Mais un jour, elle regarde la montagne et pense : « Là-haut, les chèvres [[son|sont|H|On peut dire « les chèvres <em>étaient</em> libres » : c'est le verbe être, <strong>sont</strong>.]] libres ! Moi aussi, je veux [[allé|aller|R1|« Je veux <em>courir</em> dans la montagne » : on peut remplacer par un verbe en -ir, donc c'est l'infinitif <strong>aller</strong>.]] dans la montagne. » Un soir, monsieur Seguin a [[oublier|oublié|R1|« Monsieur Seguin a <em>pris</em> » : après le verbe avoir, c'est le participe passé <strong>oublié</strong>.]] de bien fermer la porte. Blanquette s'échappe. Dans la montagne, les fleurs et les grands arbres lui [[fais|font|R2|Qui est-ce qui fait fête ? <em>les fleurs et les grands arbres</em> : ils sont plusieurs, <strong>font</strong>.]] fête.` },
    { titre: 'La poupée de cire', source: 'd\'après la comtesse de Ségur, <em>Les Malheurs de Sophie</em> (1858)',
      texte: `Quand Sophie avait quatre ans, sa maman lui [[à|a|H|On peut dire « sa maman lui <em>avait</em> offert » : c'est le verbe avoir, <strong>a</strong>.]] offert une poupée de cire, avec des joues [[rose|roses|R3|<em>des joues</em> : plusieurs joues, l'adjectif prend un <strong>s</strong>, <strong>roses</strong>.]] et de [[beau|beaux|R3|<em>des yeux</em> est au pluriel : <strong>beaux</strong>, avec un x.]] yeux bleus. Sophie l'aime beaucoup : elle aime la [[promené|promener|R1|« Elle aime la <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>promener</strong>.]] dans le jardin. Un jour d'été, Sophie se dit : « Ma poupée [[à|a|H|On peut dire « ma poupée <em>avait</em> froid » : c'est le verbe avoir, <strong>a</strong>.]] froid, elle [[et|est|H|On peut dire « elle <em>était</em> toute pâle » : c'est le verbe être, <strong>est</strong>.]] toute pâle. » Elle l'installe au soleil, près de la fenêtre. Mais la cire fond ! Les yeux de la poupée [[tombe|tombent|R2|Qui est-ce qui tombe ? <em>les yeux</em> de la poupée : ils sont plusieurs, <strong>tombent</strong>.]] et [[ces|ses|R5|Les joues de la poupée, les siennes : <strong>ses</strong>.]] joues coulent. Sophie pleure. Sa maman lui explique : « Tu as voulu la [[chauffé|chauffer|R1|« Tu as voulu la <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>chauffer</strong>.]], mais la cire ne [[supportes|supporte|R2|Qui est-ce qui ne supporte pas ? <em>la cire</em> : un seul sujet, <strong>supporte</strong>, sans s.]] pas la chaleur. »` },
    { titre: 'Le Corbeau et le Renard', source: 'd\'après Jean de La Fontaine, <em>Fables</em> (1668)',
      texte: `Un corbeau [[et|est|H|On peut dire « un corbeau <em>était</em> perché » : c'est le verbe être, <strong>est</strong>.]] perché sur un arbre. Dans son bec, il tient un fromage très [[odorante|odorant|R3|L'adjectif s'accorde avec <em>un fromage</em>, masculin : <strong>odorant</strong>, sans e.]]. Un renard [[passes|passe|R2|Qui est-ce qui passe ? <em>un renard</em> : un seul sujet, <strong>passe</strong>, sans s.]] par là. L'odeur du fromage lui [[donnes|donne|R2|Qui est-ce qui donne faim ? <em>l'odeur</em> : un seul sujet, <strong>donne</strong>, sans s.]] faim, et il voudrait bien le [[mangé|manger|R1|« Il voudrait bien le <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>manger</strong>.]]. Alors il dit au corbeau : « Bonjour, monsieur du Corbeau ! Que vous êtes joli ! Vos plumes [[son|sont|H|On peut dire « vos plumes <em>étaient</em> magnifiques » : c'est le verbe être, <strong>sont</strong>.]] magnifiques. Si votre chant ressemble à vos [[belle|belles|R3|<em>vos plumes</em> est au féminin pluriel : <strong>belles</strong>.]] plumes, vous êtes le roi de la forêt ! » Le corbeau, tout fier, ouvre le bec pour chanter, et laisse tomber le fromage. Le renard l'attrape et s'en va en léchant [[ces|ses|R5|Les babines du renard, les siennes : <strong>ses</strong>.]] babines. Le corbeau [[à|a|H|On peut dire « le corbeau <em>avait</em> compris » : c'est le verbe avoir, <strong>a</strong>.]] compris la leçon. Il a [[jurer|juré|R1|« Il a <em>pris</em> » : après le verbe avoir, c'est le participe passé <strong>juré</strong>.]], mais un peu tard, qu'on ne l'y prendrait plus.` },
  ],
};

/* CM1 – CM2 : quinze fautes par texte */
TEXTES_CORRIGE.cm = [
  { titre: 'Le pari de Phileas Fogg', source: 'd\'après Jules Verne, <em>Le Tour du monde en quatre-vingts jours</em> (1872)',
    texte: `En 1872, à Londres, vivait un gentleman très [[ponctuelle|ponctuel|R3|L'adjectif s'accorde avec <em>un gentleman</em>, masculin : <strong>ponctuel</strong>, sans e.]] nommé Phileas Fogg. Chaque jour, il [[ce|se|R4|Phileas Fogg se lève lui-même : on peut dire « je <em>me</em> levais », c'est un verbe pronominal, <strong>se</strong>.]] levait à huit heures, déjeunait à son club et jouait aux cartes avec [[ces|ses|R5|Les amis de Phileas Fogg, les siens : <strong>ses</strong>.]] amis. Un soir, ceux-ci [[discutait|discutaient|R2|Qui est-ce qui discutait ? <em>ceux-ci</em>, ses amis : ils sont plusieurs, <strong>discutaient</strong>.]] d'un vol commis à la Banque d'Angleterre. « Le voleur [[à|a|H|On peut dire « le voleur <em>avait</em> fui » : c'est le verbe avoir, <strong>a</strong>.]] fui à l'étranger, dit l'un d'eux. La Terre est si grande qu'on ne le [[retrouveras|retrouvera|R2|Qui est-ce qui retrouvera ? <em>on</em> : comme il, le verbe se termine par <strong>a</strong>, sans s.]] jamais. — Elle n'est plus si grande, répondit Fogg. On peut en faire le tour en quatre-vingts jours. » Ses amis éclatèrent de rire : « [[S'est|C'est|R5|On peut dire « <em>cela est</em> impossible » : <strong>c'est</strong>.]] impossible ! » Mais Fogg tint bon : « Je [[partirais|partirai|R7|C'est une décision certaine, au futur. Avec nous, on dirait « nous <em>partirons</em> » : <strong>-ai</strong>.]] ce soir même. » Il rentra chez lui et prévint son nouveau domestique, Passepartout, qui rêvait d'une vie [[calmes|calme|R3|L'adjectif s'accorde avec <em>une vie</em>, au singulier : <strong>calme</strong>, sans s.]]. Une heure plus tard, les deux hommes étaient déjà [[installé|installés|R9|Avec le verbe être, le participe s'accorde avec le sujet <em>les deux hommes</em> : masculin pluriel, <strong>installés</strong>.]] dans le train. Passepartout portait un sac [[remplit|rempli|R8|Ici, ce n'est pas un verbe conjugué : c'est le participe passé employé comme adjectif, un sac <em>rempli</em>. Au féminin on dirait <em>remplie</em> : pas de t.]] de billets de banque. Il fallait [[traversé|traverser|R1|« Il fallait <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>traverser</strong>.]] la France, l'Italie, puis la mer jusqu'en Égypte. Fogg restait calme : il savait [[ou|où|H|Le lieu où il allait : <strong>où</strong>, avec un accent. On ne peut pas dire « ou bien ».]] il allait. Mais derrière eux, un policier, l'inspecteur Fix, les [[suivaient|suivait|R2|Qui est-ce qui suivait ? <em>un policier</em>, l'inspecteur Fix : un seul sujet, <strong>suivait</strong>. <em>les</em> fait écran.]] en secret. Il [[pensé|pensait|R1|Une action qui dure dans le passé : l'imparfait, <strong>pensait</strong>. On peut dire « il <em>prenait</em> ».]] que Fogg était le voleur de la banque !` },
  { titre: 'Rémi et Vitalis', source: 'd\'après Hector Malot, <em>Sans famille</em> (1878)',
    texte: `Rémi [[à|a|H|On peut dire « Rémi <em>avait</em> huit ans » : c'est le verbe avoir, <strong>a</strong>.]] huit ans quand il apprend que mère Barberin n'est pas sa vraie mère. Son mari, de retour de Paris, [[décides|décide|R2|Qui est-ce qui décide ? <em>son mari</em> : un seul sujet, <strong>décide</strong>, sans s.]] de le vendre à un vieux musicien, Vitalis. Vitalis voyage avec trois chiens et un singe : Capi, Zerbino, Dolce et Joli-Cœur. Ces animaux [[savant|savants|R3|L'adjectif s'accorde avec <em>ces animaux</em>, masculin pluriel : <strong>savants</strong>.]] font des tours sur les places des villages. Rémi doit [[quitté|quitter|R1|« Rémi doit <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>quitter</strong>.]] la maison où il a grandi. Il [[ce|se|R4|Rémi se retourne lui-même : on peut dire « je <em>me</em> retourne », <strong>se</strong>.]] retourne une dernière fois pour regarder le village. Ses yeux [[son|sont|H|On peut dire « ses yeux <em>étaient</em> pleins de larmes » : c'est le verbe être, <strong>sont</strong>.]] pleins de larmes. Sur la route, Vitalis lui apprend à lire. « Un jour, je [[saurais|saurai|R7|C'est une promesse pour l'avenir : le futur. Avec nous, on dirait « nous <em>saurons</em> » : <strong>-ai</strong>.]] lire aussi bien que vous », promet Rémi. Capi, le plus intelligent des chiens, [[deviens|devient|R2|Qui est-ce qui devient ? <em>Capi</em> : un seul sujet, <strong>devient</strong>, avec un t.]] vite son meilleur ami. Le soir, les voyageurs dorment dans des granges [[glacés|glacées|R3|L'adjectif s'accorde avec <em>des granges</em>, féminin pluriel : <strong>glacées</strong>.]]. Une nuit d'hiver, Zerbino et Dolce sont [[parti|partis|R9|Avec le verbe être, le participe s'accorde avec le sujet <em>Zerbino et Dolce</em> : masculin pluriel, <strong>partis</strong>.]] dans la forêt, et les loups les ont [[dévoré|dévorés|R9|Avec avoir, le participe s'accorde avec le COD placé avant : <em>les</em>, c'est-à-dire Zerbino et Dolce. Masculin pluriel, <strong>dévorés</strong>.]]. Rémi pleure longtemps [[ces|ses|R5|Les compagnons de Rémi, les siens : <strong>ses</strong>.]] compagnons. Joli-Cœur tombe malade et Vitalis essaie de le [[soigné|soigner|R1|« Vitalis essaie de le <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>soigner</strong>.]], mais le petit singe, qui [[tremblaient|tremblait|R2|<em>qui</em> remplace <em>le petit singe</em> : un seul sujet, <strong>tremblait</strong>.]] de froid, meurt quelques jours plus tard. Il ne reste plus que Capi, Vitalis et Rémi, [[seul|seuls|R3|L'adjectif s'accorde avec <em>Capi, Vitalis et Rémi</em> : masculin pluriel, <strong>seuls</strong>.]] sur les routes.` },
  { titre: 'Mowgli', source: 'd\'après Rudyard Kipling, <em>Le Livre de la jungle</em> (1894)',
    texte: `Un soir, dans les collines de Seeonee, Père Loup [[ce|se|R4|Père Loup se réveille lui-même : on peut dire « je <em>me</em> réveille », <strong>se</strong>.]] réveille. Tabaqui, le chacal, vient lui dire que Shere Khan, le tigre, [[chassent|chasse|R2|Qui est-ce qui chasse ? <em>Shere Khan</em> : un seul sujet, <strong>chasse</strong>.]] près de là. Soudain, un petit d'homme tout nu, qui sait à peine [[marché|marcher|R1|« Il sait à peine <em>courir</em> » : on peut remplacer par un verbe en -ir, donc c'est l'infinitif <strong>marcher</strong>.]], entre dans la caverne. Il n'a pas peur des loups : il [[ce|se|R4|Mowgli se blottit lui-même : on peut dire « je <em>me</em> blottis », <strong>se</strong>.]] blottit contre les louveteaux. Mère Louve le regarde avec tendresse : « Il est si petit et si [[courageuse|courageux|R3|L'adjectif s'accorde avec <em>il</em>, le petit Mowgli : masculin, <strong>courageux</strong>.]] ! » Shere Khan arrive et réclame l'enfant : « [[S'est|C'est|R5|On peut dire « <em>cela est</em> ma proie » : <strong>c'est</strong>.]] ma proie ! » Mère Louve refuse : « Il [[vivras|vivra|R2|Qui est-ce qui vivra ? <em>il</em> : avec il, le futur se termine par <strong>a</strong>, sans s.]] avec nous ! » On l'appelle Mowgli, la grenouille, parce qu'il n'a pas de poils. Baloo, l'ours brun, lui [[apprends|apprend|R2|Qui est-ce qui apprend ? <em>Baloo</em> : un seul sujet, <strong>apprend</strong>, avec un d. <em>lui</em> fait écran.]] la loi de la jungle, et Bagheera, la panthère [[noir|noire|R3|L'adjectif s'accorde avec <em>la panthère</em>, féminin : <strong>noire</strong>.]], le protège. Les années passent. Mowgli et ses frères loups [[son|sont|H|On peut dire « Mowgli et ses frères <em>étaient</em> devenus » : c'est le verbe être, <strong>sont</strong>.]] devenus inséparables. Mais Shere Khan n'a pas [[oublier|oublié|R1|« Shere Khan n'a pas <em>pris</em> » : après le verbe avoir, c'est le participe passé <strong>oublié</strong>.]] le petit d'homme. « Un jour, je [[mangerais|mangerai|R7|C'est une menace pour l'avenir : le futur. Avec nous, on dirait « nous <em>mangerons</em> » : <strong>-ai</strong>.]] cet enfant », répète-t-il. Mowgli, lui, [[à|a|H|On peut dire « Mowgli <em>avait</em> appris » : c'est le verbe avoir, <strong>a</strong>.]] appris à se servir de la Fleur Rouge, le feu. Le jour où les loups qui l'avaient [[accueillis|accueilli|R9|Avec avoir, le participe s'accorde avec le COD placé avant : <em>l'</em>, c'est-à-dire Mowgli. Masculin singulier, <strong>accueilli</strong>.]] veulent le chasser, il brandit une branche [[enflammé|enflammée|R3|L'adjectif s'accorde avec <em>une branche</em>, féminin : <strong>enflammée</strong>.]].` },
  { titre: 'Le secret de maître Cornille', source: 'd\'après Alphonse Daudet, <em>Lettres de mon moulin</em> (1869)',
    texte: `Autrefois, le pays [[été|était|R1|Une description dans le passé : l'imparfait du verbe être, <strong>était</strong>.]] rempli de moulins à vent. De partout, les paysans [[apportait|apportaient|R2|Qui est-ce qui apportait ? <em>les paysans</em> : ils sont plusieurs, <strong>apportaient</strong>.]] leur blé aux meuniers. Mais un jour, des Parisiens ont [[installer|installé|R1|« Des Parisiens ont <em>mis</em> » : après le verbe avoir, c'est le participe passé <strong>installé</strong>.]] une minoterie à vapeur, et les moulins se sont [[arrêté|arrêtés|R9|Le verbe pronominal s'accorde ici avec le sujet <em>les moulins</em> : masculin pluriel, <strong>arrêtés</strong>.]] les uns après les autres. Seul celui de maître Cornille [[continuaient|continuait|R2|Qui est-ce qui continuait ? <em>celui</em> de maître Cornille, un seul moulin : <strong>continuait</strong>.]] de tourner. « [[S'est|C'est|R5|On peut dire « <em>cela est</em> mon secret » : <strong>c'est</strong>.]] mon secret », disait le vieux meunier, qui [[ce|se|R4|Le meunier se méfiait lui-même : on peut dire « je <em>me</em> méfiais », <strong>se</strong>.]] méfiait de tout le monde. Un jour, Vivette, sa petite-fille, et son amoureux [[son|sont|H|On peut dire « Vivette et son amoureux <em>étaient</em> montés » : c'est le verbe être, <strong>sont</strong>.]] montés au moulin. Ils [[on|ont|H|On peut dire « ils <em>avaient</em> trouvé » : c'est le verbe avoir, <strong>ont</strong>.]] trouvé la porte fermée et sont [[entré|entrés|R9|Avec le verbe être, le participe s'accorde avec le sujet <em>ils</em> : masculin pluriel, <strong>entrés</strong>.]] par la fenêtre. Dans le moulin, il n'y avait pas un grain de blé : seulement des sacs [[remplit|remplis|R8|C'est le participe passé employé comme adjectif : des sacs <em>remplis</em> (au féminin on dirait <em>remplies</em> : pas de t), accordé avec <em>des sacs</em>.]] de plâtre. Le pauvre homme faisait tourner [[ces|ses|R5|Les ailes du moulin, les siennes : <strong>ses</strong>.]] ailes à vide pour sauver l'honneur du moulin. Le soir même, chacun [[apportaient|apportait|R2|Qui est-ce qui apportait ? <em>chacun</em> : toujours au singulier, <strong>apportait</strong>.]] son blé chez maître Cornille. En voyant arriver les ânes [[chargé|chargés|R3|L'adjectif s'accorde avec <em>les ânes</em> : masculin pluriel, <strong>chargés</strong>.]] de sacs, le vieux meunier se mit à pleurer de joie : « Je [[travaillerais|travaillerai|R7|C'est une promesse pour l'avenir : le futur. Avec nous, on dirait « nous <em>travaillerons</em> » : <strong>-ai</strong>.]] jusqu'à ma mort ! »` },
];

/* v6 : les textes à corriger de 6e – 5e (dix-huit fautes chacun, sur les dix règles) */
TEXTES_CORRIGE['65'] = [
  { titre: "Cosette dans la forêt", source: "d'après Victor Hugo, <em>Les Misérables</em> (1862)",
    texte: `C'était un soir d'hiver, à Montfermeil. La Thénardier [[à|a|H|On peut dire « la Thénardier <em>avait</em> ordonné » : c'est le verbe avoir, <strong>a</strong>.]] ordonné à la petite Cosette d'aller [[cherché|chercher|R1|« Aller <em>prendre</em> de l'eau » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>chercher</strong>.]] de l'eau à la source, au fond du bois. L'enfant, qui n'avait que huit ans, [[tremblaient|tremblait|R2|Qui est-ce qui tremblait ? <em>l'enfant</em>, Cosette : un seul sujet, <strong>tremblait</strong>.]] de peur, mais elle n'osa rien dire. Elle prit le seau, plus grand qu'elle, et sortit dans la nuit [[noir|noire|R3|L'adjectif s'accorde avec <em>la nuit</em>, féminin : <strong>noire</strong>.]]. Au bout du village, les dernières lumières [[disparaissait|disparaissaient|R2|Qui est-ce qui disparaissait ? <em>les dernières lumières</em> : elles sont plusieurs, <strong>disparaissaient</strong>.]]. Cosette entra dans la forêt. Les arbres [[ce|se|R4|Les arbres se penchent eux-mêmes : on peut dire « je <em>me</em> penche », c'est un verbe pronominal, <strong>se</strong>.]] penchaient sur elle comme des géants. Elle [[marchais|marchait|R2|Qui est-ce qui marchait ? <em>elle</em>, Cosette : avec elle, l'imparfait se termine par <strong>-ait</strong>.]] vite, sans regarder derrière elle. Elle arriva enfin à la source, [[rempli|remplit|R8|Ce n'est pas un participe : c'est le passé simple, comme <em>arriva</em> et <em>voulut</em> : elle <strong>remplit</strong>, avec un t.]] le seau et voulut le [[soulevé|soulever|R1|« Elle voulut le <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>soulever</strong>.]]. Il était si lourd qu'elle devait s'arrêter tous les dix pas. « Il faut que je [[rentrerai|rentre|R10|Après <em>il faut que</em>, on met le subjonctif : que je <strong>rentre</strong>.]] vite », pensait-elle. Soudain, une main saisit l'anse du seau. C'était un homme [[grande|grand|R3|L'adjectif s'accorde avec <em>un homme</em>, masculin : <strong>grand</strong>.]], [[vêtus|vêtu|R9|Le participe s'accorde avec <em>un homme</em>, masculin singulier : <strong>vêtu</strong>.]] d'une redingote jaune. Il [[pris|prit|R8|Ce n'est pas un participe : c'est le passé simple, il <strong>prit</strong>, avec un t (comme il <em>mit</em>).]] le seau sans rien dire. Cosette leva vers lui des yeux pleins de [[larme|larmes|R6|Des yeux pleins de larmes : il y a plusieurs larmes, on met le pluriel, <strong>larmes</strong>.]]. « Je le [[porterais|porterai|R7|C'est une promesse : le futur. Avec nous, on dirait « nous le <em>porterons</em> » : <strong>-ai</strong>.]] jusque chez toi », dit l'homme. Ils [[son|sont|H|On peut dire « ils <em>étaient</em> repartis » : c'est le verbe être, <strong>sont</strong>.]] alors repartis ensemble vers l'auberge, où la petite fille [[été|était|R1|Une description dans le passé : l'imparfait du verbe être, <strong>était</strong>.]] si malheureuse. Cet homme, [[s'était|c'était|R5|On peut dire « <em>cela était</em> Jean Valjean » : <strong>c'était</strong>.]] Jean Valjean.` },
  { titre: "D'Artagnan à Meung", source: "d'après Alexandre Dumas, <em>Les Trois Mousquetaires</em> (1844)",
    texte: `Au mois d'avril, un jeune Gascon de dix-huit ans [[arrivais|arrivait|R2|Qui est-ce qui arrivait ? <em>un jeune Gascon</em> : un seul sujet, <strong>arrivait</strong>.]] à Meung sur un vieux cheval jaune. Il s'appelait d'Artagnan. Son père lui [[avais|avait|R2|Qui est-ce qui avait donné ? <em>son père</em> : un seul sujet, <strong>avait</strong>. <em>lui</em> fait écran.]] donné quinze écus, ce cheval et une lettre pour M. de Tréville, le capitaine des mousquetaires du roi. Devant l'auberge, un gentilhomme [[ce|se|R4|Le gentilhomme se moque : on peut dire « je <em>me</em> moque », c'est un verbe pronominal, <strong>se</strong>.]] moqua de son cheval. D'Artagnan, qui était [[fière|fier|R3|L'adjectif s'accorde avec <em>d'Artagnan</em>, masculin : <strong>fier</strong>.]] et prompt à se fâcher, tira son épée : « Vous allez [[regretté|regretter|R1|« Vous allez <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>regretter</strong>.]] vos paroles ! » Mais les valets de l'auberge [[frappa|frappèrent|R2|Qui est-ce qui frappa ? <em>les valets</em>, et non l'auberge : ils sont plusieurs, <strong>frappèrent</strong>.]] le jeune homme, qui reçut une pluie de [[coup|coups|R6|Une pluie de coups : il y en a beaucoup, on met le pluriel, <strong>coups</strong>.]] et tomba évanoui. Quand il revint à lui, l'inconnu était [[partit|parti|R8|Ici, c'est le participe passé avec le verbe être : l'inconnu était <strong>parti</strong>, sans t (au féminin on dirait <em>partie</em>).]], et la lettre avait [[disparue|disparu|R9|Avec avoir, le participe ne s'accorde pas avec le sujet <em>la lettre</em> : <strong>disparu</strong>.]]. Fou de rage, d'Artagnan jura de [[retrouvé|retrouver|R1|« Jura de <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>retrouver</strong>.]] cet homme : « Le jour où je le [[trouverais|trouverai|R7|Une action dans l'avenir : le futur. Avec nous, on dirait « le jour où nous le <em>trouverons</em> » : <strong>-ai</strong>.]], il faudra qu'il me [[rend|rende|R10|Après <em>il faudra que</em>, on met le subjonctif : qu'il me <strong>rende</strong>.]] cette lettre ! » Il reprit la route de Paris avec [[ces|ses|R5|Les écus de d'Artagnan, les siens : <strong>ses</strong>.]] quinze écus et son cheval aux couleurs [[étrange|étranges|R3|L'adjectif s'accorde avec <em>les couleurs</em>, féminin pluriel : <strong>étranges</strong>.]]. Le voyage [[à|a|H|On peut dire « le voyage <em>avait</em> duré » : c'est le verbe avoir, <strong>a</strong>.]] duré plusieurs jours. Arrivé à Paris, il vendit le cheval et [[ce|se|R4|D'Artagnan se présente : on peut dire « je <em>me</em> présente », c'est un verbe pronominal, <strong>se</strong>.]] présenta chez M. de Tréville. Dans l'antichambre, des mousquetaires riaient et se battaient pour s'amuser. [[Quand|Quant|H|<strong>Quant à</strong> = en ce qui concerne d'Artagnan. On ne peut pas dire « lorsque ».]] à d'Artagnan, il n'avait jamais rien vu de pareil : il resta [[figer|figé|R1|Le participe passé employé comme adjectif : il resta <strong>figé</strong>. On peut dire « il resta <em>vendu</em> », pas « il resta vendre ».]] d'admiration.` },
  { titre: "Ulysse et le Cyclope", source: "d'après Homère, <em>L'Odyssée</em>",
    texte: `Après la guerre de Troie, Ulysse et [[ces|ses|R5|Les compagnons d'Ulysse, les siens : <strong>ses</strong>.]] compagnons [[naviguait|naviguaient|R2|Qui est-ce qui naviguait ? <em>Ulysse et ses compagnons</em> : ils sont plusieurs, <strong>naviguaient</strong>.]] vers Ithaque. Un jour, ils abordèrent une île [[inconnu|inconnue|R3|L'adjectif s'accorde avec <em>une île</em>, féminin : <strong>inconnue</strong>.]]. Ils entrèrent dans une grotte pleine de [[fromage|fromages|R6|Une grotte pleine de fromages : on peut les compter, il y en a plusieurs, <strong>fromages</strong>.]] et d'agneaux. [[S'était|C'était|R5|On peut dire « <em>cela était</em> la grotte du Cyclope » : <strong>c'était</strong>.]] la grotte du Cyclope Polyphème, un géant qui n'avait qu'un œil au milieu du front. Le soir, le monstre [[rentras|rentra|R2|Qui est-ce qui rentra ? <em>le monstre</em> : un seul sujet, au passé simple, <strong>rentra</strong>, sans s.]] avec son troupeau et ferma l'entrée avec un énorme rocher. « Qui es-tu ? demanda-t-il. — Je m'appelle Personne », répondit Ulysse, qui [[avais|avait|R2|<em>qui</em> remplace <em>Ulysse</em> : un seul sujet, <strong>avait</strong>.]] déjà un plan. Il offrit au géant un vin très fort. Le Cyclope [[bu|but|R8|Ce n'est pas un participe : c'est le passé simple, le Cyclope <strong>but</strong>, avec un t.]] tout le tonneau et s'endormit. Alors Ulysse prit un pieu qu'il avait [[durcit|durci|R8|Après avoir, c'est le participe passé : un pieu <em>durci</em>, sans t (au féminin on dirait <em>durcie</em>).]] dans le feu et l'enfonça dans l'œil du monstre. Polyphème poussa un cri terrible. Les autres Cyclopes accoururent : « Qui t'attaque ? — Personne ! » Ils [[ce|se|R4|Les Cyclopes se moquèrent : on peut dire « je <em>me</em> moque », c'est un verbe pronominal, <strong>se</strong>.]] moquèrent de lui et repartirent. Le lendemain, les Grecs, [[caché|cachés|R9|Le participe s'accorde avec <em>les Grecs</em> : masculin pluriel, <strong>cachés</strong>.]] sous le ventre des moutons, réussirent à sortir de la grotte. Ils [[on|ont|H|On peut dire « ils <em>avaient</em> couru » : c'est le verbe avoir, <strong>ont</strong>.]] couru jusqu'au bateau. Le géant voulait les [[empêché|empêcher|R1|« Il voulait les <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>empêcher</strong>.]] de fuir : il [[lancé|lançait|R1|Une action qui dure dans le passé : l'imparfait, il <strong>lançait</strong>. On peut dire « il <em>prenait</em> ».]] d'énormes rochers sur la mer [[agité|agitée|R3|L'adjectif s'accorde avec <em>la mer</em>, féminin : <strong>agitée</strong>.]]. Ulysse lui cria : « [[Ou|Où|H|Une question sur le lieu : <strong>où</strong>, avec un accent. On ne peut pas dire « ou bien ».]] sont tes moutons, Polyphème ? Je [[raconterais|raconterai|R7|Une action dans l'avenir : le futur. Avec nous, on dirait « nous <em>raconterons</em> » : <strong>-ai</strong>.]] partout ma victoire ! » Alors le Cyclope pria son père Poséidon pour qu'Ulysse ne [[revoit|revoie|R10|Après <em>pour que</em>, on met le subjonctif : qu'Ulysse ne <strong>revoie</strong> jamais.]] jamais sa patrie.` },
  { titre: "La carte au trésor", source: "d'après Robert Louis Stevenson, <em>L'Île au trésor</em> (1883)",
    texte: `Je m'appelle Jim Hawkins. Mes parents [[tenait|tenaient|R2|Qui est-ce qui tenait ? <em>mes parents</em> : ils sont plusieurs, <strong>tenaient</strong>.]] l'auberge de l'Amiral Benbow, au bord de la mer. Un jour, un vieux marin arriva avec un lourd coffre. Il [[passais|passait|R2|Qui est-ce qui passait ? <em>il</em>, le vieux marin : avec il, l'imparfait se termine par <strong>-ait</strong>.]] ses journées à surveiller la route et à chanter des chansons de [[pirate|pirates|R6|Des chansons de pirates : elles parlent de plusieurs pirates, on met le pluriel, <strong>pirates</strong>.]]. Il me payait pour que je [[guettais|guette|R10|Après <em>pour que</em>, on met le subjonctif : pour que je <strong>guette</strong>.]] un marin à une jambe. Un soir, des hommes [[menaçant|menaçants|R3|L'adjectif s'accorde avec <em>des hommes</em>, masculin pluriel : <strong>menaçants</strong>.]] vinrent le chercher, et le vieux capitaine mourut de peur. Ma mère et moi, nous avons [[ouverts|ouvert|R9|Avec avoir, le participe ne s'accorde pas avec le sujet <em>ma mère et moi</em> ; le COD <em>son coffre</em> est après : <strong>ouvert</strong>.]] son coffre. Au fond, il y avait un paquet. [[S'était|C'était|R5|On peut dire « <em>cela était</em> une carte » : <strong>c'était</strong>.]] une carte : celle de l'île où le terrible pirate Flint avait [[cachée|caché|R9|Avec avoir, le COD <em>son trésor</em> est placé après le verbe : pas d'accord, <strong>caché</strong>.]] son trésor. Le docteur Livesey et le chevalier Trelawney [[décida|décidèrent|R2|Qui est-ce qui décida ? <em>le docteur et le chevalier</em> : ils sont deux, <strong>décidèrent</strong>.]] d'armer un navire, et je partis avec eux comme mousse. Le cuisinier du bord, John Silver, [[été|était|R1|Une description dans le passé : l'imparfait du verbe être, <strong>était</strong>.]] un homme aimable, qui marchait avec une béquille et portait un perroquet sur [[sont|son|H|L'épaule de Silver, la sienne : <strong>son</strong>. On ne peut pas dire « étaient ».]] épaule. Un soir, caché dans un tonneau de [[pomme|pommes|R6|Un tonneau de pommes : on peut les compter, il y en a plusieurs, <strong>pommes</strong>.]], j'entendis Silver [[parlé|parler|R1|« J'entendis Silver <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>parler</strong>.]] avec des marins. Il voulait [[ce|se|R4|Silver voulait se révolter : on peut dire « je <em>me</em> révolte », c'est un verbe pronominal, <strong>se</strong>.]] révolter et s'emparer du trésor ! Je [[comprit|compris|R2|Qui est-ce qui comprit ? <em>je</em> : au passé simple, je <strong>compris</strong>, avec un s.]] que nous étions en danger. Si on me découvrait, je [[serai|serais|R7|Après <em>si</em> + imparfait (si on me découvrait), on met le conditionnel. Avec nous, on dirait « nous <em>serions</em> » : <strong>-ais</strong>.]] perdu. Silver [[pris|prit|R8|Ce n'est pas un participe : c'est le passé simple, Silver <strong>prit</strong>, avec un t.]] une pomme dans le tonneau sans me voir. Il fallait prévenir le capitaine, mais [[ou|où|H|Une question sur le lieu : <strong>où</strong> le trouver, avec un accent.]] le trouver sans être vu ?` },
];

/* v7 : les textes à corriger de 4e – 3e (vingt fautes chacun, sur les dix règles) */
TEXTES_CORRIGE['43'] = [
  { titre: "La parure", source: "d'après Guy de Maupassant, <em>La Parure</em> (1884)",
    texte: `Mathilde Loisel était une de ces jolies jeunes femmes [[né|nées|R9|Le participe s'accorde avec <em>ces jeunes femmes</em> : féminin pluriel, <strong>nées</strong>.]] dans une famille d'employés. Elle [[souffrais|souffrait|R2|Qui est-ce qui souffrait ? <em>elle</em>, Mathilde : avec elle, l'imparfait se termine par <strong>-ait</strong>.]] sans cesse de sa pauvreté. Un soir, son mari rentra, l'air [[glorieuse|glorieux|R3|Avec <em>avoir l'air</em>, l'adjectif s'accorde ici avec le sujet <em>son mari</em> : masculin, <strong>glorieux</strong>.]], une enveloppe à la main : c'était une invitation au bal du ministère. Au lieu d'être ravie, elle se mit à [[pleuré|pleurer|R1|« Elle se mit à <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>pleurer</strong>.]] : elle n'avait pas de toilette. Avec [[ces|ses|R5|Les économies du mari, les siennes : <strong>ses</strong>.]] économies, son mari lui offrit une robe. « Va voir ton amie Mme Forestier, dit-il, et demande-lui qu'elle te [[prêtera|prête|R10|Après <em>demande-lui que</em>, qui exprime une demande, on met le subjonctif : qu'elle te <strong>prête</strong>.]] des bijoux. » Mme Forestier ouvrit un coffret plein de [[bijou|bijoux|R6|Un coffret plein de bijoux : il y en a plusieurs, on met le pluriel, <strong>bijoux</strong>.]], et Mathilde choisit une rivière de diamants. Le bal [[à|a|H|On peut dire « le bal <em>avait</em> été un triomphe » : c'est le verbe avoir, <strong>a</strong>.]] été un triomphe : tous les hommes la [[regardait|regardaient|R2|Qui est-ce qui regardait ? <em>tous les hommes</em> : ils sont plusieurs, <strong>regardaient</strong>. <em>la</em> fait écran.]]. Mais en rentrant, devant la glace, elle poussa un cri : la rivière avait [[disparue|disparu|R9|Avec avoir, le participe ne s'accorde pas avec le sujet <em>la rivière</em> : <strong>disparu</strong>.]]. Ils la cherchèrent partout, mais [[s'était|c'était|R5|On peut dire « <em>cela était</em> inutile » : <strong>c'était</strong>.]] inutile. Ils décidèrent d'en acheter une [[pareil|pareille|R3|L'adjectif s'accorde avec <em>une</em>, une rivière : féminin, <strong>pareille</strong>.]], qui coûtait trente-six mille francs. Il fallut [[empruntée|emprunter|R1|« Il fallut <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>emprunter</strong>.]] cette somme. Pendant dix ans, ils [[ce|se|R4|Ils se privèrent : on peut dire « je <em>me</em> prive », c'est un verbe pronominal, <strong>se</strong>.]] privèrent de tout. Mathilde [[connu|connut|R8|Ce n'est pas un participe : c'est le passé simple, Mathilde <strong>connut</strong>, avec un t.]] la vie horrible des pauvres. Elle [[faisais|faisait|R2|Qui est-ce qui faisait ? <em>elle</em> : avec elle, l'imparfait se termine par <strong>-ait</strong>.]] le ménage, montait l'eau et marchandait chez l'épicier. Un dimanche, elle rencontra Mme Forestier, toujours jeune et belle. « Si tu avais le temps, je te [[raconterai|raconterais|R7|Après <em>si</em> + imparfait (si tu avais le temps), on met le conditionnel. Avec nous, on dirait « nous te <em>raconterions</em> » : <strong>-ais</strong>.]] tout », lui dit-elle. Et elle raconta. Mme Forestier, très [[émut|émue|R8|Ici, c'est le participe passé employé comme adjectif, accordé avec <em>Mme Forestier</em> : <strong>émue</strong>.]], lui prit les mains : « Oh ! ma pauvre Mathilde ! Mais la mienne était fausse ! Elle valait [[a|à|H|<strong>à peine</strong> : la préposition à, avec un accent. On ne peut pas dire « avait peine ».]] peine cinq cents francs ! » Mathilde resta [[figer|figée|R1|Le participe passé employé comme adjectif, accordé avec <em>Mathilde</em> : <strong>figée</strong>.]]…` },
  { titre: "La mine", source: "d'après Émile Zola, <em>Germinal</em> (1885)",
    texte: `Dans la plaine rase, sous la nuit sans étoiles, un homme [[suivais|suivait|R2|Qui est-ce qui suivait ? <em>un homme</em> : un seul sujet, <strong>suivait</strong>.]] seul la grande route de Marchiennes à Montsou. Il s'appelait Étienne Lantier ; il avait [[perdue|perdu|R9|Avec avoir, le COD <em>sa place</em> est placé après : pas d'accord, <strong>perdu</strong>.]] sa place de mécanicien et n'avait [[n'y|ni|H|<strong>ni… ni</strong> : il n'avait ni famille ni argent, c'est-à-dire « pas de famille et pas d'argent ».]] famille ni argent. Le vent glacé de mars [[soufflaient|soufflait|R2|Qui est-ce qui soufflait ? <em>le vent</em> : un seul sujet, <strong>soufflait</strong>.]] sur les champs. Ses mains, [[gercé|gercées|R9|Le participe s'accorde avec <em>ses mains</em> : féminin pluriel, <strong>gercées</strong>.]] par le froid, saignaient. Soudain, il aperçut des feux [[rouge|rouges|R3|L'adjectif s'accorde avec <em>des feux</em>, masculin pluriel : <strong>rouges</strong>.]] : [[s'était|c'était|R5|On peut dire « <em>cela était</em> le Voreux » : <strong>c'était</strong>.]] le Voreux, une fosse de mine de charbon. Près des feux, un vieux charretier, Bonnemort, [[ce|se|R4|Bonnemort se chauffait : on peut dire « je <em>me</em> chauffe », c'est un verbe pronominal, <strong>se</strong>.]] chauffait. « Il n'y a pas de travail, dit le vieux. Partout, les compagnies [[renvoie|renvoient|R2|Qui est-ce qui renvoie ? <em>les compagnies</em> : elles sont plusieurs, <strong>renvoient</strong>.]] des ouvriers. » Il toussa et cracha noir : cinquante ans de mine lui avaient rempli les poumons de [[charbons|charbon|R6|Les poumons pleins de charbon : c'est une matière, on ne la compte pas, <strong>charbon</strong> au singulier.]]. « Il faut pourtant qu'on [[mangera|mange|R10|Après <em>il faut que</em>, on met le subjonctif : qu'on <strong>mange</strong>.]] », murmura-t-il. Au matin, Étienne fut [[embauchait|embauché|R1|« Étienne fut <em>vendu</em> » : c'est le participe passé, <strong>embauché</strong>.]]. Il [[pris|prit|R8|Ce n'est pas un participe : c'est le passé simple, comme <em>descendit</em> : il <strong>prit</strong>, avec un t.]] sa lampe et descendit dans la cage. Au fond, les mineurs [[travaillé|travaillaient|R1|Une action qui dure dans le passé, avec le sujet <em>les mineurs</em> : l'imparfait, <strong>travaillaient</strong>.]] couchés dans des veines [[étroite|étroites|R3|L'adjectif s'accorde avec <em>des veines</em>, féminin pluriel : <strong>étroites</strong>.]]. Catherine, une jeune fille [[habillé|habillée|R9|Le participe s'accorde avec <em>une jeune fille</em> : féminin singulier, <strong>habillée</strong>.]] en garçon, lui montra comment pousser les berlines. « Tu [[apprendra|apprendras|R2|Qui est-ce qui apprendra ? <em>tu</em> : avec tu, le futur se termine par <strong>-as</strong>.]] vite », dit-elle. Étienne [[à|a|H|On peut dire « Étienne <em>avait</em> vite compris » : c'est le verbe avoir, <strong>a</strong>.]] vite compris la misère de ces gens. Le soir, épuisé, il pensa : « Je [[resterais|resterai|R7|Une décision pour l'avenir : le futur, comme <em>je me battrai</em>. Avec nous, on dirait « nous <em>resterons</em> » : <strong>-ai</strong>.]] ici, et je me battrai pour eux. » Il s'endormit, [[vaincut|vaincu|R8|Ici, c'est le participe passé employé comme adjectif : <strong>vaincu</strong> par la fatigue (au féminin, <em>vaincue</em> : pas de t).]] par la fatigue.` },
  { titre: "Mateo Falcone", source: "d'après Prosper Mérimée, <em>Mateo Falcone</em> (1829)",
    texte: `Mateo Falcone était un riche berger corse, [[connut|connu|R8|Ici, c'est le participe passé employé comme adjectif : un berger <strong>connu</strong> (au féminin, <em>connue</em> : pas de t).]] pour son adresse au fusil. Un jour, il partit avec sa femme voir ses troupeaux, laissant seul son fils Fortunato, [[âgée|âgé|R3|L'adjectif s'accorde avec <em>son fils Fortunato</em>, masculin : <strong>âgé</strong>.]] de dix ans. L'enfant [[dormais|dormait|R2|Qui est-ce qui dormait ? <em>l'enfant</em> : un seul sujet, <strong>dormait</strong>.]] au soleil quand un homme, [[blesser|blessé|R1|« Un homme <em>vendu</em> à la cuisse » : c'est le participe passé, <strong>blessé</strong>.]] à la cuisse, arriva en courant. C'était Gianetto, un bandit que les soldats [[poursuivait|poursuivaient|R2|Qui est-ce qui poursuivait ? <em>les soldats</em> : ils sont plusieurs, <strong>poursuivaient</strong>.]]. « Cache-moi, dit-il, les voltigeurs [[arrive|arrivent|R2|Qui est-ce qui arrive ? <em>les voltigeurs</em> : ils sont plusieurs, <strong>arrivent</strong>.]] ! » Pour une pièce d'argent, Fortunato le cacha sous un tas de [[foins|foin|R6|Un tas de foin : c'est une matière, on ne la compte pas, <strong>foin</strong> au singulier.]], [[ou|où|H|Le lieu où personne ne pourrait le voir : <strong>où</strong>, avec un accent.]] personne ne pourrait le voir. Peu après, l'adjudant Gamba arriva avec [[ces|ses|R5|Les hommes de l'adjudant, les siens : <strong>ses</strong>.]] hommes. Il sortit de sa poche une montre en argent : « Elle sera à toi si tu me [[dit|dis|R2|Qui est-ce qui dit ? <em>tu</em> : avec tu, le verbe se termine par un s, <strong>dis</strong>.]] où est le bandit. » L'enfant hésita longtemps ; [[ces|ses|R5|Les yeux de l'enfant, les siens : <strong>ses</strong>.]] yeux allaient de la montre au tas de foin. Enfin, il montra le foin du doigt. Les soldats [[ce|se|R4|Les soldats se jetèrent : on peut dire « je <em>me</em> jette », c'est un verbe pronominal, <strong>se</strong>.]] jetèrent sur Gianetto. Quand Mateo rentra, il [[compris|comprit|R8|Ce n'est pas un participe : c'est le passé simple, comme <em>rentra</em> : il <strong>comprit</strong>, avec un t.]] tout : son fils avait [[trahie|trahi|R9|Avec avoir, le COD <em>l'hospitalité</em> est placé après : pas d'accord, <strong>trahi</strong>.]] l'hospitalité. Il emmena Fortunato dans un ravin. L'enfant [[pleurer|pleurait|R1|Une action qui dure dans le passé : l'imparfait, <strong>pleurait</strong>. On peut dire « l'enfant <em>prenait</em> ».]] : « Je ne le [[ferais|ferai|R7|C'est une promesse pour l'avenir : le futur. Avec nous, on dirait « nous ne le <em>ferons</em> plus » : <strong>-ai</strong>.]] plus ! » Mais Mateo resta [[inflexibles|inflexible|R3|L'adjectif s'accorde avec <em>Mateo</em>, un seul homme : <strong>inflexible</strong>, sans s.]] : « Il faut que tu [[meurs|meures|R10|Après <em>il faut que</em>, on met le subjonctif : que tu <strong>meures</strong>.]]. » Le coup partit. Mateo rentra seul. « [[Ou|Où|H|Une question sur le lieu : <strong>où</strong>, avec un accent. On ne peut pas dire « ou bien ».]] est notre fils ? » demanda sa femme. « Justice est [[fait|faite|R9|Avec le verbe être, le participe s'accorde avec le sujet <em>justice</em>, féminin : <strong>faite</strong>.]] », répondit-il.` },
  { titre: "Gavroche sur la barricade", source: "d'après Victor Hugo, <em>Les Misérables</em> (1862)",
    texte: `Gavroche était un gamin de Paris qui n'avait [[n'y|ni|H|<strong>ni… ni</strong> : il n'avait ni père ni mère, c'est-à-dire « pas de père et pas de mère ».]] père ni mère. Le 6 juin 1832, les insurgés [[défendait|défendaient|R2|Qui est-ce qui défendait ? <em>les insurgés</em> : ils sont plusieurs, <strong>défendaient</strong>.]] une barricade rue de la Chanvrerie. Bientôt, les cartouches [[manquait|manquaient|R2|Qui est-ce qui manquait ? <em>les cartouches</em> : elles sont plusieurs, <strong>manquaient</strong>.]]. Gavroche, un garçon de douze ans, maigre et [[rieuse|rieur|R3|L'adjectif s'accorde avec <em>un garçon</em>, masculin : <strong>rieur</strong>.]], sortit alors avec un panier pour [[ramassé|ramasser|R1|« Pour <em>prendre</em> les cartouches » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>ramasser</strong>.]] les cartouches des soldats [[tué|tués|R9|Le participe s'accorde avec <em>des soldats</em> : masculin pluriel, <strong>tués</strong>.]]. Les balles [[sifflait|sifflaient|R2|Qui est-ce qui sifflait ? <em>les balles</em> : elles sont plusieurs, <strong>sifflaient</strong>.]] autour de lui. Mais Gavroche [[ce|se|R4|Gavroche se moquait : on peut dire « je <em>me</em> moque », c'est un verbe pronominal, <strong>se</strong>.]] moquait du danger. Il aimait [[taquiné|taquiner|R1|« Il aimait <em>prendre</em> » : on peut remplacer par un verbe en -re, donc c'est l'infinitif <strong>taquiner</strong>.]] les soldats et chantait une chanson [[moqueur|moqueuse|R3|L'adjectif s'accorde avec <em>une chanson</em>, féminin : <strong>moqueuse</strong>.]] : « Je suis tombé par terre, [[s'est|c'est|R5|On peut dire « <em>cela est</em> la faute à Voltaire » : <strong>c'est</strong>.]] la faute à Voltaire ! » Il remplissait son panier de [[cartouche|cartouches|R6|Un panier de cartouches : on peut les compter, il y en a plusieurs, <strong>cartouches</strong>.]]. [[Quand|Quant|H|<strong>Quant à</strong> = en ce qui concerne les gardes nationaux. On ne peut pas dire « lorsque ».]] aux gardes nationaux, ils [[tiré|tiraient|R1|Une action qui dure dans le passé, avec le sujet <em>ils</em> : l'imparfait, <strong>tiraient</strong>.]] sur lui sans l'atteindre. Enfin, une balle le toucha. Il se releva, [[pris|prit|R8|Ce n'est pas un participe : c'est le passé simple, comme <em>se releva</em> : il <strong>prit</strong>, avec un t.]] son panier et recommença à chanter. Une seconde balle l'abattit. Les insurgés, [[horrifié|horrifiés|R9|Le participe s'accorde avec <em>les insurgés</em> : masculin pluriel, <strong>horrifiés</strong>.]], virent tomber l'enfant. Son panier était [[remplit|rempli|R8|Ici, c'est le participe passé : un panier <strong>rempli</strong> (au féminin, <em>remplie</em> : pas de t).]] de cartouches. « Il faut que quelqu'un [[va|aille|R10|Après <em>il faut que</em>, on met le subjonctif : que quelqu'un <strong>aille</strong>.]] le chercher ! » cria Enjolras. Marius s'élança et rapporta le petit corps près de [[ces|ses|R5|Les amis de Marius, les siens : <strong>ses</strong>.]] amis blessés. « Je [[penserais|penserai|R7|C'est une promesse pour l'avenir : le futur. Avec nous, on dirait « nous <em>penserons</em> » : <strong>-ai</strong>.]] toujours à toi », murmura-t-il.` },
];
/* ============================================================
   LES QUIZ DE COURS : 12 questions tirées d'une banque fixe
   (définitions et règles à savoir par cœur). Toujours les mêmes questions qui reviennent.
   Chaque question : { q, r (bonne réponse), f (mauvaises réponses), e (explication), v (phrase lue) }
   ============================================================ */
const QUIZ = {
  'ce-lexique': [
    { q: 'Une lettre <strong>muette</strong>, c\'est une lettre…', r: 'qu\'on écrit mais qu\'on n\'entend pas', f: ['qu\'on entend mais qu\'on n\'écrit pas', 'qui n\'existe pas'], e: 'Le d de <em>grand</em>, le t de <em>lait</em> : on les écrit, on ne les entend pas.' },
    { q: 'Pour trouver la lettre muette à la fin d\'un mot, on cherche…', r: 'un mot de la même famille', f: ['un mot qui rime', 'le mot dans un autre livre'], e: '<em>grand → grande, grandir</em> : dans un mot de la même famille, la lettre muette s\'entend.' },
    { q: 'Les mots d\'une même <strong>famille</strong> ont…', r: 'le même radical', f: ['la même première lettre', 'le même nombre de lettres'], e: '<em>chant, chanter, chanteur, chanson</em> : le même radical, et un sens proche.' },
    { q: 'Le <strong>radical</strong>, c\'est…', r: 'la partie commune aux mots d\'une famille', f: ['la fin du mot', 'le premier mot de la phrase'], e: 'Dans <em>dentiste, dentier, édenté</em>, le radical est <strong>dent</strong>.' },
    { q: 'Un <strong>préfixe</strong> se place…', r: 'devant le radical', f: ['derrière le radical', 'au milieu du radical'], e: '<strong>re</strong>faire, <strong>dé</strong>coller, <strong>im</strong>possible : le préfixe est devant.' },
    { q: 'Un <strong>suffixe</strong> se place…', r: 'derrière le radical', f: ['devant le radical', 'au début de la phrase'], e: 'chant<strong>eur</strong>, pomm<strong>ier</strong>, lav<strong>age</strong> : le suffixe est derrière.' },
    { q: 'Le préfixe <strong>re-</strong> veut dire…', r: 'de nouveau', f: ['le contraire', 'petit'], e: '<strong>re</strong>faire, <strong>re</strong>lire : faire de nouveau, lire de nouveau.' },
    { q: 'Le préfixe <strong>dé-</strong> veut dire…', r: 'le contraire', f: ['de nouveau', 'très'], e: '<strong>dé</strong>faire, <strong>dé</strong>coller : le contraire de faire, de coller.' },
    { q: 'Le suffixe <strong>-ette</strong> veut dire…', r: 'petit', f: ['grand', 'qui fait l\'action'], e: 'Une maison<strong>nette</strong>, une fill<strong>ette</strong> : une petite maison, une petite fille.' },
    { q: 'Devant <strong>m</strong>, <strong>b</strong>, <strong>p</strong>, on écrit toujours…', r: 'm', f: ['n'], e: 'ja<strong>m</strong>be, la<strong>m</strong>pe, i<strong>m</strong>possible, e<strong>m</strong>mener.' },
    { q: 'Des <strong>homophones</strong>, ce sont des mots qui…', r: 'se prononcent pareil mais s\'écrivent différemment', f: ['s\'écrivent pareil', 'ont le même sens'], e: '<em>ver, verre, vert, vers</em> : on les entend pareil, on ne les écrit pas pareil.' },
    { q: 'Pour choisir entre des homophones (ver, verre, vert), on regarde…', r: 'le sens de la phrase', f: ['la longueur du mot', 'la première lettre'], e: 'C\'est le <strong>sens</strong> qui décide : un <em>verre</em> d\'eau, un <em>ver</em> de terre, un pré <em>vert</em>.' },
    { q: 'L\'accent circonflexe de <strong>fête</strong>, <strong>forêt</strong>, <strong>château</strong> remplace souvent…', r: 'un s disparu', f: ['un e muet', 'un deuxième accent'], e: 'fête → <em>festival</em>, forêt → <em>forestier</em>, château → <em>castel</em> : le s est revenu dans ces mots.' },
    { q: 'Les mots écrits avec <strong>ph</strong> (photo, éléphant) viennent…', r: 'du grec', f: ['de l\'anglais', 'du chinois'], e: 'Le <strong>ph</strong> est la façon d\'écrire la lettre grecque φ (phi).' },
    { q: 'Le h de <strong>heure</strong>, <strong>homme</strong>, <strong>hiver</strong> vient…', r: 'du latin', f: ['du grec', 'de rien du tout'], e: '<em>hora, homo, hibernum</em> : le h des mots latins est resté en français, même si on ne le prononce plus.' },
    { q: 'Le mot <strong>orthographe</strong> veut dire…', r: 'écrire correctement', f: ['écrire vite', 'écrire en grec'], e: 'Du grec <em>orthos</em>, « droit, correct », et <em>graphein</em>, « écrire » : l\'orthographe, c\'est l\'art d\'écrire correctement.' },
    { q: 'Entre deux voyelles, pour entendre [s], on écrit…', r: 'ss', f: ['s', 'z'], e: 'poi<strong>ss</strong>on, ta<strong>ss</strong>e. Avec un seul s, on entend [z] : poi<strong>s</strong>on, ro<strong>s</strong>e.' },
    { q: 'Pour entendre [s] devant a, o, u, on met sous le c…', r: 'une cédille', f: ['un accent', 'un tréma'], e: 'gar<strong>ç</strong>on, le<strong>ç</strong>on, re<strong>ç</strong>u.' },
    { q: 'À la fin d\'un nom, le son [o] s\'écrit souvent…', r: 'eau', f: ['ot', 'oh'], e: 'bat<strong>eau</strong>, gât<strong>eau</strong>, chap<strong>eau</strong>, ois<strong>eau</strong>.' },
    { q: 'Un mot <strong>invariable</strong>, c\'est un mot qui…', r: 'ne change jamais d\'orthographe', f: ['change au pluriel', 'change au féminin'], e: '<em>toujours, beaucoup, avec, très, jamais</em> : ils s\'écrivent toujours de la même façon. Il faut les apprendre par cœur.' },
  ],
  'ce-regles': [
    { q: 'On écrit <strong>a</strong> (sans accent) quand on peut le remplacer par…', r: 'avait', f: ['était', 'et puis'], e: 'Léo <strong>a</strong> un chien → Léo <em>avait</em> un chien.' },
    { q: 'On écrit <strong>à</strong> (avec un accent) quand…', r: 'on ne peut pas dire « avait »', f: ['on peut dire « avait »', 'le mot est au pluriel'], e: 'Je vais <strong>à</strong> la piscine : « je vais avait la piscine » ne veut rien dire.' },
    { q: 'On écrit <strong>est</strong> quand on peut le remplacer par…', r: 'était', f: ['et puis', 'avait'], e: 'Le ciel <strong>est</strong> bleu → le ciel <em>était</em> bleu.' },
    { q: 'On écrit <strong>et</strong> quand on peut le remplacer par…', r: 'et puis', f: ['était', 'avait'], e: 'Le chien <strong>et</strong> le chat → le chien <em>et puis</em> le chat.' },
    { q: 'On écrit <strong>on</strong> quand on peut le remplacer par…', r: 'il', f: ['avaient', 'mon'], e: '<strong>On</strong> joue → <em>il</em> joue.' },
    { q: 'On écrit <strong>ont</strong> quand on peut le remplacer par…', r: 'avaient', f: ['il', 'étaient'], e: 'Ils <strong>ont</strong> faim → ils <em>avaient</em> faim.' },
    { q: 'On écrit <strong>son</strong> quand on peut le remplacer par…', r: 'mon', f: ['étaient', 'avaient'], e: 'Paul range <strong>son</strong> cartable → Paul range <em>mon</em> cartable.' },
    { q: 'On écrit <strong>sont</strong> quand on peut le remplacer par…', r: 'étaient', f: ['mon', 'avaient'], e: 'Les enfants <strong>sont</strong> là → les enfants <em>étaient</em> là.' },
    { q: 'Règle 1 : pour choisir entre <strong>é</strong> et <strong>er</strong>, on remplace le verbe par…', r: 'vendre ou vendu', f: ['manger ou mangé', 'être ou avoir'], e: 'Si on peut dire « vendu », c\'est <strong>é</strong> ; si on peut dire « vendre », c\'est <strong>er</strong>. Pourquoi <em>vendre</em> ? Parce qu\'on entend la différence entre <em>vendre</em> et <em>vendu</em>.' },
    { q: 'Après <strong>à</strong>, <strong>de</strong>, <strong>pour</strong>, ou après un autre verbe, on écrit…', r: 'l\'infinitif en -er', f: ['le participe en -é', 'le verbe en -ez'], e: 'Je commence <strong>à</strong> dessin<strong>er</strong> ; il faut rang<strong>er</strong>.' },
    { q: 'Avec <strong>vous</strong>, le verbe se termine souvent par…', r: '-ez', f: ['-er', '-é'], e: 'Vous chant<strong>ez</strong>, vous lav<strong>ez</strong>.' },
    { q: 'Règle 2 : le verbe s\'accorde avec…', r: 'son sujet', f: ['le mot qui est juste avant', 'le complément'], e: 'Pour trouver le sujet, on demande « qui est-ce qui… ? » : <em>Les chiens du voisin aboient</em> : qui aboie ? les chiens.' },
    { q: 'Avec <strong>ils</strong> ou <strong>elles</strong>, au présent, le verbe se termine souvent par…', r: '-ent', f: ['-s', '-t'], e: 'Ils jou<strong>ent</strong>, elles chant<strong>ent</strong> : ces lettres ne s\'entendent pas.' },
    { q: 'Avec <strong>tu</strong>, le verbe se termine presque toujours par…', r: '-s', f: ['-t', '-ent'], e: 'Tu chante<strong>s</strong>, tu fai<strong>s</strong>, tu fini<strong>s</strong> (sauf <em>tu veux, tu peux</em> avec un x).' },
    { q: 'Avec <strong>nous</strong>, le verbe se termine par…', r: '-ons', f: ['-ez', '-ent'], e: 'Nous chant<strong>ons</strong>, nous all<strong>ons</strong>.' },
    { q: 'Règle 3 : dans le groupe du nom, l\'adjectif s\'accorde avec…', r: 'le nom', f: ['le verbe', 'rien'], e: 'des chats noir<strong>s</strong>, une robe bleu<strong>e</strong> : l\'adjectif prend le genre et le nombre du nom.' },
    { q: 'Au pluriel, la plupart des noms et des adjectifs prennent…', r: 'un s', f: ['un t', 'rien'], e: 'un chat → des chat<strong>s</strong>.' },
    { q: 'Les noms en <strong>-eau</strong> (bateau, gâteau) prennent au pluriel…', r: 'un x', f: ['un s', 'rien'], e: 'des bateau<strong>x</strong>, des gâteau<strong>x</strong>, des chapeau<strong>x</strong>.' },
    { q: 'Au féminin, l\'adjectif prend souvent…', r: 'un e', f: ['un s', 'un x'], e: 'grand → grand<strong>e</strong>, bleu → bleu<strong>e</strong>.' },
    { q: 'Règle 5 : on écrit <strong>ses</strong> quand on veut dire…', r: 'les siens, à lui ou à elle', f: ['ceux que je montre', 'il est'], e: 'Le chat lèche <strong>ses</strong> pattes : ses pattes à lui.' },
    { q: 'Règle 5 : on écrit <strong>ces</strong> quand…', r: 'on montre quelque chose', f: ['ce sont les siens', 'c\'est le verbe être'], e: 'Regarde <strong>ces</strong> nuages : ces nuages-là, que je montre.' },
  ],
};
const NOTION_QUIZ = { 'ce-lexique': 'Cours CE : l\'orthographe des mots', 'ce-regles': 'Cours CE : les règles' };

Object.assign(QUIZ, {
  'cm-lexique': [
    { q: 'Le préfixe <strong>in-</strong> (qui veut dire « pas ») devient <strong>il-</strong> devant…', r: 'l', f: ['m', 'r'], e: '<em>il</em> + <em>lisible</em> = <strong>illisible</strong>, <em>illégal</em>.' },
    { q: 'Le préfixe <strong>in-</strong> devient <strong>ir-</strong> devant…', r: 'r', f: ['l', 'p'], e: '<em>ir</em> + <em>réel</em> = <strong>irréel</strong>, <em>irrégulier</em>.' },
    { q: 'Le préfixe <strong>in-</strong> devient <strong>im-</strong> devant…', r: 'm, b, p', f: ['l', 'r'], e: '<em>immobile, imbuvable, impossible</em>.' },
    { q: 'Dans <strong>apporter</strong>, <strong>attendre</strong>, <strong>accourir</strong>, la consonne double vient…', r: 'du préfixe latin ad-, qui s\'est transformé', f: ['d\'une erreur ancienne', 'de l\'anglais'], e: '<em>ad + porter → apporter</em> : le d s\'est changé en p.' },
    { q: 'Les noms formés sur les verbes en <strong>-mettre</strong> se terminent par…', r: '-mission', f: ['-mition', '-mision'], e: '<em>permettre → permission, admettre → admission</em>.' },
    { q: 'Les noms féminins en <strong>-té</strong> (beauté, liberté)…', r: 'n\'ont pas de e final', f: ['ont toujours un e final', 'prennent un s'], e: '<em>la beauté, la santé, la liberté</em> : pas de e (sauf les noms de contenu : <em>une pelletée</em>).' },
    { q: 'Pour former l\'adverbe de <strong>doux</strong>, on part…', r: 'du féminin : douce + ment', f: ['du masculin : doux + ment', 'du pluriel'], e: '<strong>doucement</strong>, comme <em>lentement, heureusement</em>.' },
    { q: 'Un mot <strong>populaire</strong>, c\'est un mot…', r: 'qui vient du latin et qui a beaucoup changé avec le temps', f: ['que tout le monde aime', 'inventé récemment'], e: '<em>caput → chef</em> : le mot a évolué dans la bouche des gens pendant des siècles.' },
    { q: 'Un mot <strong>savant</strong>, c\'est un mot…', r: 'fabriqué plus tard par des savants, resté proche du latin ou du grec', f: ['très long', 'que seuls les savants connaissent'], e: '<em>caput → capital</em> : fabriqué à partir du latin, il a gardé sa forme.' },
    { q: 'Le mot latin <em>tempus</em> explique le p muet de…', r: 'temps', f: ['tant', 'tante'], e: '<em>temps, temporaire, contemporain</em>.' },
    { q: 'Le mot latin <em>digitus</em> explique le g muet de…', r: 'doigt', f: ['doit', 'droit'], e: '<em>doigt, digital</em>.' },
    { q: 'Le mot grec <em>graphein</em> veut dire…', r: 'écrire', f: ['grandir', 'parler'], e: '<em>orthographe, géographie, photographie, autographe</em>.' },
    { q: 'Le mot grec <em>phônê</em> veut dire…', r: 'la voix, le son', f: ['la lumière', 'le téléphone'], e: '<em>téléphone, microphone, phonétique</em>.' },
    { q: 'Dans les mots venus du grec, <strong>ch</strong> se prononce souvent…', r: '[k]', f: ['[ch]', '[s]'], e: '<em>orchestre, chorale, chronomètre, écho</em>.' },
    { q: 'Le <strong>y</strong> des mots savants (cycle, rythme) remplace…', r: 'une lettre grecque, l\'upsilon', f: ['deux i', 'un j'], e: 'Le y est l\'« i grec ».' },
    { q: 'Devant une consonne double, le <strong>e</strong>…', r: 'ne prend jamais d\'accent', f: ['prend un accent aigu', 'prend un accent grave'], e: '<em>terre, effort, dessin, belle</em>.' },
    { q: 'Les noms masculins en <strong>-oir</strong> (arrosoir, tiroir)…', r: 'n\'ont en général pas de e final', f: ['ont toujours un e final', 'prennent un t'], e: '<em>un couloir, un miroir, un tiroir</em> (exceptions : <em>un laboratoire, un répertoire, un auditoire</em>).' },
    { q: '<strong>Conte</strong>, <strong>compte</strong>, <strong>comte</strong> sont…', r: 'des homophones', f: ['des synonymes', 'des mots de la même famille'], e: 'Ils se prononcent pareil : <em>conter</em> une histoire, <em>compter</em> des billes, le <em>comte</em> et la comtesse.' },
  ],
  'cm-regles': [
    { q: '<strong>Où</strong> (avec un accent) indique…', r: 'le lieu ou le moment', f: ['un choix', 'une opposition'], e: '<em>Où vas-tu ?</em> — <strong>ou</strong> sans accent = <em>ou bien</em>.' },
    { q: '<strong>Là</strong> (avec un accent) veut dire…', r: 'ici, à cet endroit', f: ['le, la', 'il l\'avait'], e: '<em>Pose-le là</em>. <strong>l\'a</strong> = l\'avait ; <strong>la</strong> = devant un nom.' },
    { q: '<strong>Leur</strong> devant un verbe (je leur parle)…', r: 'ne prend jamais de s', f: ['prend un s au pluriel', 'prend un x'], e: 'C\'est un pronom (= à eux) : <em>je leur donne</em>.' },
    { q: 'On écrit <strong>peut</strong> quand on peut dire…', r: 'pouvait', f: ['beaucoup', 'il'], e: '<em>Il peut venir → il pouvait venir</em>. <strong>peu</strong> = le contraire de beaucoup.' },
    { q: 'Règle 1 : on entend [è] à la fin d\'un verbe à l\'imparfait. Il s\'écrit…', r: '-ais, -ait ou -aient', f: ['-é', '-er'], e: '<em>je chantais, il chantait, ils chantaient</em>.' },
    { q: 'Règle 1 : après <strong>à</strong>, <strong>de</strong>, <strong>pour</strong>, <strong>sans</strong>, le verbe est…', r: 'à l\'infinitif', f: ['au participe passé', 'à l\'imparfait'], e: '<em>sans demander, pour jouer, envie de danser</em>.' },
    { q: 'Règle 2 : dans « Les chiens de mon voisin aboient », le sujet est…', r: 'les chiens', f: ['mon voisin', 'aboient'], e: 'On demande : « qui est-ce qui aboie ? » : <em>les chiens</em>.' },
    { q: 'Règle 2 : dans « Mes cousins, je les vois », le verbe s\'accorde avec…', r: 'je', f: ['les', 'mes cousins'], e: '<em>les</em> est un pronom complément qui fait écran : le sujet est <em>je</em>.' },
    { q: 'Règle 2 : dans « C\'est moi qui fais la vaisselle », <em>qui</em> est mis pour…', r: 'moi', f: ['la vaisselle', 'c\''], e: '<em>qui</em> reprend <em>moi</em> : moi, je fais → c\'est moi qui fais.' },
    { q: 'Règle 3 : l\'adjectif attribut (après être) s\'accorde avec…', r: 'le sujet', f: ['le verbe', 'rien'], e: '<em>Mes sœurs sont grandes</em>.' },
    { q: 'Règle 3 : les adjectifs numéraux (deux, quatre…) sont…', r: 'invariables', f: ['toujours au pluriel', 'variables'], e: '<em>les quatre saisons</em> (sauf vingt et cent dans certains cas).' },
    { q: 'Règle 3 : un nom féminin et un nom masculin ensemble : l\'adjectif se met…', r: 'au masculin pluriel', f: ['au féminin pluriel', 'au singulier'], e: '<em>une jupe et un pull blancs</em>.' },
    { q: 'Règle 4 : on écrit <strong>se</strong>…', r: 'devant un verbe pronominal', f: ['devant un nom', 'devant qui, que, dont'], e: '<em>il se lave</em> (je <em>me</em> lave).' },
    { q: 'Règle 4 : on écrit <strong>ce</strong>…', r: 'devant un nom, devant être, ou devant qui, que, quoi, dont', f: ['devant un verbe pronominal', 'jamais'], e: '<em>ce chien, c\'est, ce qui, ce que</em>.' },
    { q: 'Règle 5 : on écrit <strong>c\'est</strong> quand on peut dire…', r: 'cela est', f: ['il s\'est', 'les siens'], e: '<em>C\'est mon ami = cela est mon ami</em>.' },
    { q: 'Règle 5 : on écrit <strong>s\'est</strong>…', r: 'devant un participe, avec un verbe pronominal', f: ['devant un nom', 'quand on montre'], e: '<em>Il s\'est levé</em> (je <em>me</em> suis levé).' },
    { q: 'Règle 7 : <strong>je chanterai</strong> (avec -ai) est au…', r: 'futur', f: ['conditionnel', 'imparfait'], e: 'On entend [é]. Truc : avec <em>nous</em> → <em>nous chanterons</em>.' },
    { q: 'Règle 7 : <strong>je chanterais</strong> (avec -ais) est au…', r: 'conditionnel', f: ['futur', 'passé simple'], e: 'On entend [è]. Truc : avec <em>nous</em> → <em>nous chanterions</em>.' },
    { q: 'Règle 8 : pour trouver la dernière lettre d\'un participe passé, on le met…', r: 'au féminin', f: ['au pluriel', 'à l\'infinitif'], e: '<em>une leçon apprise → appris</em> ; <em>une chose dite → dit</em>.' },
    { q: 'Règle 9 : avec <strong>être</strong>, le participe passé s\'accorde avec…', r: 'le sujet', f: ['le COD', 'rien'], e: '<em>Les filles sont parties</em>.' },
    { q: 'Règle 9 : avec <strong>avoir</strong>, le participe passé…', r: 'ne s\'accorde pas avec le sujet', f: ['s\'accorde avec le sujet', 's\'accorde toujours'], e: '<em>Elles ont chanté</em>. Il s\'accorde seulement avec le COD placé avant : <em>la tarte, je l\'ai mangée</em>.' },
  ],
});
Object.assign(NOTION_QUIZ, { 'cm-lexique': 'Cours CM : l\'orthographe des mots', 'cm-regles': 'Cours CM : les règles' });


/* v6 : 6e – 5e */
Object.assign(QUIZ, {
  '65-lexique': [
    { q: "Un mot savant, c'est un mot…", r: "fabriqué sur le latin ou le grec, resté proche de lui", f: ["très ancien et populaire", "venu de l'anglais"], e: "<em>aqua</em> donne <em>eau</em> (populaire) et <em>aquatique</em> (savant)." },
    { q: "Le suffixe <strong>-vore</strong> veut dire…", r: "qui mange", f: ["qui vole", "qui vit"], e: "<em>herbivore, carnivore</em>." },
    { q: "Le suffixe <strong>-cide</strong> veut dire…", r: "qui tue", f: ["qui coupe", "qui cède"], e: "<em>insecticide, pesticide</em>." },
    { q: "<strong>hydr-</strong> (grec) et <strong>aqua</strong> (latin) veulent dire…", r: "l'eau", f: ["l'air", "le feu"], e: "<em>hydravion, aquarium</em>." },
    { q: "<strong>philo-</strong>, <strong>-phile</strong> veut dire…", r: "qui aime", f: ["qui écrit", "qui fuit"], e: "<em>philosophe, cinéphile</em>." },
    { q: "Adjectif en <strong>-ent</strong> → adverbe en…", r: "-emment", f: ["-amment", "-ément"], e: "<em>prudent → prudemment</em>." },
    { q: "Adjectif en <strong>-ant</strong> → adverbe en…", r: "-amment", f: ["-emment", "-antment"], e: "<em>courant → couramment</em>." },
    { q: "Les noms en <strong>-eur</strong> n'ont pas de e final, sauf…", r: "heure, demeure, beurre", f: ["fleur, peur, cœur", "couleur, chaleur, odeur"], e: "<em>la peur, la valeur</em>, mais <em>l'heure</em>." },
    { q: "Les noms féminins en <strong>-té</strong> (la bonté)…", r: "n'ont pas de e final, sauf quelques noms de contenu (la dictée, la montée)", f: ["ont toujours un e", "prennent un s"], e: "<em>la liberté, la beauté</em> ; <em>une assiettée</em>." },
    { q: "Un masculin en [aj] s'écrit <strong>-ail</strong> ; un féminin…", r: "-aille", f: ["-ail", "-ale"], e: "<em>un travail, une trouvaille</em>." },
    { q: "Le tréma (ï, ë) sert à…", r: "faire prononcer la voyelle à part", f: ["allonger le son", "remplacer un s"], e: "<em>maïs, Noël, naïf</em>." },
    { q: "La cédille sert à…", r: "faire dire [s] au c devant a, o, u", f: ["faire dire [k] au c", "remplacer un e"], e: "<em>garçon, reçu, nous laçons</em>." },
    { q: "Devant une consonne double ou un x, le e…", r: "ne prend pas d'accent", f: ["prend un accent aigu", "prend un accent grave"], e: "<em>effort, excellent, terre</em>." },
    { q: "L'accent circonflexe remplace souvent…", r: "un s disparu", f: ["un e muet", "un h"], e: "<em>forêt → forestier, fête → festival</em>." },
    { q: "Les sept noms en <strong>-ou</strong> qui prennent un x au pluriel sont…", r: "bijou, caillou, chou, genou, hibou, joujou, pou", f: ["clou, trou, fou, sou, cou, bisou, kangourou", "tous les noms en -ou"], e: "Les autres prennent un s : <em>des clous</em>." },
    { q: "Les noms en <strong>-al</strong> font <strong>-aux</strong>, sauf…", r: "bal, carnaval, chacal, festival, récital, régal", f: ["cheval, journal, animal", "tous les noms en -al"], e: "<em>des bals, des festivals</em>." },
    { q: "Le pluriel de <strong>un chef-d'œuvre</strong>…", r: "des chefs-d'œuvre", f: ["des chef-d'œuvres", "des chefs-d'œuvres"], e: "Seul <em>chef</em> s'accorde." },
    { q: "<strong>censé</strong> veut dire…", r: "supposé", f: ["qui a du bon sens", "coupé"], e: "<em>Il est censé venir</em>. <em>sensé</em> = raisonnable." },
    { q: "Le <strong>chœur</strong> (avec h), c'est…", r: "un groupe de chanteurs", f: ["l'organe qui bat", "le centre d'une ville"], e: "Du grec <em>khoros</em> : <em>chorale</em>." },
    { q: "La <strong>tâche</strong> (avec accent), c'est…", r: "le travail à faire", f: ["une salissure", "un animal"], e: "La <em>tache</em> sans accent : une salissure." },
  ],
  '65-regles': [
    { q: "<strong>quand</strong> s'écrit avec d quand il veut dire…", r: "lorsque", f: ["en ce qui concerne", "que + en"], e: "<em>quant à</em> = en ce qui concerne ; <em>qu'en</em> = que + en." },
    { q: "<strong>plutôt</strong> en un seul mot veut dire…", r: "de préférence", f: ["plus tôt que prévu", "beaucoup"], e: "<em>plus tôt</em> en deux mots : le contraire de plus tard." },
    { q: "<strong>tout</strong> devant un adjectif (tout petits)…", r: "est invariable, sauf devant un adjectif féminin commençant par une consonne", f: ["s'accorde toujours", "prend toujours un s"], e: "<em>ils sont tout petits ; elles sont toutes petites</em>." },
    { q: "Après <strong>la plupart des</strong>, le verbe se met…", r: "au pluriel", f: ["au singulier", "à l'infinitif"], e: "<em>La plupart des élèves aiment…</em>" },
    { q: "Dans « C'est moi qui … », le verbe s'accorde avec…", r: "moi (1re personne)", f: ["c'", "la 3e personne"], e: "<em>C'est moi qui ai raison</em>." },
    { q: "Les noms de couleur composés (bleu marine)…", r: "sont invariables", f: ["s'accordent", "prennent un s au premier mot"], e: "<em>des chaussettes bleu marine</em>." },
    { q: "Les adjectifs de couleur qui viennent d'un nom de fruit ou de chose (marron, orange)…", r: "sont invariables (sauf rose, mauve, fauve, écarlate…)", f: ["s'accordent toujours", "prennent un x"], e: "<em>des yeux marron</em>, mais <em>des robes roses</em>." },
    { q: "<strong>demi</strong> placé avant le nom…", r: "est invariable et suivi d'un trait d'union", f: ["s'accorde", "prend toujours un e"], e: "<em>une demi-heure</em> ; mais <em>une heure et demie</em>." },
    { q: "Règle 6 : « un sac de billes », « un pot de confiture » : on choisit le singulier ou le pluriel…", r: "selon le sens : peut-on compter ce dont on parle ?", f: ["toujours le pluriel", "toujours le singulier"], e: "Plusieurs billes ; la confiture ne se compte pas." },
    { q: "Règle 7 : <strong>j'irai</strong> (futur) se prononce…", r: "[é]", f: ["[è]", "[i]"], e: "<em>j'irai</em> [é] ; <em>j'irais</em> (conditionnel) [è]." },
    { q: "Règle 7 : après « si + imparfait », on emploie…", r: "le conditionnel (-ais)", f: ["le futur (-ai)", "le subjonctif"], e: "<em>Si j'avais le temps, j'irais…</em>" },
    { q: "Règle 7 : dans un récit, une action brève et précise est au…", r: "passé simple (je sortis, je chantai)", f: ["imparfait", "conditionnel"], e: "L'imparfait sert aux actions qui durent ou se répètent." },
    { q: "Règle 8 : <strong>il prit</strong> et <strong>il a pris</strong> : lequel est un participe passé ?", r: "pris (il a pris)", f: ["prit (il prit)", "les deux"], e: "<em>prit</em> est le passé simple : pas de participe." },
    { q: "Règle 9 : avec <strong>avoir</strong>, le participe s'accorde…", r: "avec le COD, s'il est placé avant", f: ["avec le sujet", "jamais"], e: "<em>La tarte que j'ai mangée</em>." },
    { q: "Règle 9 : avec <strong>être</strong>, le participe s'accorde…", r: "avec le sujet", f: ["avec le COD", "jamais"], e: "<em>Elles sont parties</em>." },
    { q: "Règle 9 : « Elles se sont lavé les mains » : pas d'accord, car…", r: "le COD (les mains) est placé après", f: ["c'est un verbe pronominal", "le sujet est féminin"], e: "Mais : <em>elles se sont lavées</em> (COD <em>se</em> avant)." },
    { q: "Règle 10 : après <strong>il faut que</strong>, on emploie…", r: "le subjonctif", f: ["l'indicatif", "le conditionnel"], e: "<em>Il faut que tu fasses</em>." },
    { q: "Règle 10 : l'indicatif exprime… ", r: "une action réelle, certaine", f: ["une idée, un souhait, un doute", "un ordre"], e: "Le subjonctif, lui, exprime une idée : <em>je veux que tu viennes</em>." },
    { q: "Règle 10 : après <strong>après que</strong>, on emploie…", r: "l'indicatif", f: ["le subjonctif", "le conditionnel"], e: "<em>Après qu'il est parti</em> (le fait est accompli) ; mais <em>avant qu'il parte</em>." },
    { q: "Règle 10 : après <strong>bien que</strong>, <strong>pour que</strong>, <strong>avant que</strong>, on emploie…", r: "le subjonctif", f: ["l'indicatif", "l'infinitif"], e: "<em>Bien qu'il pleuve, pour que tu viennes, avant qu'il parte</em>." },
  ],
});
Object.assign(NOTION_QUIZ, { '65-lexique': 'Cours 6e – 5e : l\'orthographe des mots', '65-regles': 'Cours 6e – 5e : les règles' });


/* v7 : 4e – 3e */
Object.assign(QUIZ, {
  '43-lexique': [
    { q: "Des <strong>doublets</strong>, ce sont…", r: "deux mots venus du même mot latin : un populaire, un savant", f: ["deux synonymes", "deux mots qui se prononcent pareil"], e: "<em>hôtel / hôpital</em>, <em>frêle / fragile</em>, <em>loyal / légal</em>." },
    { q: "Le mot populaire a souvent perdu une lettre que le mot savant a gardée. Exemple :", r: "forêt / forestier", f: ["chat / chaton", "table / tableau"], e: "Le circonflexe de <em>forêt</em> remplace le s de <em>forestier</em>." },
    { q: "Le d de <strong>poids</strong> est…", r: "une fausse étymologie (on croyait que le mot venait de pondus)", f: ["un reste du latin pensum", "une erreur d'imprimerie récente"], e: "Le mot vient de <em>pensum</em>." },
    { q: "Le h de <strong>huit</strong>, <strong>huile</strong>, <strong>huître</strong> servait à…", r: "éviter de lire v (u et v s'écrivaient pareil)", f: ["marquer l'origine grecque", "allonger le son"], e: "Latin <em>octo, oleum, ostrea</em> : pas de h." },
    { q: "Le préfixe <strong>con-</strong> devient… devant m, b, p", r: "com-", f: ["col-", "cor-"], e: "<em>combattre, comporter</em>." },
    { q: "Le préfixe <strong>ad-</strong> explique les consonnes doubles de…", r: "accommoder, apporter, attendre", f: ["aller, appel, arrêt seulement", "agrandir, apercevoir"], e: "<em>agrandir</em> et <em>apercevoir</em> sont des exceptions avec une seule consonne." },
    { q: "<strong>a-</strong> ou <strong>an-</strong> privatif (grec) veut dire…", r: "sans, pas", f: ["vers", "avec"], e: "<em>amoral, anormal, analphabète, anonyme</em>." },
    { q: "<strong>dys-</strong> (grec) veut dire…", r: "mal, difficile", f: ["deux fois", "séparation"], e: "<em>dyslexie, dysfonctionnement</em> ; <em>dis-</em> (latin) = séparation (<em>disparaître</em>)." },
    { q: "<strong>anté-</strong> veut dire… ; <strong>anti-</strong> veut dire…", r: "avant ; contre", f: ["contre ; avant", "autour ; dedans"], e: "<em>antérieur</em> ; <em>antivol</em> (exception : <em>antidater</em>)." },
    { q: "<strong>inter-</strong> veut dire… ; <strong>intra-</strong> veut dire…", r: "entre ; à l'intérieur", f: ["à l'intérieur ; entre", "contre ; avant"], e: "<em>international</em> ; <em>intraveineux</em>." },
    { q: "Dans une même famille, le nombre de consonnes peut changer. Exemple :", r: "honneur / honorer", f: ["terre / terrain", "bonne / bonnet"], e: "Aussi : <em>sonner / sonore, charrette / chariot, combattre / combatif, souffler / boursoufler</em>." },
    { q: "<strong>éruption</strong> / <strong>irruption</strong> : l'irruption, c'est…", r: "une entrée brusque", f: ["la sortie d'un volcan", "une maladie de peau"], e: "<em>in</em> (dans) + <em>rumpere</em> ; l'éruption : <em>e</em> (hors de)." },
    { q: "<strong>imminent</strong> veut dire…", r: "qui va arriver très bientôt", f: ["remarquable", "immense"], e: "<em>éminent</em> = remarquable." },
    { q: "<strong>effraction</strong> / <strong>infraction</strong> : l'effraction, c'est…", r: "le fait de briser une serrure, une porte", f: ["une faute contre la loi", "une peur soudaine"], e: "Une <em>infraction</em> = une faute contre une règle." },
    { q: "<strong>vingt</strong> et <strong>cent</strong> prennent un s quand…", r: "ils sont multipliés et terminent le nombre", f: ["ils sont au pluriel", "toujours"], e: "<em>quatre-vingts</em>, <em>trois-cents</em> ; mais <em>quatre-vingt-deux</em>, <em>trois-cent-cinq</em>." },
    { q: "<strong>mille</strong>…", r: "est toujours invariable", f: ["prend un s au pluriel", "prend un x"], e: "<em>deux-mille</em>." },
    { q: "<strong>million</strong> et <strong>milliard</strong>…", r: "sont des noms et prennent un s", f: ["sont invariables", "prennent un x"], e: "<em>trois millions</em>." },
    { q: "Depuis 1990, dans les nombres écrits en lettres, on met…", r: "des traits d'union partout", f: ["des traits d'union seulement sous cent", "aucun trait d'union"], e: "<em>vingt-et-un, trois-cent-deux, deux-mille-vingt</em> (l'ancienne orthographe reste acceptée)." },
    { q: "Le nom d'un habitant prend une majuscule ; la langue…", r: "prend une minuscule", f: ["prend aussi une majuscule", "n'existe qu'au pluriel"], e: "<em>les Français parlent le français</em>." },
    { q: "Un adjectif employé comme adverbe (sentir bon, coûter cher, parler fort)…", r: "est invariable", f: ["s'accorde avec le sujet", "prend toujours un s"], e: "<em>Ces fleurs sentent bon</em>." },
  ],
  '43-regles': [
    { q: "<strong>quel que</strong> (en deux mots) s'emploie…", r: "devant le verbe être au subjonctif, et quel s'accorde avec le sujet", f: ["devant un nom", "devant un nombre"], e: "<em>Quelles que soient tes raisons</em>." },
    { q: "<strong>quelque</strong> devant un nombre veut dire…", r: "environ (invariable)", f: ["plusieurs", "quel que soit"], e: "<em>quelque vingt ans</em>." },
    { q: "<strong>quoique</strong> (en un mot) veut dire…", r: "bien que", f: ["quelle que soit la chose que", "pourquoi"], e: "<em>quoi que</em> en deux mots : quelle que soit la chose que." },
    { q: "<strong>peut-être</strong> avec un trait d'union veut dire…", r: "probablement", f: ["pouvoir + être", "peu à peu"], e: "Sans trait d'union : <em>cela peut être vrai</em> (= pourrait être)." },
    { q: "Après <strong>plus d'un</strong>, le verbe est…", r: "au singulier", f: ["au pluriel", "au subjonctif"], e: "<em>Plus d'un élève a oublié…</em>" },
    { q: "Après <strong>moins de deux</strong>, le verbe est…", r: "au pluriel", f: ["au singulier", "à l'infinitif"], e: "<em>Moins de deux heures ont suffi</em>." },
    { q: "Règle 1 : après <em>j'ai entendu, j'ai vu, il a laissé</em>, le verbe suivant est…", r: "à l'infinitif", f: ["au participe passé", "à l'imparfait"], e: "<em>Je les ai entendus chanter</em>." },
    { q: "Règle 3 : devant le mot <strong>gens</strong>, l'adjectif se met…", r: "au féminin", f: ["au masculin", "au singulier"], e: "<em>les bonnes gens</em> ; mais après : <em>des gens heureux</em>." },
    { q: "Règle 3 : <strong>possible</strong> après <em>le plus de</em>…", r: "reste invariable", f: ["s'accorde", "prend toujours un s"], e: "<em>le plus de pages possible</em>." },
    { q: "Règle 6 : « des coups de poing » : poing est au singulier car…", r: "chaque coup est donné avec un seul poing", f: ["poing est invariable", "c'est une exception"], e: "On se demande ce que l'on compte dans chaque cas." },
    { q: "Règle 7 : après « j'ai promis que… », le futur dans le passé se met…", r: "au conditionnel (je serais)", f: ["au futur (je serai)", "au subjonctif"], e: "<em>Je promets que je serai</em> ; <em>j'ai promis que je serais</em>." },
    { q: "Règle 8 : <strong>dû</strong> (participe de devoir) prend un accent…", r: "pour ne pas le confondre avec du (article)", f: ["parce qu'il vient du grec", "toujours, même au féminin"], e: "Au féminin : <em>due</em>, sans accent." },
    { q: "Règle 9 : <strong>fait</strong> suivi d'un infinitif…", r: "est toujours invariable", f: ["s'accorde avec le COD", "s'accorde avec le sujet"], e: "<em>Elle s'est fait couper les cheveux</em>." },
    { q: "Règle 9 : avec <strong>en</strong> COD, le participe…", r: "reste invariable", f: ["s'accorde au pluriel", "s'accorde au féminin"], e: "<em>Des pommes, j'en ai mangé</em>." },
    { q: "Règle 9 : les participes de <em>falloir</em> et des verbes impersonnels…", r: "sont toujours invariables", f: ["s'accordent avec le sujet", "s'accordent avec le COD"], e: "<em>Les heures qu'il a fallu ; les chaleurs qu'il a fait</em>." },
    { q: "Règle 9 : « Elles se sont parlé » : pas d'accord, car…", r: "se est COI (parler à quelqu'un)", f: ["parler est un verbe du 1er groupe", "le sujet est féminin"], e: "Aussi : <em>se sourire, se succéder, se plaire, se nuire</em>." },
    { q: "Règle 10 : après <strong>il semble que</strong>, on met…", r: "le subjonctif", f: ["l'indicatif", "le conditionnel"], e: "Mais après <em>il me semble que</em> : l'indicatif." },
    { q: "Règle 10 : après un superlatif (le plus beau… que), on met souvent…", r: "le subjonctif", f: ["l'indicatif", "l'infinitif"], e: "<em>C'est le plus beau livre que j'aie lu</em>." },
    { q: "Règle 10 : après <strong>après que</strong>, on met…", r: "l'indicatif", f: ["le subjonctif", "le conditionnel"], e: "<em>Après qu'il fut parti</em>." },
    { q: "Règle 10 : après <strong>quoique, sans que, de crainte que, pourvu que</strong>, on met…", r: "le subjonctif", f: ["l'indicatif", "le futur"], e: "<em>Quoiqu'il soit malade</em>." },
  ],
});
Object.assign(NOTION_QUIZ, { '43-lexique': 'Cours 4e – 3e : l\'orthographe des mots', '43-regles': 'Cours 4e – 3e : les règles' });

function questionsQuiz(cle, n) {
  return shuffle(QUIZ[cle]).slice(0, n).map((x) => {
    const base = { enonce: `<span class="mm-cours">Question de cours</span>${x.q.replace(/…/, '<span class="mm-trou">…</span>')}`, voix: x.v || x.q.replace(/…/g, ''), explication: x.e, notion: NOTION_QUIZ[cle], court: x.q.replace(/<[^>]+>/g, '') };
    return { ...base, choix: shuffle([x.r, ...x.f]).map((v) => ({ v, html: v })), bonne: x.r, rep: x.r };
  });
}
/* ============================================================
   v8 : LES QUIZ DE COURS D'ORTHOGRAPHE LEXICALE, RÉÉCRITS EN PHRASES
   Chaque question et chaque explication reprend le vocabulaire à acquérir :
   radical, préfixe, suffixe, dérivation, famille de mots, étymologie, mot populaire, mot savant.
   (Ces quiz remplacent ceux de o-quiz.js.)
   ============================================================ */
Object.assign(QUIZ, {
  'ce-lexique': [
    { q: '<strong>Poisson</strong> et <strong>poison</strong> se ressemblent beaucoup, mais ne se prononcent pas tout à fait pareil et n\'ont pas le même sens. Deux mots presque identiques de ce genre s\'appellent…', r: 'des paronymes', f: ['des homophones', 'des mots de la même famille'], e: '« <strong>poisson</strong> » et « <strong>poison</strong> » sont des <strong>paronymes</strong> : ils ne diffèrent que par un son. Entre deux voyelles, un seul s se prononce comme un z (« poison ») ; deux s font le son s (« poisson »). Ce qu\'on entend aide donc à trouver l\'orthographe. Des <strong>homophones</strong>, eux, se prononcent exactement pareil : « vert », « verre », « ver ».' },
    { q: 'Dans le mot <strong>grand</strong>, on écrit un d qu\'on n\'entend pas. Une lettre qu\'on écrit mais qu\'on n\'entend pas s\'appelle…', r: 'une lettre muette', f: ['une lettre double', 'une lettre accentuée'], e: 'Le d de <em>grand</em>, le t de <em>lait</em>, le s de <em>gris</em> sont des <strong>lettres muettes</strong> : on les écrit, mais on ne les prononce pas.' },
    { q: 'Pour savoir s\'il y a une lettre muette à la fin de <strong>grand</strong>, on cherche…', r: 'un mot de la même famille', f: ['un mot qui rime avec lui', 'un mot plus court'], e: 'Dans <em>grande</em> et <em>grandir</em>, qui sont de la même famille, on entend le d : c\'est lui qui est muet dans <em>grand</em>.' },
    { q: 'Les mots d\'une même <strong>famille</strong> ont…', r: 'le même radical', f: ['la même première lettre', 'le même nombre de lettres'], e: '« <strong>chant</strong> », « <strong>chant</strong>er », « <strong>chant</strong>eur », « <strong>chant</strong>onner » sont de la même famille, car ils ont le même radical : <strong>chant</strong>.' },
    { q: 'Dans <strong>dentiste</strong>, <strong>dentier</strong>, <strong>édenté</strong>, la partie commune <strong>dent</strong> s\'appelle…', r: 'le radical', f: ['le préfixe', 'le suffixe'], e: 'Le <strong>radical</strong> est la partie commune à tous les mots d\'une famille. Ici : <em>dent</em>.' },
    { q: 'Dans <strong>refaire</strong>, la partie <strong>re</strong>, placée devant le radical <em>faire</em>, s\'appelle…', r: 'un préfixe', f: ['un suffixe', 'un radical'], e: 'Le <strong>préfixe</strong> se place devant le radical : <strong>re</strong>faire, <strong>dé</strong>coller, <strong>im</strong>possible.' },
    { q: 'Dans <strong>chanteur</strong>, la partie <strong>eur</strong>, placée derrière le radical <em>chant</em>, s\'appelle…', r: 'un suffixe', f: ['un préfixe', 'un radical'], e: 'Le <strong>suffixe</strong> se place derrière le radical : chant<strong>eur</strong>, pomm<strong>ier</strong>, lav<strong>age</strong>.' },
    { q: 'Le préfixe <strong>re</strong>, dans <em>refaire</em> et <em>relire</em>, veut dire…', r: 'de nouveau', f: ['le contraire', 'petit'], e: 'Le préfixe <strong>re</strong> + le radical <em>faire</em> = faire de nouveau.' },
    { q: 'Le préfixe <strong>dé</strong>, dans <em>défaire</em> et <em>décoller</em>, veut dire…', r: 'le contraire', f: ['de nouveau', 'très'], e: 'Le préfixe <strong>dé</strong> + le radical <em>coller</em> = le contraire de coller.' },
    { q: 'Le suffixe <strong>ette</strong>, dans <em>fillette</em> et <em>maisonnette</em>, veut dire…', r: 'petit', f: ['grand', 'qui fait l\'action'], e: 'Le radical <em>fille</em> + le suffixe <strong>ette</strong> = une petite fille.' },
    { q: 'Fabriquer un mot nouveau en ajoutant un préfixe ou un suffixe à un radical, cela s\'appelle…', r: 'la dérivation', f: ['la conjugaison', 'l\'accord'], e: '<em>chant</em> → <em>chanteur</em> (suffixe), <em>faire</em> → <em>refaire</em> (préfixe) : ce sont des mots <strong>dérivés</strong>.' },
    { q: 'Des mots qui se prononcent pareil mais s\'écrivent différemment, comme <strong>ver</strong>, <strong>verre</strong>, <strong>vert</strong>, sont…', r: 'des homophones', f: ['des mots de la même famille', 'des synonymes'], e: 'Les <strong>homophones</strong> se prononcent de la même façon ; c\'est le sens de la phrase qui dit comment les écrire.' },
    { q: 'Pour écrire le bon homophone (un <em>verre</em> d\'eau, la couleur <em>verte</em>), on regarde…', r: 'le sens de la phrase', f: ['la longueur du mot', 'la première lettre'], e: 'Le sens décide, et la famille aide : <em>vert</em> → <em>verte, verdure</em>.' },
    { q: 'Dans <strong>fête</strong>, <strong>forêt</strong>, <strong>château</strong>, l\'accent circonflexe remplace souvent…', r: 'un s qui a disparu', f: ['un e muet', 'un deuxième accent'], e: 'On retrouve le s dans un mot de la même famille : <em>fête → festival, forêt → forestier, château → castel</em>.' },
    { q: 'Les mots écrits avec <strong>ph</strong>, comme <em>photo</em> ou <em>éléphant</em>, ont une origine…', r: 'grecque', f: ['anglaise', 'chinoise'], e: 'Le <strong>ph</strong> est la façon d\'écrire la lettre grecque φ (phi). L\'origine d\'un mot s\'appelle son <strong>étymologie</strong>.' },
    { q: 'Le h de <strong>heure</strong>, <strong>homme</strong>, <strong>hiver</strong> vient…', r: 'des mots latins dont ils sont tirés', f: ['du grec', 'de nulle part'], e: '<em>heure</em> vient du latin <em>hora</em>, <em>homme</em> de <em>homo</em>, <em>hiver</em> de <em>hibernum</em> : le h latin est resté dans l\'orthographe lexicale.' },
    { q: 'Le mot <strong>orthographe</strong> est formé de deux mots grecs : <em>orthos</em> (correct) et <em>graphein</em> (écrire). Il veut donc dire…', r: 'écrire correctement', f: ['écrire vite', 'écrire en grec'], e: 'L\'<strong>étymologie</strong> de <em>orthographe</em> : <em>orthos</em> + <em>graphein</em>, « bien écrire ».' },
    { q: 'Entre deux voyelles, pour entendre le son [s], comme dans <strong>poisson</strong>, on écrit…', r: 'ss', f: ['s', 'z'], e: 'Avec un seul s entre deux voyelles, on entend [z] : <em>poison, rose</em>. Avec deux s, on entend [s] : <em>poisson, tasse</em>.' },
    { q: 'Pour que le c se prononce [s] devant a, o, u, comme dans <strong>garçon</strong>, on ajoute…', r: 'une cédille', f: ['un accent', 'un tréma'], e: 'La <strong>cédille</strong> : <em>garçon, leçon, reçu</em>.' },
    { q: 'À la fin d\'un nom, le son [o] s\'écrit souvent <strong>eau</strong>, comme dans…', r: 'bateau, gâteau, chapeau', f: ['moto, vélo, piano', 'mot, pot, trop'], e: '<em>bateau, gâteau, chapeau, oiseau</em> : beaucoup de noms se terminent par <strong>eau</strong>.' },
    { q: 'Un mot qui ne change jamais d\'orthographe, comme <strong>toujours</strong> ou <strong>beaucoup</strong>, est…', r: 'un mot invariable', f: ['un mot variable', 'un homophone'], e: 'Les mots <strong>invariables</strong> (<em>toujours, beaucoup, avec, très, jamais</em>) ne prennent jamais de marque de pluriel ou de féminin : il faut les apprendre par cœur.' },
  ],
  'cm-lexique': [
    { q: 'Le <strong>préfixe</strong> <em>in</em> veut dire « pas » (<em>inutile</em>). Devant un radical qui commence par <strong>l</strong>, comme <em>lisible</em>, il devient…', r: 'il, ce qui donne illisible', f: ['im, ce qui donne imlisible', 'in, ce qui donne inlisible'], e: 'Le préfixe <em>in</em> prend la première lettre du radical : <em>il</em> + <em>lisible</em> = <strong>illisible</strong>, avec deux l.' },
    { q: 'Devant un radical qui commence par <strong>r</strong>, comme <em>réel</em>, le préfixe <em>in</em> devient…', r: 'ir, ce qui donne irréel', f: ['il, ce qui donne ilréel', 'in, ce qui donne inréel'], e: 'Le préfixe <em>ir</em> + le radical <em>réel</em> = <strong>irréel</strong>, avec deux r.' },
    { q: 'Devant un radical qui commence par <strong>m</strong>, <strong>b</strong> ou <strong>p</strong>, le préfixe <em>in</em> devient…', r: 'im', f: ['il', 'ir'], e: 'Le préfixe <em>im</em> : <em>immobile, imbuvable, impossible</em>.' },
    { q: 'Dans <strong>apporter</strong>, <strong>attendre</strong>, <strong>accourir</strong>, la consonne double s\'explique par…', r: 'le préfixe latin ad, qui a pris la première lettre du radical', f: ['une erreur ancienne', 'l\'influence de l\'anglais'], e: 'Le préfixe <em>ad</em> (vers) + le radical <em>porter</em> = <em>apporter</em> : le d est devenu p. C\'est l\'étymologie qui explique les deux p.' },
    { q: 'Les verbes formés sur le radical <strong>mettre</strong> (admettre, permettre) donnent des noms avec le suffixe…', r: 'mission, avec deux s', f: ['mition', 'mision'], e: 'Dérivation : <em>permettre</em> → <em>permission</em>, <em>admettre</em> → <em>admission</em>.' },
    { q: 'Les noms féminins formés avec le suffixe <strong>té</strong>, comme <em>beauté</em> ou <em>liberté</em>…', r: 'ne prennent pas de e final', f: ['prennent toujours un e final', 'prennent un s'], e: 'Le radical <em>beau</em> + le suffixe <strong>té</strong> = <em>la beauté</em>, sans e (sauf quelques noms de contenu : <em>une pelletée</em>).' },
    { q: 'Pour former l\'adverbe de <strong>doux</strong> avec le suffixe <em>ment</em>, on part…', r: 'du féminin douce : douce + ment', f: ['du masculin doux : doux + ment', 'du pluriel'], e: 'Le suffixe <em>ment</em> s\'ajoute au féminin de l\'adjectif : <em>douce</em> → <strong>doucement</strong>, <em>lente</em> → <em>lentement</em>.' },
    { q: 'Un mot <strong>populaire</strong>, comme <em>chef</em> (du latin <em>caput</em>), est un mot…', r: 'venu du latin, et qui a beaucoup changé en passant de bouche en bouche', f: ['que tout le monde aime', 'inventé récemment'], e: 'L\'étymologie de <em>chef</em> est <em>caput</em> : pendant des siècles, la prononciation a transformé le mot.' },
    { q: 'Un mot <strong>savant</strong>, comme <em>capital</em> (du latin <em>caput</em>), est un mot…', r: 'fabriqué plus tard par des savants, resté proche du latin', f: ['très long', 'que seuls les savants connaissent'], e: 'Mot populaire <em>chef</em>, mot savant <em>capital</em> : même étymologie, <em>caput</em> (la tête).' },
    { q: 'Le p muet de <strong>temps</strong> s\'explique par son étymologie, le mot latin…', r: 'tempus, qu\'on retrouve dans temporaire', f: ['tempête', 'tampon'], e: 'Le mot savant <em>temporaire</em>, de la même famille, fait entendre le p.' },
    { q: 'Le g muet de <strong>doigt</strong> s\'explique par son étymologie, le mot latin…', r: 'digitus, qu\'on retrouve dans digital', f: ['dignitas', 'dogma'], e: 'Le mot savant <em>digital</em> (qui concerne les doigts) a gardé le g.' },
    { q: 'Dans <strong>géographie</strong>, <strong>orthographe</strong>, <strong>photographie</strong>, le radical grec <em>graph</em> veut dire…', r: 'écrire', f: ['grandir', 'parler'], e: '<em>géo</em> (la terre) + <em>graph</em> (écrire) : la géographie décrit la Terre.' },
    { q: 'Dans <strong>téléphone</strong>, <strong>microphone</strong>, le radical grec <em>phon</em> veut dire…', r: 'la voix, le son', f: ['la lumière', 'le téléphone'], e: '<em>télé</em> (loin) + <em>phon</em> (la voix) : le téléphone porte la voix au loin.' },
    { q: 'Dans les mots d\'origine grecque comme <em>orchestre</em>, <em>chorale</em>, <em>écho</em>, les lettres <strong>ch</strong> se prononcent…', r: '[k]', f: ['[ch]', '[s]'], e: 'Le <strong>ch</strong> reproduit la lettre grecque χ (khi), qui se prononçait [k].' },
    { q: 'Le <strong>y</strong> des mots savants comme <em>cycle</em> ou <em>rythme</em> vient…', r: 'de la lettre grecque upsilon', f: ['de deux i collés', 'de la lettre j'], e: 'Le y est l\'« i grec » : il signale une étymologie grecque.' },
    { q: 'Devant une consonne double, comme dans <strong>terre</strong> ou <strong>effort</strong>, la lettre e…', r: 'ne prend jamais d\'accent', f: ['prend un accent aigu', 'prend un accent grave'], e: 'La consonne double suffit à faire entendre [è] : <em>terre, belle, dessin, effort</em>.' },
    { q: 'Les noms masculins formés avec le suffixe <strong>oir</strong>, comme <em>arrosoir</em> ou <em>tiroir</em>…', r: 'n\'ont en général pas de e final', f: ['ont toujours un e final', 'prennent un t'], e: 'Le radical <em>arros</em> + le suffixe <strong>oir</strong> = <em>arrosoir</em>. Exceptions : <em>un laboratoire, un répertoire</em>.' },
    { q: '<strong>conte</strong>, <strong>compte</strong>, <strong>comte</strong> se prononcent pareil : ce sont des homophones. Pour les écrire, on s\'aide…', r: 'de leur famille de mots', f: ['de leur longueur', 'de leur première lettre'], e: '<em>conter</em> une histoire, <em>compter</em> des billes (le p, du latin <em>computare</em>), la <em>comtesse</em> : la famille donne l\'orthographe lexicale.' },
  ],
  '65-lexique': [
    { q: 'Un mot <strong>savant</strong>, comme <em>aquatique</em>, est un mot…', r: 'fabriqué sur un radical latin ou grec et resté proche de lui', f: ['très ancien et populaire', 'venu de l\'anglais'], e: 'Le radical latin <em>aqua</em> (l\'eau) a donné le mot populaire <em>eau</em> et le mot savant <em>aquatique</em>.' },
    { q: 'Dans <strong>herbivore</strong> et <strong>carnivore</strong>, le suffixe <strong>vore</strong> veut dire…', r: 'qui mange', f: ['qui vole', 'qui vit'], e: 'Le radical <em>herbi</em> (l\'herbe) + le suffixe <strong>vore</strong> (qui mange, du latin <em>vorare</em>) : l\'herbivore mange de l\'herbe.' },
    { q: 'Dans <strong>insecticide</strong>, le suffixe <strong>cide</strong> veut dire…', r: 'qui tue', f: ['qui coupe', 'qui cède'], e: 'Le radical <em>insecti</em> + le suffixe <strong>cide</strong> (du latin <em>caedere</em>, tuer) : l\'insecticide tue les insectes.' },
    { q: 'Le radical grec <strong>hydr</strong> (hydravion) et le radical latin <strong>aqua</strong> (aquarium) veulent dire…', r: 'l\'eau', f: ['l\'air', 'le feu'], e: 'Deux radicaux pour une même idée : <em>hydr</em> vient du grec <em>hudôr</em>, <em>aqua</em> du latin.' },
    { q: 'Le préfixe <strong>philo</strong> (philosophe) et le suffixe <strong>phile</strong> (cinéphile) viennent du même mot grec. Ils veulent dire…', r: 'qui aime', f: ['qui écrit', 'qui fuit'], e: 'Un philosophe aime la sagesse (radical <em>sophia</em>) ; un cinéphile aime le cinéma (radical <em>ciné</em>).' },
    { q: 'Un adjectif formé avec le suffixe <strong>ent</strong>, comme <em>prudent</em>, donne un adverbe terminé par…', r: 'emment : prudemment', f: ['amment : prudamment', 'ément : prudément'], e: 'Dérivation : <em>prudent</em> → <em>prudemment</em>, <em>évident</em> → <em>évidemment</em>. On entend [a], mais on écrit e.' },
    { q: 'Un adjectif formé avec le suffixe <strong>ant</strong>, comme <em>courant</em>, donne un adverbe terminé par…', r: 'amment : couramment', f: ['emment : couremment', 'antment : courantment'], e: 'Dérivation : <em>courant</em> → <em>couramment</em>, <em>bruyant</em> → <em>bruyamment</em>.' },
    { q: 'Les noms formés avec le suffixe <strong>eur</strong>, comme <em>la peur</em> ou <em>la couleur</em>, n\'ont pas de e final, sauf…', r: 'l\'heure, la demeure, le beurre', f: ['la fleur, la peur, le cœur', 'la couleur, la chaleur, l\'odeur'], e: 'Trois exceptions à retenir : <em>heure, demeure, beurre</em>.' },
    { q: 'Les noms féminins formés avec le suffixe <strong>té</strong>, comme <em>la bonté</em>…', r: 'n\'ont pas de e final, sauf quelques noms de contenu (la dictée, la montée)', f: ['ont toujours un e', 'prennent un s'], e: 'Le radical <em>bon</em> + le suffixe <strong>té</strong> = <em>la bonté</em>, sans e.' },
    { q: 'Un nom masculin terminé par le son [aj] s\'écrit avec le suffixe <strong>ail</strong> (un travail) ; un nom féminin s\'écrit…', r: 'avec aille (une trouvaille)', f: ['avec ail aussi', 'avec ale'], e: 'Même règle pour <em>un réveil / une abeille</em> et <em>un fauteuil / une feuille</em>.' },
    { q: 'Dans <strong>maïs</strong> ou <strong>Noël</strong>, le tréma (les deux points sur la voyelle) sert à…', r: 'faire prononcer la voyelle à part', f: ['allonger le son', 'remplacer un s disparu'], e: 'Sans tréma, on lirait « mais » ; avec, on lit <em>ma-ïs</em>.' },
    { q: 'Dans <strong>garçon</strong> ou <strong>reçu</strong>, la cédille sert à…', r: 'faire dire [s] au c devant a, o, u', f: ['faire dire [k] au c', 'remplacer un e'], e: 'Sans cédille, on lirait « garcon » avec le son [k].' },
    { q: 'Devant une consonne double ou un x, comme dans <strong>effort</strong> ou <strong>excellent</strong>, la lettre e…', r: 'ne prend pas d\'accent', f: ['prend un accent aigu', 'prend un accent grave'], e: 'La consonne double ou le x suffisent à faire entendre [è] ou [é].' },
    { q: 'Dans <strong>forêt</strong>, l\'accent circonflexe remplace un s disparu. On le retrouve dans un mot de la même famille :', r: 'forestier', f: ['forer', 'foret'], e: 'L\'étymologie et la famille de mots expliquent l\'accent : <em>forêt / forestier</em>, <em>fête / festival</em>.' },
    { q: 'Au pluriel, les noms terminés par <strong>ou</strong> prennent un s, sauf sept qui prennent un x :', r: 'bijou, caillou, chou, genou, hibou, joujou, pou', f: ['clou, trou, fou, sou, cou, bisou, kangourou', 'tous les noms en ou'], e: 'Les autres prennent un s : <em>des clous, des trous</em>.' },
    { q: 'Au pluriel, les noms terminés par <strong>al</strong> font <strong>aux</strong> (un cheval, des chevaux), sauf…', r: 'bal, carnaval, chacal, festival, récital, régal', f: ['cheval, journal, animal', 'tous les noms en al'], e: 'Exceptions : <em>des bals, des festivals, des récitals</em>.' },
    { q: 'Le mot composé <strong>chef-d\'œuvre</strong> s\'écrit au pluriel…', r: 'des chefs-d\'œuvre', f: ['des chef-d\'œuvres', 'des chefs-d\'œuvres'], e: 'Ce sont des chefs (des réussites) d\'œuvre : seul <em>chef</em> s\'accorde.' },
    { q: '<strong>censé</strong> (il est censé venir) et <strong>sensé</strong> (une idée sensée) se prononcent pareil. <strong>censé</strong> veut dire…', r: 'supposé', f: ['qui a du bon sens', 'coupé'], e: '<em>sensé</em>, avec s, est de la famille de <em>sens</em> : qui a du bon sens.' },
    { q: 'Le <strong>chœur</strong>, avec ch, c\'est…', r: 'un groupe de chanteurs', f: ['l\'organe qui bat', 'le centre d\'une ville'], e: 'Étymologie grecque : <em>khoros</em>, d\'où le ch et la famille <em>chorale, choriste</em>.' },
    { q: 'La <strong>tâche</strong>, avec un accent circonflexe, c\'est…', r: 'le travail à faire', f: ['une salissure', 'un animal'], e: 'La <em>tache</em>, sans accent, est une salissure. La famille aide : <em>tâcher</em> (essayer), <em>tacher</em> (salir).' },
  ],
  '43-lexique': [
    { q: '<strong>hôtel</strong> et <strong>hôpital</strong> viennent du même mot latin, <em>hospitale</em>. Deux mots de même étymologie, l\'un populaire et l\'autre savant, s\'appellent…', r: 'des doublets', f: ['des synonymes', 'des homophones'], e: 'Le mot populaire <em>hôtel</em> a perdu le s (remplacé par l\'accent) ; le mot savant <em>hôpital</em> l\'a gardé dans <em>hospitalier</em>.' },
    { q: 'Le mot populaire a souvent perdu une lettre que le mot savant de la même famille a gardée. Exemple :', r: 'forêt / forestier', f: ['chat / chaton', 'table / tableau'], e: 'Le circonflexe de <em>forêt</em> remplace le s qu\'on retrouve dans <em>forestier</em>.' },
    { q: 'Le d de <strong>poids</strong> vient d\'une fausse étymologie : on croyait que le mot venait de <em>pondus</em>. Sa vraie étymologie est…', r: 'pensum, ce qui est pesé', f: ['pes, pedis, le pied', 'podium'], e: 'Les savants de la Renaissance ont ajouté un d par erreur ; il est resté dans l\'orthographe lexicale.' },
    { q: 'Le h de <strong>huit</strong>, <strong>huile</strong>, <strong>huître</strong> ne vient pas de l\'étymologie latine (<em>octo, oleum, ostrea</em>). Il a été ajouté pour…', r: 'qu\'on ne lise pas v, car u et v s\'écrivaient pareil', f: ['marquer une origine grecque', 'allonger le son'], e: 'Sans h, on aurait pu lire « vit », « vile » : le h servait à signaler la voyelle u.' },
    { q: 'Le préfixe latin <strong>con</strong> (avec) devient <strong>com</strong> devant un radical qui commence par m, b ou p, comme dans…', r: 'combattre, comporter', f: ['collaborer, colline', 'correspondre, corriger'], e: 'Il devient <em>col</em> devant l (<em>collaborer</em>), <em>cor</em> devant r (<em>correspondre</em>), <em>co</em> devant une voyelle (<em>coexister</em>).' },
    { q: 'Les consonnes doubles de <strong>accommoder</strong>, <strong>apporter</strong>, <strong>attendre</strong> s\'expliquent par…', r: 'le préfixe latin ad, qui prend la première lettre du radical', f: ['une règle de prononciation', 'l\'influence de l\'anglais'], e: 'Exceptions à retenir : <em>agrandir</em> et <em>apercevoir</em>, avec une seule consonne.' },
    { q: 'Le préfixe grec <strong>a</strong> ou <strong>an</strong> (amoral, anormal, analphabète, anonyme) veut dire…', r: 'sans, pas', f: ['vers', 'avec'], e: 'Le préfixe <em>an</em> + le radical <em>onoma</em> (le nom) : <em>anonyme</em>, sans nom.' },
    { q: 'Le préfixe grec <strong>dys</strong> (dyslexie, dysfonctionnement) veut dire…', r: 'mal, difficile', f: ['deux fois', 'la séparation'], e: 'À ne pas confondre avec le préfixe latin <em>dis</em> (la séparation : <em>disparaître</em>).' },
    { q: 'Le préfixe <strong>anté</strong> (antérieur) veut dire « avant » ; le préfixe <strong>anti</strong> (antivol) veut dire…', r: 'contre', f: ['avant aussi', 'autour'], e: 'Une exception trompeuse : <em>antidater</em> (mettre une date avant).' },
    { q: 'Le préfixe <strong>inter</strong> (international) veut dire « entre » ; le préfixe <strong>intra</strong> (intraveineux) veut dire…', r: 'à l\'intérieur', f: ['entre aussi', 'contre'], e: 'Une piqûre <em>intraveineuse</em> se fait à l\'intérieur de la veine.' },
    { q: 'Dans une même famille de mots, le nombre de consonnes peut changer. Exemple :', r: 'honneur / honorer', f: ['terre / terrain', 'bonne / bonnet'], e: 'Familles irrégulières : <em>sonner / sonore, charrette / chariot, combattre / combatif, souffler / boursoufler</em>.' },
    { q: '<strong>éruption</strong> et <strong>irruption</strong> sont des paronymes (des mots presque pareils). L\'irruption, avec le préfixe <em>in</em> (dans), c\'est…', r: 'une entrée brusque', f: ['la sortie d\'un volcan', 'une maladie de peau'], e: 'L\'éruption, avec le préfixe <em>e</em> (hors de), est une sortie brusque. Même radical : <em>rumpere</em>, rompre.' },
    { q: '<strong>imminent</strong> et <strong>éminent</strong> sont des paronymes. <strong>imminent</strong> veut dire…', r: 'qui va arriver très bientôt', f: ['remarquable', 'immense'], e: '<em>éminent</em> = remarquable (un éminent savant).' },
    { q: '<strong>effraction</strong> et <strong>infraction</strong> sont des paronymes, de la même famille que <em>fracture</em>. L\'effraction, c\'est…', r: 'le fait de briser une serrure ou une porte', f: ['une faute contre la loi', 'une peur soudaine'], e: 'L\'<em>infraction</em> est une faute contre une règle.' },
    { q: 'Pour écrire les nombres, <strong>vingt</strong> et <strong>cent</strong> prennent un s quand…', r: 'ils sont multipliés et terminent le nombre', f: ['ils sont au pluriel', 'toujours'], e: '<em>quatre-vingts, trois-cents</em> ; mais <em>quatre-vingt-deux, trois-cent-cinq</em>.' },
    { q: 'Pour écrire les nombres, <strong>mille</strong>…', r: 'est toujours invariable', f: ['prend un s au pluriel', 'prend un x'], e: '<em>deux-mille</em>, <em>dix-mille</em>.' },
    { q: '<strong>million</strong> et <strong>milliard</strong>…', r: 'sont des noms et prennent un s au pluriel', f: ['sont invariables', 'prennent un x'], e: '<em>trois millions, deux milliards</em>.' },
    { q: 'Depuis la réforme de l\'orthographe de 1990, dans les nombres écrits en lettres, on met…', r: 'des traits d\'union partout', f: ['des traits d\'union seulement sous cent', 'aucun trait d\'union'], e: '<em>vingt-et-un, trois-cent-deux, deux-mille-vingt</em> (l\'ancienne orthographe reste acceptée).' },
    { q: 'Le nom d\'un habitant prend une majuscule (<em>les Français</em>) ; le nom de la langue…', r: 'prend une minuscule (le français)', f: ['prend aussi une majuscule', 'n\'existe qu\'au pluriel'], e: '<em>Les Français parlent le français.</em>' },
    { q: 'Un adjectif employé comme adverbe, après un verbe (<em>sentir bon, coûter cher, parler fort</em>)…', r: 'est invariable', f: ['s\'accorde avec le sujet', 'prend toujours un s'], e: '<em>Ces fleurs sentent bon</em> : <em>bon</em> dit comment elles sentent, il ne s\'accorde pas.' },
  ],
});
/* ============================================================
   v9 : LES EXPLICATIONS DES EXERCICES D'ORTHOGRAPHE LEXICALE DU CE, RÉÉCRITES EN PHRASES
   Avec le vocabulaire à retenir : radical, préfixe, suffixe, dérivation, famille de mots,
   étymologie, lettre muette, homophone. (Chaque liste suit l'ordre de la banque ; null = inchangé.)
   ============================================================ */
function reecrit(B, L) { if (L.length !== B.length && typeof REECRIT_ECARTS !== 'undefined') REECRIT_ECARTS.push(`${B.length} questions, ${L.length} explications : ${String(L[0]).slice(0, 50)}`); L.forEach((e, k) => { if (e && B[k]) B[k].e = e; }); }
var REECRIT_ECARTS = [];

reecrit(B_FAMILLES, [
  "« <strong>dent</strong> », « <strong>dent</strong>iste », « <strong>dent</strong>ier », « <strong>dent</strong>ifrice » sont de la même famille, car ils ont le même radical : <strong>dent</strong>. C'est grâce à eux qu'on sait que <em>dent</em> se termine par un t.",
  "« <strong>terr</strong>e », « <strong>terr</strong>ier », « <strong>terr</strong>ain », « en<strong>terr</strong>er » sont de la même famille, car ils ont le même radical : <strong>terr</strong>, avec ses deux r.",
  "« <strong>lait</strong> », « <strong>lait</strong>ier », « <strong>lait</strong>age », « al<strong>lait</strong>er » sont de la même famille, car ils ont le même radical : <strong>lait</strong>, qui garde son t.",
  "« <strong>chant</strong> », « <strong>chant</strong>er », « <strong>chant</strong>eur » sont de la même famille, car ils ont le même radical : <strong>chant</strong>. Le <em>champ</em> du fermier a un autre radical, <em>champ</em>, comme <em>champêtre</em>.",
  "« <strong>jardin</strong> », « <strong>jardin</strong>ier », « <strong>jardin</strong>er », « <strong>jardin</strong>age » sont de la même famille, car ils ont le même radical : <strong>jardin</strong>.",
  "« <strong>fleur</strong> », « <strong>fleur</strong>iste », « <strong>fleur</strong>ir » sont de la même famille, car ils ont le même radical : <strong>fleur</strong>. Le <em>fleuve</em> ressemble, mais son radical est différent.",
  "« <strong>poisson</strong> », « <strong>poisson</strong>nier », « <strong>poisson</strong>nerie » sont de la même famille, car ils ont le même radical : « <strong>poisson</strong> ». Ce qu'on entend aide aussi à bien écrire : entre deux voyelles, un seul s se prononce comme un z, dans « <em>poison</em> » ; pour entendre le son s, il faut deux s, dans « <strong>poisson</strong> ». « Poisson » et « poison » sont des paronymes : deux mots presque pareils, qui se distinguent par un seul son, et qui n'ont pas du tout le même sens.",
  "« <strong>cheval</strong> », « <strong>cheval</strong>ier », « <strong>chev</strong>aucher » sont de la même famille : le chevalier est celui qui monte à cheval.",
  "« <strong>long</strong> », « <strong>long</strong>ueur », « al<strong>long</strong>er » sont de la même famille, car ils ont le même radical : <strong>long</strong>. On y entend le g qui est muet dans <em>long</em>.",
  "« <strong>froid</strong> », « re<strong>froid</strong>ir », « <strong>froid</strong>eur » sont de la même famille, car ils ont le même radical : <strong>froid</strong>. Dans <em>refroidir</em>, il y a aussi le préfixe <em>re</em>.",
  "« <strong>dor</strong>mir », « <strong>dor</strong>toir », « en<strong>dor</strong>mi » sont de la même famille : le dortoir est la salle où l'on dort.",
  "« <strong>boulang</strong>er », « <strong>boulang</strong>ère », « <strong>boulang</strong>erie » sont de la même famille, car ils ont le même radical : <strong>boulang</strong>.",
  "Le radical est la partie commune à tous les mots d'une famille : « <strong>chant</strong>eur », « <strong>chant</strong>er », « <strong>chan</strong>son ». Ici, le radical est <strong>chant</strong>.",
  "Le radical est la partie commune à tous les mots d'une famille : « <strong>dent</strong>iste », « <strong>dent</strong>ier », « é<strong>dent</strong>é ». Ici, le radical est <strong>dent</strong>, avec son t.",
  "Le préfixe <strong>dé</strong>, placé devant le radical, veut dire « le contraire » : <em>faire</em> → <em>défaire</em>. On fabrique ainsi un nouveau mot : c'est la dérivation.",
  "Le préfixe <strong>re</strong>, placé devant le radical, veut dire « encore une fois » : <em>refaire</em>, <em>relire</em>, <em>revoir</em>.",
  "Le préfixe <strong>dé</strong> + le radical <em>coller</em> = <em>décoller</em>, le contraire de coller. De même : <em>boutonner</em> → <em>déboutonner</em>.",
  "Le préfixe <strong>in</strong> veut dire « pas, le contraire ». Devant un radical qui commence par p, il s'écrit <strong>im</strong> : <em>impoli</em>.",
  "Le préfixe <strong>im</strong> + le radical <em>possible</em> = <em>impossible</em>. Devant p, b, m, le préfixe <em>in</em> s'écrit avec un m.",
  "Le préfixe <strong>mé</strong> veut aussi dire « le contraire » : <em>content</em> → <em>mécontent</em>, <em>connu</em> → <em>méconnu</em>.",
  "Le préfixe <strong>im</strong> + le radical <em>patient</em> = <em>impatient</em> : devant p, on écrit m.",
  "Le radical <em>chant</em> + le suffixe <strong>eur</strong> = <em>chanteur</em>. Le suffixe <em>eur</em>, placé derrière le radical, désigne celui qui fait l'action : <em>danseur, nageur</em>.",
  "Le radical <em>nag</em> + le suffixe <strong>eur</strong> = <em>nageur</em>, celui qui nage.",
  "Le radical <em>pomm</em> + le suffixe <strong>ier</strong> = <em>pommier</em>. Le suffixe <em>ier</em> donne souvent le nom de l'arbre : <em>poirier, cerisier</em>.",
  "Le radical <em>ceris</em> + le suffixe <strong>ier</strong> = <em>cerisier</em>, l'arbre qui donne des cerises.",
  "Le radical <em>maison</em> + le suffixe <strong>ette</strong> (petit) = <em>maisonnette</em>, une petite maison. Attention : le n se double.",
  "Le radical <em>fille</em> + le suffixe <strong>ette</strong> (petit) = <em>fillette</em>, une petite fille.",
  "Le radical <em>lav</em> + le suffixe <strong>age</strong> = <em>lavage</em>. Le suffixe <em>age</em> donne le nom de l'action : <em>nettoyage, bricolage</em>.",
  "Le radical <em>lav</em> + le suffixe <strong>able</strong> = <em>lavable</em>. Le suffixe <em>able</em> veut dire « qu'on peut » : <em>jouable, mangeable</em>.",
  "Le radical <em>mange</em> + le suffixe <strong>able</strong> = <em>mangeable</em> : on garde le e après le g pour qu'il se prononce [j], comme dans <em>nous mangeons</em>.",
  "Le radical <em>chat</em> + le suffixe <strong>on</strong> = <em>chaton</em>. Le suffixe <em>on</em> désigne souvent le petit d'un animal : <em>ourson, aiglon</em>.",
  "Le préfixe <strong>dé</strong> + le radical <em>plier</em> = <em>déplier</em> : c'est un mot dérivé.",
]);

reecrit(B_HISTOIRE, [
  "L'étymologie de <strong>heure</strong> est le mot latin <em>hora</em>. Le <em>h</em> du latin est resté dans l'orthographe lexicale française, pour bien montrer qu'on passe du latin au français, comme dans les mots de la même famille : <em>horaire, horloge, horoscope</em>…",
  "L'étymologie de <strong>homme</strong> est le mot latin <em>homo</em> : le h latin est resté, et le m s'est doublé.",
  "L'étymologie de <strong>hiver</strong> est le mot latin <em>hibernum</em>. On retrouve le h dans un mot de la même famille : <em>hiberner</em>, dormir tout l'hiver.",
  "L'étymologie de <strong>herbe</strong> est le mot latin <em>herba</em>. On retrouve le h dans les mots de la même famille : <em>herbier, herbivore</em>.",
  "L'étymologie de <strong>histoire</strong> est le mot grec et latin <em>historia</em>, qui commençait déjà par un h.",
  null,
  "<strong>ami</strong> s'écrit sans h, car son étymologie, le mot latin <em>amicus</em>, n'en avait pas. Tous les mots qui commencent par une voyelle n'ont pas de h !",
  "<strong>orange</strong> s'écrit sans h. Son étymologie est le mot arabe <em>nāranj</em>, qui n'en avait pas non plus.",
  "L'étymologie de <strong>hôpital</strong> est le mot latin <em>hospitalis</em> : d'où le h. L'accent circonflexe remplace le s, qu'on retrouve dans un mot de la même famille : <em>hospitalier</em>.",
  "Le h de <strong>huit</strong> ne vient pas de l'étymologie (en latin, <em>octo</em>). Autrefois, u et v s'écrivaient de la même façon : on a ajouté un h pour qu'on ne lise pas « vit ».",
  "L'étymologie de <strong>photo</strong> est le mot grec <em>phôs, phôtos</em>, « la lumière ». La lettre grecque φ (phi) s'écrit <strong>ph</strong> en français.",
  "L'étymologie de <strong>éléphant</strong> est le mot grec <em>elephas</em> : d'où le <strong>ph</strong>. Le t muet s'entend dans un mot de la même famille : <em>éléphanteau</em>.",
  "L'étymologie de <strong>dauphin</strong> est le mot grec <em>delphis</em> : d'où le <strong>ph</strong>.",
  "L'étymologie de <strong>famille</strong> est le mot latin <em>familia</em>, avec un f. Le <strong>ph</strong> est réservé aux mots d'étymologie grecque.",
  null,
  "<strong>fête</strong> s'écrivait autrefois <em>feste</em> : l'accent circonflexe remplace le s qui a disparu. On le retrouve dans les mots de la même famille : <em>festival, festin</em>.",
  "<strong>forêt</strong> s'écrivait autrefois <em>forest</em> : l'accent circonflexe remplace le s qui a disparu. On le retrouve dans un mot de la même famille : <em>forestier</em>.",
  "L'étymologie de <strong>château</strong> est le mot latin <em>castellum</em>, qui a donné l'ancien mot <em>chastel</em> : l'accent remplace le s, qu'on retrouve dans <em>châtelain</em>.",
  null,
  "L'étymologie de <strong>fenêtre</strong> est le mot latin <em>fenestra</em> : l'accent circonflexe remplace le s, qu'on retrouve dans un mot de la même famille : <em>défenestrer</em>.",
  "L'étymologie de <strong>bête</strong> est le mot latin <em>bestia</em> : l'accent remplace le s, qu'on retrouve dans les mots de la même famille : <em>bestiole, bestial</em>.",
  "L'étymologie de <strong>île</strong> est le mot latin <em>insula</em> : l'accent remplace le s, qu'on retrouve dans <em>insulaire</em>. Depuis la réforme de 1990, on peut aussi écrire <em>ile</em>.",
  "Autrefois, on écrivait <em>forest</em> : le s s'est effacé, et l'accent circonflexe est resté à sa place. Le mot de la même famille <em>forestier</em> a gardé le s.",
  "Le <strong>ph</strong> montre que l'étymologie du mot est grecque : <em>photo, éléphant, dauphin, alphabet</em>.",
  "<strong>horloge</strong> est de la même famille que <em>heure</em> : son étymologie, le latin <em>horologium</em>, vient de <em>hora</em> (l'heure). Le h est resté.",
  "L'étymologie de <strong>phare</strong> est le nom grec <em>Pharos</em>, l'île où se dressait le grand phare d'Alexandrie : d'où le <strong>ph</strong>.",
  "L'étymologie de <strong>phrase</strong> est le mot grec <em>phrasis</em>, « la façon de parler » : d'où le <strong>ph</strong>.",
  "Le h de <strong>huile</strong> ne vient pas de l'étymologie (en latin, <em>oleum</em>). Il a été ajouté au Moyen Âge pour qu'on ne lise pas « vile », car u et v s'écrivaient pareil.",
  "<strong>hôtel</strong> vient du latin <em>hospitale</em>, d'où le h, et s'écrivait autrefois <em>hostel</em> : l'accent remplace le s, qu'on retrouve dans <em>hospitalité</em>.",
  "L'étymologie de <strong>côte</strong> est le mot latin <em>costa</em> : l'accent remplace le s, qu'on retrouve dans un mot de la même famille : <em>accoster</em>, aborder la côte.",
]);

reecrit(B_HOMOLEX, [
  "<strong>ver</strong>, <em>verre</em>, <em>vert</em> sont des homophones. Le <strong>ver</strong> de terre s'écrit sans rien après le r ; le verre pour boire, avec deux r et un e ; la couleur vert, avec un t qu'on entend dans <em>verte</em>.",
  "Le <strong>verre</strong> pour boire s'écrit avec deux r et un e, comme dans un mot de la même famille : <em>verrerie</em>.",
  "La couleur <strong>vert</strong> a un t muet, qu'on entend dans les mots de la même famille : <em>verte, verdure</em> (où le t est devenu d).",
  "<strong>mère</strong>, <em>mer</em>, <em>maire</em> sont des homophones. La <strong>mère</strong>, la maman, vient du latin <em>mater</em> : on le retrouve dans <em>maternel</em>.",
  "La <strong>mer</strong>, l'eau salée, vient du latin <em>mare</em> : les mots de la même famille sont <em>marin, maritime</em>.",
  "Le <strong>maire</strong> dirige la commune : le mot de la même famille est <em>mairie</em>.",
  "Le <strong>pain</strong> s'écrit avec <em>ain</em> ; les mots de la même famille, <em>panier</em> (où l'on mettait le pain), <em>paner</em>, gardent le radical <em>pan</em>, du latin <em>panis</em>.",
  "Le <strong>pin</strong>, l'arbre, vient du latin <em>pinus</em> : on le retrouve dans <em>pinède</em>, une forêt de pins.",
  "Le <strong>cou</strong>, la partie du corps, n'a pas de lettre muette. Le mot de la même famille est <em>collier</em>, qu'on porte autour du cou.",
  "Le <strong>coup</strong> a un p muet, qu'on entend dans un mot de la même famille : <em>couper</em>.",
  "Le <strong>champ</strong> du fermier a un p muet, qu'on retrouve dans un mot de la même famille : <em>champêtre</em>.",
  "Le <strong>chant</strong> a un t muet, qu'on entend dans les mots de la même famille : <em>chanter, chanteur</em>.",
  "Le <strong>poing</strong> a un g muet, qu'on entend dans les mots de la même famille : <em>poignée, poignet</em>.",
  "Le <strong>point</strong> a un t muet, qu'on entend dans les mots de la même famille : <em>pointu, pointer</em>.",
  "Le <strong>sang</strong> a un g muet, qu'on entend dans les mots de la même famille : <em>sanguin, saigner</em>.",
  "Le nombre <strong>cent</strong> a un t muet, qu'on entend dans les mots de la même famille : <em>centaine, centime</em>.",
  "<strong>sans</strong>, le contraire de « avec », est un mot invariable. On ne peut pas le remplacer par un nombre : ce n'est donc pas <em>cent</em>.",
  "Le <strong>sel</strong> vient du latin <em>sal</em> : les mots de la même famille sont <em>salé, salière, saler</em>.",
  "La <strong>selle</strong> du cheval s'écrit avec deux l et un e : le mot de la même famille est <em>seller</em> (mettre la selle).",
  "La <strong>voix</strong> vient du latin <em>vox</em> : d'où le x. Les mots de la même famille sont <em>vocal, vocabulaire</em>.",
  "La <strong>voie</strong>, c'est le chemin, du latin <em>via</em> : on la retrouve dans <em>voyage</em>.",
  "Le <strong>vin</strong> vient du latin <em>vinum</em> : les mots de la même famille sont <em>vigne, vignoble</em>.",
  "<strong>vingt</strong> vient du latin <em>viginti</em> : le g et le t sont muets, mais on entend le t dans <em>vingtaine</em>.",
  "La <strong>queue</strong> vient du latin <em>coda</em> : il faut retenir <em>ueue</em>, avec deux u.",
  "Le <strong>pot</strong> a un t muet, qu'on entend dans un mot de la même famille : <em>potier</em>, celui qui fait les pots.",
  "La <strong>peau</strong> s'écrit avec <em>eau</em>. Les homophones <em>pot</em> et <em>peau</em> se distinguent par le sens.",
  "Le <strong>nid</strong> a un d muet : son étymologie est le mot latin <em>nidus</em>, et on entend le d dans <em>nidifier</em> (faire son nid).",
  "Le <strong>thon</strong>, le poisson, vient du grec <em>thunnos</em> : d'où le th. Ses homophones : <em>ton</em> livre, il <em>tond</em> la pelouse.",
  "Le <strong>vœu</strong> vient du latin <em>votum</em> et s'écrit avec <em>œ</em>. Son homophone <em>veux</em> est le verbe vouloir.",
  "La <strong>pause</strong> (un arrêt) et la <strong>pose</strong> (il pose son sac) sont des homophones : seul le sens permet de choisir.",
]);
/* ============================================================
   v9 : LES EXPLICATIONS DES EXERCICES D'ORTHOGRAPHE LEXICALE DU CM, RÉÉCRITES EN PHRASES
   ============================================================ */
reecrit(B_AFFIXES, [
  "Le préfixe <strong>in</strong> veut dire « pas ». Devant un radical qui commence par l, il devient <strong>il</strong> : <em>il</em> + <em>lisible</em> = <em>illisible</em>. D'où les deux l.",
  "Devant un radical qui commence par r, le préfixe <strong>in</strong> devient <strong>ir</strong> : <em>ir</em> + <em>réel</em> = <em>irréel</em>. D'où les deux r.",
  "Devant un radical qui commence par m, b ou p, le préfixe <strong>in</strong> devient <strong>im</strong> : <em>im</em> + <em>mobile</em> = <em>immobile</em>. D'où les deux m.",
  "Le préfixe <strong>im</strong> + le radical <em>mangeable</em> = <em>immangeable</em> : deux m, car le radical commence par m.",
  "Le préfixe <strong>im</strong> + le radical <em>prudent</em> = <em>imprudent</em> : devant p, on écrit m, comme dans <em>impoli, impossible</em>.",
  "Devant un radical qui commence par c, le préfixe <strong>in</strong> ne change pas : <em>in</em> + <em>connu</em> = <em>inconnu</em>.",
  "Le préfixe <strong>il</strong> + le radical <em>légal</em> = <em>illégal</em> : deux l.",
  "Le préfixe <strong>ir</strong> + le radical <em>régulier</em> = <em>irrégulier</em> : deux r.",
  "Le préfixe latin <strong>ad</strong> (vers) s'est transformé devant le radical <em>porter</em> : le d est devenu p. D'où les deux p de <em>apporter</em>, comme dans <em>apprendre</em>.",
  "Le préfixe <strong>ad</strong> + le radical <em>courir</em> = <em>accourir</em> : le d est devenu c, d'où les deux c, comme dans <em>accompagner, accrocher</em>.",
  "Le préfixe <strong>ad</strong> + le radical <em>tacher</em> (fixer) = <em>attacher</em> : le d est devenu t, d'où les deux t, comme dans <em>attendre</em>.",
  "Le préfixe <strong>ad</strong> + le radical <em>ranger</em> = <em>arranger</em> : le d est devenu r, d'où les deux r, comme dans <em>arriver</em>.",
  "Attention : <em>agrandir</em> a été fabriqué en français avec le préfixe <strong>a</strong>, et non <em>ad</em> : un seul g. Alors que <em>aggraver</em> vient du latin <em>aggravare</em>, avec deux g.",
  "Le radical <em>mettre</em> donne des mots dérivés avec le suffixe <strong>mission</strong> : <em>admettre → admission, permettre → permission, émettre → émission</em>.",
  "<em>permettre</em> et <em>permission</em> sont de la même famille : le radical <em>mett</em> devient <em>miss</em>, avec deux s.",
  "<em>inventer</em> et <em>invention</em> ont le même radical, <strong>invent</strong> : on garde le t, et on ajoute le suffixe <em>ion</em>.",
  "<em>discuter</em> et <em>discussion</em> sont de la même famille, mais le t du radical devient <em>ss</em> : une exception à retenir.",
  "Le radical <em>beau</em> + le suffixe <strong>té</strong> = <em>beauté</em>. Les noms féminins formés avec le suffixe <em>té</em> n'ont pas de e final : <em>bonté, liberté</em>.",
  "<em>libre</em> et <em>liberté</em> sont de la même famille ; le suffixe <strong>té</strong> forme un nom féminin sans e final : <em>liberté, fierté, santé</em>.",
  "Le suffixe <strong>ment</strong> s'ajoute au féminin de l'adjectif : <em>douce</em> + <em>ment</em> = <em>doucement</em>.",
  "Après un adjectif qui se termine par une voyelle, le suffixe <strong>ment</strong> s'ajoute au masculin : <em>vrai</em> + <em>ment</em> = <em>vraiment</em>, comme <em>poliment</em>.",
  "Le suffixe <strong>ment</strong> s'ajoute au féminin de l'adjectif : <em>lente</em> + <em>ment</em> = <em>lentement</em>.",
  "Le radical <em>arros</em> + le suffixe <strong>oir</strong> = <em>arrosoir</em>. Les noms masculins formés avec ce suffixe s'écrivent sans e : <em>couloir, tiroir</em> (exceptions : <em>un laboratoire, un répertoire</em>).",
  "Le radical <em>chant</em> + le suffixe <strong>euse</strong> = <em>chanteuse</em>. Le suffixe <em>eur</em> devient souvent <em>euse</em> au féminin : <em>danseur, danseuse</em>.",
  "L'étymologie de <em>conduire</em> est le latin <em>conducere</em> : le c latin réapparaît dans les mots savants de la famille, avec le suffixe <strong>teur</strong> : <em>conducteur</em>.",
  "Le préfixe <strong>im</strong> + le radical <em>patient</em> = <em>impatient</em> : devant p, on écrit m.",
  "Le préfixe <strong>il</strong> + le radical <em>logique</em> = <em>illogique</em> : deux l, comme <em>illisible</em>.",
  "Le préfixe <strong>ir</strong> + le radical <em>responsable</em> = <em>irresponsable</em> : deux r, comme <em>irréel</em>.",
  "Le préfixe latin <strong>ad</strong> devient <strong>af</strong> devant un radical qui commence par f : <em>affirmer, affronter, affaiblir</em>.",
  "<em>transmettre</em> et <em>transmission</em> sont de la même famille : le préfixe <strong>trans</strong>, le radical <em>mett</em>, qui devient <em>miss</em>.",
]);

reecrit(B_LATIN, [
  "L'étymologie de <strong>temps</strong> est le latin <em>tempus</em> : le p est muet, mais on l'entend dans les mots savants de la même famille : <em>temporaire, contemporain</em>.",
  "L'étymologie de <strong>corps</strong> est le latin <em>corpus</em> : le p muet s'entend dans les mots savants <em>corporel, corpulent</em>.",
  "L'étymologie de <strong>doigt</strong> est le latin <em>digitus</em> : le g muet s'entend dans le mot savant <em>digital</em> (une empreinte digitale).",
  "L'étymologie de <strong>sept</strong> est le latin <em>septem</em> : le p muet s'entend dans <em>septembre</em>, qui était le septième mois de l'ancien calendrier romain.",
  "Le radical latin <strong>manus</strong> veut dire « la main » : il donne <em>manuel, manier, manucure, manuscrit</em> (écrit à la main).",
  "Le radical latin <strong>aqua</strong> veut dire « l'eau » : il donne les mots savants <em>aquarium, aquatique, aquarelle</em> (peinture à l'eau).",
  "Le radical latin <strong>pes, pedis</strong> veut dire « le pied » : il donne <em>pédale, pédestre, piédestal</em>.",
  "Le radical latin <strong>scribere</strong> veut dire « écrire » : <em>scribe, inscription, manuscrit</em>. Le mot <em>écrire</em> lui-même en vient : le s latin est tombé, il reste é.",
  "L'étymologie de <strong>château</strong> est le latin <em>castellum</em>, qui a donné <em>chastel</em> : le s a disparu, l'accent le rappelle. On le retrouve dans <em>châtelain</em>.",
  "L'étymologie de <strong>hôpital</strong> est le latin <em>hospitalis</em> : le s disparu se retrouve dans les mots de la même famille : <em>hospitalier, hospitaliser</em>.",
  "L'étymologie de <strong>bête</strong> est le latin <em>bestia</em> : le s disparu se retrouve dans <em>bestiole, bestial</em>.",
  "<strong>tempête</strong> s'écrivait autrefois <em>tempeste</em> : le s disparu se retrouve dans le mot de la même famille <em>tempétueux</em>… et dans l'anglais <em>tempest</em>.",
  "L'étymologie de <strong>compter</strong> est le latin <em>computare</em> : le p muet reste dans toute la famille : <em>comptable, compteur</em>.",
  "L'étymologie de <strong>automne</strong> est le latin <em>autumnus</em> : le m muet s'entend dans l'adjectif <em>automnal</em>.",
  "L'étymologie de <strong>homme</strong> est le latin <em>homo, hominis</em> : le h est resté dans toute la famille : <em>humain, humanité</em>.",
  "Le même mot latin <em>caput</em> (la tête) a donné un mot populaire, qui a beaucoup changé (<em>chef</em>), et un mot savant, fabriqué plus tard et resté proche du latin (<em>capitale</em>).",
  "<em>doigt</em> est le mot populaire, <strong>digital</strong> le mot savant : ils ont la même étymologie, <em>digitus</em>, mais seul le mot savant a gardé le g et le t du latin.",
  "Le mot populaire <em>eau</em> a perdu toutes les lettres de son étymologie, <em>aqua</em> ; le mot savant <strong>aquatique</strong> les a gardées.",
  "L'étymologie de <strong>lit</strong> est le latin <em>lectus</em> : le t muet s'entend dans les mots de la même famille : <em>literie, alité</em> (couché dans son lit).",
  "<em>froid, froide, froideur</em> sont de la même famille : le radical <strong>froid</strong> fait entendre son d dans les mots dérivés.",
  "<strong>forêt</strong> s'écrivait <em>forest</em> : l'accent circonflexe remplace le s, qu'on entend dans le mot de la même famille <em>forestier</em>.",
  "Le latin <em>mater</em> a donné le mot populaire <em>mère</em> et les mots savants <strong>maternel, maternité</strong>.",
  "Le latin <em>pater</em> a donné le mot populaire <em>père</em> et le mot savant <strong>paternel</strong>.",
  "Le radical latin <strong>lingua</strong> veut dire « la langue » : <em>linguistique, bilingue</em> (le préfixe <em>bi</em> veut dire deux).",
  "L'étymologie de <strong>fenêtre</strong> est le latin <em>fenestra</em> : le s disparu se retrouve dans <em>défenestrer</em>, jeter par la fenêtre.",
  "L'étymologie de <strong>maître</strong> est le latin <em>magister</em> : le s disparu se retrouve dans les mots savants <em>magistral, magistrat</em>.",
  "L'étymologie de <strong>île</strong> est le latin <em>insula</em> : le s disparu se retrouve dans le mot savant <em>insulaire</em>, celui qui habite une île.",
  "Le latin <em>frigidus</em> a donné le mot populaire <em>froid</em> et les mots savants <strong>frigorifique, frigo</strong>.",
  "Le latin <em>oculus</em> a donné le mot populaire <em>œil</em> et les mots savants <strong>oculaire, oculiste</strong>.",
  "Le latin <em>nox, noctis</em> a donné le mot populaire <em>nuit</em> et le mot savant <strong>nocturne</strong>, qui se passe la nuit.",
]);

reecrit(B_GREC, [
  "Le radical grec <strong>graph</strong> veut dire « écrire, dessiner » : la géographie (radical <em>géo</em>, la terre) décrit la Terre. On le retrouve dans <em>orthographe, photographie</em>.",
  "Le radical grec <strong>phon</strong> veut dire « la voix, le son » : avec le préfixe <em>télé</em> (loin), le téléphone porte la voix au loin. On le retrouve dans <em>microphone, saxophone</em>.",
  "Le radical grec <strong>photo</strong> veut dire « la lumière » : la photographie « écrit avec la lumière ».",
  "Le radical grec <strong>chrono</strong> veut dire « le temps » : le chronomètre mesure le temps. Dans les mots d'étymologie grecque, le ch se prononce [k] : <em>chronologie</em>.",
  "Le suffixe <strong>logie</strong>, du grec <em>logos</em>, veut dire « l'étude » : la biologie est l'étude de la vie (radical <em>bio</em>). De même : <em>géologie, zoologie</em>.",
  "L'étymologie de <strong>hippopotame</strong> est le grec <em>hippos</em> (le cheval) + <em>potamos</em> (le fleuve) : le « cheval du fleuve ».",
  "Le radical grec <strong>therm</strong> veut dire « chaud » : le thermomètre mesure la chaleur. Le th reproduit la lettre grecque θ (thêta).",
  "Le suffixe <strong>scope</strong>, du grec <em>skopein</em>, veut dire « regarder » : le microscope (radical <em>micro</em>, petit) sert à regarder les petites choses ; de même <em>télescope</em>.",
  "Le préfixe grec <strong>auto</strong> veut dire « soi-même » : l'automobile se déplace par elle-même. De même : <em>autoportrait, autographe</em>.",
  "Le <strong>y</strong> est l'« i grec » : il remplace la lettre grecque υ (upsilon) dans les mots d'étymologie grecque : <em>cycle, rythme, lyre, hypothèse</em>.",
  "Dans les mots d'étymologie grecque, <strong>ch</strong> se prononce [k] : c'est la lettre grecque χ (khi). <em>orchestre, chœur, chronologie</em>.",
  "L'étymologie de <strong>rhume</strong> est le grec <em>rheuma</em>, « l'écoulement » : le rhume fait couler le nez. Le rh est grec, comme dans <em>rhinocéros</em>.",
  "Le préfixe grec <strong>ortho</strong> veut dire « droit, correct » : l'orthographe, c'est la manière correcte d'écrire les mots ; l'orthophoniste aide à bien parler.",
  "Le <strong>ph</strong> montre une étymologie grecque : <em>pharmacie</em> vient de <em>pharmakon</em>, le remède. <em>farine</em> et <em>fenêtre</em> viennent du latin, avec un f.",
  "Le <strong>th</strong> montre une étymologie grecque : <em>théâtre</em> vient de <em>theatron</em>, le lieu d'où l'on regarde.",
  "L'étymologie de <strong>dinosaure</strong> est le grec <em>deinos</em> (terrible) + <em>sauros</em> (lézard) : le « terrible lézard ».",
  "Le préfixe grec <strong>télé</strong> veut dire « loin » : la télévision permet de voir de loin, et le télescope permet de regarder au loin.",
  "Le radical grec <strong>biblio</strong> veut dire « le livre » : la bibliothèque est le « coffre à livres » (<em>thêkê</em>, le coffre).",
  "Le préfixe grec <strong>hexa</strong> veut dire « six » : l'hexagone a six côtés.",
  "Le préfixe grec <strong>mono</strong> veut dire « un seul » : un monologue (on parle seul), un monorail.",
  "Le suffixe <strong>mètre</strong>, du grec <em>metron</em>, veut dire « la mesure » : le kilomètre, le thermomètre mesurent quelque chose.",
  "Le radical grec <strong>zoo</strong> veut dire « l'animal » : la zoologie étudie les animaux.",
  "<em>pharmacie</em> s'écrit avec un ph parce que son étymologie est le grec <em>pharmakon</em> : le ph reproduit la lettre grecque φ (phi).",
  "L'étymologie de <strong>physique</strong> est le grec <em>phusis</em>, la nature : d'où le ph et le y.",
  "Le radical grec <strong>démo</strong> veut dire « le peuple » : la démocratie est le pouvoir (<em>kratos</em>) du peuple.",
  "Le suffixe <strong>saure</strong>, du grec <em>sauros</em>, veut dire « le lézard » : le dinosaure est un « lézard terrible ».",
  "Le préfixe grec <strong>poly</strong> veut dire « nombreux » : un polygone a plusieurs angles ; un polyglotte parle plusieurs langues.",
  "Le préfixe grec <strong>penta</strong> veut dire « cinq » : le pentagone a cinq côtés.",
  "L'étymologie de <strong>rhinocéros</strong> est le grec <em>rhinos</em> (le nez) + <em>keras</em> (la corne) : d'où le rh.",
  "L'étymologie de <strong>athlète</strong> est le grec <em>athlon</em>, le combat, le prix : d'où le th.",
  "Le suffixe <strong>drome</strong>, du grec <em>dromos</em>, veut dire « la course, la piste » : l'hippodrome (radical <em>hippo</em>, le cheval) est la piste où courent les chevaux.",
]);

reecrit(B_DOUBLES, [
  "<strong>appeler</strong> est formé du préfixe latin <em>ad</em> et du radical <em>peler</em> (latin <em>pellare</em>) : le d est devenu p, d'où les deux p.",
  "<strong>attendre</strong> est formé du préfixe <em>ad</em> et du radical <em>tendre</em> : le d est devenu t, d'où les deux t.",
  "<strong>arriver</strong> est formé du préfixe <em>ad</em> et du radical <em>rive</em> : venir à la rive. Le d est devenu r, d'où les deux r.",
  "L'étymologie de <strong>accident</strong> est le latin <em>accidere</em> (préfixe <em>ad</em> + <em>cadere</em>, tomber) : deux c, le premier se dit [k], le second [s].",
  "L'étymologie de <strong>occasion</strong> est le latin <em>occasio</em> (préfixe <em>ob</em> + <em>cadere</em>) : deux c, mais un seul s, qui se dit [z].",
  "L'étymologie de <strong>difficile</strong> est le latin <em>difficilis</em> : le préfixe <em>dis</em> (le contraire) + <em>facilis</em> (facile). Le s est devenu f, d'où les deux f.",
  "<strong>différent</strong> est formé du préfixe <em>dis</em> devenu <em>dif</em> : deux f. Le suffixe <em>ent</em> se retrouve dans <em>différence</em>.",
  "<strong>effort</strong> est formé du préfixe <em>ex</em> (devenu <em>ef</em>) et du radical <em>fort</em> : deux f. Et jamais d'accent sur un e placé devant une consonne double.",
  "L'étymologie de <strong>couronne</strong> est le latin <em>corona</em> : le n se double, comme dans le mot de la même famille <em>couronner</em>.",
  "L'étymologie de <strong>honneur</strong> est le latin <em>honor</em> : deux n. Mais attention, les mots de la même famille <em>honorer</em> et <em>honorable</em> n'en ont qu'un !",
  "<strong>attraper</strong> est formé du préfixe <em>a</em> et du radical <em>trappe</em> (le piège) : deux t, mais un seul p, alors que <em>trappe</em> en a deux.",
  "L'étymologie de <strong>applaudir</strong> est le latin <em>applaudere</em> (préfixe <em>ad</em> + <em>plaudere</em>, battre des mains) : d'où les deux p.",
  "L'étymologie de <strong>carotte</strong> est le grec <em>karôton</em> : un seul r, deux t.",
  "<strong>chariot</strong> n'a qu'un r, alors que <em>charrette</em>, de la même famille, en a deux ! (Depuis la réforme de 1990, on peut aussi écrire <em>charriot</em>.)",
  "On écrit <em>terre, belle, effort, dessin</em> : jamais d'accent sur le e devant une consonne double, car la consonne double suffit à faire entendre [è].",
  "Le d du préfixe latin <strong>ad</strong> s'est transformé en la première lettre du radical : <em>ad</em> + <em>porter</em> → <em>apporter</em>.",
  "<strong>arroser</strong> est formé du préfixe <em>ad</em> : deux r. Le s, seul entre deux voyelles, se dit [z].",
  "<strong>allumer</strong> vient du latin <em>alluminare</em> (préfixe <em>ad</em> + <em>lumen</em>, la lumière) : deux l, un seul m.",
  "<strong>offrir</strong> vient du latin <em>offerre</em> (préfixe <em>ob</em>, devenu <em>of</em>) : d'où les deux f.",
  "<strong>souffler</strong> vient du latin <em>sufflare</em> (préfixe <em>sub</em>, devenu <em>suf</em>) : d'où les deux f, comme dans <em>souffle</em>.",
  "L'étymologie de <strong>lettre</strong> est le latin <em>littera</em> : deux t, donc pas d'accent sur le e.",
  "<strong>sonner</strong> a deux n, comme les mots de la même famille <em>sonnerie, sonnette</em> (mais <em>sonore</em> n'en a qu'un).",
  "<strong>tasse</strong> s'écrit avec deux s, pour entendre [s] entre deux voyelles.",
  "<strong>pommier</strong> est formé du radical <em>pomme</em> et du suffixe <em>ier</em> : il garde les deux m de <em>pomme</em>.",
  "<strong>addition</strong> vient du latin <em>additio</em> (préfixe <em>ad</em> + <em>dare</em>, donner en plus) : d'où les deux d.",
  "<strong>affiche</strong> est formé du préfixe <em>ad</em> (devenu <em>af</em>) et du radical <em>ficher</em> (fixer) : d'où les deux f.",
  "<strong>effacer</strong> est formé du préfixe <em>ex</em> (devenu <em>ef</em>) et du radical <em>face</em> : deux f, et pas d'accent sur le e devant la consonne double.",
  "<strong>passionnant</strong> est de la même famille que <em>passion</em> et <em>passionner</em> : deux s et deux n.",
  "L'étymologie de <strong>mettre</strong> est le latin <em>mittere</em> : deux t, donc pas d'accent. (Le <em>mètre</em>, la mesure, vient du grec <em>metron</em> : un seul t.)",
  "<strong>colline</strong> vient du latin <em>collis</em> : deux l, un seul n.",
]);

reecrit(B_HOMOLEX2, [
  "<strong>conte</strong>, <em>compte</em> et <em>comte</em> sont des homophones. Le <strong>conte</strong> est de la même famille que <em>conter, conteur, raconter</em>.",
  "Le <strong>compte</strong> est de la même famille que <em>compter, comptable</em> : son étymologie, le latin <em>computare</em>, explique le p muet.",
  "Le <strong>comte</strong> est un titre de noblesse : le mot de la même famille est <em>comtesse</em>.",
  "<strong>tante</strong> et <em>tente</em> sont des homophones : la <strong>tante</strong>, la sœur du père ou de la mère, s'écrit avec <em>an</em>.",
  "La <strong>tente</strong> du camping est de la même famille que le verbe <em>tendre</em> : on la tend. D'où le <em>en</em>.",
  "<strong>fois</strong>, <em>foie</em> et <em>foi</em> sont des homophones. Une <strong>fois</strong> (latin <em>vices</em>) se termine par un s, même au singulier.",
  "Le <strong>foie</strong>, l'organe, se termine par un e.",
  "La <strong>foi</strong>, la confiance, vient du latin <em>fides</em> : les mots de la même famille sont <em>fidèle, fidélité</em>.",
  "<strong>cour</strong>, <em>cours</em> et <em>court</em> sont des homophones. La <strong>cour</strong> de récréation vient du latin <em>cohors</em> : pas de lettre muette.",
  "Le <strong>cours</strong>, la leçon (et le cours d'eau), vient du latin <em>cursus</em> : il se termine par un s.",
  "<strong>court</strong>, le contraire de long, a un t muet qu'on entend dans le mot de la même famille <em>courte</em>, et dans <em>raccourcir</em>.",
  "Le <strong>chêne</strong>, l'arbre, s'écrivait autrefois <em>chesne</em> : l'accent circonflexe remplace le s disparu.",
  "La <strong>chaîne</strong> vient du latin <em>catena</em> : on retrouve le radical dans le mot savant <em>caténaire</em>. (On peut écrire <em>chaine</em> depuis 1990.)",
  "Le <strong>plat</strong> a un t muet, qu'on entend dans les mots de la même famille : <em>plateau, aplatir</em>.",
  "Les petits <strong>pois</strong>, le légume, viennent du latin <em>pisum</em> : un s final.",
  "Le <strong>poids</strong> vient du latin <em>pensum</em>, de la famille de <em>peser</em>. Le d a été ajouté autrefois par erreur : on croyait que le mot venait du latin <em>pondus</em>.",
  "Le mois de <strong>mai</strong> vient du latin <em>maius</em> : pas de lettre muette.",
  "Un <strong>mets</strong>, c'est un plat : le mot est de la même famille que le verbe <em>mettre</em> (on le met sur la table), d'où le t et le s.",
  "Le <strong>dessin</strong> est de la même famille que le verbe <em>dessiner</em>.",
  "Un <strong>dessein</strong> est un projet, une intention : le mot est de la même famille que <em>désigner</em>.",
  "Le <strong>lait</strong> a un t muet, qu'on entend dans les mots de la même famille : <em>laitier, laitage</em>.",
  "<strong>laid</strong>, le contraire de beau, a un d muet, qu'on entend dans les mots de la même famille : <em>laide, laideur</em>.",
  "<strong>seau</strong>, <em>saut</em>, <em>sceau</em> et <em>sot</em> sont des homophones. Le <strong>seau</strong> pour porter l'eau s'écrit avec <em>eau</em>.",
  "Le <strong>saut</strong> est de la même famille que <em>sauter, sauteur</em> : d'où le t muet.",
  "Le <strong>sceau</strong>, le cachet du roi, vient du latin <em>sigillum</em> : il est de la même famille que <em>sceller</em>, d'où le c.",
  "La <strong>roue</strong> vient du latin <em>rota</em>, qu'on retrouve dans les mots savants <em>rotation, rotatif</em>.",
  "<strong>roux</strong> se termine par un x, qui devient <em>ss</em> dans le mot de la même famille <em>rousse</em>.",
  "Le <strong>veau</strong>, le petit de la vache, s'écrit avec <em>eau</em> ; le mot de la même famille est <em>vêler</em> (mettre bas un veau).",
  "Le <strong>cerf</strong> vient du latin <em>cervus</em> : le f muet est un reste de ce v latin.",
  "La <strong>serre</strong>, où l'on garde les plantes au chaud, est de la même famille que le verbe <em>serrer</em> (enfermer) : deux r, un e.",
]);
/* ============================================================
   v9 : LES EXPLICATIONS DES EXERCICES D'ORTHOGRAPHE LEXICALE DE 6e – 5e, RÉÉCRITES EN PHRASES
   ============================================================ */
reecrit(B_RADICAUX, [
  "Le suffixe <strong>vore</strong> vient du latin <em>vorare</em>, « dévorer ». Le radical <em>herbi</em> (l'herbe) + le suffixe <em>vore</em> = <em>herbivore</em>, qui mange de l'herbe. De même : <em>carnivore, insectivore</em>.",
  "Le suffixe <strong>cide</strong> vient du latin <em>caedere</em>, « tuer ». Le radical <em>insecti</em> + le suffixe <em>cide</em> = <em>insecticide</em>. De même : <em>pesticide, herbicide</em>.",
  "Le radical latin <strong>aqua</strong> veut dire « l'eau » : l'aquarelle est une peinture à l'eau ; l'aqueduc conduit (latin <em>ducere</em>) l'eau.",
  "Le radical grec <strong>hydr</strong>, avec un y, vient de <em>hudôr</em>, « l'eau ». C'est l'équivalent grec du radical latin <em>aqua</em>.",
  "Le radical grec <strong>bio</strong> vient de <em>bios</em>, « la vie ». La biographie (suffixe <em>graphie</em>, écrire) raconte la vie de quelqu'un.",
  "Le radical latin <strong>agri</strong> vient de <em>ager, agri</em>, « le champ ». L'agriculteur cultive le champ ; de même : <em>agricole</em>.",
  "Le mot <strong>manuscrit</strong> est formé de deux radicaux latins : <em>manus</em> (la main) + <em>scriptus</em> (écrit). Un manuscrit est écrit à la main.",
  "Le mot <strong>microphone</strong> est formé de deux radicaux grecs : <em>micro</em> (petit) + <em>phone</em> (la voix, le son).",
  "Le préfixe grec <strong>auto</strong> vient de <em>autos</em>, « soi-même ». L'autobiographie est la vie (<em>bio</em>) écrite (<em>graphie</em>) par soi-même.",
  "Le mot <strong>quadrupède</strong> est formé du préfixe latin <em>quadru</em> (quatre) et du radical <em>pède</em> (latin <em>pes, pedis</em>, le pied). Un bipède marche sur deux pieds.",
  "Le radical latin <strong>cent</strong> vient de <em>centum</em> : un centenaire a cent ans ; un centimètre est la centième partie du mètre.",
  "Le mot <strong>philosophe</strong> est formé du préfixe grec <em>philo</em> (qui aime) et du radical <em>sophe</em> (grec <em>sophia</em>, la sagesse) : le philosophe aime la sagesse.",
  "Le radical grec <strong>anthropo</strong> vient de <em>anthrôpos</em>, « l'être humain ». Le philanthrope (préfixe <em>phil</em>, qui aime) aime les êtres humains et les aide.",
  "Le mot <strong>chlorophylle</strong> est formé de deux radicaux grecs : <em>chloro</em> (vert) + <em>phylle</em> (la feuille). Son étymologie grecque explique le ch prononcé [k], le ph et le y.",
  "Le radical grec <strong>hém</strong> vient de <em>haima</em>, « le sang » : l'hématome, l'hémorragie (où le sang jaillit, d'où le rr et le h).",
  "Le mot <strong>orthophoniste</strong> est formé du préfixe grec <em>ortho</em> (correct) et du radical <em>phon</em> (la voix) : il aide à bien prononcer.",
  "Le radical grec <strong>péd</strong> vient de <em>pais, paidos</em>, « l'enfant » : le pédiatre soigne les enfants. Attention, le radical latin <em>péd</em> (le pied) est un homophone : la <em>pédicure</em>.",
  "Le mot <strong>géologie</strong> est formé du radical grec <em>géo</em> (la terre) et du suffixe <em>logie</em> (l'étude).",
  "Le préfixe latin <strong>omni</strong> vient de <em>omnis</em>, « tout » : l'omnivore mange de tout ; ce qui est omniprésent est présent partout.",
  "Le mot <strong>polyglotte</strong> est formé du préfixe grec <em>poly</em> (nombreux) et du radical <em>glotte</em> (la langue) : qui parle plusieurs langues.",
  "Le radical grec <strong>photo</strong> vient de <em>phôs, phôtos</em>, « la lumière » : dans la photosynthèse, la plante fabrique (<em>synthèse</em>) sa nourriture grâce à la lumière.",
  "Le mot <strong>amphibie</strong> est formé du préfixe grec <em>amphi</em> (des deux côtés) et du radical <em>bie</em> (la vie) : l'animal vit dans l'eau et sur terre, comme la grenouille.",
  "Le radical grec <strong>archéo</strong> vient de <em>arkhaios</em>, « ancien » : l'archéologue étudie les choses anciennes. Le ch se prononce [k].",
  "Le préfixe latin <strong>béné</strong>, <strong>bien</strong> vient de <em>bene</em>, « bien » : le bénévole veut (latin <em>volo</em>) le bien. Son contraire est le préfixe <em>mal</em> : <em>malveillant</em>.",
  "Le mot <strong>équilatéral</strong> est formé du préfixe latin <em>équi</em> (égal) et du radical <em>latéral</em> (latin <em>latus</em>, le côté) : un triangle aux trois côtés égaux.",
  "Le radical latin <strong>véloc</strong> vient de <em>velox</em>, « rapide » : la vélocité est la vitesse ; le vélocipède (le pied rapide) est l'ancêtre du vélo.",
  "Le préfixe latin <strong>sub</strong> veut dire « sous » : <em>submerger</em> (mettre sous l'eau), <em>subaquatique</em>.",
  "Le préfixe grec <strong>hyper</strong> veut dire « au-dessus, plus que » : un hypermarché est plus grand qu'un supermarché. Son contraire est le préfixe <em>hypo</em>, au-dessous : <em>hypothermie</em>. Notez le y.",
  "Le préfixe latin <strong>rétro</strong> veut dire « en arrière » : le rétroviseur montre ce qui est derrière la voiture.",
  "Le préfixe latin <strong>trans</strong> veut dire « à travers, au-delà » : un navire transatlantique traverse l'Atlantique ; transporter, c'est porter d'un lieu à un autre.",
]);

reecrit(B_SUFFIXES, [
  "<em>patient</em> et <strong>patience</strong> sont de la même famille : l'adjectif terminé par le suffixe <em>ent</em> donne un nom terminé par le suffixe <em>ence</em>. De même : <em>prudent, prudence</em>.",
  "<em>élégant</em> et <strong>élégance</strong> sont de la même famille : l'adjectif terminé par le suffixe <em>ant</em> donne un nom en <em>ance</em>. De même : <em>puissant, puissance</em>.",
  "<em>différent</em> et <strong>différence</strong> : le suffixe <em>ent</em> de l'adjectif devient <em>ence</em> dans le nom.",
  "<em>ignorant</em> et <strong>ignorance</strong> : le suffixe <em>ant</em> de l'adjectif devient <em>ance</em> dans le nom.",
  "L'adverbe dérivé d'un adjectif en <em>ent</em> prend le suffixe <strong>emment</strong>, qui se prononce « amment » : <em>prudent → prudemment</em>.",
  "L'adverbe dérivé d'un adjectif en <em>ant</em> prend le suffixe <strong>amment</strong> : <em>courant → couramment</em>.",
  "<em>évident</em> se termine par <em>ent</em> : l'adverbe dérivé prend donc le suffixe <strong>emment</strong>, <em>évidemment</em>.",
  "<em>bruyant</em> se termine par <em>ant</em> : l'adverbe dérivé prend donc le suffixe <strong>amment</strong>, <em>bruyamment</em>.",
  "L'adverbe dérivé de <em>gentil</em> est une exception à retenir : <strong>gentiment</strong>, sans l.",
  "Après un adjectif terminé par une voyelle, le suffixe <strong>ment</strong> s'ajoute au masculin : <em>vrai → vraiment, poli → poliment</em>.",
  "Quelques adverbes prennent le suffixe <strong>ément</strong> : <em>énormément, précisément, profondément</em>.",
  "<em>agresser</em> et <strong>agression</strong> ont le même radical, <em>agress</em> : on garde les deux s, et on ajoute le suffixe <em>ion</em>. (Mais <em>discuter</em> donne <em>discussion</em> : une exception.)",
  "<em>réfléchir</em> et <strong>réflexion</strong> sont de la même famille ; l'étymologie latine, <em>reflexio</em>, explique le x, comme dans <em>flexion</em>.",
  "<em>expliquer</em> et <strong>explication</strong> viennent du latin <em>explicare</em> (déplier) : le nom dérivé a gardé le c et le t du latin <em>explicatio</em>.",
  "<em>exploser</em> et <strong>explosion</strong> ont le même radical, <em>explos</em> : on garde le s, et on ajoute le suffixe <em>ion</em>.",
  "<em>inscrire, inscrit, inscription</em> sont de la même famille : le radical latin <em>script</em> (écrit) explique le p et le t.",
  "Les noms formés avec le suffixe <strong>eur</strong> n'ont pas de e final : <em>la peur, la valeur, le bonheur</em>. Trois exceptions : <em>l'heure, la demeure, le beurre</em>.",
  "Les noms masculins terminés par le son [aj] prennent le suffixe <strong>ail</strong> ; les féminins, le suffixe <strong>aille</strong> : <em>un travail, une trouvaille</em>.",
  "Masculin avec le suffixe <strong>eil</strong>, féminin avec <strong>eille</strong> : <em>un réveil, une abeille</em>.",
  "Masculin avec le suffixe <strong>euil</strong>, féminin avec <strong>euille</strong> : <em>un fauteuil, une feuille</em>.",
  "<em>sincère</em> et <strong>sincérité</strong> sont de la même famille ; les noms féminins formés avec le suffixe <em>té</em> n'ont pas de e final.",
  "Exception : les noms en <strong>tée</strong> désignent souvent un contenu ou une action : <em>la dictée, la montée, la portée, une assiettée</em>.",
  "Les noms masculins formés avec le suffixe <strong>oir</strong> n'ont pas de e ; les féminins prennent le suffixe <strong>oire</strong> : <em>un trottoir, une baignoire</em>.",
  "Quelques noms masculins prennent le suffixe <strong>oire</strong> : <em>laboratoire, observatoire, répertoire, territoire</em>.",
  "Le radical <em>maigr</em> + le suffixe <strong>eur</strong> (la qualité) = <em>maigreur</em>, sans e final. De même : <em>largeur, douceur</em>.",
  "Les noms formés avec le suffixe <strong>ure</strong> ont toujours un e final : <em>la peinture, la nature, un murmure</em>.",
  "Le radical <em>lent</em> + le suffixe <strong>eur</strong> = <em>lenteur</em> : le radical garde son e.",
  "Le radical <em>noble</em> + le suffixe <strong>esse</strong> = <em>noblesse</em>, sans accent devant les deux s. De même : <em>sagesse, jeunesse</em>.",
  "<em>espérer</em> et <strong>espérance</strong> sont de la même famille : le nom prend le suffixe <em>ance</em>. De même : <em>naître, naissance</em>.",
  "<em>violent</em> et <strong>violence</strong> sont de la même famille : le suffixe <em>ent</em> devient <em>ence</em>.",
]);
/* ============================================================
   v13 : CE1 – CE2 · LES EXPLICATIONS DES RÈGLES, DITES COMME UN PROFESSEUR À L'ORAL
   Pourquoi : « Le sujet est les enfants : -ent » est une note de cours ; un enfant qui bloque a besoin qu'on
   lui parle : quelle question se poser, quel mot regarder, et pourquoi la réponse s'écrit ainsi.
   ⟦mot⟧ : une flèche part de ce mot de la phrase vers la réponse, au moment où la voix l'explique.
   ⟦=mot⟧ : la voix signale ce mot (un verbe, un petit mot qui commande) : il est souligné.
   ============================================================ */

/* --- a/à, et/est, on/ont, son/sont : le truc du remplacement --- */
const avait = (phrase, ok) => (ok
  ? `Pour choisir entre « a » et « à », essaie de dire « avait » à la place. Ici, « ${phrase} », ça marche ! C'est donc le verbe avoir, et tu l'écris « a », sans accent.`
  : `Pour choisir entre « a » et « à », essaie de dire « avait » à la place. Ici, « ${phrase} », ça ne veut rien dire ! Ce n'est donc pas le verbe avoir : tu écris « à », avec un accent.`);
const etaitEst = (phrase) => `Pour choisir entre « et » et « est », essaie de dire « était » à la place. Ici, « ${phrase} », ça marche ! C'est donc le verbe être : tu écris « est ».`;
const etPuis = (phrase) => `Pour choisir entre « et » et « est », essaie de dire « et puis » à la place. Ici, « ${phrase} », ça marche : le mot sert à relier deux choses. Tu écris donc « et ».`;
const onIl = (phrase) => `Pour choisir entre « on » et « ont », essaie de dire « il » à la place. Ici, « ${phrase} », ça marche ! Tu écris donc « on », comme « il », sans « t ».`;
const avaient = (phrase) => `Pour choisir entre « on » et « ont », essaie de dire « avaient » à la place. Ici, « ${phrase} », ça marche ! C'est donc le verbe avoir : tu écris « ont », avec un « t ».`;
const sonMon = (phrase) => `Pour choisir entre « son » et « sont », essaie de dire « mon » à la place. Ici, « ${phrase} », ça marche ! C'est un petit mot qui va avec le nom : tu écris « son », sans « t ».`;
const etaient = (phrase) => `Pour choisir entre « son » et « sont », essaie de dire « étaient » à la place. Ici, « ${phrase} », ça marche ! C'est donc le verbe être : tu écris « sont », avec un « t ».`;

reecrit(B_HOMO, [
  avait('Léo avait un chien', true),
  avait('je vais avait la piscine', false),
  avait('elle avait faim', true),
  avait('il joue avait la balle', false),
  avait('mon père avait une voiture rouge', true),
  avait('nous rentrons avait la maison', false),
  `${avait('le chat avait attrapé une souris', true)} Ici, « a » aide le verbe « attrapé » : c'est l'auxiliaire avoir.`,
  avait('un moulin avait vent', false),
  etPuis('le chien et puis le chat'),
  etaitEst('le ciel était bleu'),
  etaitEst('ma sœur était malade'),
  etPuis('les pommes et puis les poires'),
  etaitEst('il était tard'),
  etPuis('papa et puis maman'),
  `Il y a deux trous dans cette phrase, et on te demande le premier. Essaie de dire « était » : « ce gâteau était délicieux », ça marche ! C'est le verbe être, donc tu écris « est ». Pour le deuxième trou, on dirait « et puis tout chaud » : ce serait « et ».`,
  onIl('il joue dans la cour'),
  avaient('les élèves avaient fini leur travail'),
  avaient('mes cousins avaient un grand jardin'),
  onIl('ce soir, il mange des crêpes'),
  avaient('ils avaient peur du noir'),
  onIl('il a gagné le match'),
  avaient('les oiseaux avaient quitté leur nid'),
  sonMon('Paul range mon cartable'),
  etaient('les enfants étaient dans la cour'),
  sonMon('Lili cherche mon chat'),
  etaient('ces fleurs étaient belles'),
  etaient('mes amis étaient partis en vacances'),
  sonMon('le chien a mangé mon os'),
  `On te demande le premier trou. Essaie de dire « et puis » : « mon frère et puis ma sœur », ça marche ! Le mot relie deux personnes : tu écris « et ». Le deuxième trou, lui, serait le verbe être : « sont ».`,
  `On te demande le premier trou. Essaie de dire « avait » : « il avait couru », ça marche ! C'est le verbe avoir, tu écris « a », sans accent. Au deuxième trou, « avait la boulangerie » ne voudrait rien dire : ce serait « à ».`,
]);

/* --- Règle 1 : é ou er ? le truc de « vendre » et « vendu » --- */
const vendre = (phrase, signal, apres) => `Pour savoir s'il faut écrire « é » ou « er », remplace le verbe par « vendre » ou par « vendu ». Ici, on dit ${signal ? `⟦=${signal}⟧` : ''}« ${phrase} ». C'est donc l'infinitif, et tu écris « er ».${apres ? ` ${apres}` : ''}`;
const vendu = (phrase, signal, apres) => `Pour savoir s'il faut écrire « é » ou « er », remplace le verbe par « vendre » ou par « vendu ». Ici, on dit ${signal ? `⟦=${signal}⟧` : ''}« ${phrase} ». C'est donc le participe passé, et tu écris « é ».${apres ? ` ${apres}` : ''}`;

reecrit(B_R1CE, [
  vendre('le chat va vendre', 'va'),
  vendu('le chat a vendu', 'a'),
  vendre("j'aime vendre", 'aime'),
  vendu('nous avons vendu', 'avons'),
  vendre('il faut vendre', 'faut'),
  vendu('tu as vendu', 'as'),
  vendre('maman veut vendre', 'veut'),
  vendu('papa a vendu', 'a'),
  vendre('je commence à vendre', 'à', "Retiens bien : après les petits mots « à » et « de », le verbe est toujours à l'infinitif."),
  vendu('elle a vendu', 'a'),
  vendu("il s'est vendu", 'est', "Après le verbe être, on trouve le participe passé."),
  vendre("il est l'heure de se vendre", 'de'),
  vendre('il aime vendre', 'aime'),
  vendu('il a vendu', 'a'),
  vendre('je vais vendre', 'vais'),
  vendu("j'ai vendu", "J'ai"),
  vendre('pour vendre', 'Pour', "Après « pour », le verbe est toujours à l'infinitif."),
  vendu('le train est vendu', 'est'),
  vendu("mamie m'a vendu", 'a'),
  vendre('peux-tu me vendre', 'Peux-tu'),
  `Remplace le verbe par « vendu » : « ils se sont vendus », ça marche. C'est donc le participe passé, avec « é ». Et comme il va avec le verbe être, il s'accorde avec ⟦oiseaux⟧ « les oiseaux », qui sont plusieurs : tu écris « posé<strong>s</strong> ».`,
  vendre('ne laisse pas vendre', 'laisse'),
  vendre("j'ai fini de vendre", 'de'),
  `Ici, ce n'est ni « é » ni « er ». Regarde le sujet : c'est ⟦Vous⟧ « vous ». Avec « vous », le verbe se termine presque toujours par « ez » : vous lav<strong>ez</strong>, vous chantez, vous jouez.`,
  vendre('le maître va vendre', 'va'),
  vendu('le maître a vendu', 'a'),
  vendre('tu vas vendre', 'vas'),
  vendu('il est vendu', 'est'),
  vendu('nous avons vendu', 'avons'),
  vendre('il est temps de vendre', 'de'),
]);

/* --- Règle 2 : le verbe s'accorde avec son sujet --- */
const quiEst = (qui, sujet, pronom, fin) => `Demande-toi : qui est-ce qui ${qui} ? Ce sont ⟦${sujet}⟧ « ${sujet} ». On peut les remplacer par « ${pronom} ». ${fin}`;
reecrit(B_R2CE, [
  quiEst('joue dans la cour', 'enfants', 'ils', "Avec « ils », le verbe prend la terminaison « ent », qu'on écrit mais qu'on n'entend pas : ils jou<strong>ent</strong>."),
  `Demande-toi : qui est-ce qui dort sur le lit ? C'est ⟦chat⟧ « le chat », un seul chat : on peut dire « il ». Avec « il », on écrit « il dor<strong>t</strong> », avec un « t ».`,
  `Regarde le sujet : c'est ⟦Tu⟧ « tu ». Avec « tu », le verbe se termine toujours par un « s », même si on ne l'entend pas : tu chante<strong>s</strong>.`,
  `Regarde le sujet : c'est ⟦Nous⟧ « nous ». Avec « nous », le verbe se termine par « ons » : nous all<strong>ons</strong>.`,
  `Regarde le sujet : c'est ⟦Vous⟧ « vous ». Avec « vous », le verbe se termine par « ez » : vous mett<strong>ez</strong>.`,
  quiEst('lit le journal', 'parents', 'ils', 'Avec « ils », on écrit « ils lis<strong>ent</strong> ».'),
  `Regarde le sujet : c'est ⟦Je⟧ « je ». Avec « je », un verbe comme « manger » se termine par un « e » au présent : je mang<strong>e</strong>. Pas de « s » : le « s » est pour « tu ».`,
  quiEst('vole dans le ciel', 'oiseaux', 'ils', 'Le verbe prend donc « ent », qui ne s\'entend pas : ils vol<strong>ent</strong>.'),
  `Demande-toi : qui est-ce qui fait ses devoirs ? C'est ⟦sœur⟧ « ma sœur » : on peut dire « elle ». Avec « elle », on écrit « elle fai<strong>t</strong> », avec un « t ».`,
  quiEst('saute à la corde', 'filles', 'elles', 'Avec « elles », le verbe prend « ent » : elles saut<strong>ent</strong>.'),
  `Regarde le sujet : c'est ⟦Tu⟧ « tu ». Le verbe « vouloir » est un peu spécial : avec « tu », il se termine par un « x », comme avec « je » : tu veu<strong>x</strong>.`,
  `Demande-toi : qui est-ce qui souffle ? C'est ⟦vent⟧ « le vent », on peut dire « il ». Avec « il », le verbe se termine par un « e » : il souffl<strong>e</strong>.`,
  `Demande-toi : qui est-ce qui joue ? Il y a deux personnes : ⟦Léo⟧ Léo et ⟦Lina⟧ Lina. Deux personnes, c'est « ils » : le verbe prend « ent ». Tu écris « ils jou<strong>ent</strong> ».`,
  `Regarde le sujet : c'est ⟦nous⟧ « nous ». « Toi et moi », c'est bien « nous ». Avec « nous », le verbe être donne « nous sommes ».`,
  `Attention, c'est un piège ! Qu'est-ce qui est rouge ? Ce n'est pas « je », ce sont ⟦pommes⟧ « les pommes ». Le sujet est un peu loin du verbe, mais c'est lui qui commande : on dit « elles sont ». Tu écris donc « sont ».`,
  `Ici, le sujet est placé après le verbe. Demande-toi : qu'est-ce qui pousse ? Ce sont ⟦fleurs⟧ « les fleurs », on peut dire « elles ». Le verbe prend donc « ent » : elles pouss<strong>ent</strong>.`,
  `Attention, c'est un piège ! Qui est-ce qui aboie ? Ce n'est pas le voisin, ce sont ⟦chiens⟧ « les chiens ». C'est donc « ils », et le verbe prend « ent » : ils aboi<strong>ent</strong>.`,
  `Regarde le sujet : c'est ⟦ils⟧ « ils ». La phrase parle de demain : c'est le futur. Au futur, avec « ils », le verbe se termine par « ont » : ils ir<strong>ont</strong>.`,
  `Demande-toi : qui riait ? Ce sont ⟦enfants⟧ « les enfants », on peut dire « ils ». « Hier », c'est le passé : on emploie l'imparfait, et avec « ils », l'imparfait se termine par « aient » : ils ri<strong>aient</strong>.`,
  `Regarde le sujet : c'est ⟦Tu⟧ « tu ». Avec « tu », le verbe se termine par un « s » : tu fai<strong>s</strong>. Le « t » est pour « il » : il fait.`,
  `Regarde le sujet : c'est ⟦Elles⟧ « elles ». Le verbe « faire » est un peu spécial : avec « elles », on écrit « elles f<strong>ont</strong> ».`,
  `Demande-toi : qui est-ce qui dort ? Il y en a deux : ⟦chien⟧ mon chien et ⟦chat⟧ mon chat. Deux animaux, c'est « ils » : tu écris « ils dorm<strong>ent</strong> ».`,
  `Demande-toi : qui est-ce qui raconte ? C'est ⟦maître⟧ « le maître », on peut dire « il ». Avec « il », le verbe se termine par un « e » : il racont<strong>e</strong>.`,
  quiEst('mange dans le pré', 'vaches', 'elles', 'Avec « elles », le verbe prend « ent » : elles mang<strong>ent</strong>.'),
  `Regarde le sujet : c'est ⟦Nous⟧ « nous ». Avec « nous », le verbe se termine par « ons » : nous mett<strong>ons</strong>.`,
  `Regarde le sujet : c'est ⟦Vous⟧ « vous ». Avec « vous », le verbe se termine par « ez » : vous cri<strong>ez</strong>.`,
  `Regarde le sujet : c'est ⟦Je⟧ « je ». Le verbe « aller » est très irrégulier : je vais, tu vas, il va. Avec « je », tu écris donc « vai<strong>s</strong> ».`,
  `Demande-toi : qui fait du vélo ? ⟦amis⟧ « Mes amis et moi ». Quand il y a « moi » dans le sujet, on peut tout remplacer par « nous » : nous fais<strong>ons</strong>.`,
  `Ici, le sujet est placé après le verbe. Demande-toi : qui est-ce qui chante ? Ce sont ⟦oiseaux⟧ « deux oiseaux », on peut dire « ils ». Le verbe prend donc « ent » : ils chant<strong>ent</strong>.`,
  `Demande-toi : qui est-ce qui mange ? Il y en a deux : ⟦chien⟧ le chien et ⟦chat⟧ le chat. Deux animaux, c'est « ils » : le verbe prend « ent ». Tu écris « ils mang<strong>ent</strong> ».`,
]);

/* --- Règle 3 : l'adjectif et le nom s'accordent --- */
const avecNom = (nom, genre, fin) => `L'adjectif s'accorde avec le nom qu'il décrit. Ici, il décrit ⟦${nom}⟧ « ${nom} », ${genre}. ${fin}`;
reecrit(B_R3CE, [
  avecNom('chats', 'qui sont plusieurs : c\'est un pluriel', 'Au pluriel, l\'adjectif prend un « s » : des chats noir<strong>s</strong>.'),
  avecNom('robe', 'qui est un nom féminin : on dit « une » robe', 'Au féminin, l\'adjectif prend un « e » : une robe bleu<strong>e</strong>.'),
  `Ici, c'est le nom qu'il faut accorder. Le petit mot ⟦les⟧ « les » montre qu'il y en a plusieurs : c'est un pluriel. Le nom prend donc un « s » : les petites fille<strong>s</strong>.`,
  avecNom('chevaux', 'qui sont plusieurs', 'Au pluriel, « beau » ne prend pas un « s » mais un « x » : des beau<strong>x</strong> chevaux, comme des oiseaux.'),
  avecNom('maison', 'qui est un nom féminin : on dit « une » maison', 'Au féminin, l\'adjectif prend un « e » : une grand<strong>e</strong> maison. Écoute : avec le « e », on entend le « d » !'),
  avecNom('arbres', 'au masculin pluriel', 'L\'adjectif prend donc un « s » : les grand<strong>s</strong> arbres.'),
  avecNom('fleurs', 'qui sont plusieurs', 'L\'adjectif prend donc un « s » : des fleurs jaune<strong>s</strong>. Attention : « jaunent » n\'existe pas, ce serait un verbe !'),
  `Ici, le nom ⟦gâteau⟧ « gâteau » est au masculin singulier : il n'y a qu'un gâteau. Pourtant, « délicieux » se termine par un « x ». C'est sa façon de s'écrire, même au singulier : délicieu<strong>x</strong>.`,
  `Il y en a plusieurs : c'est un pluriel. Les noms qui se terminent par « eau » prennent un « x » au pluriel, et pas un « s » : des chapeau<strong>x</strong>, comme des gâteaux et des bateaux.`,
  `Il y en a plusieurs : c'est un pluriel. D'habitude, les noms en « ou » prennent un « s ». Mais sept noms prennent un « x » : bijou, caillou, chou, genou, hibou, joujou et pou. Tu écris donc des bijou<strong>x</strong>.`,
  `Il y en a plusieurs : c'est un pluriel. Beaucoup de noms qui se terminent par « al » font « aux » au pluriel : un cheval, des chev<strong>aux</strong>.`,
  avecNom('amies', 'au féminin pluriel : ce sont des filles, et elles sont plusieurs', 'L\'adjectif prend donc un « e » pour le féminin, et un « s » pour le pluriel : mes meilleur<strong>es</strong> amies.'),
  avecNom('voiture', 'qui est un nom féminin : on dit « une » voiture', 'L\'adjectif prend donc un « e » : une petit<strong>e</strong> voiture.'),
  avecNom('yeux', 'au masculin pluriel', 'L\'adjectif prend donc un « s » : des yeux vert<strong>s</strong>.'),
  avecNom('neige', 'qui est un nom féminin : on dit « la » neige', 'Au féminin, « blanc » change beaucoup : il devient « blan<strong>che</strong> ».'),
  avecNom('soupe', 'qui est un nom féminin : on dit « une » soupe', 'L\'adjectif prend donc un « e » : une soupe chaud<strong>e</strong>.'),
  `Il y en a plusieurs : c'est un pluriel. Les noms en « eau » prennent un « x » au pluriel : des gâteau<strong>x</strong>, comme des chapeaux.`,
  `Il y en a plusieurs : c'est un pluriel. Mais le nom « souris » se termine déjà par un « s ». Les noms terminés par « s », « x » ou « z » ne changent pas au pluriel : une souris, des souri<strong>s</strong>.`,
  `L'adjectif décrit ⟦souliers⟧ « souliers ». « Vieux » se termine toujours par un « x », au singulier comme au pluriel : un vieux soulier, des vieu<strong>x</strong> souliers.`,
  avecNom('nouvelle', 'qui est un nom féminin : une nouvelle', 'Au féminin, « bon » double son « n » et prend un « e » : bo<strong>nne</strong>.'),
  `Attention, l'adjectif est placé après le verbe ⟦=sont⟧ « être ». Il s'accorde quand même avec le sujet. Qui est content ? Ce sont ⟦élèves⟧ « les élèves », au masculin pluriel : tu écris « content<strong>s</strong> ».`,
  `L'adjectif est placé après le verbe ⟦=est⟧ « être ». Il s'accorde avec le sujet. Qu'est-ce qui est ouvert ? C'est ⟦porte⟧ « la porte », un nom féminin : tu écris « ouvert<strong>e</strong> ».`,
  avecNom('pommes', 'qui sont plusieurs', 'L\'adjectif prend donc un « s » : des pommes rouge<strong>s</strong>.'),
  avecNom('fille', 'qui est un nom féminin : on dit « une » fille', 'L\'adjectif prend donc un « e » : une joli<strong>e</strong> fille.'),
  avecNom('tarte', 'qui est un nom féminin : on dit « une » tarte', 'L\'adjectif prend donc un « e » : une tarte sucré<strong>e</strong>.'),
  avecNom('jouets', 'qui sont plusieurs', 'Au pluriel, « nouveau » prend un « x », comme « beau » : des nouveau<strong>x</strong> jouets.'),
  avecNom('chemise', 'qui est un nom féminin : on dit « une » chemise', 'Au féminin, « blanc » devient « blan<strong>che</strong> ».'),
  avecNom('chiens', 'qui sont plusieurs', '« Gros » se termine déjà par un « s » : il ne change pas au pluriel. Tu écris « les gros chiens ».'),
  `Il y en a plusieurs : c'est un pluriel. Comme « cheval », les noms en « al » font souvent « aux » : un journal, des journ<strong>aux</strong>.`,
  `L'adjectif est placé après le verbe ⟦=sont⟧ « être ». Il s'accorde avec le sujet. Qu'est-ce qui est mûr ? Ce sont ⟦cerises⟧ « les cerises », au féminin pluriel : un « e » et un « s », mûr<strong>es</strong>.`,
]);

/* --- Règle 5 : ses ou ces ? --- */
const montre = (quoi) => `Pour choisir entre « ses » et « ces », demande-toi si on montre quelque chose. Ici, on montre ${quoi} : on pourrait dire « ${quoi.replace(/^les /, 'ces ')}-là ». Tu écris donc « ces », avec un « c », comme dans « ce » et « cette ».`;
const sesDe = (quoi, de, nom) => `Pour choisir entre « ses » et « ces », demande-toi à qui sont ${quoi}. Ce sont ${quoi} ${de} ⟦${nom}⟧ ${nom} : les siens. Tu écris donc « ses », avec un « s », comme dans « son » et « sa ».`;
reecrit(B_R5CE, [
  sesDe('les pattes', 'du', 'chat'),
  montre('les nuages'),
  sesDe('les jouets', 'de', 'Léo'),
  montre('les chaussettes'),
  sesDe('les lunettes', 'de', 'Mamie'),
  montre('les fleurs'),
  sesDe('les petits', 'de', "l'oiseau").replace("⟦l'oiseau⟧ l'oiseau", "l'⟦oiseau⟧oiseau"),
  montre('les chiens'),
  sesDe('les crayons', 'de', 'Lina'),
  montre('les bonbons'),
  sesDe('les soldats', 'du', 'roi'),
  montre('les étoiles'),
  sesDe('les os', 'du', 'chien'),
  montre('les livres'),
  sesDe('les lunettes', 'de', 'frère').replace('de ⟦frère⟧ frère', 'de ⟦frère⟧ mon frère'),
  sesDe('les carottes', 'du', 'lapin'),
  montre('les oiseaux'),
  sesDe('les clés', 'de', 'Papa').replace('⟦Papa⟧ Papa', '⟦Papa⟧ papa'),
  montre('les gâteaux'),
  sesDe('les bottes', 'de', 'Lina'),
  montre('les bateaux'),
  sesDe('les bras', 'du', 'bébé'),
  montre('les enfants'),
  sesDe('les vaches', 'du', 'fermier'),
  montre('les ciseaux'),
  sesDe('les dents', 'du', 'loup'),
  montre('les musiciens'),
  sesDe('les affaires', 'de', 'Léo'),
  `Pour choisir entre « ses » et « ces », demande-toi si on montre quelque chose. Ici, on montre un moment : ces jours-ci, les jours où nous sommes. Tu écris donc « ces », avec un « c ».`,
  sesDe('les tomates', 'de', 'voisine').replace('de ⟦voisine⟧ voisine', 'de ⟦voisine⟧ ma voisine'),
]);
/* ============================================================
   v13 : CM1 – CM2 · LES EXPLICATIONS DES RÈGLES, DITES COMME UN PROFESSEUR À L'ORAL
   ⟦mot⟧ : flèche de ce mot vers la réponse ; ⟦=mot⟧ : le mot est souligné quand la voix le signale.
   ============================================================ */

reecrit(B_HOMO2, [
  `Ici, on te propose un choix : du thé, ou bien du café. Quand tu peux dire « ou bien », tu écris « ou », sans accent.`,
  `Ici, on demande un lieu : dans quel endroit habites-tu ? Quand le mot parle d'un lieu, tu écris « où », avec un accent. Essaie de dire « ou bien » : ça ne marche pas.`,
  `Le mot parle d'un lieu : la maison dans laquelle je suis né. Pour un lieu, tu écris « où », avec un accent sur le « u ».`,
  `Ici, le mot indique un endroit : tu pourrais dire « pose ton sac ici ». Quand on peut le remplacer par « ici », on écrit « là », avec un accent.`,
  `Le mot est placé devant le nom ⟦route⟧ « route » : tu pourrais dire « une route ». C'est un petit déterminant, et il s'écrit « la », sans accent.`,
  `Essaie de dire « l'avait » à la place : « il l'avait oubliée au parc », ça marche ! C'est donc « l' », qui remplace la trottinette, suivi du verbe avoir : tu écris « l'a ».`,
  `Ici, le mot veut dire « pas beaucoup » : j'ai peu de temps. C'est le contraire de « beaucoup », et il s'écrit « peu », sans « t » ni « x ».`,
  `Essaie de dire « pouvait » à la place : « il pouvait venir demain », ça marche ! C'est le verbe pouvoir avec ⟦Il⟧ « il » : tu écris « peu<strong>t</strong> », avec un « t ».`,
  `C'est le verbe pouvoir. Regarde le sujet : c'est ⟦Tu⟧ « tu ». Avec « tu », le verbe pouvoir s'écrit avec un « x » : tu peu<strong>x</strong>, comme « je peux ».`,
  `Ici, « leur » est placé devant le nom ⟦chambre⟧ « chambre ». Chaque enfant a une seule chambre : le nom est au singulier, donc « leur » reste au singulier, sans « s ».`,
  `Ici, « leur » est placé devant le nom ⟦petits⟧ « petits », qui est au pluriel : les oiseaux ont plusieurs petits. Devant un nom au pluriel, « leur » prend un « s » : leur<strong>s</strong> petits.`,
  `Regarde bien : « leur » est placé devant le verbe ⟦=ai⟧ « ai ». Il veut dire « à eux » : je leur ai raconté, c'est-à-dire j'ai raconté à eux. Placé devant un verbe, « leur » ne prend jamais de « s ».`,
  `Le mot sert à dire « pas ceci, et pas cela » : ni le froid, ni la pluie. Dans ce cas, tu écris « ni », en un seul mot.`,
  `Ici, il y a deux petits mots : « ne », qui fait la négation, et « y », qui veut dire « là-bas ». Je ne vais pas là-bas, je n'y vais pas. Tu écris donc « n'y », avec une apostrophe.`,
  `Essaie de mettre « il » à la place de « elle » : « je crois qu'il est parti », ça marche ! C'est donc « que » suivi du pronom « elle » : tu écris « qu'elle », avec une apostrophe.`,
  `Ici, le mot est placé devant le nom ⟦journée⟧ « journée », et il sert à s'exclamer. « Journée » est un nom féminin : une journée. Tu écris donc « quel<strong>le</strong> ».`,
  `Le mot veut dire le contraire de « avec » : il est parti, et il n'a pas dit au revoir. Tu écris « sans », en un seul mot.`,
  `Essaie de dire « je m'en approche » : ça marche ! Il y a donc deux petits mots, « se » et « en » : il s'approche d'elle, il s'en approche. Tu écris « s'en », avec une apostrophe.`,
  `Demande-toi à qui sont les affaires. Ce sont les miennes : tu écris « mes », comme « mon » et « ma ».`,
  `Le mot sert à opposer deux idées : il fait beau, et pourtant il fait froid. Pour une opposition, tu écris « mais ».`,
  `Essaie de dire « mettait » à la place : « il mettait la table », ça marche ! C'est le verbe mettre avec ⟦Il⟧ « il » : tu écris « me<strong>t</strong> », avec un « t ».`,
  `Essaie de dire « avait » : « on avait mangé des crêpes », ça marche ! C'est le verbe avoir. Avec ⟦On⟧ « on », le verbe se met au singulier, comme avec « il » : on « a », sans accent.`,
  `Essaie de dire « étaient » : « ils étaient partis tôt », ça marche ! C'est le verbe être, avec ⟦Ils⟧ « ils » : tu écris « sont », avec un « t ».`,
  `Essaie de dire « avaient » : « mes amis avaient gagné », ça marche ! C'est le verbe avoir, avec ⟦amis⟧ « mes amis » : tu écris « ont ».`,
  `On cherche un endroit : l'endroit où est mon livre. Pour un lieu, tu écris « où », avec un accent. « Ou bien » ne marcherait pas.`,
  `On propose un choix : la mer, ou bien la montagne. Quand tu peux dire « ou bien », tu écris « ou », sans accent.`,
  `Le mot veut dire « pas beaucoup » : nous avons peu de pain. Tu écris « peu », sans « t » ni « x ».`,
  `Essaie de dire « l'avait » : « le chien l'avait poursuivi », ça marche ! « L' » remplace le chat, et « a » est le verbe avoir. Tu écris donc « l'a ».`,
  `« Leur » est placé devant le nom ⟦cartables⟧ « cartables », au pluriel : ils ont chacun un cartable, cela fait plusieurs cartables. Tu peux dire « ses cartables » : tu écris donc « leur<strong>s</strong> », avec un « s ».`,
  `Ici, on dit qu'il n'y a pas de vent. Il y a deux petits mots : « ne », pour la négation, et « y ». Tu écris donc « n'y », avec une apostrophe.`,
]);

/* --- Règle 1 au CM : é, er, ez, ou l'imparfait --- */
const vendreCM = (phrase, signal, apres) => `Pour choisir entre « é » et « er », remplace le verbe par « vendre » ou « vendu ». Ici, on dit ${signal ? `⟦=${signal}⟧` : ''}« ${phrase} » : c'est l'infinitif, tu écris donc « er ».${apres ? ` ${apres}` : ''}`;
const venduCM = (phrase, signal, apres) => `Pour choisir entre « é » et « er », remplace le verbe par « vendre » ou « vendu ». Ici, on dit ${signal ? `⟦=${signal}⟧` : ''}« ${phrase} » : c'est le participe passé, tu écris donc « é ».${apres ? ` ${apres}` : ''}`;
reecrit(B_R1CM, [
  `La phrase raconte une action qui était en train de se passer quand une autre l'a interrompue : je regardais un film, et le téléphone a sonné. Pour une action qui dure dans le passé, on emploie l'imparfait. Avec ⟦je⟧ « je », l'imparfait se termine par « ais » : je regard<strong>ais</strong>.`,
  venduCM('nous avons vendu', 'avons'),
  `Regarde le sujet : c'est ⟦Vous⟧ « vous ». Le verbe est conjugué avec « vous », donc il se termine par « ez » : vous parl<strong>ez</strong>.`,
  vendreCM('je vous entends vendre', 'entends'),
  `Cette phrase donne un ordre à plusieurs personnes, ou poliment à une seule : on parle à « vous ». C'est l'impératif, et avec « vous », le verbe se termine par « ez » : ferm<strong>ez</strong>.`,
  `Remplace par « vendu » : « elle était vendue », ça marche. C'est donc le participe passé. Comme il est employé avec le verbe ⟦=était⟧ être, il s'accorde avec le sujet ⟦Elle⟧ « elle », au féminin : tu écris « plongé<strong>e</strong> ».`,
  `La phrase parle d'une habitude d'autrefois : les enfants allaient à pied, tous les jours. Pour une habitude dans le passé, on emploie l'imparfait. Avec ⟦enfants⟧ « les enfants », c'est-à-dire « ils », l'imparfait se termine par « aient » : ils all<strong>aient</strong>.`,
  vendreCM('il faut vendre', 'faut'),
  `Le chien était en train d'aboyer quand le facteur est arrivé : c'est une action qui dure dans le passé, à l'imparfait. Tu peux dire « il vendait ». Avec ⟦chien⟧ « le chien », c'est-à-dire « il », l'imparfait se termine par « ait » : il aboy<strong>ait</strong>.`,
  `Remplace par « vendu » : « les feuilles vendues », ça marche. C'est un participe passé, employé ici comme un adjectif. Il s'accorde donc avec ⟦feuilles⟧ « feuilles », au féminin pluriel : séché<strong>es</strong>.`,
  vendreCM("j'ai envie de vendre", 'de'),
  venduCM('tu as vendu', 'as'),
  `Pendant que tu jouais, je rangeais : ce sont deux actions qui durent en même temps, dans le passé. On emploie l'imparfait. Avec ⟦tu⟧ « tu », l'imparfait se termine par « ais » : tu jou<strong>ais</strong>.`,
  vendreCM('nous allons vendre', 'allons'),
  venduCM('il a été vendu', 'été'),
  vendreCM('sans vendre', 'Sans', "Retiens-le : après « sans », le verbe est toujours à l'infinitif."),
  vendreCM("je l'ai entendu vendre", 'entendu'),
  venduCM("il s'est vendu", 'est'),
  vendreCM('elle aime vendre', 'aime'),
  venduCM('ils ont vendu', 'ont'),
  `Quand j'étais petit, je tombais souvent : c'est une habitude dans le passé. On emploie l'imparfait. Avec ⟦je⟧ « je », il se termine par « ais » : je tomb<strong>ais</strong>.`,
  venduCM('elle a vendu', 'a'),
  vendreCM('va vendre', 'Va'),
  vendreCM('arrête de vendre', 'de'),
  vendreCM('il est parti sans vendre', 'sans', "Après « sans », le verbe est toujours à l'infinitif."),
  `Regarde le sujet : c'est ⟦Vous⟧ « vous ». Le verbe est conjugué avec « vous », donc il se termine par « ez » : vous essuy<strong>ez</strong>.`,
  `Les élèves étaient en train de travailler quand la cloche a sonné : c'est une action qui dure dans le passé, à l'imparfait. Avec ⟦élèves⟧ « les élèves », c'est-à-dire « ils », l'imparfait se termine par « aient » : ils travaill<strong>aient</strong>.`,
  venduCM('avez-vous vendu', 'Avez-vous'),
  `Remplace par « vendre » : « vous allez vendre le train », ça marche. C'est donc l'infinitif, en « er ». Attention au piège : le verbe conjugué avec « vous », c'est ⟦=allez⟧ « allez » ; le second verbe reste à l'infinitif.`,
  `Remplace par « vendu » : « les maisons vendues », ça marche. C'est un participe passé, employé comme un adjectif. Il s'accorde avec ⟦maisons⟧ « maisons », au féminin pluriel : situé<strong>es</strong>.`,
  `Pendant les vacances, nous allions à la pêche : c'est une habitude dans le passé, à l'imparfait. Avec ⟦nous⟧ « nous », l'imparfait se termine par « ions » : nous all<strong>ions</strong>.`,
]);

/* --- Règle 2 au CM : le verbe et son sujet, même quand il se cache --- */
reecrit(B_R2CM, [
  `Le sujet du verbe est « qui ». Mais « qui » remplace un autre mot : il remplace ⟦parents⟧ « mes parents ». Ce sont mes parents qui préparent, c'est-à-dire « ils » : le verbe prend « ent ». Tu écris « prépar<strong>ent</strong> ».`,
  `Le sujet du verbe est « qui », et « qui » remplace ⟦moi⟧ « moi ». C'est donc comme si on disait « je » : je fais la vaisselle. Tu écris « fai<strong>s</strong> », avec un « s ».`,
  `Attention au piège ! Le mot « les » est placé juste devant le verbe, mais ce n'est pas le sujet : il remplace « mes cousins ». Qui voit ? C'est ⟦je⟧ « je ». Le verbe s'accorde avec « je » : je voi<strong>s</strong>.`,
  `Attention au piège ! Le mot « les » est juste devant le verbe, mais il remplace « les bonbons ». Ce n'est pas le sujet. Qui mange ? C'est ⟦il⟧ « il ». Le verbe s'accorde avec « il » : il mang<strong>e</strong>.`,
  `Ici, le sujet est placé après le verbe. Demande-toi : qu'est-ce qui sonne ? Ce sont ⟦cloches⟧ « les cloches », on peut dire « elles ». Le verbe prend donc « ent » : elles sonn<strong>ent</strong>.`,
  `Attention au piège ! Qui aboie ? Ce ne sont pas les voisins, c'est ⟦chien⟧ « le chien ». Un seul chien, c'est « il » : tu écris « il aboi<strong>e</strong> ».`,
  `Demande-toi : qui aboie ? Ce sont ⟦chiens⟧ « les chiens », plusieurs chiens : c'est « ils ». Le verbe prend « ent » : ils aboi<strong>ent</strong>.`,
  `« Tout le monde » parle de beaucoup de gens, mais pour la grammaire, c'est un sujet au singulier, comme « il ». Tu écris donc ⟦monde⟧ « tout le monde est content ».`,
  `Demande-toi : qui crie ? Le mot le plus important du sujet, c'est ⟦foule⟧ « la foule ». « Des supporteurs » ne fait que la préciser. « La foule », c'est « elle », au singulier : elle cri<strong>e</strong>.`,
  `« Toi et ta sœur », c'est deux personnes à qui l'on parle : on peut les remplacer par ⟦vous⟧ « vous ». Avec « vous », le verbe être donne « vous êtes ».`,
  `Regarde le sujet : c'est ⟦nous⟧ « nous », et « demain » annonce le futur. Au futur, avec « nous », le verbe se termine par « rons » : nous partir<strong>ons</strong>.`,
  `Demande-toi : qui présenta l'exposé ? Ce sont ⟦élèves⟧ « les élèves », c'est-à-dire « ils ». Au passé simple, avec « ils », le verbe se termine par « èrent » : ils présent<strong>èrent</strong>.`,
  `« Mon frère et moi » : quand il y a « moi » dans le sujet, on peut tout remplacer par « nous ». Avec ⟦moi⟧ « nous », le verbe se termine par « ons » : nous jou<strong>ons</strong>.`,
  `Regarde le sujet : c'est ⟦Vous⟧ « vous ». Le verbe « faire » est irrégulier : avec « vous », on dit « vous faites ». Ne dis jamais « vous faisez » : ça n'existe pas !`,
  `Regarde le sujet : c'est ⟦Je⟧ « je ». Avec « je », le verbe savoir s'écrit avec un « s » : je sai<strong>s</strong>. Le « t » est pour « il » : il sait.`,
  `Le sujet, c'est ⟦Il⟧ « il ». Avec « il », le verbe faire s'écrit avec un « t » : il fai<strong>t</strong> beau.`,
  `Attention, c'est un piège ! Qu'est-ce qui sent bon ? Ce ne sont pas « tu » ni « m' », ce sont ⟦fleurs⟧ « les fleurs ». Le sujet est loin du verbe, mais c'est lui qui commande : elles sent<strong>ent</strong>.`,
  `Il y a deux personnes dans le sujet : ⟦Paul⟧ Paul et ⟦Lina⟧ Lina. Même avec « ni », cela fait deux sujets, donc un pluriel : ils peuv<strong>ent</strong>.`,
  `Attention, c'est un piège ! Qu'est-ce qui tombe ? Ce n'est pas l'arbre, ce sont ⟦feuilles⟧ « les feuilles ». C'est « elles » : le verbe prend « ent », tomb<strong>ent</strong>.`,
  `Regarde le sujet : c'est ⟦Nous⟧ « nous ». Avec « nous », le verbe se termine par « ons » : nous répar<strong>ons</strong>.`,
  `Regarde le sujet : c'est ⟦Tu⟧ « tu ». Avec « tu », le verbe se termine toujours par un « s » : tu arrive<strong>s</strong>.`,
  `Demande-toi : qui déjeune ? Ce sont ⟦élèves⟧ « les élèves ». « De la classe » ne fait que préciser. C'est « ils » : le verbe prend « ent », déjeun<strong>ent</strong>.`,
  `Il y a deux personnes dans le sujet : ⟦père⟧ mon père et ⟦mère⟧ ma mère. Deux personnes, c'est « ils ». Le verbe aller donne « ils vont ».`,
  `Attention, c'est un piège ! Qu'est-ce qui berce le bébé ? Ce ne sont pas les vagues, c'est ⟦bruit⟧ « le bruit ». « Des vagues » ne fait que préciser. C'est « il » : il berc<strong>e</strong>.`,
  `Attention au piège : « les » est juste devant le verbe, mais il remplace « ses livres ». Ce n'est pas le sujet. Qui lit ? C'est ⟦Lina⟧ Lina, c'est-à-dire « elle » : elle li<strong>t</strong>.`,
  `Attention au piège : « leur » est juste devant le verbe, mais il veut dire « à mes amis ». Ce n'est pas le sujet. Qui écrit ? C'est ⟦je⟧ « je » : j'écri<strong>s</strong>, avec un « s ».`,
  `Ici, le sujet est placé après le verbe. Demande-toi : qui coasse ? Ce sont ⟦grenouilles⟧ « des grenouilles », c'est-à-dire « elles ». Le verbe prend « ent » : elles coass<strong>ent</strong>.`,
  `Le sujet du verbe est « qui », et « qui » remplace ⟦toi⟧ « toi ». C'est comme si on disait « tu » : tu as raison. Tu écris donc « as », avec un « s ».`,
  `« Chacun » veut dire « chaque personne, une par une ». C'est un sujet au singulier, comme « il ». Tu écris donc ⟦Chacun⟧ « chacun rang<strong>e</strong> ».`,
  `Demande-toi : qui monte ? Le mot important du sujet, c'est ⟦troupeau⟧ « le troupeau ». « De moutons » ne fait que préciser. Un troupeau, c'est « il » : il mont<strong>e</strong>.`,
]);

/* --- Règle 3 au CM : l'adjectif s'accorde avec le nom, même de loin --- */
const adjNom = (nom, genre, fin) => `Demande-toi quel nom l'adjectif décrit. Ici, il décrit ⟦${nom}⟧ « ${nom} », ${genre}. ${fin}`;
reecrit(B_R3CM, [
  `L'adjectif est un peu loin du nom, mais demande-toi : qu'est-ce qui était mouillé ? Ce sont ⟦rues⟧ « les rues », au féminin pluriel. L'adjectif prend donc un « e » et un « s » : mouillé<strong>es</strong>.`,
  `L'adjectif est placé après le verbe ⟦=est⟧ « être ». Il s'accorde avec le sujet. Qu'est-ce qui est amusant ? C'est ⟦histoire⟧ « cette histoire », un nom féminin singulier : amusant<strong>e</strong>.`,
  `Après le verbe ⟦=sont⟧ « être », l'adjectif s'accorde avec le sujet. Qui est grand ? Ce sont ⟦sœurs⟧ « mes deux sœurs », au féminin pluriel : grand<strong>es</strong>.`,
  `L'adjectif décrit deux noms à la fois : ⟦yeux⟧ les yeux et ⟦cheveux⟧ les cheveux. Ce sont deux noms masculins : l'adjectif se met au masculin pluriel, noir<strong>s</strong>.`,
  `L'adjectif décrit deux noms : ⟦jupe⟧ une jupe, qui est féminin, et ⟦pull⟧ un pull, qui est masculin. Retiens bien cette règle : dès qu'il y a un masculin dans le groupe, l'adjectif se met au masculin pluriel. Tu écris donc « blanc<strong>s</strong> ».`,
  `« Quatre » est un nombre. Les nombres comme deux, trois, quatre, cinq ne s'accordent jamais : ils ne prennent pas de « s », même devant un nom au pluriel. Tu écris donc « les quatre saisons ».`,
  `La couleur est faite de deux mots : « vert » et « clair ». Quand une couleur est composée de deux mots, elle ne s'accorde pas : des robes d'un vert clair. Tu écris donc « vert clair », sans « e » ni « s ».`,
  `« Marron » est d'abord le nom d'un fruit, la châtaigne. Quand un nom de fruit ou de chose sert de couleur, il ne s'accorde pas : des chaussures couleur de marron. Tu écris donc « marron », sans « s ». Seules quelques couleurs font exception, comme « rose » et « mauve ».`,
  `« Rose » est le nom d'une fleur, mais c'est une exception : il s'accorde comme un adjectif ordinaire. Il décrit ⟦jupes⟧ « jupes », au pluriel, donc il prend un « s » : rose<strong>s</strong>.`,
  `L'adjectif décrit ⟦neige⟧ « la neige », un nom féminin. Au féminin, « frais » change beaucoup : il devient « fraî<strong>che</strong> », avec un accent circonflexe sur le « i ».`,
  adjNom('journaux', 'au masculin pluriel', 'Les adjectifs qui se terminent par « al » font souvent « aux » au masculin pluriel, comme les noms : un journal local, des journaux loc<strong>aux</strong>.'),
  adjNom('vœux', 'qui sont plusieurs : c\'est un pluriel', 'L\'adjectif prend donc un « s » : des vœux sincère<strong>s</strong>.'),
  `L'adjectif est placé juste après le nom ⟦lionnes⟧ « lionnes », qu'il décrit. Les lionnes sont des femelles, et elles sont plusieurs : féminin pluriel. Tu écris « repu<strong>es</strong> ».`,
  adjNom('bateaux', 'au masculin pluriel', '« Vieux » se termine déjà par un « x » : il ne change pas. Retiens aussi que devant une voyelle, on dit « un vieil arbre ».'),
  adjNom('nouvelle', 'un nom féminin singulier : une nouvelle', 'L\'adjectif prend donc un « e » : mauvais<strong>e</strong>.'),
  adjNom('pommes', 'au féminin pluriel', 'L\'adjectif prend un « e » et un « s » : mûr<strong>es</strong>.'),
  adjNom('fleurs', 'au féminin pluriel', 'L\'adjectif prend un « e » et un « s » : fané<strong>es</strong>.'),
  adjNom('pantalons', 'au masculin pluriel', 'L\'adjectif prend donc seulement un « s » : bleu<strong>s</strong>.'),
  adjNom('chevaux', 'qui sont plusieurs', 'L\'adjectif prend un « s » : sauvage<strong>s</strong>.'),
  adjNom('vacances', 'un nom féminin pluriel : on dit « les » vacances', 'L\'adjectif prend un « e » et un « s » : grand<strong>es</strong>.'),
  `Après le verbe ⟦=est⟧ « être », l'adjectif s'accorde avec le sujet. Qui est heureux ? C'est ⟦grand-mère⟧ « ma grand-mère », un nom féminin : « heureux » devient « heureu<strong>se</strong> ».`,
  adjNom('hiboux', 'au masculin pluriel', '« Gris » se termine déjà par un « s » : il ne change pas au masculin pluriel. Tu écris « gris ».'),
  adjNom('rois', 'au masculin pluriel', 'L\'adjectif prend un « s » : les premier<strong>s</strong> rois.'),
  adjNom('voix', 'un nom féminin : une voix', 'Au féminin, « doux » devient « dou<strong>ce</strong> », avec un « c ».'),
  `Après le verbe ⟦=sont⟧ « être », l'adjectif s'accorde avec le sujet ⟦gâteaux⟧ « ces gâteaux », au masculin pluriel. Mais « délicieux » se termine déjà par un « x » : il ne change pas.`,
  `« Orange » est d'abord le nom d'un fruit. Quand un nom de fruit sert de couleur, il ne s'accorde pas : des chemises couleur d'orange. Tu écris donc « orange », sans « s », comme « marron ».`,
  `L'adjectif décrit deux noms : ⟦lettre⟧ une lettre, au féminin, et ⟦colis⟧ un colis, au masculin. Dès qu'il y a un masculin dans le groupe, l'adjectif se met au masculin pluriel : lourd<strong>s</strong>.`,
  adjNom('récits', 'au masculin pluriel', 'Les adjectifs en « al » font « aux » au masculin pluriel : un récit original, des récits origin<strong>aux</strong>.'),
  adjNom('lunettes', 'au féminin pluriel', 'Au féminin, « neuf » devient « neuve », comme « vif » devient « vive ». Avec le pluriel : neuve<strong>s</strong>.'),
  `L'adjectif décrit deux noms : ⟦robe⟧ une robe, au féminin, et ⟦chapeau⟧ un chapeau, au masculin. Dès qu'il y a un masculin, l'adjectif se met au masculin pluriel : noir<strong>s</strong>.`,
]);

/* --- Règle 4 au CM : se ou ce ? --- */
const seMe = (phrase, sujet) => `Pour choisir entre « se » et « ce », essaie de dire la phrase avec « je » : « ${phrase} ». Ça marche ! C'est donc un verbe qui se construit avec « me », « te », « se ». Avec ⟦${sujet}⟧ « ${sujet.toLowerCase()} », tu écris « se », avec un « s ».`;
const ceNom = (nom) => `Regarde le mot qui suit : c'est le nom ⟦${nom}⟧ « ${nom} ». Devant un nom, on écrit « ce », avec un « c » : c'est un petit mot qui sert à montrer, comme « cette » ou « ces ».`;
const ceQui = (mot) => `Regarde le mot qui suit : c'est ⟦=${mot}⟧ « ${mot} ». Devant « qui », « que » ou « dont », on écrit toujours « ce », avec un « c » : ce qui, ce que, ce dont. Ici, « ce » veut dire « la chose ».`;
reecrit(B_R4CM, [
  seMe('je me lave les mains', 'Il'),
  ceNom('chien'),
  ceQui('qui'),
  seMe('je me dispute', 'enfants').replace("Avec ⟦enfants⟧ « enfants »", "Avec ⟦enfants⟧ « les enfants »"),
  ceQui('que'),
  ceNom('matin'),
  seMe('je me souviens de mes vacances', 'Elle'),
  `Regarde le mot qui suit : c'est le verbe ⟦=sera⟧ « être ». Devant le verbe être, on écrit « ce », avec un « c » : c'est, ce sera, ce fut. Ici, « ce » veut dire « cela » : cela sera difficile.`,
  ceQui('dont'),
  seMe('je me couche', 'soleil').replace("Avec ⟦soleil⟧ « soleil »", "Avec ⟦soleil⟧ « le soleil »"),
  seMe('je me suis trompé de chemin', 'Ils'),
  `Ici, « ce » veut dire « la chose » : la chose à laquelle je pense. Dans « ce à quoi », on écrit toujours « ce », avec un « c ».`,
  seMe('je me cache', 'chat').replace("Avec ⟦chat⟧ « chat »", "Avec ⟦chat⟧ « le chat »"),
  ceNom('livre'),
  seMe('je me pose', 'oiseaux').replace("Avec ⟦oiseaux⟧ « oiseaux »", "Avec ⟦oiseaux⟧ « les oiseaux »"),
  ceNom('soir'),
  seMe('je me promène', 'Il'),
  seMe('je me brosse les dents', 'Elle'),
  ceNom('garçon'),
  ceNom('pays'),
  seMe('je me lève tôt', 'frère').replace("Avec ⟦frère⟧ « frère »", "Avec ⟦frère⟧ « mon frère »"),
  ceQui('que').replace('⟦=que⟧', '⟦=qu⟧'),
  `Regarde le mot qui suit : c'est le verbe être, ⟦=est⟧ « n'est ». Devant le verbe être, on écrit « ce », avec un « c ». Ici, « ce » veut dire « cela » : cela n'est pas grave.`,
  ceQui('dont'),
  ceQui('qui'),
  seMe('je me suis bien amusé', 'enfants').replace("Avec ⟦enfants⟧ « enfants »", "Avec ⟦enfants⟧ « les enfants »"),
  `Essaie de dire la phrase avec « je » : « il faut que je me dépêche ». Ça marche ! « Se dépêcher » est un verbe qui se construit avec « me », « te », « se ». Tu écris donc « se », avec un « s ».`,
  ceQui('que'),
  `Regarde le mot qui suit : « fut », c'est le verbe ⟦=fut⟧ être, au passé simple. Devant le verbe être, on écrit « ce », avec un « c » : cela fut une belle journée.`,
  seMe('je me demande quelle heure il est', 'Elle'),
]);

/* --- Règle 5 au CM : ses, ces, c'est, s'est --- */
const aLui = (quoi, de, qui) => `Demande-toi à qui sont ${quoi}. Ce sont ${quoi} ${de}⟦${qui}⟧${qui} : les siens. Pour dire « à lui » ou « à elle », tu écris « ses », avec un « s », comme « son » et « sa ».`;
const onMontre = (quoi) => `Ici, on montre ${quoi} : on pourrait dire « ${quoi.replace(/^les /, 'ces ')}-là ». Pour montrer, tu écris « ces », avec un « c », comme « ce » et « cette ».`;
const cetait = (phrase) => `Essaie de dire « cela est » ou « c'était » : « ${phrase} », ça marche ! C'est donc « ce », qui veut dire « cela », suivi du verbe être. Tu écris « c'est », avec un « c ».`;
const seSuis = (phrase, sujet, rien) => `Essaie de dire la phrase avec « je » : « ${phrase} ». On dit « me », donc c'est un verbe qui se construit avec « me », « te », « se ». Avec ⟦${sujet}⟧ ${rien || `« ${sujet.toLowerCase()} »`}, tu écris « s'est », avec un « s ».`;
reecrit(B_R5CM, [
  `Demande-toi à qui sont les livres. Ce sont ses livres à lui, ceux de ⟦Il⟧ « il ». Pour dire « à lui », tu écris « ses », avec un « s », comme « son » et « sa ».`,
  onMontre('les montagnes'),
  cetait("c'était mon meilleur ami"),
  seSuis('je me suis levée tôt', 'Elle'),
  cetait('cela est à toi de jouer'),
  seSuis('je me suis caché sous le lit', 'chat', '« le chat »'),
  aLui('les petits-enfants', 'de ', 'Mamie').replace('de ⟦Mamie⟧Mamie', 'de ⟦Mamie⟧mamie'),
  onMontre('les arbres'),
  seSuis('je me suis blessé en tombant', 'Il'),
  cetait('cela est vraiment trop bon'),
  aLui('les parents', 'de ', 'Paul'),
  `On te demande le premier trou. Essaie de dire « c'était » : « c'était dans ces moments-là », ça marche ! Tu écris donc « c'est », avec un « c ». Au deuxième trou, on montre des moments : ce serait « ces ».`,
  aLui('les oreilles', 'du ', 'chien'),
  onMontre('les chaussures'),
  cetait('cela est la fête'),
  seSuis('je me suis endormi', 'bébé', '« le bébé »'),
  cetait("cela est l'heure de partir"),
  aLui('les amis', 'de ', 'Lina'),
  onMontre('les nuages'),
  seSuis('je me suis couché', 'soleil', '« le soleil »'),
  aLui('les pinceaux', 'du ', 'peintre'),
  cetait('cela est bien'),
  aLui('les plumes', "de l'", 'oiseau').replace("de l'⟦oiseau⟧oiseau", "de l'⟦oiseau⟧oiseau"),
  seSuis('je me suis coupé le doigt', 'frère', '« mon frère »'),
  cetait('cela est mon frère qui a gagné'),
  cetait('cela est pour toi, ce cadeau'),
  seSuis('je me suis trompée de route', 'Elle'),
  onMontre('les enfants'),
  seSuis('je me suis assis à ta place', 'Qui', '« qui »'),
  cetait('cela est vrai'),
]);

/* --- Règle 7 au CM : ai ou ais ? --- */
const futur = (nous, apres) => `Pour choisir entre « ai » et « ais », remplace « je » par « nous ». Ici, on dirait « ${nous} » : c'est le futur, une action qui arrivera à coup sûr. Au futur, avec « je », on écrit « ai », et on entend « é ».${apres ? ` ${apres}` : ''}`;
const condit = (nous, pourquoi) => `Pour choisir entre « ai » et « ais », remplace « je » par « nous ». Ici, on dirait « ${nous} » : c'est le conditionnel. ${pourquoi} Au conditionnel, avec « je », on écrit « ais », et on entend « è ».`;
const imparf = (nous, pourquoi) => `${pourquoi} On emploie l'imparfait : on dirait « ${nous} ». À l'imparfait, avec « je », on écrit « ais ».`;
const pSimple = (pourquoi) => `${pourquoi} On emploie le passé simple. Pour les verbes en « er », le passé simple avec « je » se termine par « ai », sans « s » : je chantai, je fermai.`;
reecrit(B_R7CM, [
  futur('nous irons'),
  condit('nous irions', 'La phrase pose une condition, avec « si » : je n\'irai au cinéma que si j\'ai le temps.'),
  condit('nous voudrions', 'C\'est une demande polie.'),
  futur('nous serons'),
  condit('nous emmènerions', 'La phrase pose une condition, avec « si j\'avais ».'),
  futur('nous deviendrons', 'Ici, « quand je serai grand » annonce bien l\'avenir.'),
  condit('nous mangerions bien une glace', 'C\'est un souhait.'),
  futur('nous serons sages', 'Une promesse parle de ce qui arrivera plus tard.'),
  `Ici, c'est une action courte et soudaine dans un récit au passé : j'entendis un bruit, puis je sortis. On emploie le passé simple, et non l'imparfait. Le verbe « entendre » fait au passé simple « j'entend<strong>is</strong> », comme « nous entendîmes ».`,
  imparf('nous lisions', 'Je lisais tranquillement, et pendant ce temps l\'orage éclata : la lecture, c\'est l\'action qui dure, en arrière-plan.'),
  pSimple('Je fermai la porte, puis je vis le loup : ce sont des actions courtes qui se suivent dans un récit.'),
  imparf('nous passions', 'Chaque été, c\'est une habitude qui se répétait dans le passé.'),
  futur('nous verrons', 'Attention, on ne dit pas « nous verrions », qui serait le conditionnel.'),
  condit('nous achèterions', 'La phrase pose une condition, avec « si j\'étais riche ».'),
  futur('nous finirons', 'La semaine prochaine, c\'est l\'avenir.'),
  condit('nous aimerions bien', 'C\'est un souhait.'),
  futur('nous téléphonerons', 'Demain, c\'est l\'avenir.'),
  futur('nous aurons', 'Dans dix ans, c\'est l\'avenir, et c\'est certain.'),
  futur('nous rentrerons', 'C\'est une promesse pour plus tard.'),
  imparf('nous prenions', 'Tous les matins, c\'est une habitude dans le passé.'),
  condit('nous volerions', 'La phrase pose une condition, avec « si j\'avais des ailes ».'),
  futur('nous apprendrons', 'L\'an prochain, c\'est l\'avenir.'),
  imparf('nous jouions', 'Quand j\'étais petit, c\'est une habitude dans le passé.'),
  pSimple('Soudain, c\'est une action courte qui arrive brusquement dans le récit.'),
  condit('nous aiderions', 'La phrase pose une condition, avec « si tu voulais ».'),
  imparf('nous regardions', 'Pendant des heures, c\'est une action qui dure longtemps dans le passé.'),
  condit('nous serions', 'C\'est une supposition : à ta place, si j\'étais toi.'),
  pSimple('Je me levai, puis je partis : ce sont des actions qui se suivent dans un récit.'),
  condit('nous prendrions', 'C\'est une demande polie.'),
  pSimple('J\'arrivai, puis je frappai : ce sont des actions qui se suivent dans un récit.'),
]);

/* --- Règles 8 et 9 au CM : le participe passé --- */
const etre = (sujet, genre, rep) => `Regarde l'auxiliaire : c'est le verbe ⟦=${sujet[1]}⟧ « être ». Avec « être », le participe passé s'accorde avec le sujet, comme un adjectif. Qui ? ⟦${sujet[0]}⟧ ${sujet[2]}, ${genre}. Tu écris donc « ${rep} ».`;
const avoir = (aux, rep, fin) => `Regarde l'auxiliaire : c'est le verbe ⟦=${aux}⟧ « avoir ». Avec « avoir », le participe passé ne s'accorde pas avec le sujet. Tu écris donc simplement « ${rep} ».${fin ? ` ${fin}` : ''}`;
const fem = (f, m, l) => `Pour trouver la dernière lettre, mets le participe au féminin : on dit « ${f} ». On entend le « ${l} » : tu écris donc « ${m} », avec un « ${l} » muet.`;
reecrit(B_R9CM, [
  etre(['filles', 'sont', '« les filles »'], 'au féminin pluriel', 'parti<strong>es</strong>'),
  etre(['tante', 'est', '« ma tante »'], 'au féminin singulier', 'arrivé<strong>e</strong>'),
  etre(['garçons', 'sont', '« les garçons »'], 'au masculin pluriel', 'allé<strong>s</strong>'),
  avoir('ont', 'chanté', 'Même si « elles » sont des filles, le participe ne change pas.'),
  avoir('a', 'fini', 'Ce n\'est pas « ma sœur » qui commande ici.'),
  `Attention, c'est la règle la plus difficile ! L'auxiliaire est « avoir », mais demande-toi : j'ai mangé quoi ? ⟦l⟧ « l' », c'est-à-dire la tarte. Ce complément est placé avant le verbe : dans ce cas, le participe s'accorde avec lui. « La tarte » est féminin : mangé<strong>e</strong>.`,
  `L'auxiliaire est « avoir ». Demande-toi : j'ai cueilli quoi ? « que », qui remplace ⟦fleurs⟧ « les fleurs ». Ce complément est placé avant le verbe, donc le participe s'accorde avec lui : féminin pluriel, cueilli<strong>es</strong>.`,
  `${avoir('a', 'repeint')} Et ${fem('une porte repeinte', 'repein<strong>t</strong>', 't').replace(/^Pour/, 'pour')}`,
  `${avoir('as', 'appris')} Et ${fem('une leçon apprise', 'appri<strong>s</strong>', 's').replace(/^Pour/, 'pour')}`,
  fem('une chose dite', 'di<strong>t</strong>', 't'),
  fem('une chose prise', 'pri<strong>s</strong>', 's'),
  fem('une porte ouverte', 'ouver<strong>t</strong>', 't'),
  `Attention, il n'y a pas d'auxiliaire ici : ni « avoir » ni « être ». Ce n'est donc pas un participe passé. C'est le verbe « prendre » au passé simple, avec ⟦il⟧ « il » : il pri<strong>t</strong>, avec un « t », comme « il partit ».`,
  `Le verbe « s'amuser » se construit avec « être » : ils se ⟦=sont⟧ sont amusés. Ici, le participe s'accorde avec le sujet ⟦enfants⟧ « les enfants », au masculin pluriel : amusé<strong>s</strong>.`,
  etre(['invités', 'sont', '« les invités »'], 'au masculin pluriel', 'arrivé<strong>s</strong>'),
  avoir('a', 'préparé'),
  etre(['porte', 'est', '« la porte »'], 'au féminin singulier', 'fermé<strong>e</strong>'),
  etre(['Elles', 'sont', '« elles »'], 'au féminin pluriel', 'revenu<strong>es</strong>'),
  avoir('avons', 'vu'),
  `${avoir('a', 'bu')} Au féminin, on dirait « une boisson bue » : on n'entend aucune lettre de plus, donc il n'y a pas de lettre muette.`,
  `${avoir('ont', 'lu')} Au féminin, « une lettre lue » : pas de lettre muette.`,
  `${avoir('a', 'dit')} Et ${fem('une chose dite', 'di<strong>t</strong>', 't').replace(/^Pour/, 'pour')}`,
  `${avoir('ont', 'pris', 'Même si le sujet est « mes sœurs », le participe ne change pas.')} Et ${fem('une chose prise', 'pri<strong>s</strong>', 's').replace(/^Pour/, 'pour')}`,
  `Regarde l'auxiliaire : c'est ⟦=est⟧ « être ». Le participe s'accorde donc avec le sujet ⟦lettre⟧ « la lettre », au féminin : écrit<strong>e</strong>. Et au féminin, on entend bien le « t ».`,
  `${avoir('a', 'fait')} Et ${fem('une chose faite', 'fai<strong>t</strong>', 't').replace(/^Pour/, 'pour')}`,
  `L'auxiliaire est « avoir ». Demande-toi : il a écrit quoi ? « qu' », qui remplace ⟦chanson⟧ « la chanson ». Ce complément est placé avant le verbe, donc le participe s'accorde avec lui, au féminin : écrit<strong>e</strong>.`,
  `L'auxiliaire est « avoir ». Demande-toi : j'ai cueilli quoi ? ⟦les⟧ « les », qui remplace les pommes. Ce complément est placé avant le verbe, donc le participe s'accorde avec lui, au féminin pluriel : cueilli<strong>es</strong>.`,
  `Attention : « a été », c'est le verbe être. Le participe s'accorde donc avec le sujet ⟦fenêtre⟧ « la fenêtre », au féminin : ouvert<strong>e</strong>.`,
  `Le verbe « se réveiller » se construit avec « être » : Lina s'est réveillée elle-même. Le participe s'accorde avec ⟦Lina⟧ Lina, au féminin : réveillé<strong>e</strong>.`,
  `Attention : « a été », c'est le verbe être. Le participe s'accorde donc avec le sujet ⟦maison⟧ « la maison », au féminin : construit<strong>e</strong>. Au féminin, on entend bien le « t ».`,
]);
/* ============================================================
   v13 : 6e – 5e · LES EXPLICATIONS DES RÈGLES, DITES COMME UN PROFESSEUR À L'ORAL
   ⟦mot⟧ : flèche de ce mot vers la réponse ; ⟦=mot⟧ : le mot est souligné quand la voix le signale.
   ============================================================ */

reecrit(B_HOMO3, [
  `Le mot indique un moment : lorsqu'il fait beau, nous sortons. Quand tu peux dire « lorsque », tu écris « quand », avec un « d ».`,
  `Ici, le mot veut dire « en ce qui concerne » : en ce qui me concerne, je reste ici. Dans ce sens, on écrit « quant », avec un « t », et il est toujours suivi de « à », « au » ou « aux ».`,
  `Le petit mot remplace « des bonbons » : je ne veux pas de bonbons, je n'en veux pas. C'est le pronom « en », qui s'écrit « e, n ».`,
  `Ici, il y a deux mots collés par l'apostrophe : « que » et « en ». La phrase veut dire : que penses-tu de cela ? Tu écris donc « qu'en ».`,
  `Le mot veut dire « de préférence » : je choisis le thé de préférence au café. Dans ce sens, tu écris « plutôt », en un seul mot.`,
  `Le mot veut dire le contraire de « plus tard » : il est arrivé avant l'heure prévue. Dans ce sens, tu écris « plus tôt », en deux mots.`,
  `Ici, le mot veut dire « presque », « pas loin de » : il est presque six heures. Dans ce sens, tu écris « près », avec un accent grave et un « s ». « Prêt » voudrait dire « préparé ».`,
  `Ici, le mot veut dire « préparé » : le dîner est préparé, on peut passer à table. Dans ce sens, tu écris « prêt », avec un accent circonflexe et un « t », comme dans « une table prête ».`,
  `Ici, on parle de prairies : un pré, des prés. C'est un nom au pluriel, avec un accent aigu et un « s ».`,
  `« Tous » est placé devant ⟦amis⟧ « ses amis », un nom masculin pluriel. Il s'accorde avec ce nom : tou<strong>s</strong>, avec un « s ».`,
  `« Toute » est placé devant ⟦tarte⟧ « la tarte », un nom féminin singulier. Il s'accorde avec ce nom : tout<strong>e</strong>.`,
  `Ici, « tout » veut dire « tout à fait » : ils sont tout à fait contents. Dans ce sens, c'est un adverbe : il reste invariable, sans « s ».`,
  `« Tout » veut dire « tout à fait » : elles sont tout à fait émues. Devant un adjectif qui commence par une voyelle, comme « émues », il reste invariable. Devant une consonne, on dirait « toutes pâles ».`,
  `C'est le verbe savoir. Regarde le sujet : c'est ⟦Je⟧ « je ». Avec « je », on écrit « je sai<strong>s</strong> », avec un « s ».`,
  `C'est le verbe savoir. Regarde le sujet : c'est ⟦Il⟧ « il ». Avec « il », on écrit « il sai<strong>t</strong> », avec un « t ».`,
  `Regarde le mot qui suit : c'est ⟦=qu⟧ « qu'il ». Devant « que », on écrit toujours « ce », avec un « c » : ce que, c'est-à-dire « la chose que ».`,
  `Le mot « si » est placé devant ⟦=il⟧ « il ». Devant « il », « si » perd son « i » et prend une apostrophe : « s'il ».`,
  `Le petit mot veut dire « à cela » : je pense souvent à ce voyage. C'est le pronom « y ».`,
  `Le mot veut dire « et pas » : il n'a pas faim, et pas soif non plus. On écrit « ni... ni... ».`,
  `Le petit mot remplace ⟦décision⟧ « ta décision », un nom féminin : je respecterai ta décision, je la respecterai. C'est le pronom « la », sans accent.`,
  `« Tous » est placé devant ⟦jours⟧ « les jours », un nom masculin pluriel. Il s'accorde avec ce nom : tou<strong>s</strong>.`,
  `Essaie de dire la phrase avec « je » : « je m'en suis rendu compte ». On dit « m'en », donc ici il y a « se » et « en » : il s'en est rendu compte. Tu écris « s'en ».`,
  `Ici, il y a « ce », qui veut dire « cela », et « en » : cela en est fini. Tu écris donc « c'en », avec un « c ».`,
  `Le petit mot remplace quelque chose dont on a parlé : tu veux encore de cela. C'est le pronom « en ».`,
  `Le mot veut dire « plus » : j'ai plus envie de partir. Dans ce sens, tu écris « davantage », en un seul mot.`,
  `Ici, « avantage » est un nom : un avantage, un atout. Il est précédé de « d' », qui veut dire « de » : pas d'avantage.`,
  `Le mot veut dire « plusieurs », et il est placé devant ⟦livres⟧ « livres », un nom au pluriel. Il s'accorde donc : quelque<strong>s</strong>.`,
  `« Quel que » s'écrit en deux mots devant le verbe « être ». « Quel » s'accorde avec le sujet du verbe, ⟦notes⟧ « tes notes », au féminin pluriel : quel<strong>les</strong> que.`,
  `Le mot veut dire « la même quantité », « le plus possible » : il travaille autant qu'il peut. Tu écris « autant », en un seul mot.`,
  `« Quoi que » veut dire « quelle que soit la chose que » : quelle que soit la chose que tu fasses. Il s'écrit en deux mots : « quoi », puis « que ».`,
]);

/* --- Règle 1 en 6e – 5e --- */
const vendre65 = (phrase, signal, apres) => `Remplace le verbe par « vendre » ou « vendu ». Ici, on dit ${signal ? `⟦=${signal}⟧` : ''}« ${phrase} » : c'est l'infinitif, qui se termine par « er ».${apres ? ` ${apres}` : ''}`;
const vendu65 = (phrase, signal, apres) => `Remplace le verbe par « vendre » ou « vendu ». Ici, on dit ${signal ? `⟦=${signal}⟧` : ''}« ${phrase} » : c'est le participe passé, qui se termine par « é ».${apres ? ` ${apres}` : ''}`;
reecrit(B_R1_65, [
  vendre65('il a commencé à vendre', 'à', "Retiens-le : après « à » et « de », le verbe est toujours à l'infinitif."),
  vendre65("j'ai entendu les oiseaux vendre", 'entendu', "Ici, le second verbe dit ce que font les oiseaux : il reste à l'infinitif."),
  vendu65("elle s'est vendue", 'est', "Comme il est employé avec être, il s'accorde avec le sujet ⟦Elle⟧ « elle », au féminin : réveillé<strong>e</strong>."),
  `Cette phrase donne un ordre à plusieurs enfants : on leur parle en disant « vous ». À l'impératif, avec « vous », le verbe se termine par « ez » : enlev<strong>ez</strong>.`,
  vendre65("on l'a vu vendre", 'vu'),
  vendu65('les fruits vendus', null, "Il est employé comme un adjectif, et il s'accorde avec ⟦fruits⟧ « les fruits », au masculin pluriel : séché<strong>s</strong>."),
  `« Autrefois » annonce une habitude du passé : les paysans cultivaient du blé, année après année. On emploie l'imparfait. Avec ⟦paysans⟧ « les paysans », c'est-à-dire « ils », il se termine par « aient » : cultiv<strong>aient</strong>.`,
  vendre65('il a fini par vendre', 'par', "Après une préposition comme « par », le verbe est à l'infinitif."),
  vendu65('vous avez vendu', 'avez', "Attention : « vous » est le sujet de « avez », pas du participe."),
  `Ici, le trou est l'auxiliaire lui-même : c'est le verbe « avoir », conjugué avec ⟦Vous⟧ « vous ». Avec « vous », le verbe se termine par « ez » : vous av<strong>ez</strong> gagné.`,
  vendre65('je ne sais pas quoi vendre', 'sais'),
  `La phrase décrit le décor, dans le passé : il faisait froid, et la neige tombait. Pour une description qui dure, on emploie l'imparfait. Avec ⟦neige⟧ « la neige », c'est-à-dire « elle », il se termine par « ait » : tomb<strong>ait</strong>.`,
  vendu65("je l'ai vendue", 'ai', "L'auxiliaire est « avoir », mais le complément ⟦l⟧ « l' », qui remplace la lettre, est placé avant : le participe s'accorde avec lui, au féminin. Tu écris « posté<strong>e</strong> »."),
  `Regarde le sujet : c'est ⟦vous⟧ « vous », placé après le verbe parce que c'est une question. Avec « vous », le verbe se termine par « ez » : pleur<strong>ez</strong>.`,
  vendre65('elle se mit à vendre', 'à', "Après « à », le verbe est toujours à l'infinitif."),
  vendre65('il entend son père le vendre', 'entend'),
  vendre65('avant de vendre', 'de', "Après « de », le verbe est à l'infinitif."),
  vendu65('après avoir vendu', 'avoir', "« Avoir » est ici l'auxiliaire : il est suivi du participe passé."),
  vendre65('il est allé se vendre', 'allé'),
  vendu65('il est allé se coucher, vendu', null, "Ici, « épuisé » décrit l'état de la personne, comme un adjectif."),
  `Cette phrase donne un ordre ou un conseil à « vous » : ne vous inquiétez pas. À l'impératif, avec « vous », le verbe se termine par « ez » : inquiét<strong>ez</strong>.`,
  vendu65('ils se sont vendus', 'sont', "Il s'accorde avec le sujet ⟦Ils⟧ « ils », au masculin pluriel : trompé<strong>s</strong>."),
  vendre65('que faut-il vendre', 'faut-il'),
  `Quand j'étais petit, j'adorais les dessins animés : c'est une habitude du passé. On emploie l'imparfait. Avec ⟦j⟧ « je », il se termine par « ais » : ador<strong>ais</strong>.`,
  vendu65('le livre vendu', null, "Il décrit ⟦livre⟧ « le livre », comme un adjectif, au masculin singulier."),
  vendre65('je les ai vus vendre', 'vus'),
  vendre65('il ne cesse de vendre', 'de', "Après « de », le verbe est à l'infinitif."),
  vendre65('laissez-moi vendre', 'Laissez-moi'),
  `Le roi gouvernait pendant longtemps : c'est une action qui dure dans le passé. On emploie l'imparfait. Avec ⟦roi⟧ « le roi », c'est-à-dire « il », il se termine par « ait » : gouvern<strong>ait</strong>.`,
  `Regarde le sujet du verbe : c'est ⟦vous⟧ « vous ». Le verbe est conjugué avec « vous », donc il se termine par « ez » : vous racont<strong>ez</strong>.`,
]);

/* --- Règle 2 en 6e – 5e : trouver le vrai sujet --- */
reecrit(B_R2_65, [
  `« La plupart des élèves » parle d'un grand nombre d'⟦élèves⟧élèves. Après « la plupart des », le verbe se met au pluriel, comme si on disait « ils » : ils aim<strong>ent</strong>.`,
  `« Beaucoup de gens », ce sont de nombreuses personnes. Après « beaucoup de » suivi d'un nom au pluriel, le verbe se met au pluriel : ils part<strong>ent</strong>.`,
  `Attention au piège ! « Avec ses amis » est placé entre deux virgules : c'est un complément, qui ajoute une précision. Le vrai sujet, c'est ⟦frère⟧ « mon frère », tout seul : il jou<strong>e</strong>, au singulier.`,
  `Le sujet du verbe est « qui », et « qui » remplace ⟦nous⟧ « nous ». C'est donc comme si on disait « nous apportons ». Le verbe se termine par « ons » : apport<strong>ons</strong>.`,
  `Le sujet du verbe est « qui », et « qui » remplace ⟦vous⟧ « vous ». C'est donc comme si on disait « vous avez raison » : le verbe se termine par « ez », av<strong>ez</strong>.`,
  `Attention, il y a deux verbes. Pour le verbe du trou, demande-toi : qui offre ? C'est ⟦tu⟧ « tu », pas « les cadeaux ». Avec « tu », le verbe se termine par un « s » : tu offre<strong>s</strong>.`,
  `Demande-toi : qu'est-ce qui effraie les oiseaux ? C'est ⟦bruit⟧ « le bruit ». « Des moteurs » ne fait que le préciser. « Le bruit », c'est « il », au singulier : il effrai<strong>e</strong>.`,
  `C'est une question, et le sujet est placé après le verbe. Demande-toi : qui habite ? Ce sont ⟦parents⟧ « tes parents », c'est-à-dire « ils » : habit<strong>ent</strong>.`,
  `Attention, il y a deux verbes. Pour le verbe du trou, demande-toi : qui effraie les chiens ? C'est ⟦facteur⟧ « le facteur », au singulier. C'est « il » : il effrai<strong>e</strong>.`,
  `« Toi et moi » : quand il y a « moi » dans le sujet, on peut tout remplacer par « nous ». Avec ⟦moi⟧ « nous », le verbe se termine par « ons » : nous dev<strong>ons</strong>.`,
  `« Toi et lui » : quand il y a « toi » et une autre personne, on peut tout remplacer par « vous ». Avec ⟦lui⟧ « vous », le verbe se termine par « ez » : vous dev<strong>ez</strong>.`,
  `Demande-toi : qui porte son maillot ? ⟦Chacun⟧ « Chacun », c'est-à-dire chaque joueur, un par un. « Chacun » est un sujet au singulier, comme « il » : il port<strong>e</strong>.`,
  `Attention au piège : « les » est juste devant le verbe, mais ce n'est pas le sujet, c'est un complément. Qui appelle ? C'est ⟦Je⟧ « je ». Avec « je », le verbe se termine par un « e » : j'appell<strong>e</strong>.`,
  `Attention au piège : « nous » est juste devant le verbe, mais ici il veut dire « à nous ». Ce n'est pas le sujet. Qui manque ? C'est ⟦Tu⟧ « tu » : tu manque<strong>s</strong>, avec un « s ».`,
  `Le sujet est placé après le verbe. Demande-toi : qui vit dans la forêt ? Ce sont ⟦loups⟧ « des loups », c'est-à-dire « ils » : viv<strong>ent</strong>.`,
  `Attention, il y a deux verbes. Pour le verbe du trou, demande-toi : qui appelle les enfants ? C'est ⟦mère⟧ « leur mère », au singulier, c'est-à-dire « elle » : elle appell<strong>e</strong>.`,
  `Il y a deux sujets : ⟦vent⟧ le vent et ⟦pluie⟧ la pluie. Deux sujets, c'est un pluriel, comme « ils » : ils fouett<strong>ent</strong>.`,
  `« Personne » veut dire « aucune personne ». C'est un sujet au singulier, comme « il ». Tu écris donc ⟦Personne⟧ « personne ne connaî<strong>t</strong> ».`,
  `Regarde le sujet : c'est ⟦Vous⟧ « vous ». Le verbe « dire » est irrégulier : on dit « vous dites », comme « vous faites » et « vous êtes ». « Vous disez » n'existe pas !`,
  `Demande-toi : qu'est-ce qui recouvre le sol ? Ce sont ⟦feuilles⟧ « les feuilles mortes », c'est-à-dire « elles » : recouvr<strong>ent</strong>.`,
  `Ici, ⟦Il⟧ « il » ne désigne personne : c'est le « il » de la météo, comme dans « il pleut ». Il est toujours au singulier : il vien<strong>t</strong>.`,
  `C'est une question, et le sujet est placé après le verbe : c'est ⟦tu⟧ « tu ». Avec « tu », le verbe « vouloir » s'écrit avec un « x » : tu veu<strong>x</strong>.`,
  `Demande-toi : qui monte ? Le mot important du sujet, c'est ⟦troupeau⟧ « le troupeau ». « De chèvres » le précise seulement. Un troupeau, c'est « il » : il mont<strong>e</strong>.`,
  `« Tout le monde » désigne beaucoup de gens, mais pour la grammaire, c'est un sujet au singulier, comme « il ». Tu écris donc ⟦monde⟧ « tout le monde ét<strong>ait</strong> ».`,
  `Attention, il y a deux verbes. Pour le verbe du trou, demande-toi : qui parle ? C'est ⟦tu⟧ « tu », pas « les élèves ». Avec « tu », le verbe se termine par un « s » : tu parle<strong>s</strong>.`,
  `Le sujet du verbe est « qui », et « qui » remplace ⟦Moi⟧ « moi ». C'est donc comme si on disait « j'ai tant aimé ce film » : tu écris « ai ».`,
  `Attention au piège ! « Ainsi que les professeurs » est placé entre deux virgules : c'est une précision ajoutée. Le vrai sujet, c'est ⟦directeur⟧ « le directeur », au singulier : il organis<strong>e</strong>.`,
  `« Mes parents et moi » : quand il y a « moi » dans le sujet, on peut tout remplacer par « nous ». Avec ⟦moi⟧ « nous », le verbe se termine par « ons » : nous all<strong>ons</strong>.`,
  `La phrase exprime un souhait, avec « que » : le verbe est au subjonctif. Qui pourrait venir ? ⟦amis⟧ « Tes amis », c'est-à-dire « ils » : qu'ils puiss<strong>ent</strong>.`,
  `Le sujet du verbe est « qui », et « qui » remplace ⟦amis⟧ « mes amis ». C'est comme si on disait « ils me l'ont dit » : tu écris « ont dit ».`,
]);

/* --- Règle 3 en 6e – 5e --- */
const adj65 = (nom, genre, fin) => `L'adjectif s'accorde avec le nom qu'il décrit : ici, ⟦${nom}⟧ « ${nom} », ${genre}. ${fin}`;
reecrit(B_R3_65, [
  `La couleur est faite de deux mots : « bleu » et « marine ». Quand une couleur est composée, elle reste invariable : des chaussettes d'un bleu marine. Tu n'ajoutes ni « e » ni « s ».`,
  `« Rose » est le nom d'une fleur, et d'habitude les noms qui servent de couleur ne s'accordent pas. Mais « rose » fait exception, comme « mauve », « fauve » et « écarlate ». Il s'accorde avec ⟦robes⟧ « robes » : rose<strong>s</strong>.`,
  `« Marron » est d'abord le nom d'un fruit. Quand un nom de fruit sert de couleur, il reste invariable : des yeux couleur de marron. Tu écris « marron », sans « s ».`,
  `« Demi » est placé devant le nom « heure ». Dans ce cas, il ne s'accorde jamais, et il est suivi d'un trait d'union : une demi-heure.`,
  `Cette fois, « demi » est placé après le nom ⟦heures⟧ « heures ». Il s'accorde alors avec ce nom, mais seulement en genre : « heure » est féminin, donc « et demi<strong>e</strong> ». Il ne prend pas de « s », parce qu'il ne s'agit que d'une demi-heure.`,
  `« Nu » est placé devant le nom « pieds », avec un trait d'union. Dans ce cas, il ne s'accorde pas : nu-pieds.`,
  `Cette fois, « nu » est placé après le nom ⟦pieds⟧ « pieds ». Il s'accorde alors avec lui, au masculin pluriel : nu<strong>s</strong>.`,
  `L'adjectif est placé après le verbe ⟦=sont⟧ « être » : il s'accorde avec le sujet ⟦journées⟧ « les journées », au féminin pluriel. « Long » devient « longue », et au pluriel « longu<strong>es</strong> ».`,
  `L'adjectif décrit deux personnes : ⟦sœur⟧ ma sœur et ⟦frère⟧ mon frère. Dès qu'il y a un masculin dans le groupe, l'adjectif se met au masculin pluriel : gentil<strong>s</strong>.`,
  adj65('fillettes', 'au féminin pluriel', 'Au féminin, « joyeux » devient « joyeuse », et au pluriel « joyeu<strong>ses</strong> ».'),
  adj65('citrons', 'au masculin pluriel', '« Vert » est une couleur simple, en un seul mot : elle s\'accorde comme un adjectif ordinaire. Vert<strong>s</strong>.'),
  `Cette fois, la couleur est faite de deux mots : « vert » et « foncé ». Une couleur composée reste invariable : des citrons d'un vert foncé. Tu écris « foncé », sans « s ».`,
  adj65('plats', 'au masculin pluriel', 'Les adjectifs en « al » font « aux » au masculin pluriel : un plat régional, des plats région<strong>aux</strong>.'),
  adj65('chantiers', 'au masculin pluriel', 'D\'habitude, « al » fait « aux ». Mais « naval » fait partie des exceptions, comme « banal », « fatal » et « final » : naval<strong>s</strong>.'),
  adj65('idée', 'un nom féminin : une idée', 'Au féminin, « nouveau » devient « nouve<strong>lle</strong> ».'),
  `Le nom ⟦ami⟧ « ami » est masculin, mais il commence par une voyelle. Devant une voyelle, « nouveau » devient « nouve<strong>l</strong> », pour que ce soit plus facile à dire : un nouvel ami. C'est pareil pour « beau », qui devient « bel ».`,
  `Le nom ⟦homme⟧ « homme » est masculin, mais il commence par un « h » muet, qu'on ne prononce pas. Devant une voyelle ou un « h » muet, « vieux » devient « vie<strong>il</strong> » : un vieil homme.`,
  adj65('lunettes', 'au féminin pluriel', 'Au féminin, « neuf » devient « neuve », et au pluriel « neuve<strong>s</strong> ».'),
  adj65('réponse', 'un nom féminin : une réponse', 'L\'adjectif prend donc un « e » : exact<strong>e</strong>.'),
  `Le nom ⟦personnes⟧ « personnes » est féminin, même quand il désigne des hommes : on dit « une personne ». L'adjectif se met donc au féminin pluriel : âgé<strong>es</strong>.`,
  `L'adjectif décrit deux noms : ⟦fenêtres⟧ les fenêtres et ⟦portes⟧ les portes. Ce sont deux noms féminins : l'adjectif se met au féminin pluriel, ouvert<strong>es</strong>.`,
  `Après le verbe ⟦=est⟧ « être », l'adjectif s'accorde avec le sujet ⟦Elle⟧ « elle », au féminin. « Inquiet » devient « inqui<strong>è</strong>te » : on ne double pas le « t », mais on met un accent grave sur le « e ».`,
  adj65('voix', 'un nom féminin singulier : une seule voix', '« Grave » se termine déjà par un « e » : il ne change pas au féminin.'),
  `« Orange » est d'abord le nom d'un fruit. Quand un nom de fruit sert de couleur, il reste invariable : des chemises couleur d'orange. Tu écris « orange », sans « s ».`,
  adj65('cheveux', 'au masculin pluriel', '« Châtain » est un vrai adjectif de couleur : il s\'accorde. Tu écris « châtain<strong>s</strong> ».'),
  adj65('fleurs', 'au féminin pluriel', '« Violet » est une couleur simple : il s\'accorde. Au féminin, il double son « t » : violette, et au pluriel « violett<strong>es</strong> ».'),
  adj65('vagues', 'au pluriel', 'L\'adjectif prend un « s » : immense<strong>s</strong>.'),
  adj65('siècles', 'au masculin pluriel', 'L\'adjectif prend un « s » : les dernier<strong>s</strong> siècles.'),
  adj65('lettre', 'un nom féminin : une lettre', 'Au féminin, « secret » devient « secr<strong>è</strong>te », avec un accent grave, comme « complet » devient « complète ».'),
  adj65('pommes', 'au féminin pluriel', 'L\'adjectif prend un « e » et un « s » : mûr<strong>es</strong>, comme « sucrées ».'),
]);

/* --- Règles 4 et 5 en 6e – 5e --- */
const se65 = (je, sujet, ecrit = 'se') => `Essaie de dire la phrase avec « je » : « ${je} ». On dit « me » : c'est donc un verbe qui se construit avec « me », « te », « se ». Avec ⟦${sujet[0]}⟧ ${sujet[1]}, tu écris « ${ecrit} », avec un « s ».`;
const ceQue65 = (mot) => `Regarde le mot qui suit : ⟦=${mot}⟧ « ${mot} ». Devant « qui », « que » ou « dont », on écrit toujours « ce », avec un « c ». « Ce » veut dire ici « la chose ».`;
const cela65 = (phrase) => `Essaie de dire « cela est » ou « c'était » : « ${phrase} », ça marche ! C'est donc « ce », qui veut dire « cela », avec le verbe être. Tu écris « c'est », avec un « c ».`;
const siens65 = (quoi, de, qui, mot) => `Demande-toi à qui sont ${quoi}. Ce sont ${quoi} ${de}⟦${mot}⟧${qui} : les siens. Pour dire « à lui » ou « à elle », tu écris « ses », avec un « s ».`;
reecrit(B_R45_65, [
  ceQue65('que'),
  se65('je me demande pourquoi', ['Il', '« il »']),
  `Regarde le mot qui suit : c'est le verbe être, ⟦=est⟧ « n'est ». Devant le verbe être, on écrit « ce », avec un « c » : cela n'est pas ma faute.`,
  ceQue65('qui'),
  se65('je ne me souviens de rien', ['Il', '« il »']),
  ceQue65('dont'),
  `Ici, « ce » veut dire « cela » : pour faire cela, il faut du courage. Quand on peut dire « cela », on écrit « ce », avec un « c ».`,
  siens65('les pattes', 'du ', 'chat', 'chat'),
  `Ici, on montre les montagnes : « ces montagnes-là ». Pour montrer, tu écris « ces », avec un « c », comme « ce » et « cette ».`,
  cela65('cela est à toi de jouer'),
  se65('je me suis blessée en tombant', ['Elle', '« elle »'], "s'est"),
  `C'est le verbe savoir, avec ⟦Je⟧ « je » : je sai<strong>s</strong>, avec un « s ». Tu peux vérifier : « je savais nager », ça marche.`,
  `C'est le verbe savoir, avec ⟦Il⟧ « il » : il sai<strong>t</strong>, avec un « t ». Tu peux vérifier : « il savait sa leçon », ça marche.`,
  `C'est le verbe savoir, et le sujet est ⟦Qui⟧ « qui ». « Qui » se conjugue comme « il » : qui sai<strong>t</strong>, avec un « t ».`,
  siens65('les chevaliers', 'du ', 'roi', 'roi'),
  se65('je me suis aperçu de mon erreur', ['Il', '« il »'], "s'est"),
  cela65("cela est en forgeant qu'on devient forgeron"),
  `Demande-toi à qui sont les efforts. Ce sont les efforts de quelqu'un dont on parle : les siens. Tu écris « ses », avec un « s ».`,
  `Ici, on montre un moment : ces jours-ci, les jours où nous sommes. Pour montrer, tu écris « ces », avec un « c ».`,
  se65('je me suis mise à rire', ['Elle', '« elle »'], "s'est"),
  cela65('cela est pourquoi je suis venu'),
  `C'est le verbe savoir, avec ⟦Je⟧ « je » : je sai<strong>s</strong>, avec un « s ».`,
  se65('je me suis approché de la bergerie', ['loup', '« le loup »'], "s'est"),
  `Essaie de dire la phrase avec « je » : « je m'approche ». On dit « m' » : le verbe se construit avec « me », « te », « se ». Avec ⟦loup⟧ « le loup », tu écris « s' », avec un « s ».`,
  `Essaie de dire « il faut que je me méfie ». On dit « me » : « se méfier » se construit avec « me », « te », « se ». Tu écris donc « se », avec un « s ».`,
  `« Sur ce » veut dire « sur cela », « après cela ». Quand on peut dire « cela », on écrit « ce », avec un « c ».`,
  ceQue65('que'),
  siens65('les souvenirs', 'de ', 'ma grand-mère', 'grand-mère'),
  `Ici, on montre les poèmes que nous lisons : « ces poèmes-là ». Pour montrer, tu écris « ces », avec un « c ».`,
  `Essaie avec « nous » : « nous nous sommes bien amusés ». On dit « nous nous », donc le verbe se construit avec « me », « te », « se ». Avec ⟦On⟧ « on », tu écris « s'est », avec un « s ».`,
]);

/* --- Règle 6 : singulier ou pluriel, selon le sens --- */
const plur = (cont, question, fin) => `Pour savoir s'il faut un singulier ou un pluriel, imagine ce qu'il y a dans ⟦${cont}⟧ « ${cont} ». ${question} ${fin}`;
const pl = (cont, q, mot) => plur(cont, q, `Il y en a plusieurs : tu mets le pluriel, ${mot}.`);
const sg = (cont, q, mot) => plur(cont, q, `On ne peut pas les compter un par un : tu mets le singulier, ${mot}.`);
const sens = (q, fin) => `Pour savoir s'il faut un singulier ou un pluriel, demande-toi ce que veut dire l'expression. ${q} ${fin}`;
reecrit(B_R6, [
  pl('sac', 'Dans un sac de billes, il y a plein de billes.', '« bille<strong>s</strong> »'),
  sg('pot', 'Dans un pot de confiture, il y a de la confiture, une matière qu\'on ne compte pas.', '« confiture »'),
  pl('corbeille', 'Dans une corbeille de fruits, il y a des pommes, des poires, des bananes.', '« fruit<strong>s</strong> »'),
  sg('litre', 'Dans un litre de lait, il y a du lait, une matière.', '« lait »'),
  pl('tarte', 'Sur une tarte aux fraises, il y a beaucoup de fraises bien rangées.', '« fraise<strong>s</strong> »'),
  plur('confiture', 'Pour faire de la confiture de fraises, on fait cuire beaucoup de fraises.', 'On pense aux fruits qu\'on a mis dedans : tu mets le pluriel, « fraise<strong>s</strong> ».'),
  sens('Des paroles de tendresse, ce sont des paroles pleines de tendresse : c\'est un sentiment, qu\'on ne compte pas.', 'Tu mets le singulier : « tendresse ».'),
  pl('catalogue', 'Dans un catalogue, on trouve beaucoup d\'objets différents.', '« objet<strong>s</strong> »'),
  pl('boîte', 'Dans une boîte d\'allumettes, il y a beaucoup d\'allumettes.', '« allumette<strong>s</strong> »'),
  sg('verre', 'Dans un verre d\'eau, il y a de l\'eau, une matière.', '« eau »'),
  pl('bouquet', 'Un bouquet, c\'est plusieurs fleurs réunies.', '« rose<strong>s</strong> »'),
  sens('Une salle de classe, c\'est la salle où travaille une classe.', 'Une seule classe : tu mets le singulier, « classe ».'),
  sens('Un professeur d\'histoire enseigne une matière : l\'histoire.', 'C\'est une matière, au singulier : « histoire ».'),
  pl('livre', 'Dans un livre d\'images, il y a beaucoup d\'images.', '« image<strong>s</strong> »'),
  sens('Un cri de joie, c\'est un cri plein de joie : c\'est un sentiment, qu\'on ne compte pas.', 'Tu mets le singulier : « joie ».'),
  plur('pluie', 'Une pluie d\'étoiles, ce sont des étoiles qui tombent nombreuses, comme des gouttes.', 'Il y en a beaucoup : tu mets le pluriel, « étoile<strong>s</strong> ».'),
  sens('Un chef de gare dirige une gare : la sienne.', 'Une seule gare : tu mets le singulier, « gare ».'),
  sens('Un marchand de journaux vend beaucoup de journaux différents.', 'Il y en a plusieurs : tu mets le pluriel, « journ<strong>aux</strong> ».'),
  sens('Un tableau de maître, c\'est un tableau peint par un grand maître, un grand peintre.', 'Un seul peintre : tu mets le singulier, « maître ».'),
  sens('Un homme de courage, c\'est un homme plein de courage : c\'est une qualité, qu\'on ne compte pas.', 'Tu mets le singulier : « courage ».'),
  pl('tas', 'Un tas de feuilles, ce sont beaucoup de feuilles entassées.', '« feuille<strong>s</strong> »'),
  pl('panier', 'Dans un panier de champignons, il y a beaucoup de champignons.', '« champignon<strong>s</strong> »'),
  sg('champ', 'Dans un champ de blé, on voit le blé comme une masse, une seule culture.', '« blé »'),
  pl('forêt', 'Une forêt de sapins, ce sont beaucoup de sapins.', '« sapin<strong>s</strong> »'),
  sens('Être sans argent, c\'est ne pas avoir d\'argent. L\'argent ne se compte pas un par un comme des objets.', 'Tu mets le singulier : « argent ».'),
  sens('Être sans amis, c\'est ne pas avoir d\'amis. Or, d\'habitude, on a plusieurs amis.', 'Tu mets donc le pluriel : « ami<strong>s</strong> ».'),
  sens('Des gens de talent, ce sont des gens qui ont du talent : c\'est une qualité, qu\'on ne compte pas.', 'Tu mets le singulier : « talent ».'),
  sens('Un repas sans sel, c\'est un repas où l\'on n\'a pas mis de sel. Le sel est une matière.', 'Tu mets le singulier : « sel ».'),
  sens('Un coup de pied, c\'est un coup donné avec un seul pied.', 'Tu mets le singulier : « pied ».'),
  pl('régime', 'Un régime de bananes, c\'est toute une grappe de bananes.', '« banane<strong>s</strong> »'),
]);

/* --- Règle 7 en 6e – 5e : ai ou ais ? --- */
const fut65 = (nous, pourquoi) => `${pourquoi} Pour vérifier, remplace « je » par « nous » : on dirait « ${nous} ». C'est le futur. Au futur, avec « je », on écrit « ai », et on entend « é ».`;
const cond65 = (nous, pourquoi) => `${pourquoi} Pour vérifier, remplace « je » par « nous » : on dirait « ${nous} ». C'est le conditionnel. Au conditionnel, avec « je », on écrit « ais », et on entend « è ».`;
const imp65 = (pourquoi) => `${pourquoi} C'est l'imparfait. À l'imparfait, avec « je », le verbe se termine par « ais ».`;
const ps65 = (pourquoi, fin) => `${pourquoi} On emploie le passé simple. ${fin}`;
reecrit(B_R7_65, [
  fut65('nous vous dirons', '« Demain » annonce l\'avenir.'),
  cond65('nous vous dirions', 'La phrase pose une condition : si je pouvais. Après « si » suivi de l\'imparfait, on emploie le conditionnel.'),
  fut65('nous viendrons', 'C\'est une chose prévue et sûre pour demain.'),
  cond65('nous viendrions', 'Je voudrais venir, mais je suis malade : l\'action ne se fera pas.'),
  cond65('nous aurions aimé', 'C\'est un regret : j\'aurais aimé, mais ce n\'est pas arrivé.'),
  fut65('quand nous aurons fini', '« Je sortirai » est au futur, et « quand j\'aurai fini » se passe juste avant, dans l\'avenir aussi.'),
  ps65('Ce jour-là, il s\'est passé une action précise et courte dans le récit.', 'Pour les verbes en « er », avec « je », il se termine par « ai » : je rat<strong>ai</strong>.'),
  imp65('Chaque jour, c\'est une habitude du passé, qui se répétait.'),
  ps65('Je lui dis, puis je partis : ce sont deux actions courtes qui se suivent dans le récit.', 'Le passé simple de « dire », avec « je », s\'écrit comme au présent : je di<strong>s</strong>.'),
  ps65('J\'écrivis une lettre, puis je me couchai : ce sont deux actions qui se suivent.', 'Le verbe « écrire » fait « j\'écriv<strong>is</strong> », avec « is ».'),
  cond65('nous serions contents', 'La phrase pose une condition : si tu venais.'),
  fut65('nous serons là', 'C\'est une promesse pour plus tard.'),
  cond65('nous boirions volontiers', 'C\'est une demande polie.'),
  fut65('nous finirons', 'Avant ce soir, c\'est l\'avenir, et c\'est prévu.'),
  `Ici, le sujet est ⟦il⟧ « il », pas « je ». Il a dit, dans le passé, qu'il viendrait plus tard. Pour un futur vu depuis le passé, on emploie le conditionnel. Avec « il », il se termine par « ait » : viendr<strong>ait</strong>.`,
  ps65('J\'arrivai, je poussai la porte, j\'entrai : ce sont des actions qui se suivent, une par une.', 'Pour les verbes en « er », avec « je », il se termine par « ai » : je pouss<strong>ai</strong>.'),
  imp65('Pendant que je travaillais, il dormait : ce sont deux actions qui durent en même temps.'),
  imp65('Je voulais te le dire depuis longtemps : c\'est une envie qui a duré.'),
  cond65('nous partirions', 'C\'est une supposition : à ta place, si j\'étais toi.'),
  fut65('nous voyagerons', '« Quand je serai grand » annonce l\'avenir.'),
  fut65('nous t\'aiderons', 'Regarde : après ⟦=Si⟧ « si », le verbe « aides » est au présent. Avec « si » et le présent, l\'autre verbe se met au futur.'),
  cond65('nous t\'aiderions', 'Regarde : après ⟦=Si⟧ « si », le verbe « aidais » est à l\'imparfait. Avec « si » et l\'imparfait, l\'autre verbe se met au conditionnel.'),
  cond65('nous aimerions bien', 'C\'est un souhait, un rêve.'),
  fut65('nous t\'appellerons', '« Demain » annonce l\'avenir.'),
  ps65('Soudain, c\'est une action courte et brusque dans le récit.', 'Le verbe « entendre » fait au passé simple « j\'entend<strong>is</strong> », avec « is ».'),
  imp65('« J\'étais sûr » décrit un état qui durait dans le passé. C\'est le verbe être.'),
  fut65('nous n\'oublierons jamais', 'C\'est une promesse pour tout l\'avenir.'),
  cond65('nous pourrions', 'L\'action ne se fera pas : le vélo est cassé.'),
  ps65('Ce soir-là, c\'est une action précise du récit, qui ne s\'est produite qu\'une fois.', 'Pour les verbes en « er », avec « je », il se termine par « ai » : je rentr<strong>ai</strong>.'),
  imp65('Le soir, souvent : c\'est une habitude du passé, qui se répétait.'),
]);

/* --- Règles 8 et 9 en 6e – 5e : le participe passé --- */
const avoir65 = (aux, fin) => `Regarde l'auxiliaire : c'est ⟦=${aux}⟧ « avoir ». Demande-toi s'il y a un complément d'objet placé avant le verbe. Ici, il n'y en a pas : le participe ne s'accorde pas. ${fin}`;
const codAvant = (cod, explique, fin) => `L'auxiliaire est « avoir ». Mais demande-toi : quoi ? La réponse, c'est ⟦${cod}⟧ « ${explique} ». Ce complément est placé avant le verbe : le participe s'accorde donc avec lui. ${fin}`;
const etre65 = (aux, sujet, nomSujet, fin) => `Regarde l'auxiliaire : c'est ⟦=${aux}⟧ « être ». Avec « être », le participe s'accorde avec le sujet, ⟦${sujet}⟧ ${nomSujet}. ${fin}`;
reecrit(B_R89_65, [
  avoir65('a', 'Pour la dernière lettre, mets-le au féminin : « une chose mise ». On entend le « s » : tu écris « mi<strong>s</strong> ».'),
  codAvant('l', "l', qui remplace sa veste", 'Sa veste est féminin : mis<strong>e</strong>.'),
  `Attention : il n'y a pas d'auxiliaire. Ce n'est donc pas un participe passé, c'est le verbe « mettre » au passé simple, avec ⟦Il⟧ « il » : il mi<strong>t</strong>, comme « il partit ».`,
  codAvant('lettres', "que, qui remplace les lettres", 'Les lettres sont au féminin pluriel : écrit<strong>es</strong>.'),
  avoir65('ai', 'Le complément « des lettres » est placé après : tu écris « écrit », comme « une chose écrite ».'),
  etre65('sont', 'Ils', '« ils »', 'Ils se sont battus l\'un contre l\'autre : masculin pluriel, battu<strong>s</strong>.'),
  `Attention, c'est un piège ! Le verbe est construit avec « être », mais elles ont lavé quoi ? ⟦mains⟧ « les mains ». Ce complément est placé après le verbe : le participe ne s'accorde pas. Tu écris « lavé ».`,
  `Elles ont lavé qui ? « se », c'est-à-dire elles-mêmes, ⟦Elles⟧ « elles ». Ce complément est placé avant le verbe : le participe s'accorde, au féminin pluriel. Lavé<strong>es</strong>.`,
  etre65('sont', 'fleurs', '« les fleurs »', 'Féminin pluriel : fané<strong>es</strong>.'),
  avoir65('a', 'Le complément « la porte » est placé après. Pour la dernière lettre, mets-le au féminin : « une porte ouverte ». On entend le « t » : ouver<strong>t</strong>.'),
  codAvant('porte', "qu', qui remplace la porte", 'La porte est féminin : ouvert<strong>e</strong>.'),
  avoir65('avons', 'Pour la dernière lettre, mets-le au féminin : « une chose prise ». On entend le « s » : pri<strong>s</strong>.'),
  avoir65('a', 'Le complément « ses devoirs » est placé après. Au féminin, « une chose faite » : on entend le « t », fai<strong>t</strong>.'),
  codAvant('gâteaux', "qu', qui remplace les gâteaux", 'Les gâteaux sont au masculin pluriel : fait<strong>s</strong>.'),
  etre65('est', 'Elle', '« elle »', 'Féminin singulier : parti<strong>e</strong>.'),
  etre65('sont', 'Ils', '« ils »', 'Masculin pluriel : arrivé<strong>s</strong>.'),
  avoir65('a', 'Au féminin, « une chose dite » : on entend le « t ». Tu écris « di<strong>t</strong> ».'),
  codAvant('l', "l', qui remplace cette histoire", 'Cette histoire est féminin : dit<strong>e</strong>.'),
  avoir65('ont', 'Le complément « leur chance » est placé après. Au féminin, « une chance saisie » : pas de lettre muette, tu écris « saisi ».'),
  avoir65('ont', 'D\'ailleurs, il n\'y a pas du tout de complément : on a grandi, c\'est tout. Tu écris « grandi ».'),
  `Attention : « a été », c'est le verbe être. Le participe s'accorde donc avec le sujet ⟦Elle⟧ « elle », au féminin : surpris<strong>e</strong>.`,
  `Attention : « ont été », c'est le verbe être. Le participe s'accorde donc avec le sujet ⟦Ils⟧ « ils », au masculin pluriel : élu<strong>s</strong>.`,
  avoir65('ai', 'Le complément « un drôle de bruit » est placé après : tu écris « entendu ».'),
  codAvant('peur', 'quelle peur', '« Peur » est un nom féminin : eu<strong>e</strong>.'),
  etre65('sont', 'Elles', '« elles »', 'Elles se sont trompées elles-mêmes : féminin pluriel, trompé<strong>es</strong>.'),
  `Attention : « a été », c'est le verbe être. Le participe s'accorde donc avec le sujet ⟦maison⟧ « la maison », au féminin : construit<strong>e</strong>.`,
  `Attention au piège ! Le verbe se construit avec « être », mais ils ont offert quoi ? ⟦cadeaux⟧ « des cadeaux ». Ce complément est placé après le verbe : le participe ne s'accorde pas. Tu écris « offert ».`,
  `Ils se sont offert quoi ? « qu' », qui remplace ⟦cadeaux⟧ « les cadeaux ». Ce complément est placé avant le verbe : le participe s'accorde, au masculin pluriel. Offert<strong>s</strong>.`,
  avoir65('avons', 'Le complément « nos devoirs » est placé après. Au féminin, « une chose finie » : pas de lettre muette, tu écris « fini ».'),
  codAvant('tarte', "que, qui remplace la tarte", 'La tarte est féminin : cuit<strong>e</strong>.'),
]);

/* --- Règle 10 : indicatif ou subjonctif ? --- */
const subj = (declencheur, pourquoi, fin) => `Regarde ce qui commande le verbe : ⟦${declencheur}⟧ « ${pourquoi} ». ${fin}`;
const S = (d, p, raison, forme) => subj(d, p, `${raison} Dans ce cas, on emploie le subjonctif : ${forme}.`);
const I = (d, p, raison, forme) => subj(d, p, `${raison} Dans ce cas, on emploie l'indicatif : ${forme}.`);
reecrit(B_R10, [
  S('faut', 'il faut que', 'C\'est une obligation : la chose n\'est pas encore faite.', '« que tu fass<strong>es</strong> »'),
  I('sais', 'je sais que', 'C\'est un fait réel, que je connais.', '« tu fai<strong>s</strong> »'),
  S('veux', 'je veux que', 'C\'est une volonté : la chose n\'est pas encore réelle.', '« que tu soi<strong>s</strong> »'),
  I('pense', 'je pense que', 'Je présente la chose comme vraie.', '« tu es »'),
  S('Bien', 'bien que', 'Cette expression oblige toujours au subjonctif.', '« qu\'il fass<strong>e</strong> »'),
  I('Parce', 'parce que', 'C\'est une cause réelle : il fait vraiment froid.', '« il fai<strong>t</strong> »'),
  S('possible', 'il est possible que', 'C\'est seulement une possibilité, pas une certitude.', '« qu\'il pleuv<strong>e</strong> »'),
  I('certain', 'il est certain que', 'C\'est une certitude.', '« il pleuvra »'),
  S('Pour', 'pour que', 'C\'est un but : la chose n\'est pas encore arrivée.', '« pour que tu entend<strong>es</strong> »'),
  I('si', 'si bien que', 'C\'est une conséquence réelle : tu m\'entends vraiment.', '« tu m\'entend<strong>s</strong> »'),
  S('peur', 'j\'ai peur que', 'C\'est une crainte : la chose n\'est pas réelle, on la redoute.', '« qu\'il ne vienn<strong>e</strong> »'),
  I('crois', 'je crois que', 'Je présente la chose comme vraie.', '« il viendra »'),
  S('crois', 'je ne crois pas que', 'Avec la négation, c\'est un doute.', '« qu\'il vienn<strong>e</strong> »'),
  S('Avant', 'avant que', 'Cette expression oblige au subjonctif : la chose n\'est pas encore arrivée.', '« avant que tu part<strong>es</strong> »'),
  I('Après', 'après que', 'Attention, c\'est un piège ! La chose est déjà faite, elle est réelle.', '« après que tu es parti »'),
  S('faut', 'il faut que', 'C\'est une obligation.', 'avec « nous », « que nous parti<strong>ons</strong> », qui ressemble à l\'imparfait'),
  S('souhaite', 'je souhaite que', 'C\'est un souhait.', '« que vous soy<strong>ez</strong> »'),
  I('espère', 'j\'espère que', 'Attention, c\'est un piège ! Avec « espérer », on imagine la chose comme si elle allait vraiment arriver.', '« vous serez »'),
  S('faut', 'il faut que', 'C\'est une obligation.', 'le verbe « prendre » donne « qu\'il prenn<strong>e</strong> »'),
  S('doute', 'je doute que', 'C\'est un doute.', '« qu\'il dis<strong>e</strong> »'),
  I('sûr', 'je suis sûr que', 'C\'est une certitude.', '« il di<strong>t</strong> »'),
  S('content', 'je suis content que', 'Après un sentiment, comme la joie ou la peur, on emploie le subjonctif.', '« que tu sois venu »'),
  `La phrase commence par « que », et exprime une supposition : que tu le veuilles ou que tu ne le veuilles pas. On emploie le subjonctif. Le verbe « vouloir » donne « que tu veuill<strong>es</strong> ».`,
  S('faut', 'il faut que', 'C\'est une obligation.', '« que tu fass<strong>es</strong> »'),
  I('dit', 'on dit que', 'On rapporte une chose présentée comme vraie.', '« il est »'),
  S('temps', 'il est temps que', 'La chose n\'est pas encore faite : il faut la faire.', '« que nous parti<strong>ons</strong> »'),
  `Je cherche quelqu'un, mais je ne sais pas si cette personne existe : la chose n'est pas sûre. Après ⟦cherche⟧ « je cherche quelqu'un qui », on emploie donc le subjonctif : « qui sach<strong>e</strong> ».`,
  `Je connais quelqu'un : cette personne existe vraiment, la chose est réelle. Après ⟦connais⟧ « je connais quelqu'un qui », on emploie donc l'indicatif : « qui sai<strong>t</strong> ».`,
  S('Pourvu', 'pourvu que', 'C\'est un souhait.', '« qu\'il fass<strong>e</strong> »'),
  S('faut', 'il faut que', 'C\'est une obligation.', 'le verbe « être » donne « que tu soi<strong>s</strong> »'),
]);
/* ============================================================
   v13 : 4e – 3e · LES EXPLICATIONS DES RÈGLES, DITES COMME UN PROFESSEUR LES DIT À L'ORAL
   Pourquoi : des notes de cours (« Après sont : accord, masculin pluriel ») n'aident pas l'élève qui bloque.
   On lui parle : on lui montre où regarder, quelle question se poser, et d'où vient la marque.
   ⟦mot⟧ : la flèche part de ce mot de la phrase et va vers la réponse, au moment où la voix le dit.
   ============================================================ */

reecrit(B_R3_43, [
  "Attention, voici une exception. D'habitude, un mot placé devant un adjectif ne s'accorde pas. Mais dans « grand ouvert », on accorde « grand » avec le nom : les ⟦fenêtres⟧ fenêtres sont grandes ouvertes. Le nom est féminin pluriel, donc tu écris « grand<strong>es</strong> », comme on dit « des yeux grands ouverts ».",
  "Ici, « bon » ne dit pas comment sont les fleurs : il dit comment elles sentent. Il complète le ⟦=sentent⟧ verbe « sentent », comme un adverbe. Or un adverbe ne s'accorde jamais. Tu écris donc « bon », sans marque, même si les fleurs sont nombreuses.",
  "Demande-toi ce que « cher » complète. Il ne dit pas comment sont les livres, il dit combien ils ⟦=coûtent⟧ coûtent : il complète le verbe. C'est un adverbe, et un adverbe reste invariable. Tu écris donc « cher », sans « s ».",
  "Cette fois, il y a le verbe ⟦=sont⟧ « être » : « cher » dit comment sont les livres. C'est un adjectif, et il s'accorde avec le sujet ⟦livres⟧ « livres », masculin pluriel. Tu écris donc « cher<strong>s</strong> ».",
  "Quand une couleur est faite de deux mots, comme « vert pomme », on ne l'accorde pas. Pense à la phrase complète : des étoffes d'un vert de pomme. Les deux mots restent donc invariables : « vert pomme ».",
  "Le mot « kaki » est venu de l'hindi, où il voulait dire « couleur de poussière ». Les couleurs qui viennent d'un nom ou d'une langue étrangère restent en général invariables. Tu écris donc des chemises « kaki », sans « s ».",
  "Les couleurs qui viennent d'un nom restent d'habitude invariables, mais quelques-unes font exception et s'accordent : « écarlate », « rose », « mauve », « pourpre », « fauve ». Ici, l'adjectif s'accorde donc avec ⟦joues⟧ « joues », au pluriel : « écarlate<strong>s</strong> ».",
  "« Poivre et sel » est une couleur faite de plusieurs mots : des cheveux couleur de poivre et de sel. Une couleur composée reste invariable. Tu écris donc « poivre et sel », sans aucune marque de pluriel.",
  "Dans cette phrase, il y a le verbe être : ⟦=sont⟧ « sont ». Après le verbe être, l'adjectif dit comment est le sujet, et il s'accorde avec lui. Qui est attentif ? Ce sont les ⟦élèves⟧ élèves. On accorde donc l'adjectif avec le sujet « élèves », au masculin pluriel : « attentif<strong>s</strong> ».",
  "Qui est arrivé le premier ? C'est ⟦Ils⟧ « ils », le sujet, un masculin pluriel. « Premiers » se rapporte à eux, donc tu l'accordes : « premier<strong>s</strong> ».",
  "Ici, « possible » se rapporte directement aux ⟦pages⟧ pages : toutes les pages qui étaient possibles. Il s'accorde donc avec « pages », au pluriel : « possible<strong>s</strong> ».",
  "Après « le plus de » ou « le moins de », « possible » ne se rapporte pas aux pages. La phrase veut dire : il a lu le plus de pages qu'il était possible de lire. « Possible » reste donc invariable, sans « s ».",
  "Quand « demi » est placé devant le nom, avec un trait d'union, il ne s'accorde jamais. Tu écris donc des « demi-sourds », sans « s » à « demi ». Le « s » du pluriel va seulement sur « sourds ».",
  "« Nu » est placé après le nom ⟦pieds⟧ « pieds » : dans ce cas, il s'accorde avec lui. « Pieds » est masculin pluriel, donc tu écris « nu<strong>s</strong> ». Devant le nom, il resterait invariable : « nu-pieds ».",
  "« Mauve » vient du nom d'une fleur, mais c'est une des couleurs qui s'accordent, comme « rose ». Il s'accorde donc avec ⟦robes⟧ « robes », au pluriel : « mauve<strong>s</strong> ».",
  "Quand « ci-joint » est placé après le nom, il s'accorde avec lui, comme un adjectif. Ici, il suit ⟦facture⟧ « facture », un nom féminin singulier : tu écris « ci-joint<strong>e</strong> ».",
  "« Marron » est d'abord le nom d'un fruit. Quand un nom de fruit ou de chose sert de couleur, il reste invariable : des pantalons couleur de marron. Tu écris donc « marron », sans « s ».",
  "L'adjectif s'accorde avec le nom ⟦chaussures⟧ « chaussures », qui est féminin pluriel. Au féminin, « neuf » devient « neuve », comme « vif » devient « vive ». Avec le pluriel, cela donne « neuve<strong>s</strong> ».",
  "Dans « nouveau-né », « nouveau » veut dire « nouvellement » : ces enfants sont nés depuis peu. Il joue le rôle d'un adverbe, donc il reste invariable. Seul « né » prend la marque du pluriel : des « nouveau-né<strong>s</strong> ».",
  "Les deux adjectifs « sages » et « justes » décrivent les ⟦paroles⟧ paroles. « Paroles » est au pluriel, donc chaque adjectif prend un « s » : « sage<strong>s</strong> ».",
  "L'adjectif décrit la ⟦foule⟧ foule. Une foule, c'est beaucoup de monde, mais le mot « foule » est un féminin singulier : une foule. Tu écris donc « nombreu<strong>se</strong> », au féminin singulier, comme « bruyante ».",
  "Ici, « tout » veut dire « complètement » : ils sont complètement partis. Il joue le rôle d'un adverbe, et il reste invariable. Fais bien attention : « ils sont tous partis » voudrait dire autre chose, que chacun d'eux est parti.",
  "« Tout » veut dire ici « tout à fait » : elle est tout à fait émue. C'est un adverbe. Devant un adjectif qui commence par une voyelle, comme « émue », il reste invariable : « tout ».",
  "« Tout » veut dire « tout à fait », mais attention : devant un adjectif féminin qui commence par une consonne, comme « pâle », on l'accorde pour qu'il sonne bien. Tu écris donc « tout<strong>e</strong> pâle ».",
  "Le mot « gens » a une règle curieuse. Quand un adjectif est placé juste devant lui, cet adjectif se met au féminin. Tu écris donc « les bonne<strong>s</strong> gens ».",
  "Quand l'adjectif est placé après ⟦gens⟧ « gens », il se met au masculin pluriel. Tu écris donc « des gens heureux », et non « heureuses ».",
  "Il y a plusieurs Antiquités, mais chaque adjectif n'en désigne qu'une : l'Antiquité grecque et l'Antiquité romaine. Chaque adjectif reste donc au singulier : « romaine », comme « grecque ».",
  "L'adjectif s'accorde avec ⟦sons⟧ « sons », au masculin pluriel. Le masculin « aigu » prend simplement un « s » : « aigu<strong>s</strong> ». Le tréma n'apparaît qu'au féminin, dans « aiguë ».",
  "L'adjectif s'accorde avec ⟦taxes⟧ « taxes », qui est féminin pluriel. Au féminin, « fiscal » devient « fiscale », et au pluriel « fiscale<strong>s</strong> ». La terminaison « aux » n'existe qu'au masculin pluriel.",
  "L'adjectif s'accorde avec ⟦combats⟧ « combats », au masculin pluriel. D'habitude, un adjectif en « al » fait « aux » au pluriel. Mais « naval » fait partie des exceptions, comme « banal », « fatal », « final » et « natal » : tu écris « naval<strong>s</strong> ».",
]);

reecrit(B_HOMO4, [
  `Ici, le mot est suivi du verbe « être » : quelles que soient tes raisons. On l'écrit en deux mots, « quel » puis « que ». « Quel » s'accorde avec le sujet du verbe, ⟦raisons⟧ « tes raisons », au féminin pluriel : quel<strong>les</strong> que.`,
  `Le mot veut dire « plusieurs », et il est placé devant ⟦livres⟧ « livres », un nom au pluriel. Il s'écrit en un seul mot et s'accorde : quelque<strong>s</strong>.`,
  `Devant un nombre, comme « vingt », le mot veut dire « environ » : il y a environ vingt ans. Dans ce sens, c'est un adverbe, et il reste invariable : « quelque », sans « s ».`,
  `Le mot veut dire « bien que » : bien qu'il soit fatigué, il continue. Dans ce sens, tu écris « quoique », en un seul mot.`,
  `Le mot veut dire « quelle que soit la chose qui » : quelle que soit la chose qui arrive. Dans ce sens, tu écris « quoi que », en deux mots.`,
  `Le mot veut dire « aussitôt » : aussitôt arrivé, il se mit au travail. Dans ce sens, tu écris « sitôt », en un seul mot.`,
  `Ici, le mot veut dire « tellement tôt », le contraire de « si tard ». Dans ce sens, tu écris « si tôt », en deux mots.`,
  `Le mot veut dire « probablement » : il viendra probablement demain. Dans ce sens, tu écris « peut-être », avec un trait d'union.`,
  `Essaie de dire « pourrait être » : « cela pourrait être vrai », ça marche ! Ce sont donc deux verbes, « pouvoir » et « être ». Tu écris « peut être », en deux mots, sans trait d'union.`,
  `Le mot veut dire « tellement » : il a tellement travaillé qu'il est épuisé. Dans ce sens, tu écris « tant ».`,
  `Essaie de dire la phrase avec « je » : « je vais m'en chercher un ». Il y a donc deux petits mots, « te » et « en » : tu écris « t'en ».`,
  `« La plupart » veut dire « la plus grande partie ». Il s'écrit en un seul mot : plupart.`,
  `Ici, le mot est un nom, précédé de « ce » : un différend, c'est un désaccord, une dispute. Le nom s'écrit avec un « d » à la fin. « Différent », avec un « t », est l'adjectif qui veut dire « pas pareil ».`,
  `Le petit mot veut dire « de cela » : il ne parle jamais de cela. C'est le pronom « en », qu'on écrit « e, n ».`,
  `Regarde bien : « leur » est placé devant le verbe ⟦=donne⟧ « donne ». Il veut dire « à eux » : je donne des nouvelles à mes amis. Devant un verbe, « leur » ne prend jamais de « s ».`,
  `Ici, « leur » est placé devant le nom ⟦affaires⟧ « affaires », qui est au pluriel : ils ont plusieurs affaires. Devant un nom au pluriel, il prend un « s » : leur<strong>s</strong>.`,
  `Le mot veut dire le contraire de « avec » : il a agi, et il n'a pas tenu compte des conseils. Tu écris « sans ».`,
  `Essaie avec « je » : « je ne m'en soucie guère ». On dit « m'en », donc il y a « se » et « en » : tu écris « s'en », avec un « s ».`,
  `Ici, il y a « ce », qui veut dire « cela », et « en » : cela en est trop. Tu écris « c'en », avec un « c ».`,
  `Le mot relie la phrase à ⟦homme⟧ « un homme », et il veut dire « de qui » : il faut se méfier de cet homme. Le pronom relatif qui remplace « de » s'écrit « dont », avec un « t ».`,
  `Il y a trois petits mots : « ne », « y » et « en » : il n'y en a plus. Le pronom « en » s'écrit « e, n ».`,
  `Le mot reprend ⟦maison⟧ « la maison » et veut dire « de laquelle » : je t'ai parlé de la maison. Tu écris « dont », avec un « t ».`,
  `Le mot veut dire « par conséquent » : je pense, et par conséquent je suis. Tu écris « donc », avec un « c ».`,
  `Le mot veut dire « en ce qui concerne » : en ce qui concerne la suite. Dans ce sens, tu écris « quant », avec un « t », toujours suivi de « à », « au » ou « aux ».`,
  `Il y a deux mots : « que » et « en ». La phrase veut dire : que dira-t-on de cela ? Tu écris « qu'en ».`,
  `Le mot veut dire « tellement » : il fait tellement chaud. Tu écris « si ».`,
  `Essaie avec « je » : « je m'y connais ». Il y a donc « se » et « y » : tu écris « s'y », avec une apostrophe.`,
  `Le mot veut dire « assez », « plutôt bien » : elle est assez contente. Dans ce sens, tu écris « plutôt », en un seul mot.`,
  `Le mot veut dire le contraire de « plus tard » : il est rentré avant son heure habituelle. Dans ce sens, tu écris « plus tôt », en deux mots.`,
  `Le mot veut dire « presque » : il était presque midi. « Près de » s'écrit avec un accent grave et un « s ».`,
]);

const vendre43 = (phrase, signal, apres) => `Remplace le verbe par « vendre » ou « vendu ». Ici, on dirait ${signal ? `⟦=${signal}⟧` : ''}« ${phrase} » : c'est l'infinitif, en « er ».${apres ? ` ${apres}` : ''}`;
const vendu43 = (phrase, signal, apres) => `Remplace le verbe par « vendre » ou « vendu ». Ici, on dirait ${signal ? `⟦=${signal}⟧` : ''}« ${phrase} » : c'est le participe passé, en « é ».${apres ? ` ${apres}` : ''}`;
reecrit(B_R1_43, [
  vendre43('je les ai entendus vendre', 'entendus', 'Le second verbe dit ce qu\'ils faisaient : il reste à l\'infinitif.'),
  vendre43('elle s\'est fait battre', 'fait', 'Retiens aussi que « fait », suivi d\'un infinitif, ne s\'accorde jamais.'),
  vendre43('ils ont laissé vendre leur chien', 'laissé'),
  vendu43('les décisions vendues', null, 'Il est employé comme un adjectif, et il s\'accorde avec ⟦décisions⟧ « les décisions », au féminin pluriel : adopté<strong>es</strong>.'),
  `Après ⟦=Pour⟧ « pour », le verbe est toujours à l'infinitif. Ici, le verbe « réussir » se termine par « ir » : c'est son infinitif.`,
  `Regarde le sujet : c'est ⟦Vous⟧ « vous ». Le verbe est conjugué avec « vous », donc il se termine par « ez » : vous dev<strong>ez</strong>.`,
  vendre43('il ne fait que vendre', 'fait'),
  `Ce soir-là, c'est une action précise, qui n'a eu lieu qu'une fois dans le récit. On emploie le passé simple. Pour les verbes en « er », avec ⟦je⟧ « je », il se termine par « ai », sans « s » : je dîn<strong>ai</strong>.`,
  `Chaque soir, c'est une habitude, une action qui se répète dans le passé. On emploie l'imparfait. Avec ⟦je⟧ « je », il se termine par « ais » : je dîn<strong>ais</strong>.`,
  vendu43('les élèves vendus à la porte', null, 'Il décrit ⟦élèves⟧ « les élèves », comme un adjectif, au masculin pluriel : massé<strong>s</strong>.'),
  `Après ⟦=faut⟧ « il faut », le verbe est à l'infinitif. « Réfléchir » se termine par « ir » : c'est son infinitif.`,
  vendre43('vous auriez dû vendre', 'dû'),
  `Ici, le trou est le participe passé du verbe « devoir ». Il s'écrit « dû », avec un accent circonflexe sur le « u ». Cet accent sert à ne pas le confondre avec « du », comme dans « du pain ».`,
  `Après ⟦=à⟧ « à », le verbe est toujours à l'infinitif. L'infinitif de ce verbe est « lire », qui se termine par « re ».`,
  vendre43("fatigué de vendre", 'd', 'Après « de », le verbe est toujours à l\'infinitif.'),
  vendu43('vendu, il s\'assit', null, 'Il décrit l\'état de la personne, comme un adjectif.'),
  vendu43('ils se sont vendus', 'sont', 'Il s\'accorde avec le sujet ⟦Ils⟧ « ils », au masculin pluriel : dépêché<strong>s</strong>.'),
  `Cette phrase donne un ordre à « vous » : ne vous énervez pas. À l'impératif, avec « vous », le verbe se termine par « ez » : énerv<strong>ez</strong>.`,
  vendre43('il m\'a semblé vendre', 'semblé'),
  `Le soleil était en train de se lever quand nous sommes partis : c'est une action qui dure, en arrière-plan du récit. On emploie l'imparfait. Avec ⟦soleil⟧ « le soleil », il se termine par « ait » : se lev<strong>ait</strong>.`,
  `Remplace par « voulu » : « la lettre que j'ai voulu t'écrire », ça marche : c'est le participe passé. Il ne s'accorde pas : ce que j'ai essayé, ce n'est pas la lettre, c'est de t'écrire. Tu écris « essayé ».`,
  vendre43("j'ai cessé de vendre", 'de'),
  `« Autrefois » annonce une habitude du passé. On emploie l'imparfait. Avec ⟦je⟧ « je », il se termine par « ais » : je fum<strong>ais</strong>.`,
  `Après ⟦=de⟧ « avant de », le verbe est à l'infinitif. « Sortir » se termine par « ir » : c'est son infinitif.`,
  vendre43('il est sorti sans vendre', 'sans', 'Après « sans », le verbe est toujours à l\'infinitif.'),
  vendu43('sans être vendu', 'être', 'Après « être », on a le participe passé.'),
  vendu43('les chiffres vendus', null, 'Il décrit ⟦chiffres⟧ « les chiffres », au masculin pluriel : publié<strong>s</strong>.'),
  vendre43('on a vu les prix vendre', 'vu', 'Ce sont les prix qui augmentent : le second verbe reste à l\'infinitif.'),
  `Demande-toi : est-ce que ce sont les maisons qui démolissent ? Non, on les démolit. On a vu quelqu'un démolir les maisons : le verbe est à l'infinitif, « démolir », et « vu » reste invariable.`,
  `Regarde le sujet : c'est ⟦vous⟧ « vous », placé après le verbe parce que c'est une question. Avec « vous », le verbe se termine par « ez » : compt<strong>ez</strong>.`,
]);

reecrit(B_R2_43, [
  `« Plus d'un élève » désigne au moins deux élèves, et pourtant la règle est curieuse : après « plus d'un », le verbe reste au singulier, comme le nom ⟦élève⟧ « élève ». Tu écris « a ».`,
  `« Moins de deux heures », ce sont des ⟦heures⟧ heures, au pluriel. Le verbe s'accorde avec ce nom pluriel : elles ont suffi.`,
  `Le sujet du verbe est « qui », et « qui » remplace ⟦élèves⟧ « des élèves ». Plusieurs élèves travaillent le mieux, et il est l'un d'eux. Le verbe se met donc au pluriel : travaill<strong>ent</strong>.`,
  `Devant un nom au pluriel, comme ⟦parents⟧ « mes parents », on dit « ce sont » plutôt que « c'est ». Le verbe être s'accorde avec ce nom : sont.`,
  `Le sujet du verbe est « qui », et « qui » remplace « toi et moi ». « Toi et moi », c'est ⟦moi⟧ « nous » : nous av<strong>ons</strong> gagné.`,
  `« Chacun de nous », c'est chaque personne, une par une. ⟦Chacun⟧ « Chacun » est un sujet au singulier, comme « il » : il a ses défauts.`,
  `Le mot le plus important du sujet, c'est ⟦nombre⟧ « le nombre ». « Des accidents » ne fait que le préciser. Le nombre, c'est « il », au singulier : il a augmenté.`,
  `C'est une question, et le sujet est placé après le verbe. Qui fait ? Ce sont ⟦élèves⟧ « les élèves », c'est-à-dire « ils » : ils f<strong>ont</strong>.`,
  `Le sujet est placé après le verbe. Qu'est-ce qui sert ? Ce sont ⟦boutons⟧ « ces boutons », c'est-à-dire « ils » : serv<strong>ent</strong>.`,
  `Attention, il y a deux verbes. Pour le verbe du trou, le sujet est placé après lui : qui donne ? C'est ⟦père⟧ « mon père », au singulier : il donn<strong>e</strong>.`,
  `« Ni toi ni moi » : il y a « moi » dans le sujet, on peut tout remplacer par « nous ». Avec ⟦moi⟧ « nous », le verbe se termine par « ons » : connaiss<strong>ons</strong>.`,
  `Le sujet du verbe est « qui », et « qui » remplace ⟦Toi⟧ « toi ». C'est donc comme si on disait « tu sais » : sai<strong>s</strong>, avec un « s ».`,
  `« Vous et votre frère » : il y a « vous » dans le sujet, on peut tout remplacer par ⟦Vous⟧ « vous ». Le verbe être donne « vous êtes ».`,
  `Attention au piège : « vous » est juste devant le verbe, mais ce n'est pas le sujet, c'est un complément. Qui a reconnu ? C'est ⟦Je⟧ « je » : j'ai reconnu.`,
  `Attention au piège : « nous » est juste devant le verbe, mais ce n'est pas le sujet. Qui a convoqué ? C'est ⟦directeur⟧ « le directeur », au singulier : il a convoqué.`,
  `« Les uns et les autres », ce sont plusieurs personnes : c'est un pluriel, comme « ils ». Le verbe être donne « ils sont ».`,
  `Ici, ⟦Il⟧ « il » ne désigne personne : c'est une tournure impersonnelle, comme « il pleut ». Le verbe s'accorde avec ce « il », toujours au singulier : il exist<strong>e</strong>.`,
  `C'est une tournure impersonnelle : ⟦Il⟧ « il » ne désigne personne. Le verbe reste donc au singulier, même s'il y a beaucoup de neige : il est tombé.`,
  `« Tout le monde » désigne beaucoup de gens, mais c'est un sujet au singulier, comme « il ». Tu écris donc ⟦monde⟧ « tout le monde ét<strong>ait</strong> ».`,
  `Le sujet du verbe est « qui », et « qui » remplace ⟦moi⟧ « moi ». C'est comme si on disait « je suis arrivé le premier » : tu écris « suis arrivé ».`,
  `Attention, il y a deux verbes. Pour le verbe du trou, le sujet est placé après lui : qui nourrit ? C'est ⟦zoo⟧ « le zoo », au singulier : il nourri<strong>t</strong>.`,
  `Attention au piège : « les » est juste devant le verbe, mais il remplace « mes cousins » : c'est un complément. Qui voit ? C'est ⟦je⟧ « je » : je voi<strong>s</strong>.`,
  `Qu'est-ce qui résonnait ? C'est ⟦bruit⟧ « le bruit ». « De leurs pas » ne fait que le préciser. Le bruit, c'est « il » : il résonn<strong>ait</strong>.`,
  `C'est une question, et le sujet est placé après le verbe : ⟦clés⟧ « les clés », c'est-à-dire « elles ». Le verbe être donne « elles sont ».`,
  `Le sujet est placé après le verbe. Qui préfère ? Ce sont ⟦spectateurs⟧ « les spectateurs », c'est-à-dire « ils » : préfèr<strong>ent</strong>.`,
  `Attention au piège ! « Ainsi que ses petits » est placé entre deux virgules : c'est une précision ajoutée. Le vrai sujet, c'est ⟦loup⟧ « le loup », au singulier : il dorm<strong>ait</strong>.`,
  `« Beaucoup », employé tout seul, veut dire « beaucoup de gens ». C'est un pluriel, comme « ils » : ils sont venus.`,
  `Dans la question « est-ce que », le sujet est ⟦parents⟧ « tes parents », c'est-à-dire « ils » : ils vienn<strong>ent</strong>.`,
  `Le sujet du verbe est « qui », et « qui » remplace ⟦vous⟧ « vous ». C'est comme si on disait « vous avez tort » : av<strong>ez</strong>.`,
  `La phrase exprime un souhait, avec « que » : le verbe est au subjonctif. Le sujet est ⟦nous⟧ « nous » : que nous soy<strong>ons</strong>.`,
]);

/* --- Règles 4 et 5 en 4e – 3e --- */
const se43 = (je, sujet, ecrit = 'se') => `Essaie de dire la phrase avec « je » : « ${je} ». On dit « me » : le verbe se construit avec « me », « te », « se ». Avec ⟦${sujet[0]}⟧ ${sujet[1]}, tu écris « ${ecrit} », avec un « s ».`;
const ce43 = (mot) => `Regarde le mot qui suit : ⟦=${mot}⟧ « ${mot} ». Devant « qui », « que » ou « dont », on écrit « ce », avec un « c » : il veut dire « la chose ».`;
const cest43 = (phrase) => `Essaie de dire « cela est » ou « c'était » : « ${phrase} », ça marche ! C'est donc « ce », qui veut dire « cela », avec le verbe être : tu écris « c'est », avec un « c ».`;
const sait43 = (sujet, forme, l) => `C'est le verbe savoir. Regarde le sujet : c'est ⟦${sujet}⟧ « ${sujet.toLowerCase()} ». Avec « ${sujet.toLowerCase()} », on écrit « ${forme} », avec un « ${l} ».`;
reecrit(B_R45_43, [
  `Ici, le mot désigne des personnes : les élèves qui ont fini. Pour désigner plusieurs personnes, on écrit « ceux », avec un « x », qui est le pluriel de « celui ». Le verbe « ont » est d'ailleurs au pluriel.`,
  ce43('qui'),
  se43('je me rends compte de mon erreur', ['Il', '« il »']),
  `Essaie avec « je » : on dirait « il ne m'arrive rien ». Le verbe « se passer » se construit avec « se » : il ne se passe rien. Tu écris « se », avec un « s ».`,
  `« Ce faisant » veut dire « en faisant cela ». Quand on peut dire « cela », on écrit « ce », avec un « c ».`,
  `Essaie avec « je » : « il faut que je me rende à l'évidence ». On dit « me » : le verbe « se rendre » se construit avec « me », « te », « se ». Tu écris « se ».`,
  ce43('que'),
  se43("je me suis enfin décidée", ['Elle', '« elle »'], "s'"),
  `Essaie de dire « cela est » : « cela est en forgeant qu'on devient forgeron », ça marche ! C'est « ce », qui veut dire « cela », devant le verbe être : tu écris « c' », avec un « c ».`,
  sait43('Je', 'je sais', 's'),
  `C'est le verbe savoir. Le sujet est ⟦Qui⟧ « qui », qui se conjugue comme « il » : qui sai<strong>t</strong>, avec un « t ».`,
  `Demande-toi à qui sont les affaires. Ce sont les siennes, celles de ⟦Il⟧ « il ». Pour dire « à lui », tu écris « ses », avec un « s ».`,
  `Ici, on désigne des paroles précises, celles qu'on vient d'entendre : ces paroles-là. Pour montrer, tu écris « ces », avec un « c ».`,
  `Demande-toi à qui sont les promesses. Ce sont ses promesses à lui, celles de ⟦il⟧ « il ». Tu écris « ses », avec un « s ».`,
  `Ici, on désigne les lignes qu'on est en train de lire : ces lignes-là. Pour montrer, tu écris « ces », avec un « c ».`,
  se43('je me suis souvenu de tout', ['Il', '« il »'], "s'est"),
  cest43("c'était à cette époque qu'il partit"),
  `Le verbe « se faire » se construit avec « se » : la nuit tombe, elle se fait. Avec ⟦nuit⟧ « la nuit », tu écris « s'est », avec un « s ».`,
  cest43('cela est fait'),
  cest43("c'était à toi que je parlais"),
  se43('je me suis faufilé sous la porte', ['chat', '« le chat »'], "s'est"),
  sait43('Elle', 'elle sait', 't'),
  sait43('Tu', 'tu sais', 's'),
  `Essaie avec « je » : « je me suis tu ». On dit « me » : le verbe « se taire » se construit avec « se ». Avec ⟦Il⟧ « il », tu écris « s'est ». Attention, « tu » est ici le participe passé du verbe « taire ».`,
  `Ici, le mot désigne des personnes : les gens que tu vois là-bas. Le verbe « sont » est au pluriel. Pour désigner plusieurs personnes, on écrit « ceux », avec un « x ».`,
  ce43('qu'),
  `Ici, le mot remplace ⟦candidats⟧ « les candidats » : ceux des candidats qui réussiront. Pour désigner plusieurs personnes, on écrit « ceux », avec un « x ».`,
  se43("je me suis fait mal", ['Il', '« il »'], "s'"),
  sait43('Je', 'je sais', 's'),
  cest43('cela est à eux de décider'),
]);

/* --- Règle 6 en 4e – 3e --- */
const sens43 = (q, fin) => `Pour choisir entre le singulier et le pluriel, demande-toi ce que veut dire l'expression. ${q} ${fin}`;
reecrit(B_R6_43, [
  sens43('Chaque chef d\'orchestre dirige un seul orchestre, le sien.', 'Tu mets donc le singulier : « orchestre », même s\'il y a plusieurs chefs.'),
  sens43('Dans chaque pot, il y a de la confiture : une matière qu\'on ne compte pas.', 'Tu mets le singulier : « confiture ».'),
  sens43('D\'habitude, un fruit a plusieurs pépins. Un fruit sans pépins, c\'est un fruit qui n\'en a aucun.', 'Tu mets le pluriel : « pépin<strong>s</strong> ».'),
  sens43('Une maison a normalement un seul toit.', 'Une maison sans toit : tu mets le singulier, « toit ».'),
  sens43('La viande est ici une matière, un aliment qu\'on ne compte pas.', 'Tu mets le singulier : « viande ».'),
  sens43('Une salle de spectacle, c\'est une salle faite pour le spectacle en général.', 'Tu mets le singulier : « spectacle ».'),
  sens43('Un livre de recettes en contient beaucoup.', 'Tu mets le pluriel : « recette<strong>s</strong> ».'),
  sens43('Chaque noyau vient d\'une seule pêche.', 'Tu mets donc le singulier : « pêche », même s\'il y a plusieurs noyaux.'),
  sens43('Un roman d\'aventures raconte de nombreuses aventures.', 'Tu mets le pluriel : « aventure<strong>s</strong> ».'),
  sens43('Dans une course d\'obstacles, il y a de nombreux obstacles à franchir.', 'Tu mets le pluriel : « obstacle<strong>s</strong> ».'),
  sens43('Un coup de poing, c\'est un coup donné avec un seul poing.', 'Tu mets le singulier : « poing ».'),
  sens43('Même s\'il y a plusieurs coups, chacun est donné avec un seul poing.', 'Tu mets donc le singulier : « poing ».'),
  sens43('Pour faire une gelée de groseilles, il faut beaucoup de groseilles.', 'Tu mets le pluriel : « groseille<strong>s</strong> ».'),
  sens43('Des hommes de valeur, ce sont des hommes qui ont de la valeur : c\'est une qualité, qu\'on ne compte pas.', 'Tu mets le singulier : « valeur ».'),
  sens43('Un marchand de légumes vend toutes sortes de légumes.', 'Tu mets le pluriel : « légume<strong>s</strong> ».'),
  sens43('Dans une boîte à outils, il y a de nombreux outils.', 'Tu mets le pluriel : « outil<strong>s</strong> ».'),
  sens43('Une salle d\'attente, c\'est une salle faite pour attendre.', 'Tu mets le singulier : « attente ».'),
  sens43('Être en manches de chemise, c\'est être sans veste : on voit les deux manches de la chemise.', 'Tu mets le pluriel : « manche<strong>s</strong> ».'),
  sens43('Des compagnons de route font tous la même route ensemble.', 'Tu mets le singulier : « route ».'),
  sens43('Un arbre en fleurs est couvert de nombreuses fleurs.', 'Tu mets le pluriel : « fleur<strong>s</strong> ».'),
  sens43('Un pré en pente n\'a qu\'une seule pente.', 'Tu mets le singulier : « pente ».'),
  sens43('Une avalanche de critiques, ce sont de très nombreuses critiques.', 'Tu mets le pluriel : « critique<strong>s</strong> ».'),
  sens43('Des cris de douleur, ce sont des cris pleins de douleur : c\'est un sentiment, qu\'on ne compte pas.', 'Tu mets le singulier : « douleur ».'),
  sens43('Une armée de fourmis, ce sont des milliers de fourmis.', 'Tu mets le pluriel : « fourmi<strong>s</strong> ».'),
  sens43('Le nom de cette matière s\'écrit toujours au pluriel : les mathématiques.', 'Tu écris « mathématique<strong>s</strong> ».'),
  sens43('Dans un champ de blé, on voit le blé comme une masse.', 'Tu mets le singulier : « blé ».'),
  sens43('Dans un champ de fleurs, on voit de nombreuses fleurs.', 'Tu mets le pluriel : « fleur<strong>s</strong> ».'),
  sens43('Chaque personne a un seul nom de famille.', 'Tu mets donc le singulier : « famille », même s\'il y a plusieurs noms.'),
  sens43('Le sable est une matière, qu\'on ne compte pas grain par grain.', 'Tu mets le singulier : « sable ».'),
  sens43('Une collection de timbres en réunit beaucoup.', 'Tu mets le pluriel : « timbre<strong>s</strong> ».'),
]);

/* --- Règle 7 en 4e – 3e --- */
const fut43 = (nous, pourquoi) => `${pourquoi} Pour vérifier, remplace « je » par « nous » : on dirait « ${nous} ». C'est le futur : avec « je », on écrit « ai », et on entend « é ».`;
const cond43 = (nous, pourquoi) => `${pourquoi} Pour vérifier, remplace « je » par « nous » : on dirait « ${nous} ». C'est le conditionnel : avec « je », on écrit « ais », et on entend « è ».`;
const imp43 = (pourquoi) => `${pourquoi} C'est l'imparfait : avec « je », il se termine par « ais ».`;
const ps43 = (pourquoi, fin) => `${pourquoi} On emploie le passé simple. ${fin}`;
reecrit(B_R7_43, [
  cond43('nous ne serions pas venus', 'La phrase pose une condition qui ne s\'est pas réalisée : si j\'avais su.'),
  fut43('quand nous aurons terminé', 'L\'action se passera dans l\'avenir, juste avant « je te le dirai ».'),
  imp43('« Je savais » décrit ce que je pensais, un état qui durait dans le passé.'),
  ps43('Ce jour-là, c\'est une action unique, un moment précis du récit.', 'Pour les verbes en « er », avec « je », il se termine par « ai » : je compos<strong>ai</strong>.'),
  cond43('nous serions', 'J\'ai promis, dans le passé, une chose qui devait arriver plus tard. Pour un futur vu depuis le passé, on emploie le conditionnel.'),
  fut43('nous serons', 'Je promets maintenant, au présent, une chose qui arrivera plus tard.'),
  cond43('nous prendrions', 'Avec « au cas où », on imagine une situation qui n\'est pas sûre.'),
  cond43('nous aimerions', 'C\'est une formule de politesse.'),
  cond43('nous aurions lu', 'La phrase pose une condition : si j\'avais eu le temps. Mais je ne l\'ai pas eu.'),
  fut43('dès que nous aurons fini', 'L\'action se passera dans l\'avenir, juste avant « je partirai ».'),
  ps43('Je poussai la porte, et la lumière entra : c\'est une action brève, au premier plan du récit.', 'Avec « je », il se termine par « ai » : je pouss<strong>ai</strong>.'),
  imp43('Pendant des années, chaque matin : c\'est une habitude du passé.'),
  cond43('nous n\'aurions jamais pensé', 'C\'est une supposition, une chose qu\'on n\'aurait pas imaginée.'),
  fut43('nous partirons', 'Il parle au moment même, avec ses propres mots, et il annonce l\'avenir : demain.'),
  `Ici, le sujet est ⟦il⟧ « il ». On rapporte ses paroles au passé : il a dit qu'il partirait. Pour un futur vu depuis le passé, on emploie le conditionnel. Avec « il », il se termine par « ait » : partir<strong>ait</strong>.`,
  fut43('nous ferons', 'C\'est une promesse pour l\'avenir.'),
  cond43('nous ferions', 'La phrase pose une condition : si je le pouvais. Après « si » et l\'imparfait, on emploie le conditionnel.'),
  ps43('D\'abord, j\'ai cru que c\'était une plaisanterie : c\'est une action précise du récit.', 'Le verbe « croire » fait au passé simple « je cru<strong>s</strong> », avec un « s ».'),
  imp43('« J\'avais dix ans » décrit une situation qui durait.'),
  ps43('Le jour de l\'examen, c\'est un moment précis du récit.', 'Avec « je », pour un verbe en « er », il se termine par « ai » : je tomb<strong>ai</strong>.'),
  fut43('nous serons contents', '« Demain » annonce l\'avenir.'),
  cond43('nous voudrions', 'C\'est une demande polie, avec une condition : si tu avais un moment.'),
  fut43('nous recevrons', '« Bientôt » annonce l\'avenir.'),
  cond43('nous devrions', 'Je devrais te le rendre, mais je l\'ai perdu : l\'action ne se fera pas.'),
  fut43('nous aurons', '« En juin » annonce une chose prévue dans l\'avenir.'),
  ps43('Soudain, c\'est une action brusque dans le récit.', 'Le verbe « percevoir » fait au passé simple « je perçu<strong>s</strong> », avec un « s ».'),
  fut43('nous ferons', 'C\'est une promesse pour l\'avenir, avec une condition : à condition que tu sois sage.'),
  cond43('que ferions-nous', 'C\'est une hypothèse : si j\'étais à ta place.'),
  cond43('nous aurions préféré', 'C\'est un regret.'),
  ps43('Ce jour-là, c\'est une action unique, un moment précis du récit.', 'Le verbe « aller » fait au passé simple « j\'all<strong>ai</strong> ».'),
]);

/* --- Règles 8 et 9 en 4e – 3e --- */
reecrit(B_R89_43, [
  `L'auxiliaire est « avoir ». Demande-toi : il a fait quoi ? « qu' », qui remplace ⟦efforts⟧ « les efforts ». Ce complément est placé avant le verbe, donc le participe s'accorde avec lui, au masculin pluriel : fait<strong>s</strong>.`,
  `Remplace par « vendre » : « j'ai entendu vendre », ça marche. C'est donc l'infinitif, en « er » : ⟦=entendus⟧ « entendus chanter ».`,
  `Demande-toi : qui chante ? Ce sont ⟦chanteurs⟧ « les chanteurs ». Le complément « que », placé avant, fait lui-même l'action de chanter : le participe s'accorde avec lui, au masculin pluriel. Entendu<strong>s</strong>.`,
  `Demande-toi : est-ce la chanson qui chante ? Non, c'est quelqu'un qui chante la chanson. Le complément « que » ne fait pas l'action : le participe ne s'accorde pas. Tu écris « entendu ».`,
  `Quand « fait » est suivi d'un infinitif, comme ⟦=couper⟧ « couper », il ne s'accorde jamais. Tu écris donc « elle s'est fait couper les cheveux ».`,
  `Quand « laissé » est suivi d'un infinitif, comme ⟦=partir⟧ « partir », il reste aujourd'hui invariable, comme « fait ». Tu écris donc « laissé ».`,
  `Le complément placé avant est le pronom ⟦en⟧ « en », qui veut dire « des pommes ». Avec « en », le participe ne s'accorde pas. Tu écris « mangé ».`,
  `Ici, « coûter » a son sens propre : le livre a coûté dix euros. « Dix euros » dit un prix, ce n'est pas un vrai complément d'objet. Le participe reste donc invariable : coûté.`,
  `Ici, « coûter » a un sens figuré : ce travail m'a causé des efforts. « Que », qui remplace ⟦efforts⟧ « les efforts », est un vrai complément placé avant : le participe s'accorde, au masculin pluriel. Coûté<strong>s</strong>.`,
  `« S'apercevoir » est un verbe qui s'emploie toujours avec « se ». Dans ce cas, le participe s'accorde avec le sujet ⟦Ils⟧ « ils », au masculin pluriel : aperçu<strong>s</strong>.`,
  `Ils ont serré quoi ? ⟦main⟧ « la main ». Ce complément est placé après le verbe : le participe ne s'accorde pas. Tu écris « serré ».`,
  `Elles ont écrit quoi ? ⟦lettres⟧ « des lettres ». Ce complément est placé après le verbe : le participe ne s'accorde pas. Tu écris « écrit ».`,
  `Elles ont écrit quoi ? « qu' », qui remplace ⟦lettres⟧ « les lettres ». Ce complément est placé avant le verbe : le participe s'accorde, au féminin pluriel. Écrit<strong>es</strong>.`,
  `On dit « parler à quelqu'un » : elles ont parlé l'une à l'autre. Le « se » veut dire « à elles », ce n'est pas un complément d'objet direct. Le participe ne s'accorde donc pas : parlé.`,
  `Avec le verbe « se plaire », le participe « plu » reste toujours invariable. Tu écris « elles se sont plu ».`,
  `On dit « succéder à quelqu'un » : ils ont succédé l'un à l'autre. Le « se » veut dire « à eux » : ce n'est pas un complément d'objet direct. Le participe reste invariable : succédé.`,
  `Quand « fait » est suivi d'un infinitif, comme ⟦=tomber⟧ « tomber », il ne s'accorde jamais. Tu écris « fait ».`,
  `Ici, ⟦il⟧ « il » ne désigne personne : « il a fait chaud », c'est comme « il pleut ». Avec un verbe impersonnel, le participe reste toujours invariable : fait.`,
  `Le verbe « falloir » ne s'emploie qu'avec « il » impersonnel : il faut, il a fallu. Son participe reste toujours invariable : fallu.`,
  `L'auxiliaire est « avoir », et le complément « sa veste » est placé après : pas d'accord. Pour la dernière lettre, mets-le au féminin : « une chose remise ». On entend le « s » : remi<strong>s</strong>.`,
  `L'auxiliaire est ⟦=est⟧ « être » : le participe s'accorde avec le sujet ⟦Elle⟧ « elle », au féminin. Assis<strong>e</strong>.`,
  `L'auxiliaire est « avoir », et il n'y a pas de complément d'objet placé avant. Le participe reste invariable : décidé.`,
  `L'auxiliaire est « avoir ». Tu as commis quoi ? « que », qui remplace ⟦fautes⟧ « les fautes ». Ce complément est placé avant : le participe s'accorde, au féminin pluriel. Commis<strong>es</strong>.`,
  `Attention : « a été », c'est le verbe être. Le participe s'accorde avec le sujet ⟦Elle⟧ « elle », au féminin : élu<strong>e</strong>.`,
  `L'auxiliaire est « avoir ». Il a offert quoi ? ⟦les⟧ « les », qui remplace les fleurs. Ce complément est placé avant : le participe s'accorde, au féminin pluriel. Offert<strong>es</strong>.`,
  `L'auxiliaire est « avoir ». Tu as lu quoi ? ⟦livres⟧ « combien de livres », placé avant le verbe. Le participe s'accorde donc avec « livres », au masculin pluriel : lu<strong>s</strong>.`,
  `Il a dû prendre la décision : ce qu'il a dû, c'est « prendre ». Le complément de « dû » est donc le verbe à l'infinitif, pas la décision. Le participe reste invariable : « dû », avec son accent circonflexe.`,
  `Il a vécu pendant des années : « les années » dit combien de temps, ce n'est pas un complément d'objet. Le participe reste invariable : vécu.`,
  `Ici, il a vécu des dangers : il les a connus, traversés. « Que », qui remplace ⟦dangers⟧ « les dangers », est un vrai complément placé avant : le participe s'accorde, au masculin pluriel. Vécu<strong>s</strong>.`,
  `Le verbe « se promener » se construit avec ⟦=sommes⟧ « être ». Le participe s'accorde avec le sujet ⟦Nous⟧ « nous », ici au masculin pluriel : promené<strong>s</strong>.`,
]);

/* --- Règle 10 en 4e – 3e --- */
const S43 = (d, p, raison, forme) => `Regarde ce qui commande le verbe : ⟦${d}⟧ « ${p} ». ${raison} Dans ce cas, on emploie le subjonctif : ${forme}.`;
const I43 = (d, p, raison, forme) => `Regarde ce qui commande le verbe : ⟦${d}⟧ « ${p} ». ${raison} Dans ce cas, on emploie l'indicatif : ${forme}.`;
reecrit(B_R10_43, [
  S43('Quoiqu', 'quoique', 'Cette conjonction veut dire « bien que », et elle oblige au subjonctif.', '« qu\'il soi<strong>t</strong> »'),
  S43('sans', 'sans que', 'Cette conjonction oblige au subjonctif.', '« que je puiss<strong>e</strong> »'),
  S43('crainte', 'de crainte que', 'C\'est une crainte : la chose n\'est pas réelle, on la redoute.', '« qu\'il ne s\'inquièt<strong>e</strong> »'),
  S43('plus', 'le plus beau... que', 'Après un superlatif, on emploie souvent le subjonctif.', '« que j\'ai<strong>e</strong> lu »'),
  S43('seul', 'le seul... qui', 'Après « le seul », on emploie souvent le subjonctif.', '« qui me comprenn<strong>e</strong> »'),
  S43('semble', 'il semble que', 'C\'est une simple apparence, pas une certitude.', '« qu\'il ai<strong>t</strong> raison »'),
  I43('me', 'il me semble que', 'Attention, c\'est un piège : avec « me », je donne mon avis, comme si je disais « je pense que ».', '« il a raison »'),
  S43('Bien', 'bien que', 'Cette conjonction oblige toujours au subjonctif.', '« que tu ai<strong>es</strong> tort »'),
  I43('sûr', 'je suis sûr que', 'C\'est une certitude.', '« tu as tort »'),
  S43('pas', 'je ne suis pas sûr que', 'Avec la négation, c\'est un doute.', '« que tu ai<strong>es</strong> tort »'),
  S43('attendant', 'en attendant que', 'La chose n\'est pas encore arrivée.', '« qu\'il revienn<strong>e</strong> »'),
  S43('Pourvu', 'pourvu que', 'C\'est un souhait.', '« qu\'il ne pleuv<strong>e</strong> pas »'),
  I43('évident', 'il est évident que', 'C\'est une évidence, une chose sûre.', '« il men<strong>t</strong> »'),
  S43('étonnant', 'il est étonnant que', 'C\'est un sentiment, l\'étonnement.', '« qu\'il ment<strong>e</strong> »'),
  S43('regrette', 'je regrette que', 'C\'est un sentiment, le regret.', '« que vous soy<strong>ez</strong> partis »'),
  I43('constate', 'je constate que', 'C\'est un constat, un fait réel.', '« vous êtes partis »'),
  S43('faut', 'il faut que', 'C\'est une obligation.', 'avec « nous », « que nous travaill<strong>ions</strong> », avec « ions »'),
  S43('faut', 'il faut que', 'C\'est une obligation.', 'le verbe « voir » donne « que vous voy<strong>iez</strong> », avec « iez »'),
  S43('Avant', 'avant que', 'La chose n\'est pas encore arrivée.', '« qu\'il ne part<strong>e</strong> »'),
  I43('Après', 'après que', 'Attention, c\'est un piège ! La chose est déjà faite, elle est réelle.', 'ici le passé antérieur, « fut », sans accent circonflexe'),
  S43('doute', 'je doute que', 'C\'est un doute.', '« qu\'il puiss<strong>e</strong> »'),
  S43('crains', 'je crains que', 'C\'est une crainte.', '« qu\'il ne soi<strong>t</strong> trop tard »'),
  `La phrase commence par « que » et pose deux possibilités : que tu sois d'accord, ou que tu ne le sois pas. On emploie le subjonctif : « que tu soi<strong>s</strong> ».`,
  S43('exige', 'il exige que', 'C\'est une volonté, un ordre.', '« que nous soy<strong>ons</strong> »'),
  I43('affirme', 'il affirme que', 'Il présente la chose comme vraie.', '« nous sommes »'),
  S43('ordonne', 'il ordonne que', 'C\'est un ordre.', '« que nous soy<strong>ons</strong> »'),
  S43('temps', 'il est temps que', 'La chose n\'est pas encore faite.', '« que tu comprenn<strong>es</strong> »'),
  I43('espère', 'j\'espère que', 'Attention, c\'est un piège ! Avec « espérer », on imagine la chose comme si elle allait vraiment arriver.', '« il fera beau »'),
  S43('souhaite', 'je souhaite que', 'C\'est un souhait.', '« qu\'il fass<strong>e</strong> beau »'),
  `« Où que » veut dire « dans n'importe quel endroit ». Cette expression oblige au subjonctif : le verbe « aller » donne « où que tu aill<strong>es</strong> ».`,
]);
/* ============================================================
   v13 : LES TEXTES À CORRIGER — LES EXPLICATIONS DITES COMME UN PROFESSEUR À L'ORAL
   Chaque faute du texte reçoit une explication rédigée, qui remplace la petite note d'avant.
   ⟦mot⟧ : une flèche part de ce mot du texte (le plus proche de la faute) vers la correction ;
   ⟦=mot⟧ : le mot est souligné quand la voix le signale.
   ============================================================ */
function reexplique(niveau, n, L) {
  const T = TEXTES_CORRIGE[niveau] && TEXTES_CORRIGE[niveau][n];
  if (!T) return;
  let k = 0;
  T.texte = T.texte.replace(/\[\[([^|\]]*)\|([^|\]]*)\|([^|\]]*)(?:\|[^\]]*)?\]\]/g, (m, a, b, c) => { const e = L[k]; k += 1; return e ? `[[${a}|${b}|${c}|${e}]]` : m; });
  if (k !== L.length) REECRIT_ECARTS.push(`${T.titre} : ${k} fautes, ${L.length} explications`);
}
const tAvait = (p) => `Essaie de dire « avait » à la place : « ${p} », ça marche ! C'est donc le verbe avoir, et tu écris « a », sans accent.`;
const tEtait = (p) => `Essaie de dire « était » à la place : « ${p} », ça marche ! C'est donc le verbe être : tu écris « est ».`;
const tEtaient = (p) => `Essaie de dire « étaient » à la place : « ${p} », ça marche ! C'est donc le verbe être : tu écris « sont », avec un « t ».`;
const tAvaient = (p) => `Essaie de dire « avaient » à la place : « ${p} », ça marche ! C'est donc le verbe avoir : tu écris « ont », avec un « t ».`;
const tVendre = (p) => `Remplace le verbe par « vendre » ou « vendu » : on dirait « ${p} ». C'est donc l'infinitif, et tu écris « er ».`;
const tVendu = (p) => `Remplace le verbe par « vendre » ou « vendu » : on dirait « ${p} ». C'est donc le participe passé, et tu écris « é ».`;
const tSiens = (quoi, qui) => `Demande-toi à qui sont ${quoi}. Ce sont ${quoi} de ⟦${qui[0]}⟧${qui[1]} : les siens. Pour dire « à lui » ou « à elle », tu écris « ses », avec un « s ».`;
const tMe = (je, sujet) => `Essaie de dire la phrase avec « je » : « ${je} ». On dit « me » : c'est un verbe qui se construit avec « me », « te », « se ». Avec ⟦${sujet[0]}⟧${sujet[1]}, tu écris donc « se », avec un « s ».`;
const tCela = (p) => `Essaie de dire « cela est » ou « c'était » : « ${p} », ça marche ! C'est « ce », qui veut dire « cela », avec le verbe être. Tu écris donc avec un « c ».`;
const tOu = `Ici, le mot parle d'un lieu. Pour un lieu, tu écris « où », avec un accent. Essaie de dire « ou bien » : ça ne marche pas.`;

/* ---------- CE1 – CE2 ---------- */
reexplique('ce', 0, [
  tAvait('sa grand-mère lui avait fait un joli chaperon'),
  tEtait('elle était malade'),
  `Essaie de dire « et puis » : « cette galette et puis ce petit pot de beurre », ça marche ! Le mot relie deux choses : tu écris « et ».`,
  tVendre('le loup voudrait bien la vendre'),
  `Demande-toi : qui est-ce qui travaille ? Ce sont ⟦bûcherons⟧ « des bûcherons ». Ils sont plusieurs, c'est « ils » : le verbe prend « ent », travaill<strong>ent</strong>.`,
  `Le petit mot ⟦les⟧ « les » montre qu'il y a plusieurs maisons : c'est un pluriel. Le nom prend donc un « s » : maison<strong>s</strong>.`,
  `Le petit mot ⟦les⟧ « les » montre qu'il y a plusieurs papillons : c'est un pluriel. Le nom prend donc un « s » : papillon<strong>s</strong>.`,
  `Demande-toi à qui sont les cheveux. Ce sont ceux de la ⟦fille⟧ petite fille : les siens. Pour dire « à elle », tu écris « ses », avec un « s ».`,
  tAvait('le loup avait couru jusqu\'à la maison'),
  `Demande-toi : qui est-ce qui frappe ? C'est ⟦Il⟧ « il », le loup. Avec « il », le verbe se termine par un « e », sans « s » : il frapp<strong>e</strong>.`,
]);
reexplique('ce', 1, [
  `Demande-toi à qui sont les chèvres. Ce sont celles de ⟦Seguin⟧ monsieur Seguin : les siennes. Pour dire « à lui », tu écris « ses », avec un « s ».`,
  `L'adjectif décrit ⟦chèvre⟧ « chèvre », un nom féminin : on dit « une » chèvre. Au féminin, l'adjectif prend un « e » : petit<strong>e</strong>.`,
  tAvait('elle avait des yeux doux'),
  `L'adjectif décrit ⟦cornes⟧ « des cornes », qui sont plusieurs : c'est un pluriel. L'adjectif prend un « s » : noire<strong>s</strong>.`,
  tEtait('Blanquette était contente'),
  `Demande-toi : qui est-ce qui joue ? C'est ⟦elle⟧ « elle », Blanquette. Avec « elle », le verbe se termine par un « e », sans « s » : elle jou<strong>e</strong>.`,
  tEtaient('les chèvres étaient libres'),
  tVendre('je veux vendre dans la montagne'),
  tVendu('monsieur Seguin a vendu'),
  `Demande-toi : qui est-ce qui fait fête ? Ce sont ⟦fleurs⟧ les fleurs et les grands ⟦arbres⟧ arbres. Cela fait plusieurs sujets, c'est « ils ». Le verbe « faire » donne « ils font ».`,
]);
reexplique('ce', 2, [
  tAvait('sa maman lui avait offert une poupée'),
  `L'adjectif décrit ⟦joues⟧ « des joues », qui sont deux : c'est un pluriel. L'adjectif prend un « s » : rose<strong>s</strong>.`,
  `L'adjectif décrit ⟦yeux⟧ « yeux », au pluriel. Au pluriel, « beau » prend un « x », et pas un « s » : beau<strong>x</strong>.`,
  tVendre('elle aime la vendre dans le jardin'),
  tAvait('ma poupée avait froid'),
  tEtait('elle était toute pâle'),
  `Demande-toi : qu'est-ce qui tombe ? Ce sont ⟦yeux⟧ « les yeux » de la poupée. Ils sont deux, c'est « ils » : le verbe prend « ent », tomb<strong>ent</strong>.`,
  `Demande-toi à qui sont les joues. Ce sont celles de la ⟦poupée⟧ poupée : les siennes. Tu écris « ses », avec un « s ».`,
  tVendre('tu as voulu la vendre'),
  `Demande-toi : qu'est-ce qui ne supporte pas la chaleur ? C'est ⟦cire⟧ « la cire », c'est « elle ». Le verbe se termine par un « e », sans « s » : elle support<strong>e</strong>.`,
]);
reexplique('ce', 3, [
  tEtait('un corbeau était perché sur un arbre'),
  `L'adjectif décrit ⟦fromage⟧ « un fromage », qui est un nom masculin. Il ne prend donc pas de « e » : odorant.`,
  `Demande-toi : qui est-ce qui passe ? C'est ⟦renard⟧ « un renard », un seul : c'est « il ». Le verbe se termine par un « e », sans « s » : il pass<strong>e</strong>.`,
  `Demande-toi : qu'est-ce qui donne faim ? C'est ⟦odeur⟧ « l'odeur » du fromage, c'est « elle ». Le verbe se termine par un « e », sans « s » : elle donn<strong>e</strong>.`,
  tVendre('il voudrait bien le vendre'),
  tEtaient('vos plumes étaient magnifiques'),
  `L'adjectif décrit ⟦plumes⟧ « vos plumes », au féminin pluriel. Au féminin, « beau » devient « belle », et au pluriel « belle<strong>s</strong> ».`,
  `Demande-toi à qui sont les babines. Ce sont celles du ⟦renard⟧ renard : les siennes. Tu écris « ses », avec un « s ».`,
  tAvait('le corbeau avait compris la leçon'),
  tVendu('il a vendu'),
]);

/* ---------- CM1 – CM2 ---------- */
reexplique('cm', 0, [
  `L'adjectif décrit ⟦gentleman⟧ « un gentleman », un homme : c'est un nom masculin. L'adjectif reste donc au masculin, sans « e » et avec un seul « l » : ponctuel.`,
  tMe('je me levais à huit heures', ['il', ' « il »']),
  `Demande-toi à qui sont les amis. Ce sont les amis de ⟦Fogg⟧ Phileas Fogg : les siens. Tu écris « ses », avec un « s ».`,
  `Demande-toi : qui discutait ? ⟦ceux-ci⟧ « Ceux-ci », c'est-à-dire ses amis. Ils sont plusieurs, c'est « ils » : à l'imparfait, le verbe se termine par « aient », discut<strong>aient</strong>.`,
  tAvait('le voleur avait fui'),
  `Regarde : le sujet est ⟦on⟧ « on ». Avec « on », le verbe se conjugue comme avec « il », sans « s » à la fin : on le retrouver<strong>a</strong>.`,
  tCela('cela est impossible'),
  `Fogg annonce ce qu'il va faire ce soir, c'est sûr. Remplace « je » par « nous » : on dirait « nous partirons ». C'est le futur, et avec « je », on écrit « ai » : je partir<strong>ai</strong>.`,
  `L'adjectif décrit ⟦vie⟧ « une vie », au singulier : une seule vie. Il ne prend donc pas de « s » : calme.`,
  `Le participe est employé avec le verbe ⟦=étaient⟧ « être ». Il s'accorde donc avec le sujet ⟦hommes⟧ « les deux hommes », au masculin pluriel : installé<strong>s</strong>.`,
  `Pour trouver la dernière lettre d'un participe, mets-le au féminin : on dirait « une valise remplie ». On n'entend pas de « t » : tu écris « rempli », sans « t ».`,
  tVendre('il fallait vendre la France'),
  `Le mot parle d'un lieu : Fogg savait vers quel endroit il allait. Pour un lieu, tu écris « où », avec un accent.`,
  `Attention au piège : « les » est juste devant le verbe, mais ce n'est pas le sujet. Qui suivait ? C'est ⟦policier⟧ « un policier », un seul : il suiv<strong>ait</strong>.`,
  `Fix était en train de penser : c'est une action qui dure dans le passé, à l'imparfait. Avec « il », l'imparfait se termine par « ait » : il pens<strong>ait</strong>.`,
]);
reexplique('cm', 1, [
  tAvait('Rémi avait huit ans'),
  `Demande-toi : qui décide ? C'est ⟦mari⟧ « son mari », une seule personne : c'est « il ». Le verbe se termine par un « e », sans « s » : il décid<strong>e</strong>.`,
  `L'adjectif décrit ⟦animaux⟧ « ces animaux », au masculin pluriel. Il prend un « s » : savant<strong>s</strong>.`,
  tVendre('Rémi doit vendre la maison'),
  tMe('je me retourne une dernière fois', ['Il', ' « il »']),
  tEtaient('ses yeux étaient pleins de larmes'),
  `Rémi promet une chose pour l'avenir. Remplace « je » par « nous » : on dirait « nous saurons ». C'est le futur, et avec « je », on écrit « ai » : je saur<strong>ai</strong>.`,
  `Demande-toi : qui devient son ami ? C'est ⟦Capi⟧ Capi, un seul chien : c'est « il ». Avec « il », le verbe « devenir » se termine par un « t » : il devien<strong>t</strong>.`,
  `L'adjectif décrit ⟦granges⟧ « des granges », au féminin pluriel. Il prend un « e » et un « s » : glacé<strong>es</strong>.`,
  `Le participe est employé avec le verbe ⟦=sont⟧ « être ». Il s'accorde donc avec le sujet, ⟦Zerbino⟧ Zerbino et Dolce : deux chiens, au masculin pluriel. Parti<strong>s</strong>.`,
  `L'auxiliaire est « avoir ». Mais les loups ont dévoré qui ? ⟦les⟧ « les », c'est-à-dire les deux chiens. Ce complément est placé avant le verbe : le participe s'accorde avec lui, au masculin pluriel. Dévoré<strong>s</strong>.`,
  `Demande-toi à qui sont les compagnons. Ce sont ceux de ⟦Rémi⟧ Rémi : les siens. Tu écris « ses », avec un « s ».`,
  tVendre('Vitalis essaie de le vendre'),
  `Demande-toi : qui tremblait ? « Qui » remplace ⟦singe⟧ « le petit singe », un seul : c'est « il ». À l'imparfait, avec « il », le verbe se termine par « ait » : trembl<strong>ait</strong>.`,
  `L'adjectif décrit trois personnages : ⟦Capi⟧ Capi, Vitalis et Rémi. Ils sont plusieurs, au masculin : l'adjectif prend un « s », seul<strong>s</strong>.`,
]);
reexplique('cm', 2, [
  tMe('je me réveille', ['Loup', ' « Père Loup »']),
  `Demande-toi : qui chasse ? C'est ⟦Khan⟧ Shere Khan, le tigre, un seul animal : c'est « il ». Le verbe se termine par un « e » : il chass<strong>e</strong>.`,
  tVendre('il sait à peine vendre'),
  tMe('je me blottis contre les louveteaux', ['il', ' « il »']),
  `L'adjectif décrit ⟦Il⟧ « il », le petit d'homme, un garçon. Il se met donc au masculin : courageux, comme « petit ».`,
  tCela('cela est ma proie'),
  `Regarde le sujet : c'est ⟦Il⟧ « il », le petit d'homme. Au futur, avec « il », le verbe se termine par « a », sans « s » : il vivr<strong>a</strong>.`,
  `Attention au piège : « lui » est juste devant le verbe, mais il veut dire « à Mowgli ». Qui apprend ? C'est ⟦Baloo⟧ Baloo, l'ours, c'est « il » : il appren<strong>d</strong>, avec un « d ».`,
  `L'adjectif décrit ⟦panthère⟧ « la panthère », un nom féminin. Il prend donc un « e » : noir<strong>e</strong>.`,
  tEtaient('Mowgli et ses frères étaient devenus inséparables'),
  tVendu('Shere Khan n\'a pas vendu'),
  `Shere Khan annonce ce qu'il fera un jour, il en est sûr. Remplace « je » par « nous » : on dirait « nous mangerons ». C'est le futur, et avec « je », on écrit « ai » : je manger<strong>ai</strong>.`,
  tAvait('Mowgli, lui, avait appris'),
  `L'auxiliaire est « avoir ». Les loups avaient accueilli qui ? « l' », c'est-à-dire ⟦Mowgli⟧ Mowgli, un seul garçon. Le participe s'accorde avec lui, au masculin singulier : accueilli, sans « s ».`,
  `L'adjectif décrit ⟦branche⟧ « une branche », un nom féminin. Il prend donc un « e » : enflammé<strong>e</strong>.`,
]);
reexplique('cm', 3, [
  `Le texte décrit le pays autrefois : c'est une description dans le passé, à l'imparfait. Le verbe être, avec ⟦pays⟧ « le pays », donne « il ét<strong>ait</strong> ».`,
  `Demande-toi : qui apportait le blé ? Ce sont ⟦paysans⟧ « les paysans », plusieurs : c'est « ils ». À l'imparfait, le verbe se termine par « aient » : apport<strong>aient</strong>.`,
  tVendu('des Parisiens ont vendu une minoterie'),
  `Le verbe « s'arrêter » se construit avec ⟦=sont⟧ « être ». Le participe s'accorde donc avec le sujet ⟦moulins⟧ « les moulins », au masculin pluriel : arrêté<strong>s</strong>.`,
  `Demande-toi : qu'est-ce qui continuait de tourner ? C'est ⟦celui⟧ « celui » de maître Cornille, un seul moulin : c'est « il ». Le verbe se termine par « ait » : continu<strong>ait</strong>.`,
  tCela('cela est mon secret'),
  tMe('je me méfiais de tout le monde', ['qui', ' « qui », le meunier,']),
  tEtaient('Vivette et son amoureux étaient montés au moulin'),
  tAvaient('ils avaient trouvé la porte fermée'),
  `Le participe est employé avec le verbe ⟦=sont⟧ « être ». Il s'accorde donc avec le sujet ⟦Ils⟧ « ils », au masculin pluriel : entré<strong>s</strong>.`,
  `Le participe décrit ⟦sacs⟧ « des sacs », comme un adjectif. Pour trouver la dernière lettre, mets-le au féminin : « une boîte remplie ». Pas de « t » ! Et comme les sacs sont plusieurs, tu écris « rempli<strong>s</strong> ».`,
  `Demande-toi à qui sont les ailes. Ce sont celles du ⟦moulin⟧ moulin : les siennes. Tu écris « ses », avec un « s ».`,
  `« Chacun » veut dire « chaque personne, une par une ». ⟦chacun⟧ « Chacun » est un sujet au singulier, comme « il » : il apport<strong>ait</strong>.`,
  `L'adjectif décrit ⟦ânes⟧ « les ânes », au masculin pluriel. Il prend un « s » : chargé<strong>s</strong>.`,
  `Le meunier annonce ce qu'il fera jusqu'à sa mort, il en est sûr. Remplace « je » par « nous » : on dirait « nous travaillerons ». C'est le futur : je travailler<strong>ai</strong>.`,
]);

/* ---------- 6e – 5e ---------- */
reexplique('65', 0, [
  tAvait('la Thénardier avait ordonné'),
  `Après ⟦=d⟧ « d'aller », il y a un second verbe : remplace-le par « vendre » : « aller vendre de l'eau ». C'est l'infinitif : cherch<strong>er</strong>.`,
  `Demande-toi : qui tremblait ? C'est ⟦enfant⟧ « l'enfant », une seule personne : c'est « elle ». À l'imparfait, le verbe se termine par « ait » : trembl<strong>ait</strong>.`,
  `L'adjectif décrit ⟦nuit⟧ « la nuit », un nom féminin. Il prend donc un « e » : noir<strong>e</strong>.`,
  `Demande-toi : qu'est-ce qui disparaissait ? Ce sont ⟦lumières⟧ « les dernières lumières », au pluriel : c'est « elles ». À l'imparfait, le verbe se termine par « aient » : disparaiss<strong>aient</strong>.`,
  tMe('je me penchais sur elle', ['arbres', ' « les arbres »']),
  `Demande-toi : qui marchait ? C'est ⟦Elle⟧ « elle », Cosette. À l'imparfait, avec « elle », le verbe se termine par « ait » : elle march<strong>ait</strong>.`,
  `Attention, ce n'est pas un participe : il n'y a pas d'auxiliaire. C'est le verbe « remplir » au passé simple, comme « arriva » juste avant. Avec ⟦Elle⟧ « elle », il s'écrit avec un « t » : elle rempli<strong>t</strong>.`,
  tVendre('elle voulut le vendre'),
  `Regarde ce qui commande le verbe : ⟦faut⟧ « il faut que ». C'est une obligation : après « il faut que », on emploie le subjonctif, et non le futur. Tu écris « que je rentr<strong>e</strong> ».`,
  `L'adjectif décrit ⟦homme⟧ « un homme », un nom masculin. Il ne prend donc pas de « e » : grand.`,
  `Le participe décrit ⟦homme⟧ « l'homme », un seul, au masculin. Il ne prend donc ni « e » ni « s » : vêtu.`,
  `Attention : il n'y a pas d'auxiliaire, ce n'est donc pas un participe. C'est le verbe « prendre » au passé simple, avec ⟦Il⟧ « il » : il pri<strong>t</strong>, avec un « t ».`,
  `Pour choisir entre le singulier et le pluriel, demande-toi : des yeux pleins de quoi ? De ⟦pleins⟧ plusieurs larmes, qu'on peut compter. Tu mets donc le pluriel : larme<strong>s</strong>.`,
  `L'homme promet ce qu'il va faire, c'est sûr. Remplace « je » par « nous » : on dirait « nous le porterons ». C'est le futur, et avec « je », on écrit « ai » : je porter<strong>ai</strong>.`,
  tEtaient('ils étaient alors repartis'),
  `Le texte décrit comment se sentait la petite fille : c'est une description dans le passé, à l'imparfait. Le verbe être, avec ⟦fille⟧ « la petite fille », donne « elle ét<strong>ait</strong> ».`,
  tCela('cela était Jean Valjean'),
]);
reexplique('65', 1, [
  `Demande-toi : qui arrivait ? C'est ⟦Gascon⟧ « un jeune Gascon », une seule personne : c'est « il ». À l'imparfait, le verbe se termine par « ait » : arriv<strong>ait</strong>.`,
  `Attention au piège : « lui » est juste devant le verbe, mais il veut dire « à d'Artagnan ». Qui avait donné ? C'est ⟦père⟧ « son père », c'est « il » : il av<strong>ait</strong>.`,
  tMe('je me moquai de son cheval', ['gentilhomme', ' « un gentilhomme »']),
  `L'adjectif décrit ⟦Artagnan⟧ d'Artagnan, un homme. Il se met donc au masculin : fier, sans « e ».`,
  tVendre('vous allez vendre vos paroles'),
  `Demande-toi : qui frappa ? Ce sont ⟦valets⟧ « les valets », plusieurs : c'est « ils ». Au passé simple, avec « ils », le verbe se termine par « èrent » : frapp<strong>èrent</strong>.`,
  `Pour choisir entre le singulier et le pluriel, demande-toi ce qu'est une ⟦pluie⟧ « pluie de coups » : beaucoup de coups, qui tombent comme des gouttes. Tu mets le pluriel : coup<strong>s</strong>.`,
  `Le participe est employé avec le verbe ⟦=était⟧ « être ». Pour trouver sa dernière lettre, mets-le au féminin : « elle était partie ». On n'entend pas de « t » : parti.`,
  `L'auxiliaire est ⟦=avait⟧ « avoir », et il n'y a pas de complément d'objet placé avant. Le participe ne s'accorde donc pas avec « la lettre » : disparu, sans « e ».`,
  tVendre('il jura de vendre cet homme'),
  `D'Artagnan parle d'un jour à venir. Remplace « je » par « nous » : on dirait « le jour où nous le trouverons ». C'est le futur, et avec « je », on écrit « ai » : je trouver<strong>ai</strong>.`,
  `Regarde ce qui commande le verbe : ⟦faudra⟧ « il faudra qu' ». C'est une obligation : on emploie le subjonctif. Le verbe « rendre » donne « qu'il me rend<strong>e</strong> ».`,
  `Demande-toi à qui sont les écus. Ce sont ceux de d'⟦Artagnan⟧Artagnan : les siens. Tu écris « ses », avec un « s ».`,
  `L'adjectif décrit ⟦couleurs⟧ « les couleurs », au féminin pluriel. Il prend un « s » : étrange<strong>s</strong>.`,
  tAvait('le voyage avait duré plusieurs jours'),
  tMe('je me présentai chez M. de Tréville', ['il', ' « il »']),
  `Ici, le mot veut dire « en ce qui concerne » : en ce qui concerne d'Artagnan. Dans ce sens, tu écris « quant », avec un « t », suivi de « à ».`,
  `Remplace par « vendu » : « il resta vendu », ça marche. C'est le participe passé, employé comme un adjectif : figé, avec « é ».`,
]);
reexplique('65', 2, [
  `Demande-toi à qui sont les compagnons. Ce sont ceux d'⟦Ulysse⟧Ulysse : les siens. Tu écris « ses », avec un « s ».`,
  `Demande-toi : qui naviguait ? ⟦Ulysse⟧ Ulysse et ses compagnons : ils sont plusieurs, c'est « ils ». À l'imparfait, le verbe se termine par « aient » : navigu<strong>aient</strong>.`,
  `L'adjectif décrit ⟦île⟧ « une île », un nom féminin. Il prend donc un « e » : inconnu<strong>e</strong>.`,
  `Pour choisir entre le singulier et le pluriel, demande-toi : une grotte pleine de quoi ? De ⟦pleine⟧ nombreux fromages, qu'on peut compter, comme les agneaux. Tu mets le pluriel : fromage<strong>s</strong>.`,
  tCela('cela était la grotte du Cyclope'),
  `Demande-toi : qui rentra ? C'est ⟦monstre⟧ « le monstre », c'est « il ». Au passé simple, avec « il », un verbe en « er » se termine par « a » : il rentr<strong>a</strong>.`,
  `Demande-toi : qui avait un plan ? « Qui » remplace ⟦Ulysse⟧ Ulysse, c'est « il ». À l'imparfait, avec « il », le verbe se termine par « ait » : il av<strong>ait</strong>.`,
  `Attention : il n'y a pas d'auxiliaire, ce n'est donc pas un participe. C'est le verbe « boire » au passé simple, avec ⟦Cyclope⟧ « le Cyclope » : il bu<strong>t</strong>, avec un « t ».`,
  `L'auxiliaire est « avoir ». Pour trouver la dernière lettre du participe, mets-le au féminin : « une pointe durcie ». On n'entend pas de « t » : durci.`,
  tMe('je me moquai de lui', ['Ils', ' « ils »']),
  `Le participe décrit ⟦Grecs⟧ « les Grecs », comme un adjectif, au masculin pluriel. Il prend un « s » : caché<strong>s</strong>.`,
  tAvaient('ils avaient couru jusqu\'au bateau'),
  tVendre('le géant voulait les vendre'),
  `Le géant lançait des rochers, encore et encore : c'est une action qui dure dans le passé, à l'imparfait. Avec ⟦il⟧ « il », l'imparfait se termine par « ait » : lan<strong>çait</strong>.`,
  `L'adjectif décrit ⟦mer⟧ « la mer », un nom féminin. Il prend donc un « e » : agité<strong>e</strong>.`,
  tOu,
  `Ulysse annonce ce qu'il fera, il en est sûr. Remplace « je » par « nous » : on dirait « nous raconterons ». C'est le futur, et avec « je », on écrit « ai » : je raconter<strong>ai</strong>.`,
  `Regarde ce qui commande le verbe : ⟦pour⟧ « pour qu' ». C'est un but : après « pour que », on emploie le subjonctif. Le verbe « revoir » donne « qu'il ne revoi<strong>e</strong> jamais ».`,
]);
reexplique('65', 3, [
  `Demande-toi : qui tenait l'auberge ? Ce sont ⟦parents⟧ « mes parents », plusieurs : c'est « ils ». À l'imparfait, le verbe se termine par « aient » : ten<strong>aient</strong>.`,
  `Demande-toi : qui passait ses journées ? C'est ⟦Il⟧ « il », le vieux marin. À l'imparfait, avec « il », le verbe se termine par « ait » : il pass<strong>ait</strong>.`,
  `Pour choisir entre le singulier et le pluriel, demande-toi : des chansons de qui ? Des chansons que chantent les ⟦chansons⟧ pirates, qui sont nombreux. Tu mets le pluriel : pirate<strong>s</strong>.`,
  `Regarde ce qui commande le verbe : ⟦pour⟧ « pour que ». C'est un but : après « pour que », on emploie le subjonctif, et non l'imparfait. Tu écris « que je guett<strong>e</strong> ».`,
  `L'adjectif décrit ⟦hommes⟧ « des hommes », au masculin pluriel. Il prend un « s » : menaçant<strong>s</strong>.`,
  `L'auxiliaire est ⟦=avons⟧ « avoir », et le complément « son coffre » est placé après. Le participe ne s'accorde pas avec le sujet « nous » : ouvert, sans « s ».`,
  tCela('cela était une carte'),
  `L'auxiliaire est ⟦=avait⟧ « avoir ». Le pirate avait caché quoi ? ⟦trésor⟧ « son trésor », placé après le verbe. Le participe ne s'accorde donc pas avec « l'île » : caché, sans « e ».`,
  `Demande-toi : qui décida ? Le docteur ⟦Livesey⟧ Livesey et le chevalier Trelawney : ils sont deux, c'est « ils ». Au passé simple, le verbe se termine par « èrent » : décid<strong>èrent</strong>.`,
  `Le texte décrit Silver : c'est une description dans le passé, à l'imparfait. Le verbe être, avec ⟦Silver⟧ Silver, donne « il ét<strong>ait</strong> ».`,
  `Essaie de dire « mon » : « sur mon épaule », ça marche ! C'est le petit mot qui va avec le nom ⟦épaule⟧ « épaule » : tu écris « son », sans « t ». On ne peut pas dire « sur étaient épaule ».`,
  `Pour choisir entre le singulier et le pluriel, demande-toi : un tonneau plein de quoi ? De nombreuses pommes, qu'on peut compter. Tu mets le pluriel : pomme<strong>s</strong>.`,
  tVendre('j\'entendis Silver vendre'),
  tMe('je voulais me révolter', ['Il', ' « il »']),
  `Regarde le sujet : c'est ⟦Je⟧ « je ». Au passé simple, le verbe « comprendre » donne « je compri<strong>s</strong> », avec un « s ». Le « t » est pour « il ».`,
  `La phrase pose une condition : ⟦Si⟧ « si on me découvrait », avec l'imparfait. Après « si » et l'imparfait, l'autre verbe se met au conditionnel. Avec « je », on écrit « ais » : je ser<strong>ais</strong>.`,
  `Attention : il n'y a pas d'auxiliaire, ce n'est donc pas un participe. C'est le verbe « prendre » au passé simple, avec ⟦Silver⟧ Silver : il pri<strong>t</strong>, avec un « t ».`,
  `Ici, on cherche un lieu : à quel endroit trouver le capitaine ? Pour un lieu, tu écris « où », avec un accent.`,
]);

/* ---------- 4e – 3e ---------- */
reexplique('43', 0, [
  `Le participe « nées » se rapporte à ⟦femmes⟧ « ces jolies jeunes femmes », comme un adjectif. Il s'accorde avec elles, au féminin pluriel : né<strong>es</strong>.`,
  `Demande-toi : qui souffrait ? C'est ⟦Elle⟧ « elle », Mathilde. À l'imparfait, avec « elle », le verbe se termine par « ait » : souffr<strong>ait</strong>.`,
  `L'adjectif décrit ⟦mari⟧ « son mari », un homme. Il se met donc au masculin : glorieux.`,
  tVendre('elle se mit à vendre'),
  `Demande-toi à qui sont les économies. Ce sont celles de son ⟦mari⟧ mari : les siennes. Tu écris « ses », avec un « s ».`,
  `Regarde ce qui commande le verbe : ⟦demande-lui⟧ « demande-lui qu'elle ». C'est une demande, une volonté : la chose n'est pas encore faite. On emploie le subjonctif : qu'elle te prêt<strong>e</strong>.`,
  `Pour choisir entre le singulier et le pluriel, demande-toi : un coffret plein de quoi ? De nombreux bijoux, qu'on peut compter. Tu mets le pluriel, et « bijou » prend un « x » : bijou<strong>x</strong>.`,
  tAvait('le bal avait été un triomphe'),
  `Demande-toi : qui la regardait ? Ce sont ⟦hommes⟧ « tous les hommes », plusieurs : c'est « ils ». À l'imparfait, le verbe se termine par « aient » : regard<strong>aient</strong>.`,
  `L'auxiliaire est ⟦=avait⟧ « avoir », et il n'y a pas de complément d'objet. Le participe ne s'accorde donc pas avec « la rivière » : disparu, sans « e ».`,
  tCela('cela était inutile'),
  `L'adjectif « pareille » se rapporte à une ⟦une⟧ rivière de diamants, un nom féminin. Au féminin, « pareil » double son « l » et prend un « e » : pareil<strong>le</strong>.`,
  `Après ⟦=fallut⟧ « il fallut », le verbe est à l'infinitif. Remplace-le par « vendre » : « il fallut vendre cette somme ». C'est l'infinitif : emprunt<strong>er</strong>.`,
  tMe('je me privai de tout', ['ils', ' « ils »']),
  `Attention : il n'y a pas d'auxiliaire, ce n'est donc pas un participe. C'est le verbe « connaître » au passé simple, avec ⟦Mathilde⟧ Mathilde : elle connu<strong>t</strong>, avec un « t ».`,
  `Demande-toi : qui faisait le ménage ? C'est ⟦Elle⟧ « elle », Mathilde. À l'imparfait, avec « elle », le verbe se termine par « ait » : fais<strong>ait</strong>.`,
  `La phrase pose une condition : ⟦Si⟧ « si tu avais le temps », avec l'imparfait. Après « si » et l'imparfait, l'autre verbe se met au conditionnel. Avec « je », on écrit « ais » : je te raconter<strong>ais</strong>.`,
  `Le participe décrit ⟦Forestier⟧ Mme Forestier, une femme, comme un adjectif. Pour sa dernière lettre, il se termine par « u », et au féminin on ajoute « e » : ému<strong>e</strong>.`,
  `Essaie de dire « avait » : « elle valait avait peine », ça ne veut rien dire ! Ce n'est pas le verbe avoir : « à peine » veut dire « tout juste ». Tu écris « à », avec un accent.`,
  `Remplace par « vendu » : « Mathilde resta vendue », ça marche. C'est un participe passé employé comme adjectif. Il s'accorde avec ⟦Mathilde⟧ Mathilde, au féminin : figé<strong>e</strong>.`,
]);
reexplique('43', 1, [
  `Demande-toi : qui suivait la route ? C'est ⟦homme⟧ « un homme », une seule personne : c'est « il ». À l'imparfait, avec « il », le verbe se termine par « ait » : suiv<strong>ait</strong>.`,
  `L'auxiliaire est ⟦=avait⟧ « avoir ». Il avait perdu quoi ? « sa place », placé après le verbe. Le participe ne s'accorde donc pas : perdu, sans « e ».`,
  `Le mot veut dire « et pas » : il n'avait pas de famille, et pas d'argent. On écrit « ni... ni... », en un seul petit mot.`,
  `Demande-toi : qu'est-ce qui soufflait ? C'est ⟦vent⟧ « le vent glacé », c'est « il ». « De mars » ne fait que préciser. À l'imparfait, le verbe se termine par « ait » : souffl<strong>ait</strong>.`,
  `Le participe décrit ⟦mains⟧ « ses mains », comme un adjectif, au féminin pluriel. Il prend un « e » et un « s » : gercé<strong>es</strong>.`,
  `L'adjectif décrit ⟦feux⟧ « des feux », au masculin pluriel. Il prend un « s » : rouge<strong>s</strong>.`,
  tCela('cela était le Voreux'),
  tMe('je me chauffais', ['charretier', ' « un vieux charretier »']),
  `Demande-toi : qui renvoie les ouvriers ? Ce sont ⟦compagnies⟧ « les compagnies », plusieurs : c'est « elles ». Le verbe se termine par « ent » : renvoi<strong>ent</strong>.`,
  `Pour choisir entre le singulier et le pluriel, demande-toi ce qu'est le ⟦poumons⟧ charbon : une matière, une poussière qu'on ne compte pas. Tu mets le singulier : charbon.`,
  `Regarde ce qui commande le verbe : ⟦faut⟧ « il faut qu'on ». C'est une obligation : après « il faut que », on emploie le subjonctif, et non le futur. Tu écris « qu'on mang<strong>e</strong> ».`,
  `Remplace par « vendu » : « Étienne fut vendu », ça marche. Après le verbe ⟦=fut⟧ « être », c'est le participe passé : embauch<strong>é</strong>.`,
  `Attention : il n'y a pas d'auxiliaire, ce n'est donc pas un participe. C'est le verbe « prendre » au passé simple, avec ⟦Il⟧ « il » : il pri<strong>t</strong>, avec un « t ».`,
  `Le texte décrit ce que faisaient les mineurs, longtemps : c'est une action qui dure, à l'imparfait. Avec ⟦mineurs⟧ « les mineurs », c'est-à-dire « ils », il se termine par « aient » : travaill<strong>aient</strong>.`,
  `L'adjectif décrit ⟦veines⟧ « des veines », au féminin pluriel. Il prend un « e » et un « s » : étroit<strong>es</strong>.`,
  `Le participe décrit ⟦fille⟧ « une jeune fille », comme un adjectif, au féminin. Il prend un « e » : habillé<strong>e</strong>.`,
  `Regarde le sujet : c'est ⟦Tu⟧ « tu ». Au futur, avec « tu », le verbe se termine par « as », avec un « s » : tu apprendr<strong>as</strong>.`,
  tAvait('Étienne avait vite compris'),
  `Étienne décide ce qu'il fera, il en est sûr. Remplace « je » par « nous » : on dirait « nous resterons ». C'est le futur, et avec « je », on écrit « ai » : je rester<strong>ai</strong>.`,
  `Le participe décrit ⟦Il⟧ « il », Étienne, comme un adjectif. Pour trouver sa dernière lettre, mets-le au féminin : « elle était vaincue ». On n'entend pas de « t » : vaincu.`,
]);
reexplique('43', 2, [
  `Le participe décrit ⟦berger⟧ « un riche berger », comme un adjectif. Pour trouver sa dernière lettre, mets-le au féminin : « une femme connue ». On n'entend pas de « t » : connu.`,
  `L'adjectif décrit ⟦Fortunato⟧ Fortunato, un garçon. Il se met donc au masculin : âgé, sans « e ».`,
  `Demande-toi : qui dormait ? C'est ⟦enfant⟧ « l'enfant », Fortunato : c'est « il ». À l'imparfait, avec « il », le verbe se termine par « ait » : dorm<strong>ait</strong>.`,
  `Remplace par « vendu » : « un homme vendu à la cuisse ». C'est un participe passé, employé comme un adjectif pour décrire l'homme : bless<strong>é</strong>.`,
  `Attention, il y a deux verbes. Pour le verbe du trou, demande-toi : qui poursuivait le bandit ? Ce sont ⟦soldats⟧ « les soldats », plusieurs : poursuiv<strong>aient</strong>.`,
  `Demande-toi : qui arrive ? Ce sont ⟦voltigeurs⟧ « les voltigeurs », plusieurs : c'est « ils ». Le verbe prend « ent » : ils arriv<strong>ent</strong>.`,
  `Pour choisir entre le singulier et le pluriel, demande-toi ce qu'est le foin : de l'herbe séchée, une matière qu'on ne compte pas. Tu mets le singulier : foin.`,
  `Ici, le mot parle d'un lieu : l'endroit dans lequel personne ne pourrait le voir. Pour un lieu, tu écris « où », avec un accent.`,
  `Demande-toi à qui sont les hommes. Ce sont ceux de l'⟦adjudant⟧adjudant Gamba : les siens. Tu écris « ses », avec un « s ».`,
  `Regarde le sujet : c'est ⟦tu⟧ « tu ». Avec « tu », le verbe « dire » se termine par un « s » : tu di<strong>s</strong>.`,
  `Demande-toi à qui sont les yeux. Ce sont ceux de l'⟦enfant⟧enfant : les siens. Tu écris « ses », avec un « s ».`,
  tMe('je me jetai sur Gianetto', ['soldats', ' « les soldats »']),
  `Attention : il n'y a pas d'auxiliaire, ce n'est donc pas un participe. C'est le verbe « comprendre » au passé simple, avec ⟦il⟧ « il » : il compri<strong>t</strong>, avec un « t ».`,
  `L'auxiliaire est ⟦=avait⟧ « avoir ». Son fils avait trahi quoi ? « l'hospitalité », placé après le verbe. Le participe ne s'accorde donc pas : trahi, sans « e ».`,
  `L'enfant pleurait pendant que son père l'emmenait : c'est une action qui dure dans le passé, à l'imparfait. Avec ⟦enfant⟧ « l'enfant », c'est-à-dire « il », il se termine par « ait » : pleur<strong>ait</strong>.`,
  `L'enfant promet ce qu'il fera à l'avenir. Remplace « je » par « nous » : on dirait « nous ne le ferons plus ». C'est le futur, et avec « je », on écrit « ai » : je fer<strong>ai</strong>.`,
  `L'adjectif décrit ⟦Mateo⟧ Mateo, un seul homme. Il ne prend donc pas de « s » : inflexible.`,
  `Regarde ce qui commande le verbe : ⟦faut⟧ « il faut que ». C'est une obligation : on emploie le subjonctif. Le verbe « mourir » donne « que tu meur<strong>es</strong> ».`,
  tOu,
  `Le participe est employé avec le verbe ⟦=est⟧ « être ». Il s'accorde donc avec le sujet ⟦Justice⟧ « justice », un nom féminin : fait<strong>e</strong>.`,
]);
reexplique('43', 3, [
  `Le mot veut dire « et pas » : il n'avait pas de père, et pas de mère. On écrit « ni... ni... ».`,
  `Demande-toi : qui défendait la barricade ? Ce sont ⟦insurgés⟧ « les insurgés », plusieurs : c'est « ils ». À l'imparfait, le verbe se termine par « aient » : défend<strong>aient</strong>.`,
  `Demande-toi : qu'est-ce qui manquait ? Ce sont ⟦cartouches⟧ « les cartouches », plusieurs : c'est « elles ». À l'imparfait, le verbe se termine par « aient » : manqu<strong>aient</strong>.`,
  `L'adjectif décrit ⟦Gavroche⟧ Gavroche, un garçon. Il se met donc au masculin : rieur.`,
  `Après ⟦=pour⟧ « pour », le verbe est à l'infinitif. Remplace-le par « vendre » : « pour vendre les cartouches ». C'est l'infinitif : ramass<strong>er</strong>.`,
  `Le participe décrit ⟦soldats⟧ « des soldats », comme un adjectif, au masculin pluriel. Il prend un « s » : tué<strong>s</strong>.`,
  `Demande-toi : qu'est-ce qui sifflait ? Ce sont ⟦balles⟧ « les balles », plusieurs : c'est « elles ». À l'imparfait, le verbe se termine par « aient » : siffl<strong>aient</strong>.`,
  tMe('je me moquais du danger', ['Gavroche', ' Gavroche']),
  `Après ⟦=aimait⟧ « il aimait », le second verbe est à l'infinitif. Remplace-le par « vendre » : « il aimait vendre ». C'est l'infinitif : taquin<strong>er</strong>.`,
  `L'adjectif décrit ⟦chanson⟧ « une chanson », un nom féminin. Au féminin, « moqueur » devient « moqu<strong>euse</strong> ».`,
  tCela('cela est la faute à Voltaire'),
  `Pour choisir entre le singulier et le pluriel, demande-toi : un panier rempli de quoi ? De nombreuses cartouches, qu'on peut compter. Tu mets le pluriel : cartouche<strong>s</strong>.`,
  `Ici, le mot veut dire « en ce qui concerne » : en ce qui concerne les gardes nationaux. Dans ce sens, tu écris « quant », avec un « t », suivi de « aux ».`,
  `Les gardes tiraient encore et encore : c'est une action qui dure dans le passé, à l'imparfait. Avec ⟦ils⟧ « ils », il se termine par « aient » : tir<strong>aient</strong>.`,
  `Attention : il n'y a pas d'auxiliaire, ce n'est donc pas un participe. C'est le verbe « prendre » au passé simple, avec ⟦Il⟧ « il » : il pri<strong>t</strong>, avec un « t ».`,
  `Le participe décrit ⟦insurgés⟧ « les insurgés », comme un adjectif, au masculin pluriel. Il prend un « s » : horrifié<strong>s</strong>.`,
  `Le participe est employé avec le verbe ⟦=était⟧ « être ». Pour trouver sa dernière lettre, mets-le au féminin : « une boîte remplie ». On n'entend pas de « t » : rempli.`,
  `Regarde ce qui commande le verbe : ⟦faut⟧ « il faut que ». C'est une obligation : on emploie le subjonctif. Le verbe « aller » donne « que quelqu'un aill<strong>e</strong> ».`,
  `Demande-toi à qui sont les amis. Ce sont ceux de ⟦Marius⟧ Marius : les siens. Tu écris « ses », avec un « s ».`,
  `Marius promet ce qu'il fera toujours, à l'avenir. Remplace « je » par « nous » : on dirait « nous penserons ». C'est le futur, et avec « je », on écrit « ai » : je penser<strong>ai</strong>.`,
]);
/* ============================================================
   v15 : LA VOIX A SA PROPRE VERSION DE L'EXPLICATION (CE1 – CE2, orthographe lexicale)
   Pourquoi : le tableau peut montrer une formule (« le radical pomm + le suffixe ier = pommier ») ; l'œil la comprend.
   Mais lue à voix haute, elle devient une suite de notes. La voix dit donc la même chose en phrases complètes,
   comme un professeur qui explique à l'oral. Le texte du tableau ne change pas.
   ============================================================ */
function oral(B, L) { if (L.length !== B.length && typeof REECRIT_ECARTS !== 'undefined') REECRIT_ECARTS.push(`oral : ${B.length} questions, ${L.length} phrases : ${String(L[0]).slice(0, 40)}`); L.forEach((o, k) => { if (o && B[k]) B[k].o = o; }); }

oral(B_FAMILLES, [
  "Dent, dentiste, dentier et dentifrice sont des mots de la même famille, parce qu'ils ont le même radical : dent. Et c'est grâce à eux qu'on sait que le mot dent se termine par un t, qu'on n'entend pas.",
  "Terre, terrier, terrain et enterrer sont des mots de la même famille, parce qu'ils ont le même radical, avec ses deux r.",
  "Lait, laitier, laitage et allaiter sont des mots de la même famille, parce qu'ils ont le même radical : lait. Dans laitier, on entend le t qui reste muet dans lait.",
  "Chant, chanter et chanteur sont des mots de la même famille, parce qu'ils ont le même radical : chant. Attention, le champ du fermier n'est pas de cette famille : il a un autre radical, comme dans champêtre.",
  "Jardin, jardinier, jardiner et jardinage sont des mots de la même famille, parce qu'ils ont tous le même radical : jardin.",
  "Fleur, fleuriste et fleurir sont des mots de la même famille, parce qu'ils ont le même radical : fleur. Le mot fleuve leur ressemble, mais il n'est pas de la famille : son radical est différent.",
  "Poisson, poissonnier et poissonnerie sont des mots de la même famille, parce qu'ils ont le même radical : poisson. Écoute bien aussi : entre deux voyelles, un seul s chante comme un z, comme dans poison. Pour entendre le son s, il faut deux s, comme dans poisson. Poisson et poison sont des paronymes : deux mots presque pareils, qui ne se distinguent que par un son, et qui n'ont pas du tout le même sens.",
  "Cheval, chevalier et chevaucher sont des mots de la même famille. Le chevalier, c'est justement celui qui monte à cheval.",
  "Long, longueur et allonger sont des mots de la même famille, parce qu'ils ont le même radical : long. Dans longueur, on entend le g qui reste muet dans long.",
  "Froid, refroidir et froideur sont des mots de la même famille, parce qu'ils ont le même radical : froid. Dans refroidir, on a aussi ajouté le préfixe re, au début du mot.",
  "Dormir, dortoir et endormi sont des mots de la même famille. Le dortoir, c'est la salle où l'on dort.",
  "Boulanger, boulangère et boulangerie sont des mots de la même famille, parce qu'ils ont le même début, le même radical.",
  "Le radical, c'est la partie que tous les mots d'une même famille ont en commun. Dans chanteur, chanter et chanson, la partie commune, c'est chant. Le radical est donc chant.",
  "Le radical, c'est la partie que tous les mots d'une même famille ont en commun. Dans dentiste, dentier et édenté, on retrouve dent, avec son t. Le radical est donc dent.",
  "Quand on place le préfixe dé devant le verbe faire, on obtient défaire, qui veut dire le contraire. Fabriquer ainsi un mot nouveau à partir d'un autre, cela s'appelle la dérivation.",
  "Le préfixe re, placé au début du mot, veut dire : encore une fois. Refaire, c'est donc faire de nouveau, comme relire, c'est lire de nouveau, et revoir, voir de nouveau.",
  "Quand on ajoute le préfixe dé devant le verbe coller, on obtient décoller, qui veut dire le contraire de coller. C'est pareil pour boutonner, qui donne déboutonner.",
  "Le préfixe in veut dire : pas, le contraire. Mais devant un mot qui commence par un p, il s'écrit avec un m. Le contraire de poli, c'est donc impoli.",
  "Au mot possible, on ajoute le préfixe in, qui veut dire le contraire, et on obtient impossible. Devant les lettres p, b et m, ce préfixe s'écrit avec un m.",
  "Le préfixe mé veut dire, lui aussi, le contraire. Quand on l'ajoute à content, on obtient mécontent. C'est pareil pour connu, qui donne méconnu.",
  "Au mot patient, on ajoute le préfixe in, qui veut dire le contraire, et on obtient impatient. Comme le mot commence par un p, le préfixe s'écrit avec un m.",
  "Au radical chant, on ajoute le suffixe eur, et on obtient, par dérivation, le mot chanteur. Le suffixe eur, placé à la fin du mot, désigne celui qui fait l'action, comme dans danseur ou nageur.",
  "Au radical du verbe nager, on ajoute le suffixe eur, et on obtient nageur : celui qui nage.",
  "Au radical pomm, on ajoute le suffixe ier, et on obtient, par dérivation, le mot pommier. Le suffixe ier sert souvent à former un nom d'arbre, comme dans poirier ou cerisier.",
  "Au radical de cerise, on ajoute le suffixe ier, et on obtient cerisier : l'arbre qui donne des cerises, comme le pommier donne des pommes.",
  "Au mot maison, on ajoute le suffixe ette, qui veut dire petit, et on obtient maisonnette : une petite maison. Attention, en ajoutant le suffixe, on double le n.",
  "Au mot fille, on ajoute le suffixe ette, qui veut dire petit, et on obtient fillette : une petite fille.",
  "Au radical du verbe laver, on ajoute le suffixe age, et on obtient lavage. Le suffixe age sert à nommer une action, comme dans nettoyage ou bricolage.",
  "Au radical du verbe laver, on ajoute le suffixe able, et on obtient lavable. Le suffixe able veut dire : qu'on peut. Lavable, c'est donc ce qu'on peut laver, comme jouable, ce qu'on peut jouer.",
  "Au radical du verbe manger, on ajoute le suffixe able, et on obtient mangeable. On garde le e après le g, pour que le g continue de se prononcer comme dans nous mangeons.",
  "Au mot chat, on ajoute le suffixe on, et on obtient chaton. Le suffixe on désigne souvent le petit d'un animal, comme l'ourson, le petit de l'ours, ou l'aiglon, le petit de l'aigle.",
  "Au verbe plier, on ajoute le préfixe dé, et on obtient déplier, qui veut dire le contraire. C'est un mot fabriqué à partir d'un autre : un mot dérivé.",
]);

oral(B_SONS, [
  "On écrit bateau. À la fin d'un nom, le son o s'écrit très souvent e, a, u, comme dans gâteau, chapeau ou oiseau.",
  "On écrit oiseau, avec e, a, u à la fin, comme bateau, gâteau et chapeau.",
  "On écrit rose. Ici, le son o s'écrit tout simplement avec la lettre o.",
  "On écrit jaune. Ici, le son o s'écrit avec a et u.",
  "On écrit gâteau, avec e, a, u à la fin, comme bateau.",
  "On écrit piano. C'est un mot venu de l'italien, et le son o s'écrit simplement avec un o.",
  "On écrit cauchemar, avec a et u au début. Et attention : il n'y a ni d ni t à la fin du mot.",
  "Le poisson nage. Entre deux voyelles, un seul s se prononce comme un z, comme dans maison ou rose. En revanche, deux s, entre deux voyelles, se prononcent s, comme dans poisson, tasse ou glisser. Avec un seul s, on aurait lu poison, ce qui n'est pas du tout la même chose !",
  "Entre deux voyelles, un seul s se prononce comme un z, comme dans les mots maison, rose ou cerise. En revanche, deux s, entre deux voyelles, se prononcent s, comme dans poisson, tasse ou glisser. Ici, on entend un z : il faut donc un seul s.",
  "Devant les lettres e et i, la lettre c se prononce s, comme dans glace ou citron. En revanche, devant a, o et u, elle se prononce k, comme dans car, col ou cube. Pour entendre le son s devant le o de garçon, on ajoute donc une cédille sous le c.",
  "Dans leçon, le c est placé devant un o. Devant a, o et u, la lettre c se prononce k, comme dans col. Pour qu'elle se prononce s, il faut lui mettre une cédille : leçon, comme garçon ou maçon.",
  "Devant les lettres e et i, la lettre c se prononce déjà s, comme dans cerise ou citron. Dans glace, le c est devant un e : il n'a donc pas besoin de cédille. La cédille ne sert que devant a, o et u.",
  "Devant les lettres e et i, la lettre g se prononce comme un j, comme dans girafe ou genou. En revanche, devant a, o et u, elle se prononce comme dans gomme ou gare. Dans pigeon, le g est devant un o : pour qu'il se prononce j, on ajoute un e entre les deux.",
  "Devant les lettres a, o et u, la lettre g se prononce comme dans gare ou gomme. En revanche, devant e et i, elle se prononce comme un j, comme dans girafe. Dans bague, le g est devant un e : pour qu'il garde le son de gomme, on ajoute un u entre les deux.",
  "Devant les lettres e et i, la lettre g se prononce comme un j, comme dans genou ou gilet. Dans girafe, le g est devant un i : il se prononce donc j, et on l'écrit avec un simple g.",
  "Devant les lettres m, b et p, on écrit un m au lieu d'un n. Dans jambe, il y a un b après : on écrit a, m.",
  "Devant un p, on écrit un m au lieu d'un n. Dans lampe, on écrit donc a, m.",
  "Devant un b, on écrit un m au lieu d'un n. Dans chambre, on écrit donc a, m.",
  "Devant un b, on écrit un m au lieu d'un n. Dans timbre, on écrit donc i, m.",
  "Devant un p, on écrit un m au lieu d'un n. Dans pompier, on écrit donc o, m.",
  "On écrit vent avec e, n, et un t muet à la fin, comme dans les autres mots de la même famille : venter, venteux, éventail. Dans tous ces mots, on retrouve le même radical, vent, avec e, n.",
  "On écrit enfant : e, n au début, et a, n à la fin. C'est un mot qu'il faut bien regarder pour le retenir.",
  "On écrit pain, avec a, i, n, comme dans copain ou demain.",
  "On écrit peinture, avec e, i, n, comme dans peindre ou plein.",
  "On écrit lapin, avec un seul p.",
  "On écrit forêt, avec un accent circonflexe et un t à la fin. Ce t, on l'entend dans un mot de la même famille : forestier.",
  "On écrit poulet, avec e, t à la fin. On entend le t dans poulette.",
  "On écrit maison, avec a, i.",
  "Devant les lettres m, b et p, on écrit toujours un m au lieu d'un n : jambe, lampe, emmener, timbre, pompier. Il n'y a que quelques exceptions, comme bonbon.",
  "Entre deux voyelles, un seul s se prononce comme un z, comme dans les mots rose, maison ou cerise. En revanche, deux s, entre deux voyelles, se prononcent s, comme dans poisson, tasse ou glisser.",
]);

oral(B_HISTOIRE, [
  "Le mot heure vient du mot latin hora. Le h du latin est resté dans l'orthographe lexicale française, pour bien montrer d'où vient le mot. On le retrouve dans les mots de la même famille : horaire, horloge, horoscope, et bien d'autres.",
  "Le mot homme vient du mot latin homo. Le h du latin est resté, et le m s'est doublé.",
  "Le mot hiver vient du mot latin hibernum. On retrouve le même h dans un mot de la même famille : hiberner, qui veut dire dormir tout l'hiver.",
  "Le mot herbe vient du mot latin herba. On retrouve le h dans les mots de la même famille : herbier, et herbivore, l'animal qui mange de l'herbe.",
  "Le mot histoire vient d'un mot grec et latin, historia, qui commençait déjà par un h.",
  "Le mot hibou imite le cri de l'oiseau dans la nuit : c'est une onomatopée. Comme beaucoup de mots qui imitent un bruit, il commence par un h, qu'on écrit mais qu'on n'entend pas. C'est pareil pour le hoquet, pour hennir, le cri du cheval, et pour huer.",
  "Le mot ami s'écrit sans h, parce que le mot latin dont il vient, amicus, n'en avait pas. Tous les mots qui commencent par une voyelle n'ont pas de h !",
  "Le mot orange s'écrit sans h. Il vient d'un mot arabe, naranj, qui n'en avait pas non plus.",
  "Le mot hôpital vient du mot latin hospitalis : c'est pour cela qu'il a un h. Et l'accent circonflexe remplace un s qui a disparu, mais qu'on retrouve dans un mot de la même famille : hospitalier.",
  "Le h de huit ne vient pas du latin, où l'on disait octo. Autrefois, le u et le v s'écrivaient de la même façon. On a donc ajouté un h, pour qu'on ne lise pas « vit ».",
  "Le mot photo vient du mot grec phôs, qui veut dire la lumière. La lettre grecque phi s'écrit en français avec un p et un h.",
  "Le mot éléphant vient du mot grec elephas : c'est pour cela qu'il s'écrit avec p, h. Et le t muet, à la fin, on l'entend dans un mot de la même famille : éléphanteau, le petit de l'éléphant.",
  "Le mot dauphin vient du mot grec delphis : c'est pour cela qu'il s'écrit avec p, h.",
  "Le mot famille vient du mot latin familia, qui s'écrivait avec un f. Le p, h est réservé aux mots qui viennent du grec.",
  "Le mot fantôme vient d'un mot grec, mais il est passé par le vieux français, qui l'a écrit avec un f. Seuls les mots savants, fabriqués plus tard, ont gardé le p, h du grec, comme phénomène.",
  "Le mot fête s'écrivait autrefois feste. Le s a disparu, et l'accent circonflexe a pris sa place. On retrouve ce s dans les mots de la même famille : festival et festin.",
  "Le mot forêt s'écrivait autrefois forest. Le s a disparu, et l'accent circonflexe a pris sa place. On retrouve ce s dans un mot de la même famille : forestier.",
  "Le mot château vient du mot latin castellum, qui a donné en vieux français chastel. L'accent circonflexe remplace le s, qu'on retrouve dans châtelain.",
  "Le mot gâteau s'écrivait autrefois gastel. L'accent circonflexe remplace le s qui a disparu, et la fin du mot est devenue e, a, u, comme pour château.",
  "Le mot fenêtre vient du mot latin fenestra. L'accent circonflexe remplace le s, qu'on retrouve dans un mot de la même famille : défenestrer.",
  "Le mot bête vient du mot latin bestia. L'accent circonflexe remplace le s, qu'on retrouve dans les mots de la même famille : bestiole et bestial.",
  "Le mot île vient du mot latin insula. L'accent circonflexe remplace le s, qu'on retrouve dans insulaire. Depuis la réforme de l'orthographe, on peut aussi l'écrire sans accent.",
  "Autrefois, on écrivait forest. Le s s'est effacé, et l'accent circonflexe est resté à sa place, pour s'en souvenir. Le mot de la même famille forestier, lui, a gardé le s.",
  "Les lettres p, h montrent que le mot vient du grec, comme dans photo, éléphant, dauphin ou alphabet.",
  "Le mot horloge est de la même famille que heure. Il vient du latin horologium, qui vient lui-même de hora, l'heure. C'est pour cela que le h est resté.",
  "Le mot phare vient du nom grec Pharos, l'île où se dressait le grand phare d'Alexandrie. C'est pour cela qu'il s'écrit avec p, h.",
  "Le mot phrase vient du mot grec phrasis, qui veut dire la façon de parler. C'est pour cela qu'il s'écrit avec p, h.",
  "Le h de huile ne vient pas du latin, où l'on disait oleum. On l'a ajouté au Moyen Âge, pour qu'on ne lise pas « vile », car le u et le v s'écrivaient de la même façon.",
  "Le mot hôtel vient du latin hospitale, d'où son h. Il s'écrivait autrefois hostel : l'accent circonflexe remplace le s, qu'on retrouve dans hospitalité.",
  "Le mot côte vient du mot latin costa. L'accent circonflexe remplace le s, qu'on retrouve dans un mot de la même famille : accoster, qui veut dire aborder la côte.",
]);

oral(B_HOMOLEX, [
  "Ver, verre et vert se prononcent pareil, mais ne s'écrivent pas pareil : ce sont des homophones. Le ver de terre s'écrit sans rien après le r. Le verre pour boire prend deux r et un e. Et la couleur vert a un t, qu'on entend dans verte.",
  "Le verre pour boire s'écrit avec deux r et un e, comme dans un mot de la même famille : verrerie.",
  "La couleur vert se termine par un t muet. On l'entend dans le féminin, verte, et dans verdure, où il est devenu un d.",
  "Mère, mer et maire sont des homophones. La mère, la maman, vient du mot latin mater, qu'on retrouve dans maternel.",
  "La mer, l'eau salée, vient du mot latin mare. On retrouve ce radical dans les mots de la même famille : marin, maritime.",
  "Le maire dirige la commune. Le mot de la même famille, c'est mairie.",
  "Le pain s'écrit avec a, i, n. Les mots de la même famille, panier, où l'on mettait le pain, et paner, gardent le radical du mot latin panis.",
  "Le pin, l'arbre, vient du mot latin pinus. On le retrouve dans pinède, une forêt de pins.",
  "Le cou, la partie du corps, n'a pas de lettre muette. Le mot de la même famille, c'est collier, qu'on porte autour du cou.",
  "Le coup a un p muet, qu'on entend dans un mot de la même famille : couper.",
  "Le champ du fermier a un p muet, qu'on retrouve dans un mot de la même famille : champêtre.",
  "Le chant a un t muet, qu'on entend dans les mots de la même famille : chanter, chanteur.",
  "Le poing a un g muet, qu'on entend dans les mots de la même famille : poignée, poignet.",
  "Le point a un t muet, qu'on entend dans les mots de la même famille : pointu, pointer.",
  "Le sang a un g muet, qu'on entend dans les mots de la même famille : sanguin, saigner.",
  "Le nombre cent a un t muet, qu'on entend dans les mots de la même famille : centaine, centime.",
  "Sans, le contraire de avec, est un mot invariable. On ne peut pas le remplacer par un nombre : ce n'est donc pas le nombre cent.",
  "Le sel vient du mot latin sal. On le retrouve dans les mots de la même famille : salé, salière, saler.",
  "La selle du cheval s'écrit avec deux l et un e. Le mot de la même famille, c'est seller, mettre la selle.",
  "La voix vient du mot latin vox : c'est pour cela qu'elle se termine par un x. Les mots de la même famille sont vocal et vocabulaire.",
  "La voie, c'est le chemin. Elle vient du mot latin via, qu'on retrouve dans voyage.",
  "Le vin vient du mot latin vinum. Les mots de la même famille sont vigne et vignoble.",
  "Le nombre vingt vient du mot latin viginti. Le g et le t sont muets, mais on entend le t dans vingtaine.",
  "La queue vient du mot latin coda. Il faut retenir son orthographe : q, u, e, u, e, avec deux u.",
  "Le pot a un t muet, qu'on entend dans un mot de la même famille : potier, celui qui fabrique les pots.",
  "La peau s'écrit avec e, a, u. Le pot et la peau se prononcent pareil : c'est le sens qui permet de choisir.",
  "Le nid a un d muet. Il vient du mot latin nidus, et on entend le d dans nidifier, qui veut dire faire son nid.",
  "Le thon, le poisson, vient du mot grec thunnos : c'est pour cela qu'il s'écrit avec t, h. Il ne faut pas le confondre avec ton livre, ni avec il tond la pelouse.",
  "Le vœu vient du mot latin votum, et il s'écrit avec o, e collés. Il ne faut pas le confondre avec je veux, du verbe vouloir.",
  "La pause, c'est un arrêt. Il ne faut pas la confondre avec la pose, du verbe poser. Les deux mots se prononcent pareil : seul le sens permet de choisir.",
]);

/* --- Les mots à savoir écrire (dictée) : la version orale, par mot --- */
function oralMots(B, M) { B.forEach((x) => { const o = M[String(x.r).toLowerCase()]; if (o) x.o = o; }); }
oralMots(B_MOTSCE, {
  "toujours": "Toujours est un mot composé de deux mots soudés : tous et jours. Toujours, c'est tous les jours. C'est pour cela qu'il garde un s à la fin. C'est un mot invariable : il ne change jamais.",
  "jamais": "Jamais vient de deux mots du vieux français, ja, qui voulait dire déjà, et mais, qui voulait dire plus. On retrouve donc les lettres a, i de mais. C'est un mot invariable.",
  "souvent": "Souvent vient du latin. Il se termine par e, n, t, comme vent et dent. C'est un mot invariable.",
  "beaucoup": "Beaucoup est un mot composé de beau et de coup : un beau coup, c'est-à-dire une grande quantité. C'est pour cela qu'il garde le p muet de coup.",
  "maintenant": "Maintenant est formé de main et de tenant : en tenant la main, c'est-à-dire tout de suite. Il se termine par a, n, t.",
  "aujourd'hui": "Aujourd'hui est formé de plusieurs mots : au jour de hui. Le mot hui voulait déjà dire ce jour, en vieux français. C'est pour cela qu'il y a une apostrophe et un h.",
  "demain": "Demain vient du latin, et voulait dire : à partir du matin. Il se termine par a, i, n. C'est un mot invariable.",
  "hier": "Hier vient du mot latin heri, qui commençait déjà par un h. Le h latin est resté dans l'orthographe lexicale.",
  "longtemps": "Longtemps est un mot composé de long et de temps. Il garde le g de long, et le p et le s de temps.",
  "bientôt": "Bientôt est un mot composé de bien et de tôt. Il garde l'accent circonflexe de tôt.",
  "ensuite": "Ensuite est formé de en et de suite : à la suite. Les deux mots se sont soudés en un seul.",
  "depuis": "Depuis est formé de de et de puis, soudés en un seul mot. Il garde le s muet de puis.",
  "pendant": "Pendant vient du verbe pendre. C'est pour cela qu'il se termine par a, n, t.",
  "avant": "Avant vient d'un mot latin qui voulait dire devant. Il s'écrit avec a, n, comme dans antérieur.",
  "après": "Après est formé de à et de près. Il garde l'accent grave et le s muet de près.",
  "avec": "Avec se termine par un c, qu'on prononce. C'est un petit mot invariable très fréquent : il faut le reconnaître d'un coup d'œil.",
  "chez": "Chez vient du mot latin casa, qui veut dire la maison. Chez moi, c'est dans ma maison. Il se termine par un z muet.",
  "dans": "Dans vient du latin, et voulait dire : de l'intérieur. Il se termine par un s muet.",
  "sans": "Sans vient du mot latin sine. Il se termine par un s muet, comme dans.",
  "sous": "Sous vient d'un mot latin qui voulait dire en dessous. On le retrouve dans sous-marin et souterrain. Il se termine par un s muet.",
  "vers": "Vers vient du mot latin versus, qui voulait dire tourné vers. Il se termine par un s muet.",
  "très": "Très vient du mot latin trans, qui voulait dire au-delà. Le s est resté, et l'accent grave fait entendre le son è.",
  "trop": "Trop se termine par un p muet. On l'entend parfois, quand le mot suivant commence par une voyelle : trop aimable.",
  "assez": "Assez s'écrit avec deux s au milieu, et un z muet à la fin.",
  "encore": "Encore vient d'une expression latine qui voulait dire : d'ici jusqu'à l'heure. Il se termine par un e.",
  "déjà": "Déjà est formé de dès et de ja, qui voulait dire déjà en vieux français. C'est pour cela qu'il porte deux accents.",
  "dehors": "Dehors est formé de de et de hors. Il garde le h et le s de hors.",
  "ici": "Ici vient du latin. C'est un petit mot invariable de trois lettres : i, c, i.",
  "parce que": "Parce que s'écrit en deux mots : parce, puis que. Il veut dire : pour cette raison que.",
  "quand": "Quand vient du mot latin quando, qui voulait dire lorsque. Il garde le d du latin, qu'on entend parfois devant une voyelle : quand il vient.",
  "combien": "Combien est formé de com, qui voulait dire comme, et de bien. On écrit un m devant le b.",
  "pourquoi": "Pourquoi est un mot composé de pour et de quoi, soudés en un seul mot.",
  "autour": "Autour est formé de au et de tour. Être autour, c'est faire le tour.",
  "loin": "Loin vient du latin, et il est de la même famille que long. On l'écrit avec o, i, n, comme dans lointain.",
  "pomme": "Pomme vient du mot latin pomum, le fruit. On écrit deux m, comme dans les mots de la même famille : pommier, pommade.",
  "homme": "Homme vient du mot latin homo. On garde le h du latin, et on double le m.",
  "femme": "Femme vient du mot latin femina. On écrit un e, mais on prononce a. Et le m est doublé.",
  "ballon": "Ballon est fabriqué à partir de balle, auquel on ajoute le suffixe on. Il garde donc les deux l de balle.",
  "terre": "Terre vient du mot latin terra, qui avait déjà deux r. On les retrouve dans les mots de la même famille : terrain, terrier, enterrer.",
  "pierre": "Pierre vient du mot latin petra. On l'écrit avec deux r, comme dans pierreux et empierrer.",
  "lettre": "Lettre vient du mot latin littera, qui avait deux t. Devant ces deux t, le e n'a pas besoin d'accent.",
  "carotte": "Carotte vient d'un mot grec. Elle s'écrit avec un seul r, et deux t.",
  "assiette": "Assiette vient du verbe asseoir : c'était la place où l'on était assis à table. Le mot a gardé les deux s, et prend deux t, comme dans le suffixe ette.",
  "poisson": "Poisson vient du mot latin piscis. Entre deux voyelles, un seul s se prononce z, comme dans poison. Pour entendre le son s, il faut donc écrire deux s : poisson.",
  "tasse": "Tasse vient d'un mot arabe. Entre deux voyelles, un seul s se prononcerait z. Pour entendre le son s, on écrit donc deux s.",
  "ville": "Ville vient du mot latin villa, la grande maison de campagne. Ici, les deux l se prononcent comme un seul l, comme dans village.",
  "fille": "Fille vient du mot latin filia. Ici, les lettres i, l, l se prononcent comme dans famille.",
  "personne": "Personne vient du mot latin persona. On double le n, comme dans personnage et personnel.",
  "nouvelle": "Nouvelle est le féminin de nouveau. Au féminin, le l est doublé, comme dans belle.",
  "flamme": "Flamme vient du mot latin flamma, qui avait déjà deux m. Flamber et flamboyant sont de la même famille.",
  "sonnette": "Sonnette est fabriquée à partir du verbe sonner, auquel on ajoute le suffixe ette. Elle prend donc deux n, comme sonner, et deux t, comme le suffixe.",
  "temps": "Temps vient du mot latin tempus. Le p et le s sont muets, mais on les entend dans un mot savant de la même famille : temporaire.",
  "corps": "Corps vient du mot latin corpus. Le p et le s sont muets, mais on entend le p dans corporel.",
  "doigt": "Doigt vient du mot latin digitus. Le g est muet, mais on l'entend dans un mot savant de la même famille : digital.",
  "heure": "Le mot heure vient du mot latin hora. Le h du latin est resté dans l'orthographe lexicale française, pour bien montrer d'où vient le mot. On le retrouve dans les mots de la même famille : horaire, horloge, horoscope, et bien d'autres.",
  "hiver": "Hiver vient du mot latin hibernum. On garde le h, comme dans hiberner, dormir tout l'hiver.",
  "herbe": "Herbe vient du mot latin herba. On garde le h, comme dans herbier et herbivore.",
  "photo": "Photo est le début du mot photographie, qui vient de deux mots grecs : la lumière, et écrire. Le p, h est la marque du grec.",
  "éléphant": "Éléphant vient du mot grec elephas. Le p, h reproduit une lettre grecque, le phi.",
  "forêt": "Forêt s'écrivait autrefois forest. Le s a disparu, et l'accent circonflexe a pris sa place. On retrouve ce s dans forestier.",
  "fête": "Fête s'écrivait autrefois feste. Le s a disparu, et l'accent circonflexe a pris sa place. On retrouve ce s dans festival et festin.",
  "château": "Château vient du mot latin castellum, et s'écrivait autrefois chastel. L'accent circonflexe remplace le s, qu'on retrouve dans châtelain.",
  "tête": "Tête vient du mot latin testa, et s'écrivait autrefois teste. L'accent circonflexe remplace le s qui a disparu.",
  "fenêtre": "Fenêtre vient du mot latin fenestra. L'accent circonflexe remplace le s, qu'on retrouve dans défenestrer.",
  "oiseau": "Oiseau vient d'un mot latin qui voulait dire petit oiseau. Il se termine par e, a, u, comme beaucoup de noms : bateau, chapeau.",
  "monsieur": "Monsieur est formé de mon et de sieur, qui voulait dire seigneur. On prononce messieu, mais on écrit les deux mots soudés : mon, sieur.",
  "sœur": "Sœur vient du mot latin soror. Elle s'écrit avec les lettres o, e collées, qu'on retrouve dans cœur et œuf.",
  "œuf": "Œuf vient du mot latin ovum. Il commence par les lettres o, e collées, comme œil.",
  "cœur": "Cœur vient du mot latin cor. On écrit o, e collés. Le mot savant cordial, qui vient du cœur, est de la même famille.",
  "yeux": "Yeux est le pluriel de œil, un pluriel très irrégulier. Il commence par un y et se termine par un x.",
  "automne": "Automne vient du mot latin autumnus. Le m est muet, mais on l'entend dans l'adjectif automnal.",
  "monde": "Monde vient du mot latin mundus. Il s'écrit avec o, n, et se termine par un e.",
  "maison": "Maison vient d'un mot latin qui voulait dire : le lieu où l'on reste. Entre deux voyelles, un seul s se prononce z. Ici on entend z : on écrit donc un seul s.",
});
/* ============================================================
   v17 : 4e – 3e · LA VOIX A SA PROPRE VERSION DES EXPLICATIONS (orthographe lexicale)
   Le tableau garde ses notes courtes ; la voix explique la règle en phrases, comme un professeur.
   ============================================================ */
oral(B_NOMBRES, [
  "Quatre-vingts, c'est quatre fois vingt : vingt est multiplié. Quand vingt est multiplié et qu'il termine le nombre, il prend un s. On écrit donc quatre-vingts, avec un s.",
  "Dans quatre-vingt-cinq, vingt est multiplié, mais il ne termine pas le nombre : il est suivi de cinq. Dans ce cas, il ne prend pas de s. Et depuis la réforme de l'orthographe, on relie tous les mots du nombre par des traits d'union.",
  "Trois cents, c'est trois fois cent : cent est multiplié. Quand cent est multiplié et qu'il termine le nombre, il prend un s. On écrit donc trois-cents, avec des traits d'union depuis la réforme, ou trois cents, sans traits d'union, selon l'ancienne règle.",
  "Dans trois-cent-cinq, cent est multiplié, mais il est suivi d'un autre nombre, cinq. Dans ce cas, il ne prend pas de s.",
  "Le nombre mille est toujours invariable : il ne prend jamais de s, même quand il est multiplié. On écrit donc deux-mille.",
  "Ici, quatre-vingt ne compte pas une quantité : il donne un numéro, celui de la page. Quand un nombre sert à numéroter, comme la page quatre-vingt ou l'année mille neuf cent, il reste invariable.",
  "Depuis la réforme de l'orthographe, on relie tous les mots d'un nombre par des traits d'union, même autour de et : vingt-et-un. L'ancienne orthographe, vingt et un, sans traits d'union, reste correcte.",
  "Million et milliard ne sont pas des adjectifs numéraux comme vingt ou cent : ce sont des noms, comme un millier. Et comme tous les noms, ils prennent un s au pluriel : deux millions.",
  "Quand demi est placé après le nom, il s'accorde avec ce nom, mais seulement en genre. Ici, il suit heures, et heure est un nom féminin. On écrit donc et demie, avec un e, mais sans s, car il ne s'agit que d'une demi-heure.",
  "Quand demi est placé devant le nom et relié à lui par un trait d'union, il reste toujours invariable. On écrit donc deux demi-heures, sans e ni s à demi.",
  "Quand nu est placé devant le nom et relié à lui par un trait d'union, il reste invariable. On écrit donc nu-tête. Placé après le nom, il s'accorderait : la tête nue.",
  "Quand le mot désigne les habitants d'un pays, c'est un nom propre : il prend une majuscule, les Français. En revanche, quand il désigne la langue, ou quand il est adjectif, comme dans un livre français, il prend une minuscule.",
  "Ici, français désigne la langue que l'on parle. Quand il désigne une langue, ce mot n'est pas un nom propre : il s'écrit avec une minuscule. On écrit une majuscule seulement quand on parle des habitants : les Français.",
  "Ici, français est un adjectif : il décrit le vin, il dit d'où il vient. Employé comme adjectif, il s'écrit avec une minuscule. Et n'oublie pas la cédille sous le c, pour entendre le son s devant le a.",
  "Ici, tous est un pronom : il remplace les personnes, tous les deux. Il se met au pluriel, et on entend d'ailleurs le s à la fin du mot.",
  "Ici, tout veut dire tout à fait : elles sont tout à fait étonnées. Il joue le rôle d'un adverbe. Devant un adjectif qui commence par une voyelle, comme étonnées, il reste invariable.",
  "Ici, tout veut dire tout à fait. Mais devant un adjectif féminin qui commence par une consonne, ou par un h aspiré comme honteuses, on l'accorde, pour que ce soit plus agréable à entendre. On écrit donc toutes honteuses.",
  "Ici, toutes est placé devant le nom qualités, avec son déterminant les. C'est un déterminant qui s'accorde avec le nom : qualités est féminin pluriel, donc on écrit toutes.",
  "Ici, bon ne décrit pas les fleurs : il dit comment elles sentent. Il complète le verbe sentir, comme un adverbe. Or un adverbe est toujours invariable : on écrit donc bon, sans marque de pluriel.",
  "Ici, fort ne décrit pas les personnes : il dit comment elles parlent. Il complète le verbe, comme un adverbe, et il reste donc invariable.",
  "Ici, cher ne décrit pas les objets : il dit combien ils coûtent. Il complète le verbe coûter, comme un adverbe, et il reste donc invariable.",
  "Près de veut dire presque, environ : environ mille personnes. Dans ce sens, on écrit près, avec un accent grave et un s. Prêt, avec un t, voudrait dire préparé.",
  "Ici, vingt est seul : il n'est pas multiplié. Il ne prend donc pas de s. Il ne prend un s que quand il est multiplié et qu'il termine le nombre, comme dans quatre-vingts.",
  "Milliard est un nom, comme million. Il se termine par un d, et il prendrait un s au pluriel : deux milliards.",
  "Ci-joint reste invariable quand il est placé en tête de phrase, ou devant un nom sans déterminant. En revanche, placé après le nom, il s'accorde comme un adjectif : les documents ci-joints.",
  "Placé devant le nom, excepté joue le rôle d'une préposition, comme sauf : il reste invariable. C'est la même chose pour vu, passé ou compris.",
  "Bords est ici un nom commun : il s'écrit avec une minuscule. Seine, en revanche, est le nom propre d'un fleuve : il prend une majuscule.",
  "Les habitants d'une ville ou d'un pays sont désignés par un nom propre : il prend une majuscule. On écrit donc les Parisiens. L'adjectif, lui, s'écrirait avec une minuscule : un café parisien.",
  "Ici, la République désigne une institution unique, celle de la France. Le nom d'une institution unique prend une majuscule.",
  "En français, les jours de la semaine et les mois de l'année s'écrivent avec une minuscule : lundi trois mai. Ce ne sont pas des noms propres.",
]);

oral(B_ETYMO, [
  "Hôtel et hôpital viennent du même mot latin, hospitale. Quand un même mot latin a donné deux mots français, on parle de doublets. Le mot populaire, hôtel, s'est usé dans la bouche des gens pendant des siècles : il a perdu son s, remplacé par un accent circonflexe. Le mot savant, hôpital, a été repris plus tard par des lettrés, et il a gardé le s, qu'on entend dans hospitalier.",
  "Le mot latin fragilis a donné deux mots français. Le mot populaire, frêle, a beaucoup changé en passant de bouche en bouche. Le mot savant, fragile, a été repris tel quel par des lettrés, et il ressemble encore beaucoup au latin.",
  "Le mot latin legalis, qui veut dire conforme à la loi, a donné deux mots. Le mot populaire, loyal, s'est transformé avec le temps. Le mot savant, légal, est resté tout proche du latin.",
  "Le mot latin auscultare a donné le mot populaire écouter, et le mot savant ausculter. Quand le médecin ausculte, il écoute ton cœur et tes poumons.",
  "Le mot latin causa a donné deux mots : le mot populaire chose, qui a beaucoup changé, et le mot savant cause, qui est resté proche du latin.",
  "Le mot latin integer, qui veut dire entier, intact, a donné le mot populaire entier, et les mots savants intègre et intégral. Une personne intègre est restée entière, honnête, sans faute.",
  "Le mot latin separare a donné deux mots : le mot populaire sevrer, et le mot savant séparer. Quand on sèvre un bébé, on le sépare du lait de sa mère.",
  "Le g muet de doigt vient du mot latin digitus. On ne l'entend pas dans doigt, mais on le retrouve dans les mots savants de la même famille, comme digital.",
  "Le p muet de sept vient du mot latin septem. On l'entend dans septembre, qui était autrefois le septième mois de l'année, et dans septuagénaire, quelqu'un qui a soixante-dix ans.",
  "Le d de poids est une erreur d'autrefois. Des savants ont cru que poids venait du latin pondus, le poids, et ils ont ajouté un d. En réalité, le mot vient de pensum, ce qui est pesé, où il n'y a pas de d. C'est ce qu'on appelle une fausse étymologie.",
  "Le mot legs, ce qu'on lègue à quelqu'un, vient en réalité de laisser, qu'on écrivait autrefois lais. Mais on l'a confondu avec le verbe léguer, et on lui a ajouté un g et un s qu'on ne prononce pas.",
  "Au Moyen Âge, la lettre u et la lettre v s'écrivaient de la même façon. Pour qu'on ne lise pas « vile » au lieu de « huile », ou « vit » au lieu de « huit », on a ajouté un h au début de ces mots. Ce h ne vient donc pas du latin, qui disait oleum, octo et ostrea.",
  "On a longtemps cru que nénuphar venait du grec, et on lui a donné le p, h des mots grecs. En réalité, il vient de l'arabe et du persan. C'est pourquoi la réforme de l'orthographe propose aussi nénufar, avec un f, plus fidèle à son origine.",
  "Le mot latin caput veut dire la tête. Il a donné le mot populaire chef, celui qui est à la tête, et des mots savants : capitaine, capital, et décapiter, qui veut dire couper la tête.",
  "Le mot latin oculus veut dire l'œil. Il a donné le mot populaire œil, et des mots savants qui ont gardé son radical : oculaire, oculiste, binoculaire.",
  "Le mot latin aqua veut dire l'eau. Il a donné le mot populaire eau, qui a beaucoup changé, et des mots savants qui ont gardé le radical latin : aquarium, aquatique, aqueduc.",
  "Le mot latin lac, lactis, veut dire le lait. Il a donné le mot populaire lait, et des mots savants comme lactique et lactose. Remarque le t de allaiter, qui vient aussi de là.",
  "Le mot latin nox, noctis, veut dire la nuit. Il a donné le mot populaire nuit, et des mots savants qui ont gardé le radical noct : nocturne, et noctambule, celui qui se promène la nuit.",
  "Le mot latin mare veut dire la mer. Il a donné les mots marin, maritime et marée.",
  "Le mot dent vient du latin dens, dentis. Mais les Grecs avaient un autre mot pour la dent : odous, odontos. On le retrouve dans orthodontiste, le médecin qui redresse les dents, car orthos veut dire droit.",
  "Le mot grec episkopos a donné le mot populaire évêque, qui a beaucoup changé, et le mot savant épiscopal, qui veut dire de l'évêque, et qui est resté proche du grec.",
  "L'accent circonflexe de hôpital remplace un s qui a disparu : on écrivait autrefois hospital. On retrouve ce s dans hospitalier.",
  "L'accent circonflexe de bête remplace un s qui a disparu : on écrivait autrefois beste. On retrouve ce s dans bestiole et bestiaire.",
  "L'accent circonflexe de croûte remplace un s qui a disparu. Le mot vient du latin crusta, qu'on retrouve dans crustacé, l'animal à carapace, et dans incruster.",
  "L'accent circonflexe de âne remplace un s qui a disparu : on écrivait autrefois asne. Le mot vient du latin asinus, qu'on retrouve dans asinien.",
  "En ancien français, on disait disner. Le s a disparu, et l'accent circonflexe a pris sa place. Depuis la réforme de l'orthographe, on peut aussi écrire diner, sans accent.",
  "Orthographe vient de deux mots grecs : orthos, qui veut dire droit, correct, et graphein, qui veut dire écrire. L'orthographe, c'est donc l'art d'écrire correctement.",
  "Le mot ennui vient de l'expression latine in odio, qui voulait dire en haine. Avoir quelque chose en haine, c'était le détester. Avec les siècles, le sens s'est beaucoup affaibli : aujourd'hui, l'ennui, c'est seulement le fait de s'ennuyer.",
  "Le mot travail viendrait du latin tripalium, un instrument de torture fait de trois pieux. Le sens a beaucoup évolué depuis ! Les spécialistes des mots en discutent d'ailleurs encore.",
  "Le mot copain vient de deux mots latins : cum, qui veut dire avec, et panis, qui veut dire le pain. Le copain, c'est donc celui avec qui on partage son pain, comme le compagnon.",
]);

oral(B_PREFIXES, [
  "Le préfixe grec a, placé devant un mot, veut dire sans, ou pas. On l'appelle le a privatif. Amoral veut donc dire sans morale. Devant une voyelle, il devient an, comme dans anormal ou analphabète.",
  "Analphabète est formé du préfixe an, qui veut dire sans, et du mot alphabet. Un analphabète ne connaît pas l'alphabet : il ne sait ni lire ni écrire. Le préfixe a devient an devant une voyelle.",
  "Le préfixe grec dys veut dire mal, difficilement. On le retrouve dans dyslexie, la difficulté à lire, et dans dysfonctionnement, un mauvais fonctionnement. Il ne faut pas le confondre avec le préfixe dis, qui veut dire la séparation, comme dans disparaître.",
  "D'habitude, le préfixe anti veut dire contre, comme dans antivol, et le préfixe anté veut dire avant, comme dans antérieur. Antidater est une exception : ici, anti veut dire avant. Antidater une lettre, c'est y mettre une date plus ancienne que la vraie.",
  "Le préfixe anti veut dire contre. Un antivol est un objet qui protège contre le vol.",
  "Le préfixe anté, avec un é, veut dire avant. Antérieur, c'est ce qui vient avant, comme un antécédent. Il ne faut pas le confondre avec anti, qui veut dire contre.",
  "Le préfixe grec hémi veut dire demi, la moitié. Un hémisphère est donc la moitié d'une sphère, et un hémicycle, la moitié d'un cercle.",
  "Le préfixe inter veut dire entre. International veut donc dire entre plusieurs nations. Il ne faut pas le confondre avec intra, qui veut dire à l'intérieur, comme dans intraveineux.",
  "Le préfixe intra veut dire à l'intérieur, dedans. Une piqûre intramusculaire se fait à l'intérieur d'un muscle.",
  "Le préfixe con veut dire avec. Mais devant les lettres m, b et p, son n devient un m, comme pour le son an devant ces lettres. Avec porter, on obtient donc comporter, et avec battre, combattre.",
  "Le préfixe con veut dire avec. Devant un mot qui commence par un l, son n se transforme en l : il s'assimile à la lettre suivante. Avec laborer, qui voulait dire travailler, on obtient donc collaborer, avec deux l. Collaborer, c'est travailler avec quelqu'un.",
  "Le préfixe con veut dire avec. Devant un mot qui commence par un r, son n se transforme en r. Avec respondre, on obtient donc correspondre, avec deux r.",
  "Le préfixe con veut dire avec. Devant une voyelle, il se réduit à co. Avec exister, on obtient donc coexister, exister ensemble, comme dans coopérer.",
  "Accommoder est formé du préfixe latin ad et du mot commode. Le d du préfixe s'est transformé en c devant le c de commode : d'où les deux c. Et commode a déjà deux m. C'est un piège célèbre : deux c et deux m.",
  "Acquiescer vient du latin, du préfixe ad et du verbe quiescere, qui veut dire se reposer. Le d du préfixe s'est transformé en c devant le q : d'où le c, q. Et le verbe latin avait un s, c : on les garde aussi. Acquiescer, c'est donner son accord.",
  "Déboiser est formé du préfixe dé, qui veut dire enlever, et du mot bois. Déboiser, c'est enlever les arbres.",
  "Le préfixe re veut dire de nouveau. Devant une consonne, il s'écrit sans accent : relire, refaire. Devant une voyelle, il prend souvent un accent aigu : réécrire.",
  "Réécrire, c'est écrire de nouveau. Devant une voyelle, le préfixe re prend un accent aigu : ré, puis écrire. On accepte aussi récrire.",
  "Maladroit est formé du préfixe mal et du mot adroit. Le préfixe mal veut dire mal, pas bien, comme dans malhonnête. Le préfixe mé a le même sens, comme dans mécontent.",
  "Le préfixe grec péri veut dire autour. Le périmètre, c'est la mesure du tour d'une figure, et la périphérie, ce qui est autour du centre.",
  "Le préfixe super veut dire au-dessus. Superposé veut donc dire placé au-dessus d'autre chose.",
  "Réorganiser, c'est organiser de nouveau. Devant une voyelle, comme le o de organiser, le préfixe re prend un accent aigu : ré.",
  "Le préfixe in veut dire pas, le contraire. Devant un mot qui commence par un l, son n se transforme en l. Avec lisible, on obtient donc illisible, avec deux l : qu'on ne peut pas lire.",
  "Le préfixe in veut dire pas. Devant un mot qui commence par un r, son n se transforme en r. Avec réparable, on obtient donc irréparable, avec deux r.",
  "Le préfixe in veut dire pas. Devant un m, il s'écrit im. Avec mangeable, on obtient donc immangeable, avec deux m : un m pour le préfixe, et un m pour le radical.",
  "Enterrer est formé du préfixe en, qui veut dire dans, et du mot terre, qui a deux r. Enterrer, c'est mettre en terre.",
  "Le préfixe en, qui veut dire rendre, devient em devant les lettres b, m et p. Avec belle, on obtient donc embellir : rendre plus beau.",
  "Le préfixe latin in veut dire dans, et e veut dire hors de. Avec le verbe mergere, qui veut dire plonger, on obtient immerger, plonger dans, et émerger, sortir de l'eau. Ce sont deux contraires.",
  "Le préfixe pré veut dire avant. La préhistoire, c'est le temps d'avant l'histoire, avant l'invention de l'écriture. Il ne faut pas le confondre avec pro, qui veut dire en avant, comme dans projeter.",
  "Proscrire veut dire interdire, mettre hors de la loi. Il ne faut pas le confondre avec prescrire, qui veut dire ordonner : le médecin prescrit des médicaments.",
]);

oral(B_FAMILLES2, [
  "Honneur s'écrit avec deux n. Attention, c'est un piège : les mots de la même famille honorer et honorable n'en ont qu'un seul. Il faut retenir les deux à part.",
  "Honorer s'écrit avec un seul n, même si honneur en a deux. Dans cette famille, seul honneur double le n.",
  "Sonner s'écrit avec deux n, comme sonnerie et sonnette. Mais sonore et sonorité, qui sont de la même famille, n'en ont qu'un seul.",
  "Sonore s'écrit avec un seul n, comme sonorité, alors que sonner en a deux.",
  "Charrette s'écrit avec deux r, et deux t à cause du suffixe ette. Attention : chariot, de la même famille, n'a qu'un seul r.",
  "Comptable vient du verbe compter, qui vient lui-même du latin computare. Le p du latin est resté dans toute la famille, même si on ne l'entend pas : compter, comptable, compteur.",
  "Combatif s'écrit avec un seul t, alors que combattre en a deux. C'est une exception à retenir. Depuis la réforme de l'orthographe, on accepte aussi combattif, avec deux t.",
  "Combattre s'écrit avec deux t, comme battre, dont il est formé.",
  "Nommer s'écrit avec deux m. Mais les mots savants de la même famille, nominal et nomination, n'en ont qu'un seul.",
  "Nomination s'écrit avec un seul m, comme nominal, alors que nommer en a deux.",
  "Attraper est formé du préfixe a et du mot trappe, le piège. Il prend deux t, mais un seul p, alors que trappe en a deux. C'est un piège à retenir.",
  "Trappe, le piège, s'écrit avec deux p. Attention, attraper, de la même famille, n'en a qu'un.",
  "Boursouflé s'écrit avec un seul f, alors que souffler en a deux. Depuis la réforme de l'orthographe, on accepte aussi boursoufflé, avec deux f, pour rapprocher les deux mots.",
  "Souffler s'écrit avec deux f.",
  "Régal est un nom masculin : il ne prend pas de e à la fin.",
  "Résumer s'écrit avec un seul m.",
  "Buée est un nom féminin qui se termine par é, e. Beaucoup de noms féminins qui se terminent par le son é s'écrivent ainsi, comme la journée ou l'arrivée.",
  "Traditionnel est formé de tradition et du suffixe el. Quand on ajoute ce suffixe à un nom en ion, le n se double : traditionnel, comme personnel ou rationnel. Au féminin, on double aussi le l : traditionnelle.",
  "Professionnel s'écrit avec un seul f, deux s, et deux n, car on ajoute le suffixe el au mot profession. Au féminin, le l se double aussi : professionnelle.",
  "Raisonnable vient du verbe raisonner, qui a deux n. Le mot garde ces deux n.",
  "Sympathique vient de deux mots grecs : sun, qui veut dire avec, et pathos, qui veut dire souffrir. Être sympathique, c'était à l'origine souffrir avec quelqu'un, partager ce qu'il ressent. La lettre grecque upsilon s'écrit y en français, et le thêta s'écrit t, h.",
  "Excellent s'écrit avec x, c au début, puis deux l.",
  "Accès s'écrit avec deux c, un accent grave sur le e, et un s muet à la fin.",
  "Patinoire est un nom féminin en oire, comme une baignoire ou une mâchoire.",
  "Carrefour s'écrit avec deux r au début, et un seul f.",
  "Rappeler est formé du préfixe re et du verbe appeler : d'où les deux p. À l'infinitif, il n'a qu'un l. Mais il en prend deux quand la syllabe suivante est muette : il rappelle.",
  "Intervention vient du verbe intervenir, auquel on ajoute le suffixe tion.",
  "Respecter ne prend pas d'accent sur le premier e : devant deux consonnes, ici s et p, le e se prononce déjà è, sans qu'on ait besoin d'accent.",
  "Talent se termine par e, n, t.",
  "Dévouement vient du verbe dévouer. On garde le e de dévouer, même s'il est muet. Attention : dénuement et remerciement suivent la même règle.",
]);

oral(B_PARONYMES2, [
  "Irruption et éruption sont des paronymes : deux mots presque pareils, mais de sens différents. Faire irruption, c'est entrer brusquement, avec le préfixe in, qui veut dire dans, devenu ir devant le r. Une éruption, au contraire, c'est une sortie brusque, comme celle d'un volcan, avec le préfixe e, qui veut dire hors de.",
  "Une éruption est une sortie brusque, comme quand le volcan crache sa lave. Le mot est formé du préfixe e, qui veut dire hors de, et du verbe latin rumpere, rompre. Ne le confonds pas avec irruption, qui est une entrée brusque.",
  "Effraction et infraction sont des paronymes. Une effraction, c'est le fait de briser une serrure ou une porte pour entrer. Une infraction, c'est une faute contre la loi. Ici, le voleur a cassé la porte : c'est une effraction.",
  "Une infraction est une faute contre une règle ou une loi, comme rouler trop vite. Ne la confonds pas avec une effraction, qui est le fait de briser une porte.",
  "Imminent et éminent sont des paronymes. Imminent veut dire qui va arriver très bientôt : le danger est imminent. Éminent veut dire remarquable.",
  "Éminent veut dire remarquable, supérieur aux autres : un éminent professeur. Ne le confonds pas avec imminent, qui veut dire qui va arriver très bientôt.",
  "Infliger et affliger sont des paronymes. Infliger, c'est imposer une peine, une punition. Affliger, c'est rendre triste.",
  "Affliger, c'est faire de la peine, rendre triste. Ne le confonds pas avec infliger, qui veut dire imposer une punition.",
  "Prodige et prodigue sont des paronymes. Un prodige, c'est un enfant extraordinaire, très doué. Une personne prodigue, c'est quelqu'un qui dépense trop, comme l'enfant prodigue de la Bible.",
  "Prodigue veut dire qui dépense trop, qui gaspille. Ne le confonds pas avec un prodige, un enfant extraordinaire.",
  "Recouvrer et recouvrir sont des paronymes. Recouvrer, c'est retrouver ce qu'on avait perdu : la santé, la vue. Recouvrir, c'est couvrir de nouveau. Ici, le malade a retrouvé la santé : il l'a recouvrée.",
  "Recouvrir, c'est couvrir entièrement. Son participe passé est recouvert. Ne le confonds pas avec recouvré, du verbe recouvrer, qui veut dire retrouver.",
  "Collision et collusion sont des paronymes. Une collision, c'est un choc entre deux véhicules. Une collusion, c'est une entente secrète entre des personnes.",
  "Prolongations et prolongement sont des paronymes. Les prolongations, c'est le temps qu'on ajoute à la fin d'un match. Le prolongement, c'est ce qui allonge quelque chose dans l'espace, comme une route.",
  "Le prolongement, c'est ce qui allonge quelque chose dans l'espace : le prolongement d'une rue. Les prolongations, elles, ajoutent du temps à un match.",
  "Allocution et allocation sont des paronymes. Une allocution, c'est un discours : le mot vient du latin loqui, parler. Une allocation, c'est une somme d'argent versée.",
  "Une allocation est une somme d'argent versée régulièrement. Ne la confonds pas avec une allocution, qui est un discours.",
  "Inclinaison et inclination sont des paronymes. L'inclinaison, c'est la pente, comme celle d'un toit. L'inclination, c'est un penchant, un goût pour quelque chose.",
  "Une inclination est un goût, un penchant : une inclination pour la musique. Ne la confonds pas avec l'inclinaison, qui est la pente d'un toit.",
  "Perpétrer et perpétuer sont des paronymes. Perpétrer, c'est commettre un crime. Perpétuer, c'est faire durer toujours.",
  "Perpétuer, c'est faire durer toujours, comme dans perpétuel. Ne le confonds pas avec perpétrer, qui veut dire commettre un crime.",
  "Conjecture et conjoncture sont des paronymes. Une conjecture, c'est une supposition. La conjoncture, c'est la situation, l'ensemble des circonstances.",
  "La conjoncture, c'est l'ensemble des circonstances, la situation, par exemple économique. Ne la confonds pas avec une conjecture, qui est une supposition.",
  "Évoquer et invoquer sont des paronymes. Évoquer, c'est rappeler à la mémoire. Invoquer, c'est appeler à l'aide un dieu, ou avancer une raison.",
  "Invoquer une raison ou une excuse, c'est l'avancer pour se justifier. Ne le confonds pas avec évoquer, qui veut dire rappeler un souvenir.",
  "Acceptation et acception sont des paronymes. L'acceptation, c'est le fait d'accepter quelque chose. L'acception, c'est l'un des sens d'un mot.",
  "L'acception d'un mot, c'est l'un de ses sens. Un mot peut avoir plusieurs acceptions. Ne la confonds pas avec l'acceptation, le fait d'accepter.",
  "Désœuvré veut dire sans ouvrage, sans rien à faire. Le mot est formé avec œuvre : on garde donc les lettres o, e collées.",
  "Enfreindre une règle, c'est ne pas la respecter. Ce verbe se conjugue comme peindre ou éteindre, avec e, i, n. On retrouve la même famille dans infraction.",
  "Renverser et reverser sont des paronymes. Renverser, c'est faire tomber. Reverser, c'est verser de nouveau.",
]);

oralMots(B_MOTS43, {
  "accommoder": "Accommoder est formé du préfixe latin ad, et du mot commode. Le d du préfixe s'est transformé en c devant le c de commode : on obtient donc deux c. Et commode a déjà deux m. Retiens bien : deux c, et deux m.",
  "acquiescer": "Acquiescer, c'est donner son accord. Le mot vient du latin, du préfixe ad et du verbe quiescere, qui veut dire se reposer. Le d du préfixe s'est transformé en c devant le q : d'où le c, q. Ensuite, on garde le s, c du verbe latin.",
  "agressif": "Agressif vient d'un verbe latin qui veut dire attaquer. Attention : en français, il n'a qu'un seul g, alors que le mot anglais en a deux. Il a ensuite deux s, et le suffixe if.",
  "apercevoir": "Apercevoir est formé du préfixe a et du verbe percevoir. Il n'a qu'un seul p, alors que apparaître, par exemple, en a deux. C'est une exception à retenir.",
  "appeler": "Appeler vient du latin appellare, formé avec le préfixe ad, qui veut dire vers. Le d s'est transformé en p devant le p : d'où les deux p. À l'infinitif, il n'a qu'un seul l, mais il en prend deux quand la syllabe suivante est muette : j'appelle.",
  "carrousel": "Carrousel vient de l'italien. Il s'écrit avec deux r, et un seul s, qui se prononce comme un z, car il est placé entre deux voyelles.",
  "connexion": "Connexion vient du latin, du préfixe cum, qui veut dire avec, et du verbe nectere, qui veut dire lier. Le n du préfixe s'ajoute au n du verbe : d'où les deux n. Et il s'écrit avec un x, comme connexe.",
  "développement": "Développement est formé du préfixe dé, du même radical que dans envelopper, et du suffixe ment. Il a un seul l, et deux p.",
  "envelopper": "Envelopper est formé du préfixe en, et du même radical que développer. Comme lui, il a un seul l, et deux p.",
  "occurrence": "Occurrence vient du latin, du préfixe ob et du verbe currere, qui veut dire courir. Le b du préfixe s'est transformé en c devant le c : d'où les deux c. Et le verbe courir lui donne ses deux r, comme dans courrier.",
  "personnalité": "Personnalité est formé de personnel, auquel on ajoute le suffixe ité. Il garde les deux n de personne.",
  "rationnel": "Rationnel est formé du mot ration, qui veut dire la raison, et du suffixe el. Quand on ajoute ce suffixe, le n se double. Attention, rationalité n'en a qu'un !",
  "succinct": "Succinct veut dire court, résumé. Il vient du latin succinctus, qui voulait dire retroussé, raccourci. Il garde deux c au milieu, et c, t à la fin.",
  "traditionnel": "Traditionnel est formé du mot tradition et du suffixe el. Le n se double, comme dans exceptionnel ou personnel.",
  "ressusciter": "Ressusciter vient du latin, du préfixe re et du verbe suscitare, qui veut dire réveiller. Il s'écrit avec deux s, pour garder le son s, puis s, c, comme dans le verbe latin.",
  "abasourdi": "Abasourdi vient d'un vieux mot d'argot, basourdir, qu'on a rapproché du mot sourd. Il n'a qu'un seul s, qui se prononce comme un z, entre deux voyelles.",
  "ambiguïté": "Ambiguïté est formé de l'adjectif ambigu, auquel on ajoute le suffixe ité. Le tréma, les deux points sur le i, indique qu'il faut prononcer le u séparément. Depuis la réforme de l'orthographe, on peut aussi le placer sur le u.",
  "amphithéâtre": "Amphithéâtre vient du grec : le préfixe amphi, qui veut dire autour, et theatron, le théâtre. Dans un amphithéâtre, les gradins sont tout autour de la scène. Le p, h et le t, h sont des marques du grec.",
  "anonyme": "Anonyme vient du grec : le préfixe an, qui veut dire sans, et le mot onoma, le nom, qui prend la forme onuma dans les mots composés. Un anonyme, c'est quelqu'un sans nom. Le son u des Grecs s'écrivait avec la lettre upsilon, que les Romains ont transcrite par un y : d'où le y d'anonyme.",
  "catastrophe": "Catastrophe vient du grec katastrophê, qui veut dire le renversement, formé avec le préfixe kata, vers le bas. La lettre grecque phi s'écrit p, h en français.",
  "chrysanthème": "Chrysanthème vient de deux mots grecs : khrusos, l'or, et anthemon, la fleur. C'est la fleur d'or. Les lettres c, h se prononcent comme un k, l'upsilon grec s'écrit y, et le thêta s'écrit t, h.",
  "enthousiasme": "Enthousiasme vient du grec : en, dans, et theos, le dieu. Être enthousiaste, c'était à l'origine être inspiré par un dieu. Le thêta grec s'écrit t, h.",
  "hypothèse": "Hypothèse vient du grec : le préfixe hupo, qui veut dire sous, et thesis, ce qu'on pose. Une hypothèse, c'est ce qu'on pose à la base d'un raisonnement. Le mot grec commençait par un souffle, qui s'écrit h. L'upsilon s'écrit y, et le thêta, t, h.",
  "mythologie": "Mythologie vient de deux mots grecs : muthos, le récit, et logos, l'étude. Le son u grec, l'upsilon, s'écrit y, et le thêta s'écrit t, h.",
  "paralysie": "Paralysie vient du grec paralusis, formé du préfixe para et du verbe luein, qui veut dire délier. Le son u grec, l'upsilon, s'écrit y en français.",
  "phénomène": "Phénomène vient du grec phainomenon, ce qui apparaît. La lettre grecque phi s'écrit p, h. Remarque aussi les deux accents différents : un accent aigu sur le premier e, un accent grave sur le second.",
  "psychiatre": "Psychiatre vient de deux mots grecs : psukhê, l'âme, et iatros, le médecin. C'est le médecin de l'âme. L'upsilon grec s'écrit y, et ici, les lettres c, h se prononcent comme un k.",
  "rhétorique": "Rhétorique vient du grec rhêtorikê, l'art de bien parler. En grec, le r du début de ce mot était accompagné d'un souffle : on l'écrit donc r, h.",
  "synonyme": "Synonyme vient de la langue grecque. Il est composé du préfixe sun, qui veut dire avec, ensemble, et du mot onoma, le nom, qui prend la forme onuma dans les mots composés. Les synonymes sont des mots qui vont ensemble, parce qu'ils ont presque le même sens. Pourquoi les deux y ? Les Grecs écrivaient le son u avec une lettre à eux, l'upsilon. Les Romains l'ont recopiée avec la lettre y, et le français a gardé ce y. Comme il y a un upsilon dans sun et un autre dans onuma, synonyme a deux y.",
  "théorème": "Théorème vient du grec theôrêma, ce que l'on contemple. Le thêta grec s'écrit t, h. Remarque les deux accents : aigu, puis grave.",
  "labyrinthe": "Labyrinthe vient du grec laburinthos, le palais du Minotaure en Crète. L'upsilon grec s'écrit y, puis il y a un i, et le thêta s'écrit t, h.",
  "aiguille": "Aiguille vient d'un mot latin qui voulait dire petite pointe. Dans g, u, i, le u se prononce : aiguille.",
  "asthme": "Asthme vient du grec asthma, le souffle court. En français, le t, h ne se prononce pas : on dit asme.",
  "automne": "Automne vient du latin autumnus. Le m est muet, mais on l'entend dans l'adjectif automnal.",
  "condamner": "Condamner vient du latin, du préfixe cum et du verbe damnare. Le m est muet, mais on l'entend dans damnation, de la même famille.",
  "exaucer": "Exaucer est une ancienne forme du verbe exhausser, qui veut dire élever. Exaucer un vœu, c'est l'élever jusqu'à le réaliser. Le mot s'écrit sans h, et sans double s.",
  "fusil": "Fusil vient du latin populaire focile, la pierre qui fait du feu. Le l final ne se prononce pas.",
  "gageure": "Gageure est formé du verbe gager, qui veut dire parier, et du suffixe ure. Le e placé après le g sert seulement à faire prononcer le g comme un j. On prononce donc gajure.",
  "heureusement": "Heureusement est formé à partir du féminin heureuse, auquel on ajoute le suffixe ment. On garde donc le e du féminin.",
  "magnétique": "Magnétique vient du grec magnês, la pierre d'aimant de Magnésie. Il s'écrit avec g, n, et le suffixe ique.",
  "mœurs": "Mœurs vient du latin mores, les coutumes. Il s'écrit avec les lettres o, e collées, et un s à la fin, car le mot s'emploie toujours au pluriel.",
  "paraître": "Paraître vient du latin. L'accent circonflexe sur le i, devant le t, est devenu facultatif depuis la réforme de l'orthographe.",
  "poêle": "Poêle vient du latin patella, le petit plat. On prononce poile, mais on écrit o, ê, avec un accent circonflexe.",
  "sculpture": "Sculpture vient du latin sculptura. Le p ne se prononce pas, mais il est resté dans l'orthographe lexicale.",
  "tempérament": "Tempérament vient du latin temperamentum, le bon mélange. Il est de la même famille que tempérer. Il s'écrit avec un seul p, et un accent aigu.",
  "vaccin": "Vaccin vient du latin vacca, la vache. Le premier vaccin, contre la variole, a été fabriqué à partir d'une maladie des vaches. Il s'écrit avec deux c.",
  "accueil": "Accueil est le nom de la famille d'accueillir. Il a deux c, puis u, e, pour que le c garde le son k devant le e, puis i, l.",
  "bénéfique": "Bénéfique vient du latin, de bene, bien, et facere, faire. Bénéfique veut dire qui fait du bien.",
  "exhaustif": "Exhaustif vient du verbe latin exhaurire, qui veut dire épuiser, formé avec le préfixe ex. Il garde un h après le x. Une liste exhaustive épuise le sujet : elle est complète.",
  "exigence": "Exigence vient du verbe exiger, avec le suffixe ence. Attention : l'adjectif s'écrit exigeant, avec un e après le g.",
  "indispensable": "Indispensable est formé du préfixe in, qui veut dire pas, du radical de dispenser, et du suffixe able. C'est ce dont on ne peut pas se passer.",
  "négligence": "Négligence s'écrit avec le suffixe ence. Attention : le participe présent s'écrit négligeant, avec un e, et l'adjectif négligent, sans e.",
  "occasionnel": "Occasionnel est formé du mot occasion et du suffixe el. Il a deux c, un seul s, et deux n.",
  "plébiscite": "Plébiscite vient du latin plebiscitum, formé de plebs, le peuple, et scitum, la décision. C'est une décision du peuple. Il s'écrit avec s, c.",
  "quiproquo": "Quiproquo vient de l'expression latine quid pro quo, qui veut dire une chose pour une autre. Les trois mots latins sont soudés en un seul.",
  "récurrent": "Récurrent vient du latin, du préfixe re et du verbe currere, courir. Il garde les deux r de courir, comme dans courrier.",
  "subtil": "Subtil vient du latin subtilis, qui veut dire fin, délicat. Il se termine par un l, et s'écrit subtile au féminin.",
  "vraisemblable": "Vraisemblable est formé de vrai et de semblable. Le s se prononce s, et non z, car c'est le début du mot semblable.",
});
/* ============================================================
   LE TEXTE À CORRIGER (le bilan des règles)
   C'est l'exercice que Stéphane faisait avec ses textes de Steinbeck : des fautes glissées dans un texte.
   L'élève touche un mot fautif, le corrige (étiquette verte), puis dit quelle règle explique la faute
   (étiquette rouge). ½ point pour la correction juste du premier coup, ½ point pour la règle.
   Deux essais à chaque fois ; après deux erreurs, la réponse s'affiche en orange.
   Un mot juste touché par erreur n'enlève pas de point : la voix dit seulement qu'il est bien écrit.
   ============================================================ */
const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'ù', 'û', 'œ', '\''];
const clavierAccents = () => `<div class="mm-accents">${ACCENTS.map((a) => `<button type="button" class="mm-accent" data-a="${a}">${a}</button>`).join('')}</div>`;
function brancheAccents(inp) {
  document.querySelectorAll('#mm-zone .mm-accent').forEach((b) => b.addEventListener('click', () => {
    if (inp.readOnly) return;
    const d = inp.selectionStart ?? inp.value.length, f = inp.selectionEnd ?? d;
    inp.value = inp.value.slice(0, d) + b.dataset.a + inp.value.slice(f);
    inp.focus(); inp.setSelectionRange(d + 1, d + 1);
  }));
}
const champMot = (id, ph) => `<form class="mm-saisie mm-saisie-mot" id="${id}-form" autocomplete="off"><input id="${id}" name="mm-reponse-mot" type="text" inputmode="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" aria-label="Ta réponse" placeholder="${ph || ''}" /></form>${clavierAccents()}`;

let CO = null;
function decoupeTexte(s) {
  const L = [];
  s.split(/(\[\[[^\]]+\]\])/).forEach((morceau) => {
    /* v7 : un quatrième champ, facultatif, donne l'explication concrète de la faute */
    const m = morceau.match(/^\[\[([^|\]]+)\|([^|\]]+)\|([^|\]]+)(?:\|([^\]]+))?\]\]$/);
    if (m) { L.push({ mot: true, t: m[1], faute: { bonne: m[2], code: m[3], ex: m[4] || '' } }); return; }
    morceau.split(/([\p{L}\p{N}’'-]+)/u).forEach((x, k) => { if (x) L.push({ mot: k % 2 === 1, t: x }); });
  });
  return L;
}
function startCorrige(e) {
  const L = TEXTES_CORRIGE[e.corrige];
  const cle = `mnemortho-corrige-${e.corrige}`;
  let dernier = -1; try { dernier = Number(localStorage.getItem(cle)); } catch (er) {}
  const choix = L.map((x, k) => k).filter((k) => L.length < 2 || k !== dernier);
  const k = pick(choix);
  try { localStorage.setItem(cle, String(k)); } catch (er) {}
  const T0 = L[k], toks = decoupeTexte(T0.texte);
  const fautes = toks.map((t, i) => (t.faute ? i : -1)).filter((i) => i >= 0);
  const lu = toks.map((t) => (t.faute ? t.faute.bonne : t.t)).join('');
  CO = { e, T0, toks, fautes, lu, etat: 'cherche', sel: -1, ess: 0, faux: 0, fini: false, res: {} };
  game.questions = fautes.map((i) => ({ rep: toks[i].faute.bonne, voix: `${T0.titre}. ${lu}`, enonce: '', explication: '', notion: REGLES[toks[i].faute.code].nom }));
  game.index = 0; game.score = 0; game.fini = false; game.erreurs = []; game.parNotion = {}; game.repondu = false; game.essais = 0;
  showPanel('natures');
  $('nat-ready-screen').classList.add('hidden');
  $('nat-quiz-grid').classList.remove('hidden');
  $('nat-quiz-grid').classList.add('co-mode');
  $('nat-correction').classList.add('hidden');
  $('nat-character-stage').innerHTML = '';
  $('nat-listen-button').textContent = '🔊 Écouter le texte';
  dessineCorrige();
  zoneCherche();
}
function dessineCorrige() {
  const R = CO.res;
  const html = CO.toks.map((t, i) => {
    if (!t.mot) return esc(t.t);
    const r = R[i];
    if (!r) return `<span class="co-w${CO.sel === i ? ' sel' : ''}" data-i="${i}">${esc(t.t)}</span>`;
    const lab = (cl, txt, ok, h) => `<span class="co-lab ${cl}${ok ? '' : ' corrige'}">${h || esc(txt)}</span>`;
    return `<span class="co-mot${r.revele ? ' revele' : ''}">${r.corr ? lab('vert', t.faute.bonne, r.corrOk, motEnRouge(t.faute.bonne, { autres: [t.t] })) : '<span class="co-lab vide"></span>'}<span class="co-w fait${r.corr ? ' barre' : ''}" data-i="${i}">${esc(t.t)}</span>${r.regle ? lab('rouge', REGLES[t.faute.code].court, r.regleOk) : '<span class="co-lab vide"></span>'}</span>`;
  }).join('');
  const trouvees = Object.values(R).filter((r) => r.trouve).length;
  $('nat-sentence').innerHTML = `<span class="co-titre">${esc(CO.T0.titre)} <span class="co-source">${CO.T0.source}</span></span><span class="co-texte">${html}</span>`;
  $('nat-progress-label').textContent = `Fautes trouvées : ${trouvees} / ${CO.fautes.length}`;
  $('nat-score-label').textContent = `${fmtPts(game.score)} point${game.score > 1 ? 's' : ''}`;
  $('nat-progress-bar').style.width = `${(Object.keys(R).length / CO.fautes.length) * 100}%`;
  document.querySelectorAll('#nat-sentence .co-w').forEach((w) => w.addEventListener('click', () => toucheMot(Number(w.dataset.i))));
}
function zoneCherche() {
  CO.etat = 'cherche'; CO.sel = -1;
  const reste = CO.fautes.length - Object.keys(CO.res).length;
  $('nat-instruction').textContent = `Il reste ${reste} faute${reste > 1 ? 's' : ''} à trouver.`;
  $('mm-zone').innerHTML = `<p id="mm-indice" class="mm-indice hidden" aria-live="polite"></p>
    <p class="co-aide">Touche un mot mal écrit dans le texte. Pour t'aider, relis chaque phrase en te demandant : quel est le sujet du verbe ? avec quel nom va cet adjectif ? peut-on dire « avait », « était », « vendu », « vendre » ?</p>
    <button type="button" class="secondary-button co-fin" id="co-fin">J'ai fini : montre-moi les fautes que je n'ai pas trouvées</button>`;
  $('co-fin').addEventListener('click', finCorrige);
  dessineCorrige();
}
function toucheMot(i) {
  /* v7 : une fois le texte fini, toucher une faute montre (et fait lire) son explication */
  if (CO.fini) { if (CO.toks[i].faute) montreExplication(i); return; }
  if (CO.etat !== 'cherche') return;
  if (CO.res[i]?.regle) { montreExplication(i); return; }   /* une faute déjà corrigée : on revoit son explication */
  if (CO.res[i]) return;
  const t = CO.toks[i];
  retireSorcier();
  if (!t.faute) {
    CO.faux += 1;
    const w = document.querySelector(`#nat-sentence .co-w[data-i="${i}"]`);
    if (w) { w.classList.remove('secoue', 'juste-ok'); void w.offsetWidth; w.classList.add('secoue', 'juste-ok'); }
    montreIndice(`« <strong>${esc(t.t)}</strong> » est bien écrit. Cherche encore !`);
    return;
  }
  CO.sel = i; CO.ess = 0; CO.etat = 'corrige';
  game.index = CO.fautes.indexOf(i);
  CO.res[i] = { trouve: true };
  dessineCorrige();
  document.querySelector(`#nat-sentence .co-w[data-i="${i}"]`)?.classList.add('sel');
  $('nat-instruction').innerHTML = 'Bien vu ! Écris ce mot correctement (<span class="co-ex vert">étiquette verte</span>) :';
  $('mm-zone').innerHTML = `<p class="co-fautif">«\u00a0${esc(t.t)}\u00a0» →</p>${champMot('mm-input', 'la bonne écriture')}<p id="mm-indice" class="mm-indice hidden" aria-live="polite"></p><button type="button" class="primary-button mm-valider" id="mm-valider">Valider ✓</button>`;
  const inp = $('mm-input');
  inp.value = t.t;
  brancheAccents(inp);
  $('mm-input-form').addEventListener('submit', (ev) => { ev.preventDefault(); valideCorrection(); });
  $('mm-valider').addEventListener('click', valideCorrection);
  setTimeout(() => { inp.focus(); inp.select(); }, 50);
}
function valideCorrection() {
  if (CO.etat !== 'corrige') return;
  const i = CO.sel, t = CO.toks[i], inp = $('mm-input'), v = normMot(inp.value);
  if (!v) { montreIndice('Écris d\'abord la bonne écriture.'); return; }
  const juste = v === normMot(t.faute.bonne);
  if (!juste) {
    CO.ess += 1;
    if (CO.ess === 1) game.erreurs.push({ question: `Texte « ${CO.T0.titre} » : « ${t.t} »`, bonne: t.faute.bonne, choisie: inp.value.trim(), notion: REGLES[t.faute.code].nom });
    inp.classList.remove('secoue'); void inp.offsetWidth; inp.classList.add('secoue');
    if (CO.ess < 2) { montreIndice(v === normMot(t.t) ? 'Ce mot contient une faute : change-le !' : `Ce n'est pas « <strong>${esc(inp.value.trim())}</strong> ». Réfléchis encore, et réessaie !`); showCharacter('bad'); retireSorcier(3000); inp.select(); return; }
  }
  const ok = juste && CO.ess === 0;
  Object.assign(CO.res[i], { corr: true, corrOk: ok });
  if (ok) game.score += 0.5;
  CO.ess = 0; CO.etat = 'regle';
  dessineCorrige();
  document.querySelector(`#nat-sentence .co-w[data-i="${i}"]`)?.classList.add('sel');
  $('nat-instruction').innerHTML = `${juste ? 'C\'est corrigé !' : `La bonne écriture est «\u00a0${esc(t.faute.bonne)}\u00a0».`} Quelle règle explique la faute (<span class="co-ex rouge">étiquette rouge</span>) ?`;
  const codes = CO.e.codes || Object.keys(REGLES);
  $('mm-zone').innerHTML = `<p id="mm-indice" class="mm-indice hidden" aria-live="polite"></p><div class="nature-buttons mm-choix co-regles">${codes.map((c) => `<button type="button" class="nature-button" data-c="${c}"><strong>${REGLES[c].court}</strong>${(() => { const nom = REGLES[c].nom.replace(/^Règle \d+ : /, '').replace(/^Les homophones /, ''); return nom === REGLES[c].court ? '' : `<span class="co-regle-nom">${nom}</span>`; })()}</button>`).join('')}</div>`;
  document.querySelectorAll('#mm-zone .nature-button').forEach((b) => b.addEventListener('click', () => valideRegle(b.dataset.c, b)));
}
function valideRegle(c, btn) {
  if (CO.etat !== 'regle') return;
  const i = CO.sel, t = CO.toks[i], bonne = t.faute.code;
  if (c !== bonne) {
    CO.ess += 1;
    btn.classList.add('wrong'); btn.disabled = true;
    if (CO.ess === 1) game.erreurs.push({ question: `Texte « ${CO.T0.titre} » : la règle de « ${t.faute.bonne} »`, bonne: REGLES[bonne].court, choisie: REGLES[c].court, notion: REGLES[bonne].nom });
    if (CO.ess < 2) { montreIndice('Ce n\'est pas cette règle. Réfléchis encore, et réessaie !'); showCharacter('bad'); retireSorcier(3000); return; }
    document.querySelector(`#mm-zone .nature-button[data-c="${bonne}"]`)?.classList.add('correct');
  } else btn.classList.add('correct');
  const ok = c === bonne && CO.ess === 0;
  Object.assign(CO.res[i], { regle: true, regleOk: ok });
  if (ok) game.score += 0.5;
  const pts = (CO.res[i].corrOk ? 0.5 : 0) + (ok ? 0.5 : 0);
  const n = REGLES[bonne].nom, tn = game.parNotion[n] || (game.parNotion[n] = { c: 0, p: 0 });
  tn.p += 1; tn.c += pts;
  if (pts === 1) { showCharacter('good'); retireSorcier(2500); }
  /* v7 : l'explication concrète de la faute, écrite à côté du texte et lue par la voix ; l'élève passe à la suite quand il a compris */
  CO.etat = 'explique';
  const ex = t.faute.ex || explicationParDefaut(bonne);
  $('nat-instruction').innerHTML = pts === 1 ? 'Bravo ! Voici pourquoi :' : 'Voici pourquoi :';
  $('mm-zone').innerHTML = `<div class="co-explic"><p class="co-explic-tete"><span class="co-ex vert">${motEnRouge(t.faute.bonne, { autres: [t.t] })}</span> <span class="co-ex rouge">${REGLES[bonne].court}</span></p><p class="co-explic-texte">${guillemetsInsecables(sansFleches(ex))}</p><button type="button" id="co-suite" class="primary-button">Continuer →</button></div>`;
  /* v13 : la voix explique, et les flèches se tracent dans le texte au moment où elle parle de l'accord */
  effaceFleches(); nouvellesFleches();
  parleExplication(ex, pts === 1, cibleCorrige(i));
  const suite = () => {
    if (!CO || CO.fini || CO.etat !== 'explique') return;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    CO.etat = 'cherche';
    if (Object.keys(CO.res).length >= CO.fautes.length && Object.values(CO.res).every((r) => r.regle)) { finCorrige(); return; }
    zoneCherche();
  };
  $('co-suite').addEventListener('click', suite);
  setTimeout(() => $('co-suite')?.focus({ preventScroll: true }), 60);
}
/* une explication générale, si le texte n'en donne pas pour cette faute */
function explicationParDefaut(c) {
  return ({
    H: 'Remplace le mot pour vérifier : <em>avait</em> pour a, <em>était</em> pour est, <em>étaient</em> pour sont, <em>avaient</em> pour ont, <em>ou bien</em> pour ou.',
    R1: 'Remplace par <em>vendre</em> ou <em>vendu</em> : vendre, c\'est l\'infinitif en -er ; vendu, le participe en -é ; et une action qui dure dans le passé est à l\'imparfait.',
    R2: 'Cherche le sujet en demandant « qui est-ce qui… ? » : le verbe s\'accorde avec lui.',
    R3: 'Cherche le nom que l\'adjectif accompagne : l\'adjectif prend son genre et son nombre.',
    R4: 'Remplace par <em>me</em> : si on peut dire « je me… », c\'est <em>se</em> ; sinon, c\'est <em>ce</em>.',
    R5: '<em>ses</em> = les siens ; <em>ces</em> = ceux que je montre ; <em>c\'est</em> = cela est ; <em>s\'est</em> = devant un participe, avec un verbe pronominal.',
    R6: 'Demande-toi si l\'on peut compter ce dont on parle : si oui, le pluriel ; si c\'est une matière ou une idée, le singulier.',
    R7: 'Remplace par <em>nous</em> : « nous …rons », c\'est le futur (-ai) ; « nous …rions », le conditionnel (-ais).',
    R8: 'Mets le participe au féminin pour entendre sa dernière lettre ; et attention, le passé simple (il prit) n\'est pas un participe.',
    R9: 'Avec être, le participe s\'accorde avec le sujet ; avec avoir, seulement avec le COD placé avant.',
    R10: 'Après <em>il faut que, pour que, bien que, avant que</em>, on met le subjonctif.',
  })[c] || '';
}
function montreExplication(i) {
  const f = CO.toks[i].faute, ex = f.ex || explicationParDefaut(f.code);
  $('mm-zone').innerHTML = `<div class="co-explic"><p class="co-explic-tete"><span class="co-ex vert">${motEnRouge(f.bonne, { autres: [CO.toks[i].t] })}</span> <span class="co-ex rouge">${REGLES[f.code].court}</span></p><p class="co-explic-texte">${guillemetsInsecables(sansFleches(ex))}</p></div>`;
  effaceFleches(); nouvellesFleches();
  parleExplication(ex, false, cibleCorrige(i));
}
/* la correction (étiquette verte) au-dessus du mot fautif : c'est là qu'arrive la flèche */
function cibleCorrige(i) {
  const w = document.querySelector(`#nat-sentence .co-w[data-i="${i}"]`);
  return w?.closest('.co-mot')?.querySelector('.co-lab.vert') || w;
}
function finCorrige() {
  if (CO.fini) return;
  CO.fini = true;
  const nbTrouvees = CO.fautes.filter((i) => CO.res[i]?.trouve).length;
  const oubliees = CO.fautes.filter((i) => !CO.res[i] || !CO.res[i].regle);
  oubliees.forEach((i) => {
    const t = CO.toks[i], r = CO.res[i] || {};
    if (!r.trouve) game.erreurs.push({ question: `Texte « ${CO.T0.titre} » : faute non trouvée`, bonne: t.faute.bonne, choisie: t.t, notion: REGLES[t.faute.code].nom });
    const n = REGLES[t.faute.code].nom, tn = game.parNotion[n] || (game.parNotion[n] = { c: 0, p: 0 });
    if (!r.regle) tn.p += 1;
    CO.res[i] = { trouve: r.trouve, corr: true, corrOk: !!r.corrOk, regle: true, regleOk: false, revele: !r.trouve };
  });
  game.repondu = true;
  dessineCorrige();
  $('nat-instruction').textContent = 'Le texte est corrigé. Touche une faute du texte pour revoir son explication.';
  $('mm-zone').innerHTML = '';
  const nonVues = CO.fautes.length - nbTrouvees;
  $('nat-correction-details').innerHTML = `Tu as trouvé <strong>${nbTrouvees}</strong> faute${nbTrouvees > 1 ? 's' : ''} sur ${CO.fautes.length}${nonVues ? ` ; celles que tu n'as pas trouvées sont entourées en orange dans le texte` : ''}.${CO.faux ? ` Tu as aussi touché ${CO.faux} mot${CO.faux > 1 ? 's' : ''} bien écrit${CO.faux > 1 ? 's' : ''} : relis bien avant de toucher !` : ''}`;
  $('nat-correction').classList.remove('hidden');
  $('nat-verdict-square').className = `verdict-square ${game.score >= CO.fautes.length * 0.6 ? 'correct' : 'half'}`;
  $('nat-next-button').textContent = 'Voir mon score →';
  setTimeout(() => $('nat-next-button').focus({ preventScroll: true }), 60);
}

/* ------------------------------------------------------------
   L'ACCUEIL : les quatre onglets de niveau, les trois parties, la liste des exercices
   ------------------------------------------------------------ */
let classeAccueil = (() => { try { return localStorage.getItem('mnemortho-classe') || 'ce'; } catch (e) { return 'ce'; } })();
if (!CLASSES.some((c) => c.id === classeAccueil)) classeAccueil = 'ce';
function dessinePortail() {
  const C = CLASSES.find((c) => c.id === classeAccueil);
  $('home-classes').innerHTML = CLASSES.map((c) => `<button type="button" class="classe-onglet${c.id === classeAccueil ? ' on' : ''}" data-classe="${c.id}" role="tab" aria-selected="${c.id === classeAccueil}">${c.nom}</button>`).join('');
  $('home-classes-note').textContent = `Exercices pour le ${C.cycle}. Les autres onglets restent ouverts : tu peux aller voir plus facile ou plus difficile.`;
  PARTIES.forEach((partie) => {
    let n = 0, nb = 0;
    const L0 = PARCOURS[partie].map((e, k) => ({ e, k })).filter(({ e }) => e.classes.includes(classeAccueil));
    const L = [...L0.filter(({ e }) => !e.bilan && !e.avenir && !e.quizCours), ...L0.filter(({ e }) => e.bilan), ...L0.filter(({ e }) => e.quizCours), ...L0.filter(({ e }) => e.avenir)];
    const nEx = L.filter(({ e }) => !e.bilan && !e.avenir && !e.quizCours).length, premierBilan = L.findIndex(({ e }) => e.bilan), premierQuiz = L.findIndex(({ e }) => e.quizCours), premierAvenir = L.findIndex(({ e }) => e.avenir);
    let nq = 0;
    const titreEx = nEx ? `<p class="home-etape"><strong>Apprendre pas à pas</strong> : ${nEx} exercices, une notion à la fois, avec des questions de plus en plus difficiles. Les questions changent à chaque partie.</p>` : '';
    const titreBilan = '<p class="home-etape"><strong>Faire le bilan</strong> : toutes les notions de la partie, mélangées.</p>';
    const titreQuiz = '<p class="home-etape"><strong>Retenir le cours</strong> : les questions de cours à savoir par cœur. Ce sont toujours les mêmes qui reviennent.</p>';
    const titreAvenir = '<p class="home-etape"><strong>Bientôt</strong> : les exercices prévus par le programme, qui arrivent.</p>';
    document.querySelector(`[data-liste="${partie}"]`).innerHTML = titreEx + L.map(({ e, k }, idx) => {
      const nom = e.bilan ? `Bilan ${++nb}` : e.quizCours ? `Quiz ${++nq}` : e.avenir ? '' : `Exercice ${++n}`;
      const avant = (idx === premierBilan ? titreBilan : '') + (idx === premierQuiz ? titreQuiz : '') + (idx === premierAvenir ? titreAvenir : '');
      return avant + (e.avenir
        ? `<button type="button" class="home-mode-button avenir" disabled><span class="label">${e.titre}</span><span class="desc">bientôt</span></button>`
        : `<button type="button" class="home-mode-button${e.bilan ? ' bilan' : ''}${e.quizCours ? ' bilan quiz' : ''}" data-partie-ex="${partie}" data-k="${k}" data-nom="${nom}"><span class="label"><strong>${nom}</strong><br>${e.titre}</span></button>`);
    }).join('') || '<p class="sous">Pas encore d\'exercice à ce niveau.</p>';
  });
  document.querySelectorAll('[data-classe]').forEach((b) => b.addEventListener('click', () => {
    classeAccueil = b.dataset.classe;
    try { localStorage.setItem('mnemortho-classe', classeAccueil); } catch (e) {}
    dessinePortail();
  }));
  document.querySelectorAll('[data-partie-ex]').forEach((b) => b.addEventListener('click', () => {
    const p = b.dataset.partieEx, e = PARCOURS[p][Number(b.dataset.k)], C = CLASSES.find((c) => c.id === classeAccueil);
    openGame({ ...e, partie: p, titreComplet: `${C.nom} · ${PARTIES_NOM[p]} · ${b.dataset.nom.toLowerCase()} : ${e.titre}` });
  }));
}
let partieAccueil = '';
function montrePartie(p) {
  partieAccueil = p || '';
  $('home-parties').classList.toggle('choisie', !!partieAccueil);
  document.querySelectorAll('#home-parties .home-partie').forEach((b) => { const on = b.dataset.partie === partieAccueil; b.classList.toggle('on', on); b.setAttribute('aria-current', on ? 'true' : 'false'); });
  PARTIES.forEach((k) => $(`home-${k}`).classList.toggle('hidden', partieAccueil !== k));
  window.scrollTo(0, partieAccueil ? $('home-classes').getBoundingClientRect().top + window.scrollY - 70 : 0);
}
document.querySelectorAll('[data-partie]').forEach((b) => b.addEventListener('click', () => montrePartie(b.dataset.partie)));
function showPanel(name) {
  $('welcome-panel').classList.toggle('hidden', name !== 'welcome');
  $('natures-panel').classList.toggle('hidden', name !== 'natures');
  $('results-panel').classList.toggle('hidden', name !== 'results');
  $('bg-mosaic').classList.toggle('hidden', name !== 'welcome');
  document.body.classList.toggle('in-exercise', name !== 'welcome');
  window.scrollTo(0, 0);
}

/* Mosaïque de l'accueil : les images du dossier « mosaïque » (assets/mosaique), floutées et pâlies,
   nettes au survol, comme dans Mnemart. Au centre, sur deux cases, le garçon qui écrit d'Albert Anker ;
   deux images reviennent une seconde fois, loin de leur double, pour remplir la grille. */
const BG_MOSAIC_CENTRE = 'Albert_Anker_-_Schreibender_Knabe_mit_Schwesterchen.jpg';
const BG_MOSAIC_FILES = [
  'Auerbach_open.jpg', 'Benozzo_Gozzoli_-_The_School_of_Tagaste_(detail)_-_WGA10286.jpg', 'Enfant_écrivant-Henriette_Browne.jpg', 'Il_dettato.jpg',
  'BnF_Manuscrit_Français_273-74_-_Tite-Live_de_Versailles_Fol_7_Tite-Live_ou_son_traducteur_écrivant.jpg', 'Friedrich_Boser_Kinder_mit_Schreibtafel.jpg', 'Ivan_Gorochov_Writing_boy.jpg', 'Monkcopyistwoodcut.jpg',
  'Enfant_écrivant-Henriette_Browne.jpg', 'Auerbach_open.jpg',
];
function initMosaic() {
  const c = $('bg-mosaic');
  /* v2 : sur GitHub, le dossier s'appelle « mosaïque » (avec un tréma), sur l'ordinateur « mosaique » :
     on essaie d'abord sans tréma, puis avec ; si aucune des deux adresses ne répond, la case reste vide. */
  const tuile = (f, cl) => `<div class="bg-tile${cl ? ` ${cl}` : ''}"><img src="assets/mosaique/${encodeURIComponent(f)}" data-autre="assets/mosa%C3%AFque/${encodeURIComponent(f)}" alt="" loading="lazy" draggable="false" onerror="if(this.dataset.autre){this.src=this.dataset.autre;this.dataset.autre='';}else{this.style.visibility='hidden';}" /></div>`;
  c.innerHTML = tuile(BG_MOSAIC_CENTRE, 'bg-centre') + BG_MOSAIC_FILES.map((f) => tuile(f)).join('');
  c.querySelectorAll('.bg-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      const was = tile.classList.contains('touched');
      c.querySelectorAll('.bg-tile.touched').forEach((t) => t.classList.remove('touched'));
      if (!was) tile.classList.add('touched');
    });
    tile.addEventListener('mouseenter', () => tile.classList.add('touched'));
    tile.addEventListener('mouseleave', () => tile.classList.remove('touched'));
  });
}

/* ------------------------------------------------------------
   LE JEU
   Une partie = 10 questions (12 ou 14 pour un bilan), fabriquées au moment où l'on appuie sur « Démarrer ».
   Erreur : un sorcier grincheux encourage à recommencer (2e essai) ; après deux erreurs, la bonne réponse
   s'affiche. Le score compte les réponses trouvées du premier coup.
   ------------------------------------------------------------ */
let currentGame = null;
const game = { questions: [], index: 0, score: 0, essais: 0, fini: false, repondu: false, erreurs: [], parNotion: {} };
function fabriqueQuestions(e) {
  if (e.quiz) return questionsQuiz(e.quiz, e.n || 12);
  if (e.rapide) return questionsRapides(e);   /* v23 : le test de rapidité */
  const n = e.n || 10, ordre = e.mix ? shuffle(e.mix) : [e.gen], vus = new Set(), L = [];
  for (let k = 0; k < n; k += 1) {
    const p = n > 1 ? k / (n - 1) : 0, g = ordre[k % ordre.length];
    let q, cle, essai = 0;
    do { q = GEN[g](p); cle = `${q.enonce}|${q.rep}|${q.figure || ''}`; essai += 1; } while (vus.has(cle) && essai < 30);
    vus.add(cle); L.push(q);
  }
  return L;
}
function openGame(e) {
  currentGame = e;
  $('nat-ready-explanation').innerHTML = (e.consigne || '') + (e.rapide ? rapideChoixHtml() : '') + (e.corrige ? '' : LEGENDE_TABLEAU);
  $('nat-game-title').textContent = e.titreComplet || e.titre;
  showPanel('natures');
  $('nat-ready-screen').classList.remove('hidden');
  $('nat-quiz-grid').classList.add('hidden');
  $('nat-quiz-grid').classList.remove('co-mode');
  $('nat-listen-button').textContent = e.corrige ? '🔊 Écouter le texte' : '🔊 Écouter la question';
  $('nat-progress-label').textContent = e.corrige ? 'Le texte à corriger' : `Question 1 / ${e.n || 10}`;
  $('nat-score-label').textContent = scoreLabel(0);
  $('nat-progress-bar').style.width = '0';
}
const scoreLabel = (n) => `${fmtPts(n)} bonne${n > 1 ? 's' : ''} réponse${n > 1 ? 's' : ''}`;
function startGame() {
  if (!currentGame) return;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (currentGame.corrige) { startCorrige(currentGame); return; }
  $('nat-quiz-grid').classList.remove('co-mode');
  game.questions = fabriqueQuestions(currentGame);
  game.index = 0; game.score = 0; game.fini = false; game.erreurs = []; game.parNotion = {};
  showPanel('natures');
  $('nat-ready-screen').classList.add('hidden');
  $('nat-quiz-grid').classList.remove('hidden');
  showQuestion();
}
function updateProgress() {
  $('nat-progress-label').textContent = `Question ${game.index + 1} / ${game.questions.length}`;
  $('nat-score-label').textContent = scoreLabel(game.score);
  $('nat-progress-bar').style.width = `${(game.index / game.questions.length) * 100}%`;
}
const touchesClavier = (h, neg) => ['7', '8', '9', '4', '5', '6', '1', '2', '3', ',', '0', '⌫', ...(h ? ['h'] : []), ...(neg ? ['−'] : [])];
function showQuestion() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  nouvellesFleches();
  const q = game.questions[game.index];
  game.essais = 0; game.repondu = false;
  clearTimeout(rapideMinuteur);
  $('nat-listen-button').classList.remove('hidden');
  $('mm-zone').classList.remove('rapide-cache');
  if (!q.rapide) $('rapide-marge')?.remove();
  $('nat-sentence').innerHTML = `<span class="mm-enonce">${presenteTableau(nbspFr(q.enonce.replace(/^(?:Écris le mot que tu entends :|Quelle est la bonne écriture \?)<br>/, '')))}</span>${q.figure ? `<span class="mm-figure">${q.figure}</span>` : ''}`;
  clearTimeout(minuteurSorcier);
  $('nat-character-stage').innerHTML = '';
  $('nat-character-stage').classList.remove('part');
  $('nat-correction').classList.add('hidden');
  $('nat-verdict-square').className = 'verdict-square';
  $('nat-instruction').textContent = q.saisie ? (q.saisie.type === 'mot' ? 'Écris le mot :' : 'Écris ta réponse :') : 'Choisis la bonne réponse :';
  const z = $('mm-zone');
  if (q.saisie && q.saisie.type === 'mot') {
    /* la dictée de mots : la voix dit le mot dans sa phrase ; on l'écrit, avec les lettres accentuées sous la case */
    z.innerHTML = `${champMot('mm-input', 'écris le mot ici')}<p id="mm-indice" class="mm-indice hidden" aria-live="polite"></p>
      ${q.rapide ? '' : '<button type="button" class="secondary-button mm-reecoute" id="mm-reecoute">🔊 Réécouter le mot</button>'}
      <button type="button" class="primary-button mm-valider" id="mm-valider">Valider ✓</button>`;
    const inp = $('mm-input');
    inp.value = '';
    brancheAccents(inp);
    const dis = () => { const prev = volumeLevel; if (!volumeLevel) volumeLevel = 3; speak(q.dire, 'femme', 'phrase'); volumeLevel = prev; };
    $('mm-reecoute')?.addEventListener('click', dis);
    $('mm-input-form').addEventListener('submit', (ev) => { ev.preventDefault(); valideSaisie(); });
    $('mm-valider').addEventListener('click', valideSaisie);
    if (!q.rapide) { setTimeout(dis, 350); if (window.matchMedia('(hover:hover)').matches) setTimeout(() => inp.focus(), 50); }
  } else if (q.saisie) {
    z.innerHTML = `<form class="mm-saisie" id="mm-form" autocomplete="off"><input id="mm-input" name="mm-reponse-calcul" type="text" inputmode="${q.saisie.h || q.saisie.neg ? 'text' : 'decimal'}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" aria-label="Ta réponse" placeholder="${q.saisie.h ? '15 h 45' : '?'}" />${q.saisie.unite ? `<span class="mm-unite">${q.saisie.unite}</span>` : ''}</form>
      <p id="mm-indice" class="mm-indice hidden" aria-live="polite"></p>
      <div class="mm-clavier${q.saisie.h || q.saisie.neg ? ' avec-h' : ''}">${touchesClavier(q.saisie.h, q.saisie.neg).map((t) => `<button type="button" class="mm-touche" data-t="${t}">${t}</button>`).join('')}</div>
      <button type="button" class="primary-button mm-valider" id="mm-valider">Valider ✓</button>`;
    const inp = $('mm-input');
    z.querySelectorAll('.mm-touche').forEach((b) => b.addEventListener('click', () => {
      if (game.repondu) return;
      const t = b.dataset.t;
      if (t === '⌫') inp.value = inp.value.slice(0, -1);
      else if (t === 'h') inp.value = `${inp.value.trim()} h `;
      else if (t === '−') inp.value = inp.value.startsWith('−') ? inp.value.slice(1) : `−${inp.value}`; /* v6 : change le signe */
      else inp.value += t;
    }));
    /* v4 : comme dans MNEMOGRAM, la case est dans son propre petit formulaire, sans aucun champ de mot de passe :
       Chrome ne la rattache donc plus au formulaire de connexion et n'y propose plus l'identifiant enregistré. */
    inp.value = '';
    inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); valideSaisie(); } });
    $('mm-form').addEventListener('submit', (ev) => { ev.preventDefault(); valideSaisie(); });
    /* au cas où un navigateur forcerait malgré tout un remplissage : on efface ce qui ressemble à un identifiant
       (un @, ou un mot de 4 lettres ou plus). v5 : « 4,50 € », « 12 cm », « 15 h 45 », « 90 min » restent permis. */
    const nettoie = () => { if (/@/.test(inp.value) || /\p{L}{4,}/u.test(inp.value)) inp.value = ''; };
    inp.addEventListener('input', nettoie);
    inp.addEventListener('change', nettoie);
    setTimeout(nettoie, 300);
    $('mm-valider').addEventListener('click', valideSaisie);
    if (window.matchMedia('(hover:hover)').matches) setTimeout(() => inp.focus(), 50);
  } else {
    z.innerHTML = `<p id="mm-indice" class="mm-indice hidden" aria-live="polite"></p><div class="nature-buttons mm-choix${q.choix.length > 3 && q.choix.every((c) => c.html.length < 40) ? ' deux' : ''}">${q.choix.map((c) => `<button type="button" class="nature-button" data-v="${String(c.v).replace(/"/g, '&quot;')}">${c.html}</button>`).join('')}</div>`;
    z.querySelectorAll('.nature-button').forEach((b) => b.addEventListener('click', () => valideChoix(b.dataset.v, b)));
  }
  updateProgress();
  if (q.rapide) rapideMontre(q);   /* v23 : le mot s'affiche quelques secondes, puis disparaît */
}
function montreIndice(t) { const el = $('mm-indice'); if (!el) return; el.innerHTML = t; el.classList.remove('hidden'); }
function valideSaisie() {
  if (game.repondu || game.fini) return;
  const q = game.questions[game.index], inp = $('mm-input'), brut = inp.value.trim();
  if (!brut) { montreIndice('Écris d\'abord ta réponse.'); return; }
  if (q.saisie.type === 'mot') {
    const juste = q.saisie.bonnes.some((b) => normMot(b) === normMot(brut));
    if (juste) { repondu(true); return; }
    erreur(brut);
    inp.classList.remove('secoue'); void inp.offsetWidth; inp.classList.add('secoue');
    if (game.essais >= 2) { inp.value = q.saisie.bonnes[0]; inp.classList.add('montree'); repondu(false); }
    else { montreIndice(q.rapide ? `Ce n'est pas « <strong>${esc(brut)}</strong> ». Revois le mot dans ta tête, et réessaie !` : `Ce n'est pas « <strong>${esc(brut)}</strong> ». Écoute encore le mot, et réessaie !`); inp.select(); }
    return;
  }
  const val = q.saisie.type === 'minutes' ? lisMinutes(brut) : lisNombre(brut);
  if (Number.isNaN(val)) { montreIndice(q.saisie.type === 'minutes' ? 'Écris une heure, par exemple <strong>15 h 45</strong>.' : 'Écris seulement un nombre, par exemple <strong>56</strong> ou <strong>4,50</strong>.'); return; }
  /* v6 : q.saisie.tol = l'écart permis (pour les calculs avec π arrondis) */
  const juste = Math.abs(val - q.saisie.bonne) <= (q.saisie.tol || 1e-9);
  const montre = (v) => (q.saisie.type === 'minutes' ? fmtHeure(v) : fmtN(v));
  if (juste) { inp.value = montre(val); repondu(true); return; }
  erreur(montre(val));
  inp.classList.remove('secoue'); void inp.offsetWidth; inp.classList.add('secoue');
  if (game.essais >= 2) { inp.value = montre(q.saisie.bonne); inp.classList.add('montree'); repondu(false); }
  else { montreIndice(`Ce n'est pas <strong>${montre(val)}</strong>${q.saisie.unite ? ` ${q.saisie.unite}` : ''}. Réfléchis encore, et réessaie !`); inp.select(); }
}
function valideChoix(v, btn) {
  if (game.repondu || game.fini) return;
  const q = game.questions[game.index];
  if (v === String(q.bonne)) { btn.classList.add('correct'); repondu(true); return; }
  if ((q.aussi || []).includes(v)) {
    btn.classList.add('faded'); btn.disabled = true;
    const t = 'C\'est vrai, mais il existe un nom <strong>plus précis</strong> ! Cherche encore.';
    montreIndice(t); speak(voixMaths(t), 'femme', 'good');
    return;
  }
  erreur(btn.textContent.trim());
  btn.classList.add('wrong'); btn.disabled = true;
  if (game.essais >= 2) { document.querySelector(`#mm-zone .nature-button[data-v="${String(q.bonne).replace(/"/g, '\\"')}"]`)?.classList.add('correct'); repondu(false); }
  else montreIndice('Ce n\'est pas la bonne réponse. Réfléchis encore, et réessaie !');
}
function erreur(choisie) {
  const q = game.questions[game.index];
  if (game.essais === 0) game.erreurs.push({ question: q.court || voixMaths(q.voix || q.enonce).slice(0, 90), bonne: q.rep, choisie, notion: q.notion });
  game.essais += 1;
  if (game.essais < 2) { showCharacter('bad'); retireSorcier(3000); }
}
/* Le sorcier se place sur le tableau, par-dessus la figure (thermomètre, schéma…). Après une erreur, le joueur
   doit la revoir pour réessayer : le sorcier s'en va donc tout seul au bout de quelques secondes, ou dès que
   le joueur touche une réponse ou une touche du clavier. */
let minuteurSorcier = null;
function retireSorcier(delai = 0) {
  /* v13 : le sorcier ne se met plus sur le tableau mais dans la marge de droite, sous la réponse : il ne cache plus
     ni l'explication ni le dessin. Il n'a donc plus besoin de partir tout seul ; il part seulement quand le joueur
     touche une réponse, une touche, ou passe à la question suivante. */
  if (delai > 0) return;
  clearTimeout(minuteurSorcier);
  minuteurSorcier = setTimeout(() => {
    const st = $('nat-character-stage');
    if (!st.firstChild || st.classList.contains('part')) return;
    st.classList.add('part');
    setTimeout(() => { if (st.classList.contains('part')) { st.innerHTML = ''; st.classList.remove('part'); } }, 400);
  }, delai);
}
document.addEventListener('pointerdown', (e) => { if (e.target.closest('#mm-zone') && !game.repondu) retireSorcier(); });
document.addEventListener('keydown', () => { if (!game.repondu && $('nat-character-stage')?.firstChild) retireSorcier(); });
function repondu(juste) {
  const q = game.questions[game.index];
  game.repondu = true;
  if (juste && game.essais === 0) game.score += 1;
  const t = game.parNotion[q.notion] || (game.parNotion[q.notion] = { c: 0, p: 0 });
  t.p += 1; if (juste && game.essais === 0) t.c += 1;
  document.querySelectorAll('#mm-zone button').forEach((b) => { b.disabled = true; if (!b.classList.contains('correct') && !b.classList.contains('wrong') && b.classList.contains('nature-button')) b.classList.add('faded'); });
  const inp = $('mm-input'); if (inp) { inp.readOnly = true; inp.classList.add(juste ? 'juste' : 'montree'); }
  $('mm-indice')?.classList.add('hidden');
  if (q.figureCorrection) { const f = document.querySelector('#nat-sentence .mm-figure'); if (f) f.innerHTML = q.figureCorrection; }
  ecritSurTableau(q);   /* v7 : le mot s'écrit sur le tableau, lettres difficiles en rouge */
  /* v7 : l'explication s'écrit sur le tableau, en grand, et non plus dans le petit encart */
  const img = imageDuMot(q);   /* v8 : une image pour retenir le mot, s'il y en a une */
  $('nat-sentence').insertAdjacentHTML('beforeend', `<span class="mm-explic-tableau">${img ? `<span class="mm-image-mot">${img}</span>` : ''}${presenteTableau(nbspFr(sansFleches(q.explication)))}</span>`);
  rougitCitations();
  $('nat-correction-details').innerHTML = '';
  $('nat-correction').classList.remove('hidden');
  $('nat-verdict-square').className = `verdict-square ${juste ? (game.essais === 0 ? 'correct' : 'half') : 'wrong'}`;
  $('nat-score-label').textContent = scoreLabel(game.score);
  $('nat-next-button').textContent = game.index + 1 < game.questions.length ? 'Suivant →' : 'Voir mon score →';
  showCharacter(juste ? 'good' : 'bad');
  /* s'il y a une figure (souvent complétée par la correction), le sorcier la libère au bout de 4 secondes */
  retireSorcier(q.figure || q.figureCorrection ? 4000 : 3500);   /* v7 : le sorcier libère le tableau, où l'explication est écrite */
  setTimeout(() => $('nat-next-button').focus({ preventScroll: true }), 60);
}
function nextQuestion() {
  if (currentGame?.corrige) { if (CO?.fini && !game.fini) showResults(); return; }
  if (!game.repondu) return;
  if (game.index + 1 < game.questions.length) { game.index += 1; showQuestion(); }
  else showResults();
}

/* Les sorciers : un message tiré au hasard, personnalisé avec le prénom et les proches quand il y a un compte */
const recentMessages = [];
function chooseMessage(ch) {
  const enfant = playerProfile?.enfant?.prenom;
  const adultes = (playerProfile?.adultes || []).filter((a) => a.lien);
  const r = Math.random();
  if (enfant && adultes.length && r < 0.3) { const a = pick(adultes); return { tpl: pick(ch.famille), adulte: a, photo: a.photo || playerProfile.enfant.photo }; }
  if (enfant && r < 0.75) return { tpl: pick(ch.perso), photo: playerProfile.enfant.photo };
  return { tpl: pick(ch.messages) };
}
function fillMessage(tpl, rep, adulte) {
  let msg = tpl;
  if (rep) msg = msg.replace('{rep}', rep).replace('{Rep}', capitalize(rep));
  msg = msg.replace(/\{E\}/g, playerProfile?.enfant?.prenom || '');
  if (adulte) {
    const l = LIENS[adulte.lien] || LIENS.papa;
    const ga = adulte.prenom ? `${l.ton} ${adulte.prenom}` : l.ton;
    msg = msg.replace('{adulte}', ga).replace('{Adulte}', capitalize(ga)).replace('{fier}', l.f ? 'fière' : 'fier');
  }
  return msg;
}
/* v15 : la voix lit la version orale de l'explication quand il y en a une (des phrases complètes, sans formules) */
const explicationBrute = () => String(game.questions[game.index]?.oral || game.questions[game.index]?.explication || '').replace(/<table[\s\S]*?<\/table>/g, ' ').replace(/•/g, '');
const explicationDite = () => voixMaths(sansFleches(explicationBrute()));
function showCharacter(camp) {
  const corr = !$('nat-correction').classList.contains('hidden');
  if (!optSorciers(playerProfile)) {
    $('nat-character-stage').innerHTML = '';
    if (corr) parleExplication(explicationBrute());
    return;
  }
  const id = pick(Object.keys(CHARACTERS).filter((k) => CHARACTERS[k].camp === camp)), ch = CHARACTERS[id];
  const rep = camp === 'good' ? game.questions[game.index]?.rep : '';
  let msg = '', photo = '';
  for (let essai = 0; essai < 8; essai += 1) {
    const choix = chooseMessage(ch);
    msg = fillMessage(choix.tpl, rep, choix.adulte); photo = choix.photo || '';
    if (/\{[rR]ep\}/.test(msg)) continue;
    if (!recentMessages.includes(msg)) break;
  }
  if (/\{[rR]ep\}/.test(msg)) msg = pick(ch.messages.filter((m) => !/\{[rR]ep\}/.test(m)));
  recentMessages.push(msg); if (recentMessages.length > 4) recentMessages.shift();
  clearTimeout(minuteurSorcier);
  const stage = $('nat-character-stage');
  stage.className = `character-stage ${camp}`;
  stage.innerHTML = `<div class="bubble${photo ? ' has-photo' : ''}">${photo ? `<img class="bubble-photo" src="${photo}" alt="" />` : ''}<div><span class="who">${ch.nom}</span>${nbspFr(msg)}</div></div>${characterSvg(id)}`;
  speak(voixMaths(msg), ch.voix, camp);
  if (corr) parleExplication(explicationBrute(), true);
}

/* La fin de la partie */
function showResults() {
  game.fini = true;
  const n = game.questions.length, s = game.score, content = s >= Math.ceil(n * 0.6);
  const id = content ? pick(['plume', 'loupe']) : pick(['pate', 'etourdie']);
  const pe = playerProfile?.enfant?.photo;
  $('results-character').innerHTML = characterSvg(id) + (pe ? `<img class="results-photo" src="${pe}" alt="" />` : '');
  $('results-title').textContent = currentGame.corrige ? `${fmtPts(s)} point${s > 1 ? 's' : ''} sur ${n}` : `${fmtPts(s)} bonne${s > 1 ? 's' : ''} réponse${s > 1 ? 's' : ''} sur ${n}`;
  const E = playerProfile?.enfant?.prenom;
  const adultes = (playerProfile?.adultes || []).filter((a) => a.lien);
  const a = adultes.length ? pick(adultes) : null;
  const famille = a ? ` ${fillMessage('{Adulte} sera très {fier} de toi !', null, a)}` : '';
  const parole = s === n ? (E ? `Un sans-faute, ${E} ! Ton orthographe est parfaite !${famille}` : 'Un sans-faute ! Tu es un grand sorcier de l\'orthographe !')
    : content ? (E ? `Très bien, ${E} ! Encore une partie, et tu sauras tout par cœur.${famille}` : 'Très bien ! Encore une partie, et tu sauras tout par cœur.')
    : (E ? `Hum… Ce n'est pas encore ça, ${E}. Mais si tu rejoues, je suis sûr que tu feras mieux !` : 'Hum… Ce n\'est pas encore ça. Mais si tu rejoues, je suis sûr que tu feras mieux !');
  const sorciers = optSorciers(playerProfile);
  if (!sorciers) $('results-character').innerHTML = pe ? `<img class="results-photo" src="${pe}" alt="" />` : '';
  const texte = sorciers ? `${CHARACTERS[id].nom} : « ${parole} »` : (s === n ? 'Un sans-faute : bravo !' : content ? 'Très bien : encore une partie, et vous saurez tout par cœur.' : 'Rejouez : chaque partie aide à mieux retenir.');
  $('results-text').textContent = texte;
  lastResult = { jeu: currentGame.titreComplet || currentGame.titre, exercice: currentGame.jeu, score: s, total: n, erreurs: game.erreurs.slice(), parNotion: game.parNotion, date: new Date().toISOString() };
  saveScore(lastResult);
  renderSendBox();
  showPanel('results');
  if (sorciers) speak(texte.replace(/^[^:]+: /, '').replace(/[«»]/g, ''), CHARACTERS[id].voix, content ? 'good' : 'bad');
}


/* ------------------------------------------------------------
   SCORES : enregistrés dans le compte (users/{identifiant}/mnemortho), et envoyés par e-mail à la famille
   (par la messagerie de l'appareil : le site n'a pas de serveur, il ne peut pas expédier un e-mail tout seul).
   ------------------------------------------------------------ */
const SITE_URL = 'https://stassi-tech.github.io/mnemortho/';
let lastResult = null;
async function saveScore(r) {
  if (!currentUser || !db) return;
  const id = `score-${Date.now()}`;
  try {
    await db.collection('users').doc(currentUser.uid).collection('mnemortho').doc(id)
      .set({ type: 'score', ...r, creeLe: firebase.firestore.FieldValue.serverTimestamp() });
  } catch (e) { console.warn('Enregistrement du score', e); }
}
async function loadScores() {
  if (!currentUser || !db) return [];
  try {
    const snap = await db.collection('users').doc(currentUser.uid).collection('mnemortho').where('type', '==', 'score').get();
    return snap.docs.map((d) => ({ ...d.data(), _id: d.id })).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  } catch (e) { console.warn('Lecture des scores', e); return []; }
}
const ligneErreur = (e) => `- ${e.question} : c'était ${e.bonne}, et j'avais répondu ${e.choisie}.`;
function scoreMessage(r) {
  const E = playerProfile?.enfant?.prenom || '';
  const l = [`J'ai fait l'exercice « ${r.jeu} » sur MNEMORTHO.`, `Mon score : ${r.score} bonne${r.score > 1 ? 's' : ''} réponse${r.score > 1 ? 's' : ''} du premier coup sur ${r.total}.`];
  if ((r.erreurs || []).length) { l.push('', 'Mes erreurs :'); r.erreurs.forEach((e) => l.push(ligneErreur(e))); } else l.push('', 'Aucune erreur !');
  l.push('', E, SITE_URL);
  return l.join('\n');
}
function renderSendBox() {
  const box = $('results-send');
  if (!currentUser) { box.innerHTML = '<p class="send-hint">Avec un compte, tu pourras envoyer ton score à ta famille.</p>'; return; }
  if (!optEnvoi(playerProfile)) { box.innerHTML = ''; return; }
  box.innerHTML = sendBoxHtml('esend', 'Envoyer mon score à :').replace('dans ta fiche (ci-dessus)', 'dans « Mon compte » 👤');
  const E = playerProfile?.enfant?.prenom;
  wireSendBox('esend', () => `${E ? E + ' : ' : ''}mon score sur MNEMORTHO (${fmtPts(lastResult.score)}/${lastResult.total})`, async () => scoreMessage(lastResult));
}

/* ------------------------------------------------------------
   LES FICHES (bouton 📖) : trois aide-mémoire, un par domaine, dans des fichiers à part (fiche-matiere.html,
   fiche-vivant.html, fiche-technique.html) que Stéphane peut modifier librement.
   Pendant un exercice, la fiche de sa partie s'ouvre d'abord.
   ------------------------------------------------------------ */
function showFiche(nom) {
  $('fiche-frame').src = `${nom}?v=${Date.now()}`;
  document.querySelectorAll('.fiche-tab').forEach((b) => b.classList.toggle('on', b.dataset.fiche === nom));
}
function openFiche() {
  const enJeu = currentGame && $('welcome-panel').classList.contains('hidden');
  const p = enJeu ? currentGame.partie : partieAccueil;
  showFiche(`fiche-${p || 'lexique'}.html`);
  $('fiche-modal').classList.remove('hidden');
}
document.querySelectorAll('.fiche-tab').forEach((b) => b.addEventListener('click', () => showFiche(b.dataset.fiche)));

/* ------------------------------------------------------------
   COMPTES (Firebase, le même service que Mnemart)
   Pourquoi le même : la connexion par e-mail fonctionne déjà pour Mnemart, il n'y a rien de nouveau
   à configurer. Les données de MNEMORTHO sont rangées à part, dans
   users/{identifiant}/mnemortho/profil : elles ne se mélangent pas aux scores de Mnemart.
   Le compte est créé par un adulte (son e-mail), pour un enfant : la fiche contient le prénom et le nom
   de l'enfant, et un ou deux adultes (lien, prénom, nom) dont les prénoms servent aux encouragements.
   Une copie de la fiche est gardée dans le navigateur, au cas où le service serait momentanément injoignable.
   ------------------------------------------------------------ */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCIc15-0fy_OziKdcOHAv-CYxOku9iFX94",
  authDomain: "quiz-art-7378d.firebaseapp.com",
  projectId: "quiz-art-7378d",
  storageBucket: "quiz-art-7378d.firebasestorage.app",
  messagingSenderId: "489975323244",
  appId: "1:489975323244:web:d7070100f3a0e63cec9649",
};
/* Lien de l'adulte avec l'enfant : « ton / ta » et accord de « fier / fière ». */
const LIENS = {
  papa: { label: 'Papa', ton: 'ton papa', f: false },
  maman: { label: 'Maman', ton: 'ta maman', f: true },
  papi: { label: 'Papi', ton: 'ton papi', f: false },
  mamie: { label: 'Mamie', ton: 'ta mamie', f: true },
  grandpere: { label: 'Grand-père', ton: 'ton grand-père', f: false },
  grandmere: { label: 'Grand-mère', ton: 'ta grand-mère', f: true },
  parrain: { label: 'Parrain', ton: 'ton parrain', f: false },
  marraine: { label: 'Marraine', ton: 'ta marraine', f: true },
  tonton: { label: 'Tonton', ton: 'ton tonton', f: false },
  tata: { label: 'Tata', ton: 'ta tata', f: true },
  oncle: { label: 'Oncle', ton: 'ton oncle', f: false },
  tante: { label: 'Tante', ton: 'ta tante', f: true },
  frere: { label: 'Frère', ton: 'ton frère', f: false },
  soeur: { label: 'Sœur', ton: 'ta sœur', f: true },
  cousin: { label: 'Cousin', ton: 'ton cousin', f: false },
  cousine: { label: 'Cousine', ton: 'ta cousine', f: true },
  ami: { label: 'Ami', ton: 'ton ami', f: false },
  amie: { label: 'Amie', ton: 'ton amie', f: true },
};
let auth = null, db = null, currentUser = null, playerProfile = null, accountMode = 'login';
const firebaseReady = typeof firebase !== 'undefined';
if (firebaseReady) {
  try {
    firebase.initializeApp(FIREBASE_CONFIG);
    auth = firebase.auth();
    db = firebase.firestore();
    try { db.settings({ experimentalAutoDetectLongPolling: true }); } catch (e) {}
    /* v8 : hors connexion, Firestore garde une copie des scores sur l'appareil ; un score fait sans internet
       attend dans cette réserve et part tout seul quand la connexion revient. */
    db.enablePersistence({ synchronizeTabs: true }).catch((e) => console.warn('Mode hors connexion des scores', e.code));
  } catch (e) { console.warn('Firebase', e); }
}
/* les écritures publiées par l'atelier de prononciation (voir appliquePronPubliee) */
chargePronPubliee(db);

/* Champs de la fiche (servent à l'inscription ET à « Mon compte ») */
function lienOptions(sel) {
  return '<option value="">— lien —</option>' + Object.entries(LIENS).map(([k, l]) => `<option value="${k}"${k === sel ? ' selected' : ''}>${l.label}</option>`).join('');
}
const esc = (t) => String(t || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* v5 : la famille est une liste ouverte. Chaque proche a un lien, un prénom, un nom et, s'il le veut,
   une adresse e-mail : c'est à ces adresses que l'enfant peut envoyer ses scores. */
/* v7 : une photo par personne (le joueur et chacun de ses proches). La photo est réduite sur l'appareil
   (carré de 240 pixels) avant d'être rangée dans la fiche du compte : elle reste privée, visible seulement
   quand on est connecté à ce compte. */
function photoSlotHtml(photo) {
  return `<div class="photo-slot">
      <span class="photo-thumb">${photo ? `<img src="${photo}" alt="" />` : '<span class="photo-empty">🙂</span>'}</span>
      <input type="hidden" class="f-photo" value="${photo ? esc(photo) : ''}" />
      <label class="photo-pick secondary-button">📷 ${photo ? 'Changer la photo' : 'Ajouter une photo'}<input type="file" accept="image/*" class="f-photo-file" /></label>
      <button type="button" class="photo-del link-label${photo ? '' : ' hidden'}">Retirer</button>
    </div>`;
}
function resizePhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const T = 240, c = document.createElement('canvas'); c.width = T; c.height = T;
      const side = Math.min(img.width, img.height);
      c.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, T, T);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('image')); };
    img.src = url;
  });
}
/* Boutons photo d'un formulaire (inscription ou Mon compte), branchés une fois sur le conteneur. */
function wirePhotos(container) {
  if (container.dataset.photosWired) return;
  container.dataset.photosWired = '1';
  container.addEventListener('change', async (e) => {
    const input = e.target.closest('.f-photo-file'); if (!input || !input.files[0]) return;
    const slot = input.closest('.photo-slot');
    try {
      const data = await resizePhoto(input.files[0]);
      slot.querySelector('.f-photo').value = data;
      slot.querySelector('.photo-thumb').innerHTML = `<img src="${data}" alt="" />`;
      slot.querySelector('.photo-pick').firstChild.textContent = '📷 Changer la photo';
      slot.querySelector('.photo-del').classList.remove('hidden');
    } catch (ex) { alert('Cette image ne peut pas être lue. Essayez une photo au format JPEG ou PNG.'); }
    input.value = '';
  });
  container.addEventListener('click', (e) => {
    const del = e.target.closest('.photo-del'); if (!del) return;
    const slot = del.closest('.photo-slot');
    slot.querySelector('.f-photo').value = '';
    slot.querySelector('.photo-thumb').innerHTML = '<span class="photo-empty">🙂</span>';
    slot.querySelector('.photo-pick').firstChild.textContent = '📷 Ajouter une photo';
    del.classList.add('hidden');
  });
}
function adulteRowHtml(a, n) {
  return `
    <fieldset class="account-fieldset adulte-row" data-adulte-row>
      <legend>${n === 1 ? 'Un parent ou un proche (facultatif)' : 'Un autre proche'}</legend>
      <button type="button" class="adulte-remove" title="Retirer ce proche" aria-label="Retirer ce proche">✕</button>
      ${photoSlotHtml(a?.photo)}
      <div class="account-row-3">
        <label>Lien<select class="f-lien">${lienOptions(a?.lien)}</select></label>
        <label>Prénom (facultatif)<input type="text" class="f-prenom" value="${esc(a?.prenom)}" autocomplete="off" /></label>
        <label>Nom<input type="text" class="f-nom" value="${esc(a?.nom)}" autocomplete="off" /></label>
      </div>
      <label class="f-email-label">E-mail (pour recevoir les résultats, facultatif)<input type="email" class="f-email" value="${esc(a?.email)}" autocomplete="off" /></label>
    </fieldset>`;
}
function profileFieldsHtml(prefix, p, withConsent) {
  const adultes = (p?.adultes && p.adultes.length) ? p.adultes : [null];
  return `
    <fieldset class="account-fieldset" id="${prefix}-enfant-box">
      <legend>Le joueur</legend>
      ${photoSlotHtml(p?.enfant?.photo)}
      <div class="account-row">
        <label>Prénom<input type="text" id="${prefix}-enfant-prenom" value="${esc(p?.enfant?.prenom)}" autocomplete="off" required /></label>
        <label>Nom<input type="text" id="${prefix}-enfant-nom" value="${esc(p?.enfant?.nom)}" autocomplete="off" /></label>
      </div>
    </fieldset>
    <div class="adultes-list" id="${prefix}-adultes">${adultes.map((a, i) => adulteRowHtml(a, i + 1)).join('')}</div>
    <button type="button" class="secondary-button add-adulte" id="${prefix}-add-adulte">+ Ajouter un proche (papi, mamie, tonton…)</button>
    <!-- v12 : deux options à cocher -->
    <label class="account-option"><input type="checkbox" id="${prefix}-opt-sorciers"${optSorciers(p) ? ' checked' : ''} />
      <span><b>Les sorciers encouragent le joueur</b> (option plutôt réservée aux enfants).<br>Après chaque réponse, un sorcier apparaît ; les prénoms servent à personnaliser ses encouragements (« Joseph, tu es un champion de l'orthographe ! », « Ton papa Marc sera fier de toi ! »).</span></label>
    <label class="account-option"><input type="checkbox" id="${prefix}-opt-envoi"${optEnvoi(p) ? ' checked' : ''} />
      <span><b>Envoyer les résultats par e-mail</b>.<br>Les adresses e-mail des proches servent seulement à leur envoyer les scores et le bilan de progression.</span></label>
    ${withConsent ? `<label class="account-consent"><input type="checkbox" id="${prefix}-consent" required /><span>Je suis le parent ou l'adulte responsable de cet enfant, et je crée ce compte pour lui.</span></label>` : ''}`;
}
/* v12 : options du compte. Sans compte, ou pour une fiche plus ancienne, les deux sont actives. */
function optSorciers(p) { return p?.options?.sorciers !== false; }
function optEnvoi(p) { return p?.options?.envoi !== false; }
/* Boutons « + Ajouter un proche » et « ✕ » (au moins un proche reste toujours). */
function wireAdultes(prefix) {
  const list = $(`${prefix}-adultes`);
  /* v12 : sans l'option « Envoyer les résultats par e-mail », les cases e-mail des proches sont masquées. */
  const opt = $(`${prefix}-opt-envoi`);
  const syncMail = () => list.classList.toggle('no-envoi', !!opt && !opt.checked);
  opt?.addEventListener('change', syncMail); syncMail();
  const renumber = () => list.querySelectorAll('[data-adulte-row]').forEach((row, i) => {
    row.querySelector('legend').textContent = i === 0 ? 'Un parent ou un proche (facultatif)' : 'Un autre proche';
    row.querySelector('.adulte-remove').classList.toggle('hidden', list.children.length === 1);
  });
  $(`${prefix}-add-adulte`).addEventListener('click', () => {
    list.insertAdjacentHTML('beforeend', adulteRowHtml(null, 2));
    renumber();
    list.lastElementChild.querySelector('.f-lien').focus();
  });
  list.addEventListener('click', (e) => {
    const b = e.target.closest('.adulte-remove'); if (!b) return;
    if (list.children.length > 1) b.closest('[data-adulte-row]').remove();
    renumber();
  });
  renumber();
}
function readProfileFields(prefix) {
  const v = (id) => ($(`${prefix}-${id}`)?.value || '').trim();
  const adultes = [...$(`${prefix}-adultes`).querySelectorAll('[data-adulte-row]')].map((row) => ({
    lien: row.querySelector('.f-lien').value,
    prenom: row.querySelector('.f-prenom').value.trim(),
    nom: row.querySelector('.f-nom').value.trim(),
    email: row.querySelector('.f-email').value.trim(),
    photo: row.querySelector('.f-photo').value || '',
  })).filter((a) => a.prenom || a.lien || a.email);
  const photoEnfant = $(`${prefix}-enfant-box`)?.querySelector('.f-photo').value || '';
  return { enfant: { prenom: v('enfant-prenom'), nom: v('enfant-nom'), photo: photoEnfant }, adultes,
    options: { sorciers: !!$(`${prefix}-opt-sorciers`)?.checked, envoi: !!$(`${prefix}-opt-envoi`)?.checked } };
}
function checkProfile(p) {
  if (!p.enfant.prenom) return 'Indiquez le prénom du joueur.';
  /* v8 : les proches sont facultatifs, leur prénom aussi (« Ton papa sera fier de toi » marche sans prénom). */
  if (p.adultes.some((a) => a.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email))) return 'Une des adresses e-mail n\'est pas valide.';
  return '';
}

const localKey = (uid) => `mnemortho-profil-${uid}`;
async function loadProfile(uid) {
  let p = null;
  try { const snap = await db.collection('users').doc(uid).collection('mnemortho').doc('profil').get(); if (snap.exists) p = snap.data(); } catch (e) { console.warn('Lecture de la fiche', e); }
  if (!p) { try { p = JSON.parse(localStorage.getItem(localKey(uid)) || 'null'); } catch (e) {} }
  return p;
}
async function saveProfile(uid, p) {
  try { localStorage.setItem(localKey(uid), JSON.stringify(p)); } catch (e) {}
  await db.collection('users').doc(uid).collection('mnemortho').doc('profil')
    .set({ ...p, misAJour: firebase.firestore.FieldValue.serverTimestamp() });
}

function updateAccountBar() {
  const slot = $('home-account-slot'), label = $('home-account-label'), mail = $('home-account-email'), sw = $('home-account-switch');
  if (!auth) {
    label.textContent = 'Comptes indisponibles pour l\'instant';
    slot.classList.add('is-disabled'); sw.classList.add('hidden'); mail.classList.add('hidden');
    return;
  }
  slot.classList.remove('is-disabled'); sw.classList.remove('hidden');
  if (currentUser) {
    label.textContent = playerProfile?.enfant?.prenom ? `Compte de ${playerProfile.enfant.prenom}` : 'Mon compte';
    const ph = playerProfile?.enfant?.photo;
    $('home-account-photo').innerHTML = ph ? `<img src="${ph}" alt="" />` : '';
    $('home-account-photo').classList.toggle('hidden', !ph);
    mail.textContent = currentUser.email; mail.classList.remove('hidden');
    sw.classList.add('is-connected'); sw.setAttribute('aria-checked', 'true'); sw.title = 'Se déconnecter';
  } else {
    label.textContent = 'Se connecter / Créer un compte';
    $('home-account-photo').classList.add('hidden');
    mail.classList.add('hidden');
    sw.classList.remove('is-connected'); sw.setAttribute('aria-checked', 'false'); sw.title = 'Se connecter';
  }
}

function setAccountMode(mode) {
  accountMode = mode;
  $('account-modal-title').textContent = mode === 'login' ? 'Se connecter' : 'Créer un compte';
  $('account-submit-button').textContent = mode === 'login' ? 'Se connecter' : 'Créer le compte';
  $('account-toggle-mode').textContent = mode === 'login' ? 'Pas encore de compte ? Créez-en un' : 'Déjà un compte ? Connectez-vous';
  $('account-forgot-row').classList.toggle('hidden', mode !== 'login');
  $('account-password').setAttribute('autocomplete', mode === 'login' ? 'current-password' : 'new-password');
  const reg = $('account-register-fields');
  if (mode === 'register') { reg.innerHTML = profileFieldsHtml('reg', null, true); reg.classList.remove('hidden'); reg.style.display = 'grid'; reg.style.gap = '12px'; wireAdultes('reg'); wirePhotos(reg); }
  else { reg.innerHTML = ''; reg.classList.add('hidden'); }
  $('account-error').classList.add('hidden'); $('account-notice').classList.add('hidden');
}
function openAccount() {
  if (!auth) return;
  if (currentUser) openProfile(false);
  else { setAccountMode('login'); $('account-modal').classList.remove('hidden'); }
}
/* « Mon compte » : la fiche de l'enfant, modifiable. first = true juste après une connexion sans fiche
   (par exemple un parent qui avait déjà un compte Mnemart avec la même adresse). */
function openProfile(first) {
  $('profile-modal-title').textContent = first ? 'La fiche du joueur' : 'Mon compte';
  $('profile-intro').textContent = first ? 'Votre compte est prêt. Complétez la fiche du joueur pour que les sorciers puissent l\'encourager par son prénom.' : '';
  $('profile-intro').classList.toggle('hidden', !first);
  $('profile-fields').innerHTML = profileFieldsHtml('pro', playerProfile, false);
  $('profile-fields').style.display = 'grid'; $('profile-fields').style.gap = '12px';
  wireAdultes('pro');
  wirePhotos($('profile-fields'));
  renderScoreHistory();
  $('profile-email-row').textContent = currentUser ? `Connecté avec l'adresse ${currentUser.email}` : '';
  $('profile-error').classList.add('hidden'); $('profile-notice').classList.add('hidden');
  $('profile-modal').classList.remove('hidden');
}

/* le nom de l'exercice, tel qu'il est enregistré avec le score */
function scoreType(jeu) { return jeu || 'Exercice'; }
/* Mes derniers scores, dans la fenêtre Mon compte */
async function renderScoreHistory() {
  const box = $('profile-scores');
  if (!box) return;
  box.innerHTML = '';
  const scores = await loadScores();
  if (!scores.length) { box.innerHTML = '<p class="send-hint">Pas encore de score enregistré.</p>'; $('profile-send').innerHTML = ''; return; }
  /* v12 : bilan de progression, puis (si l'option est cochée) deux envois bien distincts :
     l'envoi des scores (la liste des dernières parties) et l'envoi du bilan de progression (le résumé). */
  const avecMail = (playerProfile?.adultes || []).filter((a) => a.email);
  let h = `<div class="send-block"><p class="send-title">🏅 Bilan de progression</p><button type="button" class="primary-button bilan-button" id="open-bilan">Voir mon bilan de progression</button></div>`;
  if (optEnvoi(playerProfile)) {
    h += !avecMail.length ? '<p class="send-hint">Pour envoyer tes résultats, ajoute l\'adresse e-mail d\'un proche dans « La fiche du joueur ».</p>' : `
      <div class="send-block"><p class="send-title">✉️ Envoi par e-mail à :</p>
        <p class="send-hint send-howto">Le message s'ouvre déjà écrit, avec les adresses : il ne reste qu'à cliquer sur « Envoyer ».</p>
        <div class="send-list" id="psend-list">${avecMail.map((a) => `<label class="send-person"><input type="checkbox" value="${esc(a.email)}" checked />${a.photo ? `<img class="send-photo" src="${a.photo}" alt="" />` : ''}<span>${esc(LIENS[a.lien]?.label || a.email)}${a.prenom ? ' ' + esc(a.prenom) : ''}</span></label>`).join('')}</div>
        <div class="send-row"><span>Envoi des scores</span><button type="button" class="primary-button" id="pscore-gmail">✉️ Gmail</button><button type="button" class="secondary-button" id="pscore-mail">Autre messagerie</button></div>
        <div class="send-row"><span>Envoi du bilan de progression</span><button type="button" class="primary-button" id="pbilan-gmail">✉️ Gmail</button><button type="button" class="secondary-button" id="pbilan-mail">Autre messagerie</button></div>
      </div>`;
  }
  $('profile-send').innerHTML = h;
  $('open-bilan').addEventListener('click', openBilan);
  if (optEnvoi(playerProfile) && avecMail.length) {
    const E = playerProfile?.enfant?.prenom;
    wireSendButtons('psend-list', 'pscore', () => `${E ? E + ' : ' : ''}mes scores sur MNEMORTHO`, async () => scoresMessage(await loadScores()));
    wireSendButtons('psend-list', 'pbilan', bilanSubject, async () => bilanMessage(await loadScores()));
  }
  box.innerHTML = '<p class="send-title">Derniers scores</p><ul class="score-list">' + scores.slice(0, 10).map((r) => {
    const d = new Date(r.date);
    const quand = isNaN(d) ? '' : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) + ', ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    return `<li><span>${esc(scoreType(r.jeu))}</span><span>${quand}</span><strong>${fmtPts(r.score)} / ${r.total}</strong><button type="button" class="score-del" data-id="${esc(r._id)}" title="Effacer ce score" aria-label="Effacer ce score">✕</button></li>`;
  }).join('') + '</ul>';
  /* v8 : chaque score peut être effacé (après confirmation). */
  box.querySelectorAll('.score-del').forEach((b) => b.addEventListener('click', async () => {
    if (!confirm('Effacer ce score ?')) return;
    try { await db.collection('users').doc(currentUser.uid).collection('mnemortho').doc(b.dataset.id).delete(); }
    catch (e) { alert('Le score n\'a pas pu être effacé. Réessayez.'); return; }
    renderScoreHistory();
  }));
}

function bilanEmblem() {
  const leaves = [];
  for (let i = 0; i < 10; i++) {
    const th = 105 + i * (150 / 9), rad = th * Math.PI / 180;
    const x = 60 + 45 * Math.cos(rad), y = 60 + 45 * Math.sin(rad), rot = th + (i % 2 ? 28 : -28);
    leaves.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3" ry="7.5" transform="rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="url(#rpg)"/>`);
    leaves.push(`<ellipse cx="${(120 - x).toFixed(1)}" cy="${y.toFixed(1)}" rx="3" ry="7.5" transform="rotate(${(-rot).toFixed(0)} ${(120 - x).toFixed(1)} ${y.toFixed(1)})" fill="url(#rpg)"/>`);
  }
  return `<svg class="rp-emblem" viewBox="0 0 120 120" aria-hidden="true">
    <defs><linearGradient id="rpg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6c978"/><stop offset=".5" stop-color="#b08d4c"/><stop offset="1" stop-color="#7a5c35"/></linearGradient></defs>
    ${leaves.join('')}
    <circle cx="60" cy="60" r="31" fill="#fffaf0" stroke="url(#rpg)" stroke-width="3"/>
    <circle cx="60" cy="60" r="26" fill="none" stroke="#c9a85c" stroke-width=".8"/>
    <text x="60" y="70" text-anchor="middle" font-family="Georgia,serif" font-size="28" font-weight="700" fill="#7a5c35">M</text>
  </svg>`;
}
function bilanCorners() {
  const c = `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M2 58 V2 H58" fill="none" stroke="#b08d4c" stroke-width="2.2"/><path d="M9 58 V9 H58" fill="none" stroke="#d9c08a" stroke-width="1"/><path d="M2 2 C20 6 28 14 30 30 C14 28 6 20 2 2 Z" fill="#b08d4c" opacity=".85"/><circle cx="36" cy="36" r="2.4" fill="#b08d4c"/></svg>`;
  return ['tl', 'tr', 'bl', 'br'].map((p) => `<span class="rp-corner rp-${p}">${c}</span>`).join('');
}
function bilanSeal() {
  return `<svg class="rp-seal" viewBox="0 0 80 80" aria-hidden="true">
    <defs><radialGradient id="rps" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#f0d98f"/><stop offset=".6" stop-color="#b08d4c"/><stop offset="1" stop-color="#7a5c35"/></radialGradient></defs>
    <path d="M26 56 L18 78 L30 72 L36 78 L40 58 Z" fill="#8a5449"/><path d="M54 56 L62 78 L50 72 L44 78 L40 58 Z" fill="#a8665a"/>
    <path d="M40 4 l5 5 7-2 3 7 7 2-1 7 6 4-4 6 3 7-7 3-1 7-7-1-5 6-5-5-7 1-1-7-7-3 3-7-4-6 6-4-1-7 7-2 3-7 7 2z" fill="url(#rps)" transform="translate(0,2)"/>
    <circle cx="40" cy="38" r="19" fill="none" stroke="#fff3cf" stroke-width="1.2" opacity=".8"/>
    <text x="40" y="46" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#fff3cf">M</text>
  </svg>`;
}
/* Analyse des scores : réussite par niveau (et progrès), par nature, confusions les plus fréquentes. */

/* ------------------------------------------------------------
   BILAN DE PROGRESSION (le « diplôme », comme dans MNEMOGRAM) : réussite par exercice (et progrès),
   notions bien connues et notions à revoir.
   ------------------------------------------------------------ */
const pctOf = (r) => (r.total ? (r.score / r.total) * 100 : 0);
const avg = (l) => (l.length ? l.reduce((t, r) => t + pctOf(r), 0) / l.length : 0);
const fmtDate = (d) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
function analyseScores(scores) {
  const list = scores.slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const dates = list.map((r) => new Date(r.date)).filter((d) => !isNaN(d));
  const parJeu = {};
  list.forEach((r) => { (parJeu[r.jeu] || (parJeu[r.jeu] = [])).push(r); });
  const exercices = Object.entries(parJeu).map(([jeu, l]) => {
    const res = { jeu, count: l.length, avg: Math.round(avg(l)) };
    if (l.length >= 4) { const k = Math.min(5, Math.floor(l.length / 2)); res.early = Math.round(avg(l.slice(0, k))); res.recent = Math.round(avg(l.slice(-k))); res.diff = res.recent - res.early; }
    return res;
  });
  const nat = {};
  list.forEach((r) => Object.entries(r.parNotion || {}).forEach(([k, v]) => { const t = nat[k] || (nat[k] = { c: 0, p: 0 }); t.c += v.c || 0; t.p += v.p || 0; }));
  const parNotion = Object.entries(nat).filter(([, v]) => v.p >= 2).map(([nom, v]) => ({ nom, pct: Math.round((v.c / v.p) * 100), p: v.p })).sort((a, b) => b.pct - a.pct);
  return {
    list, exercices, parNotion, first: dates[0], last: dates[dates.length - 1],
    jours: new Set(dates.map((d) => d.toDateString())).size,
    questions: list.reduce((t, r) => t + (r.total || 0), 0),
    bonnes: list.reduce((t, r) => t + (r.score || 0), 0),
  };
}
function buildBilan(scores) {
  const A = analyseScores(scores);
  const E = playerProfile?.enfant || {};
  const nom = [E.prenom, E.nom].filter(Boolean).join(' ');
  const taux = A.questions ? Math.round((A.bonnes / A.questions) * 100) : 0;
  const bar = (pct) => `<span class="rp-bar"><span style="width:${Math.max(2, Math.min(100, pct))}%"></span></span>`;
  const line = (label, pct) => `<div class="rp-line"><span class="rp-line-label">${esc(label)}</span>${bar(pct)}<span class="rp-line-pct">${pct} %</span></div>`;
  const cards = A.exercices.map((r) => `
    <div class="rp-card">
      <div class="rp-card-title">${esc(r.jeu)}</div>
      <div class="rp-card-big">${r.avg} %</div>
      <div class="rp-card-sub">moyenne sur ${r.count} partie${r.count > 1 ? 's' : ''}</div>
      ${r.diff !== undefined ? `<div class="rp-card-trend ${r.diff > 0 ? 'up' : r.diff < 0 ? 'down' : ''}">${r.diff > 0 ? '▲ +' + r.diff : r.diff < 0 ? '▼ ' + r.diff : '= stable'} pts<br><span>${r.early} % au début → ${r.recent} % récemment</span></div>` : ''}
    </div>`).join('');
  const reussies = A.parNotion.filter((x) => x.pct >= 75), aRevoir = A.parNotion.filter((x) => x.pct < 75).sort((a, b) => a.pct - b.pct);
  const defis = aRevoir.slice(0, 3).map((x) => `Revoir « ${x.nom} » (${x.pct} %) : relis la fiche 📖, puis rejoue.`);
  if (!defis.length) defis.push('Essayer un bilan, ou passer à l\'onglet du niveau suivant !');
  const intro = taux >= 80 ? `Bravo ! Tu as trouvé ${taux} % des réponses du premier coup : tu connais très bien tes leçons d'orthographe.`
    : taux >= 60 ? `Tu as trouvé ${taux} % des réponses du premier coup : c'est un beau travail. Continue, les notions deviennent de plus en plus faciles.`
    : `Tu as trouvé ${taux} % des réponses du premier coup. Chaque partie t'aide à mieux retenir : l'important est de continuer.`;
  const notionsHtml = A.parNotion.length ? `<div class="rp-cols">
      <div class="rp-col"><h3>Ce que tu connais bien</h3>${reussies.length ? reussies.slice(0, 8).map((x) => line(x.nom, x.pct)).join('') : '<p class="rp-empty">Bientôt !</p>'}</div>
      <div class="rp-col"><h3>Ce qu'il faut revoir</h3>${aRevoir.length ? aRevoir.slice(0, 8).map((x) => line(x.nom, x.pct)).join('') : '<p class="rp-empty">Rien : bravo !</p>'}</div>
    </div>` : '';
  return `${bilanCorners()}
    <div class="rp-frame"></div>
    <div class="rp-inner">
      <div class="rp-header">
        ${bilanEmblem()}
        <div class="rp-eyebrow">MNEMORTHO</div>
        <h2>Bilan de progression</h2>
        <div class="rp-decor"><span></span><i>❖</i><span></span></div>
        <div class="rp-award">${nom ? 'est décerné avec félicitations à' : 'est décerné avec félicitations'}</div>
        ${nom ? `<div class="rp-name">${esc(nom)}</div>` : ''}
        ${A.first ? `<div class="rp-period">${fmtDate(A.first) === fmtDate(A.last) ? 'le ' + esc(fmtDate(A.first)) : `du ${esc(fmtDate(A.first))} au ${esc(fmtDate(A.last))}`}</div>` : ''}
      </div>
      <p class="rp-intro">${esc(intro)}</p>
      <div class="rp-figures">
        <div><strong>${A.list.length}</strong><span>partie${A.list.length > 1 ? 's' : ''}</span></div>
        <div><strong>${A.jours}</strong><span>jour${A.jours > 1 ? 's' : ''} de pratique</span></div>
        <div><strong>${A.questions}</strong><span>questions</span></div>
        <div><strong>${taux} %</strong><span>trouvées du premier coup</span></div>
      </div>
      <div class="rp-cards">${cards}</div>
      ${notionsHtml}
      <section class="rp-section rp-next"><h3>Ton prochain défi</h3><ul class="rp-list">${defis.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
      <p class="rp-closing">${E.prenom ? esc(E.prenom) + ', continue' : 'Continue'} à compter, à mesurer et à observer : chaque partie rend ta mémoire plus forte.</p>
      <div class="rp-bottom">
        <span class="rp-foot">Établi le ${esc(fmtDate(new Date()))}<br>d'après les scores de ton compte</span>
        ${bilanSeal()}
        <span class="rp-foot rp-sign">L'orthographe à travers la mémoire<br><strong>MNEMORTHO</strong></span>
      </div>
    </div>`;
}
function bilanMessage(scores) {
  const A = analyseScores(scores);
  const E = playerProfile?.enfant?.prenom || '';
  const taux = A.questions ? Math.round((A.bonnes / A.questions) * 100) : 0;
  const l = [`Mon bilan sur MNEMORTHO : ${A.list.length} partie${A.list.length > 1 ? 's' : ''}, ${taux} % des réponses trouvées du premier coup.`, ''];
  A.exercices.forEach((r) => l.push(`- ${r.jeu} : ${r.avg} % en moyenne sur ${r.count} partie${r.count > 1 ? 's' : ''}${r.diff !== undefined ? ` (${r.early} % au début, ${r.recent} % récemment)` : ''}.`));
  const aRevoir = A.parNotion.filter((x) => x.pct < 75).sort((a, b) => a.pct - b.pct).slice(0, 4);
  if (aRevoir.length) { l.push('', 'À revoir :'); aRevoir.forEach((x) => l.push(`- ${x.nom} : ${x.pct} %`)); }
  l.push('', 'Mes dernières parties :');
  A.list.slice(-10).reverse().forEach((r) => { const d = new Date(r.date); l.push(`- ${isNaN(d) ? '' : d.toLocaleDateString('fr-FR') + ' : '}${scoreType(r.jeu)}, ${fmtPts(r.score)} / ${r.total}`); });
  l.push('', E, SITE_URL);
  return l.join('\n');
}
function sendBoxHtml(idPrefix, intro) {
  const avecMail = (playerProfile?.adultes || []).filter((a) => a.email);
  if (!avecMail.length) return '<p class="send-hint">Pour envoyer tes scores, ajoute l\'adresse e-mail d\'un proche dans ta fiche (ci-dessus).</p>';
  return `<p class="send-title">${intro}</p>
    <p class="send-hint send-howto">Le message s'ouvre déjà écrit, avec les adresses : il ne reste qu'à cliquer sur « Envoyer ».</p>
    <div class="send-list" id="${idPrefix}-list">${avecMail.map((a) => `<label class="send-person"><input type="checkbox" value="${esc(a.email)}" checked />${a.photo ? `<img class="send-photo" src="${a.photo}" alt="" />` : ''}<span>${esc(LIENS[a.lien]?.label || '')} ${esc(a.prenom || '')}</span></label>`).join('')}</div>
    <div class="send-buttons">
      <button type="button" class="primary-button" id="${idPrefix}-gmail">✉️ Envoyer avec Gmail</button>
      <button type="button" class="secondary-button" id="${idPrefix}-mail">Autre messagerie</button>
    </div>`;
}
function scoresMessage(scores) {
  const E = playerProfile?.enfant?.prenom || '';
  const list = scores.slice(0, 10);
  const l = ['Mes derniers scores sur MNEMORTHO :', ''];
  list.forEach((r) => { const d = new Date(r.date); l.push(`- ${isNaN(d) ? '' : d.toLocaleDateString('fr-FR') + ' : '}${scoreType(r.jeu)}, ${r.score} bonne${r.score > 1 ? 's' : ''} réponse${r.score > 1 ? 's' : ''} sur ${r.total}`); });
  const last = list[0];
  if (last && (last.erreurs || []).length) { l.push('', 'Mes erreurs à la dernière partie :'); last.erreurs.forEach((e) => l.push(ligneErreur(e))); }
  l.push('', E, SITE_URL);
  return l.join('\n');
}
function ouvreMail(to, sujet, corps, gmail) {
  if (!to.length) return;
  if (gmail) window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to.join(','))}&su=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`, '_blank', 'noopener');
  else location.href = `mailto:${to.join(',')}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
}
function wireSendButtons(listId, idPrefix, getSubject, getBody) {
  const to = () => [...document.querySelectorAll(`#${listId} input:checked`)].map((c) => c.value);
  $(`${idPrefix}-gmail`)?.addEventListener('click', async () => ouvreMail(to(), getSubject(), await getBody(), true));
  $(`${idPrefix}-mail`)?.addEventListener('click', async () => ouvreMail(to(), getSubject(), await getBody(), false));
}
const wireSendBox = (idPrefix, getSubject, getBody) => wireSendButtons(`${idPrefix}-list`, idPrefix, getSubject, getBody);
const bilanSubject = () => `${playerProfile?.enfant?.prenom ? playerProfile.enfant.prenom + ' : ' : ''}mon bilan sur MNEMORTHO`;
async function openBilan() {
  const overlay = $('report-overlay'), sheet = $('report-sheet');
  sheet.innerHTML = '<p class="rp-loading">Préparation de ton bilan…</p>';
  $('report-send').innerHTML = '';
  overlay.classList.remove('hidden');
  const scores = await loadScores();
  if (!scores.length) { sheet.innerHTML = '<p class="rp-loading">Pas encore de score enregistré : termine une partie, et ton bilan apparaîtra ici.</p>'; return; }
  sheet.innerHTML = buildBilan(scores);
  if (optEnvoi(playerProfile)) {
    $('report-send').innerHTML = sendBoxHtml('rsend', 'Envoi du bilan de progression à :');
    wireSendBox('rsend', bilanSubject, async () => bilanMessage(scores));
  }
}

/* ------------------------------------------------------------
   v13 : « MES DONNÉES » — chacun efface lui-même ses scores, ses données MNEMORTHO, ou son compte entier,
   sans avoir à écrire au contact.
   Le compte est commun avec MNEMOMATHS, MNEMOGRAM et MNEMART (même service Firebase) : le supprimer efface aussi leurs données
   (scores et atelier) et l'accès aux deux sites. Par sécurité, Firebase demande alors le mot de passe.
   ------------------------------------------------------------ */
async function deleteCollection(name, filtre) {
  const snap = await db.collection('users').doc(currentUser.uid).collection(name).get();
  const docs = filtre ? snap.docs.filter((d) => filtre(d.data(), d.id)) : snap.docs;
  for (const d of docs) await d.ref.delete();
  return docs.length;
}
function setDataMsg(kind, t) { const el = $('data-msg'); el.className = kind === 'ok' ? 'account-notice' : 'account-error'; el.textContent = t; el.classList.remove('hidden'); }
function wireMesDonnees() {
  $('data-del-scores').addEventListener('click', async () => {
    if (!currentUser || !confirm('Effacer tous les scores MNEMORTHO de ce compte ? Le bilan de progression repartira de zéro.')) return;
    try { const n = await deleteCollection('mnemortho', (d) => d.type === 'score'); setDataMsg('ok', `${n} score${n > 1 ? 's' : ''} effacé${n > 1 ? 's' : ''}.`); renderScoreHistory(); }
    catch (e) { setDataMsg('err', 'Les scores n\'ont pas pu être effacés. Réessayez.'); }
  });
  $('data-del-mnemortho').addEventListener('click', async () => {
    if (!currentUser || !confirm('Effacer toutes vos données MNEMORTHO : la fiche du joueur, les photos, les proches et tous les scores ?\n\nLe compte lui-même est gardé (vous pourrez toujours vous connecter, ici, sur MNEMOGRAM et sur MNEMART).')) return;
    try {
      await deleteCollection('mnemortho');
      try { localStorage.removeItem(localKey(currentUser.uid)); } catch (e) {}
      playerProfile = null; updateAccountBar();
      $('profile-modal').classList.add('hidden');
      openProfile(true);
    } catch (e) { setDataMsg('err', 'Les données n\'ont pas pu être effacées. Réessayez.'); }
  });
  $('data-del-account').addEventListener('click', () => { $('data-del-account-box').classList.toggle('hidden'); $('data-password').focus(); });
  $('data-del-account-confirm').addEventListener('click', async () => {
    const pw = $('data-password').value;
    if (!pw) { setDataMsg('err', 'Écrivez votre mot de passe pour confirmer.'); return; }
    if (!confirm('Dernière vérification : supprimer définitivement ce compte, pour MNEMORTHO, MNEMOMATHS, MNEMOGRAM ET MNEMART ? Cette action ne peut pas être annulée.')) return;
    try {
      const cred = firebase.auth.EmailAuthProvider.credential(currentUser.email, pw);
      await currentUser.reauthenticateWithCredential(cred);
      for (const c of ['mnemortho', 'mnemosciences', 'mnemomaths', 'mnemogram', 'scores', 'atelier']) { try { await deleteCollection(c); } catch (e) { console.warn('Effacement', c, e); } }
      try { localStorage.removeItem(localKey(currentUser.uid)); } catch (e) {}
      await currentUser.delete();
      $('profile-modal').classList.add('hidden');
      alert('Votre compte a été supprimé. Merci d\'avoir joué avec MNEMORTHO !');
    } catch (e) {
      setDataMsg('err', e?.code === 'auth/wrong-password' || e?.code === 'auth/invalid-credential' ? 'Mot de passe incorrect : le compte n\'a pas été supprimé.' : 'Le compte n\'a pas pu être supprimé. Réessayez.');
    }
  });
}

function authErrorMessage(error) {
  const map = {
    'auth/email-already-in-use': 'Un compte existe déjà avec cette adresse e-mail (peut-être un compte Mnemart : c\'est le même). Connectez-vous avec, puis complétez la fiche du joueur.',
    'auth/invalid-email': 'Adresse e-mail invalide.',
    'auth/weak-password': 'Le mot de passe doit contenir au moins 6 caractères.',
    'auth/user-not-found': 'Aucun compte ne correspond à cette adresse e-mail.',
    'auth/wrong-password': 'Mot de passe incorrect.',
    'auth/invalid-credential': 'E-mail ou mot de passe incorrect.',
    'auth/operation-not-supported-in-this-environment': 'Les comptes ne fonctionnent que sur le site en ligne (pas en ouvrant le fichier directement sur l\'ordinateur).',
    'auth/network-request-failed': 'Pas de connexion à Internet. Réessayez.',
  };
  return map[error?.code] || 'Une erreur est survenue. Réessayez.';
}

function wireAccount() {
  $('home-account-slot').addEventListener('click', openAccount);
  $('home-account-slot').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAccount(); } });
  $('global-account-button').addEventListener('click', openAccount);
  $('home-account-switch').addEventListener('click', (e) => {
    e.stopPropagation();
    if (!auth) return;
    if (currentUser) auth.signOut(); else openAccount();
  });
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => $(b.dataset.close).classList.add('hidden')));
  $('account-toggle-mode').addEventListener('click', () => setAccountMode(accountMode === 'login' ? 'register' : 'login'));
  $('account-forgot-button').addEventListener('click', async () => {
    const email = $('account-email').value.trim();
    const err = $('account-error'), ok = $('account-notice');
    err.classList.add('hidden'); ok.classList.add('hidden');
    if (!email) { err.textContent = 'Écrivez d\'abord votre adresse e-mail ci-dessus, puis recliquez sur « Mot de passe oublié ? ».'; err.classList.remove('hidden'); return; }
    try { await auth.sendPasswordResetEmail(email); ok.textContent = `Un e-mail de réinitialisation a été envoyé à ${email} (pensez à regarder dans les spams).`; ok.classList.remove('hidden'); }
    catch (e) { err.textContent = authErrorMessage(e); err.classList.remove('hidden'); }
  });
  $('account-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const err = $('account-error');
    err.classList.add('hidden');
    const email = $('account-email').value.trim(), password = $('account-password').value;
    try {
      if (accountMode === 'login') {
        await auth.signInWithEmailAndPassword(email, password);
      } else {
        const p = readProfileFields('reg');
        const pb = checkProfile(p); if (pb) { err.textContent = pb; err.classList.remove('hidden'); return; }
        pendingProfile = p;   /* enregistrée dès que la connexion est établie (voir onAuthStateChanged) */
        await auth.createUserWithEmailAndPassword(email, password);
      }
      $('account-modal').classList.add('hidden');
      $('account-form').reset();
    } catch (ex) { pendingProfile = null; err.textContent = authErrorMessage(ex); err.classList.remove('hidden'); }
  });
  $('profile-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const err = $('profile-error'), ok = $('profile-notice');
    err.classList.add('hidden'); ok.classList.add('hidden');
    const p = readProfileFields('pro');
    const pb = checkProfile(p); if (pb) { err.textContent = pb; err.classList.remove('hidden'); return; }
    playerProfile = p; updateAccountBar();
    try { await saveProfile(currentUser.uid, p); ok.textContent = 'Fiche enregistrée.'; ok.classList.remove('hidden'); setTimeout(mcAccueil, 900); }
    catch (ex) { console.warn(ex); ok.textContent = 'Fiche gardée sur cet appareil (l\'enregistrement en ligne a échoué, il sera retenté à la prochaine modification).'; ok.classList.remove('hidden'); }
  });
  $('profile-logout-button').addEventListener('click', () => { $('profile-modal').classList.add('hidden'); auth.signOut(); });
  wireMesDonnees();
  auth.onAuthStateChanged(async (user) => {
    currentUser = user;
    playerProfile = null;
    if (user) {
      if (pendingProfile) {
        playerProfile = pendingProfile; pendingProfile = null;
        try { await saveProfile(user.uid, playerProfile); } catch (ex) { console.warn('Enregistrement de la fiche', ex); }
      } else {
        playerProfile = await loadProfile(user.uid);
        if (!playerProfile) openProfile(true);
      }
    }
    updateAccountBar();
  });
}
let pendingProfile = null;
/* ============================================================
   v7 : LE MOT ÉCRIT SUR LE TABLEAU, AVEC SES LETTRES DIFFICILES EN ROUGE VIF
   Après chaque réponse, le bon mot s'écrit sur le tableau noir à la place des points roses,
   et les lettres qui posent problème (h muet, consonne double, accent, terminaison…) sont en rouge vif,
   pour que l'image du mot s'imprime dans la mémoire.
   Les lettres difficiles sont trouvées de trois façons :
   1. en comparant la bonne réponse aux mauvaises réponses proposées (elles visent justement les pièges) ;
   2. en orthographe lexicale, avec les pièges connus : consonnes doubles, h muet, ph, th, rh, y,
      accents, tréma, cédille, œ ;
   3. avec les petits morceaux mis en gras dans l'explication (cq, sc, ue…).
   ============================================================ */

/* les positions de a (la bonne écriture) qui diffèrent de b (une mauvaise écriture) */
function lettresQuiDifferent(a, b) {
  const A = [...a.toLowerCase()], B = [...b.toLowerCase()], n = A.length, m = B.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i -= 1) for (let j = m - 1; j >= 0; j -= 1) dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const S = new Set();
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) { i += 1; j += 1; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { S.add(i); i += 1; }
    else { if (i > 0) S.add(i - 1); j += 1; }   /* une lettre en trop dans la mauvaise écriture : on marque sa voisine */
  }
  while (i < n) { S.add(i); i += 1; }
  if (j < m && n > 0) S.add(n - 1);
  /* « tombent » contre « tombe » : on marque toute la terminaison -ent */
  if (S.has(n - 2) && S.has(n - 1) && A[n - 2] === 'n' && A[n - 1] === 't' && A[n - 3] === 'e') S.add(n - 3);
  return S;
}
function ressemblance(a, b) {
  const A = [...a.toLowerCase()], B = [...b.toLowerCase()], n = A.length, m = B.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i -= 1) for (let j = m - 1; j >= 0; j -= 1) dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  return n + m ? (2 * dp[0][0]) / (n + m) : 0;
}
const ACCENTUEES = /[éèêëàâäîïôöûùüÿçœæ]/i;
function lettresPieges(mot) {
  const A = [...mot], L = A.map((c) => c.toLowerCase()), S = new Set();
  L.forEach((c, i) => {
    if (ACCENTUEES.test(c) || c === 'y') S.add(i);
    if (i > 0 && c === L[i - 1] && /[bcdfglmnprstz]/.test(c)) { S.add(i); S.add(i - 1); }
    if (c === 'h') {
      const av = L[i - 1] || '';
      if (/[ptr]/.test(av)) { S.add(i); S.add(i - 1); }       /* ph, th, rh : des lettres grecques */
      else if (!/[cs]/.test(av)) S.add(i);                    /* le h muet (ch et sh se prononcent) */
    }
  });
  return S;
}
function lettresDeLExplication(mot, explication) {
  const S = new Set(), low = mot.toLowerCase();
  /* v13 : un morceau en gras collé à la fin d'un mot (« attentif<strong>s</strong> ») est une terminaison : on la cherche à la fin */
  [...String(explication || '').matchAll(/(\p{L}?)<strong>([^<]{1,3})<\/strong>(\p{L}?)/gu)].forEach((m) => {
    const fin = !!m[1] && !m[3];
    const x = m[2].toLowerCase();
    if (!/^[\p{L}-]+$/u.test(x) || x === low) return;
    const k = fin ? low.lastIndexOf(x) : low.indexOf(x);
    if (k < 0) return;
    if (x.length === 1 && low.indexOf(x, k + 1) >= 0) return;   /* une lettre seule qui revient plusieurs fois : trop vague */
    for (let i = 0; i < x.length; i += 1) S.add(k + i);
  });
  /* les lettres nommées dans l'explication : « deux l », « un h », « un g muet », « un s final »… */
  const txt = String(explication || '').replace(/<[^>]+>/g, '').toLowerCase();
  const marque = (x, derniere) => { const k = derniere ? low.lastIndexOf(x) : low.indexOf(x); if (k >= 0) for (let i = 0; i < x.length; i += 1) S.add(k + i); };
  for (const m of txt.matchAll(/deux ([a-z])\b/g)) marque(m[1] + m[1]);
  for (const m of txt.matchAll(/\b([a-zœ]{1,3}) (?:se dit|se prononce|qui se dit)/g)) marque(m[1]);
  for (const m of txt.matchAll(/\b(?:un|une|le|la|les|des) ([a-zœ]{1,2}) (?:muets?|final|finale|qui se (?:prononce|dit))/g)) marque(m[1], true);
  for (const m of txt.matchAll(/\b(?:un|un seul) ([a-z])\b/g)) { const x = m[1]; if (low.split(x).length === 2) marque(x); }
  return S;
}
/* le mot en HTML, avec ses lettres difficiles en rouge */
function motEnRouge(mot, { autres = [], lexique = false, explication = '' } = {}) {
  const S = new Set();
  /* v17 : si une mauvaise réponse ne diffère que par la majuscule (« Français » / « français »), la question porte
     sur la majuscule : seule cette lettre-là est en rouge */
  const casse = autres.map(String).filter((b) => b !== mot && b.toLowerCase() === mot.toLowerCase());
  if (casse.length) {
    casse.forEach((b) => [...mot].forEach((c, i) => { if (c !== [...b][i]) S.add(i); }));
    return [...mot].map((c, i) => (S.has(i) ? `<b class="lettre-rouge">${esc(c)}</b>` : esc(c))).join('');
  }
  /* on ne compare qu'avec les mauvaises réponses qui sont des variantes d'écriture du même mot (golf / golfe),
     pas avec des réponses de sens différent (qui mange / qui vit) */
  const proches = autres.filter((b) => b && b !== mot && ressemblance(mot, String(b)) >= 0.6).map(String);
  const diffs = proches.map((b) => lettresQuiDifferent(mot, b));
  /* v13 : en grammaire, le rouge montre la marque de l'accord. Si une mauvaise réponse est le début de la bonne
     (« attentif » / « attentifs », « grand » / « grandes »), c'est la terminaison ajoutée qui est en rouge, et elle
     seule ; sinon, ce qui distingue la réponse de toutes les mauvaises réponses. */
  const bases = proches.filter((b) => mot.toLowerCase().startsWith(b.toLowerCase()));
  const communes = diffs.length ? [...diffs[0]].filter((i) => diffs.every((d) => d.has(i))) : [];
  if (!lexique && bases.length) bases.forEach((b) => lettresQuiDifferent(mot, b).forEach((i) => S.add(i)));
  else if (communes.length) communes.forEach((i) => S.add(i));   /* v17 : aussi en lexique : « français » contre « Francais » et « Français », c'est le f minuscule qui compte, pas le ç */
  else diffs.forEach((d) => d.forEach((i) => S.add(i)));
  if (lexique && !/\s/.test(mot.trim())) lettresPieges(mot).forEach((i) => S.add(i));
  lettresDeLExplication(mot, explication).forEach((i) => S.add(i));
  return [...mot].map((c, i) => (S.has(i) && c.trim() ? `<b class="lettre-rouge">${esc(c)}</b>` : esc(c))).join('');
}
/* après la réponse : le mot s'écrit sur le tableau, à la place des points roses */
function ecritSurTableau(q) {
  const mot = String(q.rep ?? '');
  if (!mot || mot.length > 140 || typeof q.saisie?.bonne === 'number') return;
  const lexique = currentGame?.partie === 'lexique' || q.saisie?.type === 'mot';
  const autres = (q.choix || []).map((c) => String(c.v)).filter((v) => v !== mot);
  /* v16 : en orthographe lexicale, le rouge sert seulement quand on cherche COMMENT s'écrit un mot (un trou dans le mot,
     « la bonne écriture », une dictée). Quand on cherche un mot de la même famille, un radical, un contraire, un mot
     formé avec un suffixe…, la question porte sur le sens et la formation du mot : pas de rouge, tout reste en blanc. */
  const texteQ = String(q.enonce || '').replace(/<[^>]+>/g, '');
  const orthographe = !!q.saisie || !/même famille|radical|contraire|préfixe|suffixe|celui qui|celle qui|ce qu'on|l'action de|le petit d|l'arbre qui|une petite|un petit|veut dire|signifie|formé|dérivé|le nom de|l'adjectif|l'adverbe/i.test(texteQ);
  /* v17 : dans un quiz de cours, la réponse est une notion (« une lettre muette ») : jamais de rouge, le terme du cours en jaune */
  const quizCours = !!(currentGame?.quizCours || currentGame?.quiz);
  const rouge = quizCours ? esc(mot) : (currentGame?.partie === 'lexique' && (!orthographe || (/\s/.test(mot.trim()) && !q.saisie)))   /* une réponse en plusieurs mots (« quatre pieds ») est un sens, pas une orthographe */ ? esc(mot) : motEnRouge(mot, { autres, lexique, explication: q.explication });
  const html = `<span class="mm-ecrit">${rouge.includes('lettre-rouge') ? rouge : surligneTermes(rouge)}</span>`;
  /* la réponse peut être une partie de mot (« t » de tricot, « am » de lampe) : elle se colle dans le mot, en rouge */
  const morceau = (el) => { const av = el.previousSibling?.textContent || '', ap = el.nextSibling?.textContent || ''; return /\p{L}$/u.test(av) || /^\p{L}/u.test(ap); };
  const rougeTout = `<b class="lettre-rouge">${esc(mot)}</b>`;
  const trou = document.querySelector('#nat-sentence .mm-trou') || [...document.querySelectorAll('#nat-sentence .mm-enonce strong')].find((x) => x.textContent.trim() === '…');
  if (trou) {
    if (quizCours || (morceau(trou) && /\s/.test(mot.trim()))) {
      const av = trou.previousSibling?.textContent || '', ap = trou.nextSibling?.textContent || '';
      trou.outerHTML = `${/[^\s(«]$/u.test(av) ? ' ' : ''}${html}${/^[\p{L}«]/u.test(ap) ? ' ' : ''}`; return;
    }   /* une notion ou plusieurs mots : un mot à part, avec son espace */
    if (morceau(trou)) { trou.outerHTML = `<span class="mm-ecrit colle">${mot.length <= 4 ? rougeTout : rouge}</span>`; return; }
    trou.outerHTML = html; return;
  }
  const dansMot = [...document.querySelectorAll('#nat-sentence .mm-enonce strong')].find((x) => x.textContent.includes('…'));
  if (dansMot && mot.length <= 4 && !quizCours) { dansMot.innerHTML = dansMot.innerHTML.replace('…', `<span class="mm-ecrit colle">${rougeTout}</span>`); return; }
  const en = document.querySelector('#nat-sentence .mm-enonce');
  if (en) en.insertAdjacentHTML('beforeend', `<span class="mm-ecrit-ligne">${html}</span>`);
}

/* v8 : les mots du vocabulaire à retenir (radical, préfixe, suffixe, famille…) s'écrivent en jaune sur le tableau,
   dans la réponse comme dans l'explication, pour que l'élève voie bien le lien entre la question et la réponse */
const TERMES = /(?<![\p{L}])(radicaux|radical|préfixes|préfixe|suffixes|suffixe|familles de mots|famille de mots|familles|famille|dérivation|dérivés|dérivé|étymologie|homophones|homophone|paronymes|paronyme|doublets|doublet|mot populaire|mot savant|mots savants|onomatopées|onomatopée|lettres muettes|lettre muette|mots invariables|mot invariable)(?![\p{L}])/giu;
function surligneTermes(html) {
  let rouge = 0;
  return String(html).split(/(<[^>]+>)/).map((x) => {
    if (x.startsWith('<')) { if (/^<b\b/i.test(x)) rouge += 1; else if (/^<\/b>/i.test(x)) rouge = Math.max(0, rouge - 1); return x; }
    return rouge ? x : x.replace(TERMES, '<strong class="terme">$1</strong>');
  }).join('');
}
/* v12 : SUR LE TABLEAU, TROIS SIGNES SEULEMENT
   - le blanc pour tout le texte ;
   - les guillemets pour tout mot ou morceau de mot cité (« froid », le préfixe « re ») ;
   - le jaune pour les mots du cours (radical, préfixe, famille…), qu'il faut savoir définir : ils reviennent dans les quiz ;
   - le rouge pour les lettres difficiles.
   Les mots qui étaient en gras ou en italique dans les textes sont donc mis entre guillemets, en blanc. */
const TERME_SEUL = new RegExp(`^(?:${TERMES.source.replace(/^\(\?<!\[\\p\{L\}\]\)\(/, '').replace(/\)\(\?!\[\\p\{L\}\]\)$/, '')})$`, 'iu');
function guillemette(html) {
  return String(html).replace(/(«\s*)?<(strong|em)>((?:(?!<\/?(?:strong|em)\b).)*?)<\/\2>(\s*»)?/g, (tout, av, balise, x, ap, pos, src) => {
    if (x.includes('…')) return tout;                       /* la case à remplir reste telle quelle */
    const avant = src[pos - 1] || '', apres = src[pos + tout.length] || '';
    if (!av && !ap && (/\p{L}/u.test(avant) || /\p{L}/u.test(apres))) return x;   /* un morceau à l'intérieur d'un mot (é-dent-é) */
    if (av || ap) return `${av || ''}${x}${ap || ''}`;     /* déjà entre guillemets */
    const texte = x.replace(/<[^>]+>/g, '').trim();
    if (!texte) return tout;
    if (TERME_SEUL.test(texte)) return x;                   /* un mot du cours : il sera en jaune */
    if (/^[\s,;.:!?()]+$/.test(texte)) return x;
    /* une liste de mots cités : chacun entre guillemets */
    return x.split(/(,\s+|\s+;\s+|\s+et\s+)/).map((m, k) => (k % 2 ? m : (m.trim() ? `« ${m.trim()} »` : m))).join('');
  });
}
/* v13 : un guillemet ne doit jamais partir seul à la ligne : espace insécable entre « et le mot, et entre le mot et ». */
function guillemetsInsecables(html) { return String(html).replace(/«(?:\s|&nbsp;)*/g, '«\u00a0').replace(/(?:\s|&nbsp;)*»/g, '\u00a0»'); }
/* v13 : une lettre citée est une citation : « le h », « deux s », « un ch » s'écrivent le « h », deux « s », un « ch ».
   On ne touche qu'aux lettres seules (ou aux groupes ch, ph, th, gu, qu, gn et aux consonnes doubles) placées après
   le, la, un, une, deux, du, au, seul, double, d'un, pour ne pas prendre « a » ou « y » dans une phrase ordinaire. */
const LETTRE_CITEE = /(^|[^\p{L}'’])((?:le|la|les|un|une|deux|trois|du|au|seul|double|d['’]un|l['’]autre)\s+)((?:<b class="lettre-rouge">)?)(ch|ph|th|gu|qu|gn|ss|ll|tt|mm|nn|rr|pp|ff|cc|[b-df-hj-np-tv-xzé]|[aeiouy])((?:<\/b>)?)(?=[\s,.;:!?)])/giu;   /* v16 : pas en fin de morceau (« la m… » du titre, coupé par le trou, n'est pas une lettre citée) */
function citeLettres(html) {
  return String(html).split(/(<(?!\/?b\b)[^>]+>)/).map((x) => (x.startsWith('<') ? x
    : x.replace(LETTRE_CITEE, (m, a, art, b1, l, b2) => {
      if (!b1 && /^[aiy]$/i.test(l) && !/^(le|un|deux|seul|double|d['’]un)\s/i.test(art)) return m;   /* « la a… » n'existe pas ; « au a » non plus */
      return `${a}${art}« ${b1}${l}${b2} »`;
    }))).join('');
}
/* v15 : en orthographe lexicale, les exemples donnés en liste après « : », « comme dans » ou « De même : »
   (« : maison, rose, cerise ») sont des mots cités : chacun reçoit ses guillemets, même s'il n'était pas en italique. */
const MOT_LISTE = String.raw`(?:«[^»]{1,40}»|[\p{Ll}][\p{L}'’-]*(?: [\p{Ll}][\p{L}'’-]*)?)`;
const LISTE_CITEE = new RegExp(String.raw`((?::|comme dans|comme|ainsi que dans|De même :|par exemple|sont|dans)\s+)(${MOT_LISTE}(?:\s*(?:,|\bou\b|\bet\b)\s*${MOT_LISTE})*)(?=\s*[.;)!?])`, 'gu');   /* pas devant « … » : c'est un trou à remplir, pas la fin d'une liste */
function citeListes(html) {
  if (currentGame?.partie !== 'lexique') return html;
  return String(html).split(/(<[^>]+>)/).map((x) => (x.startsWith('<') ? x : x.replace(LISTE_CITEE, (m, avant, liste) => {
    const morceaux = liste.split(/(\s*,\s*(?:(?:et|ou)\s+)?|\s+ou\s+|\s+et\s+)/);
    const mots = morceaux.filter((y, k) => !(k % 2));
    if (/^(sont|dans)\s/.test(avant) && mots.length < 2) return m;   /* après « sont » ou « dans », il faut une vraie liste */
    /* une vraie liste de mots : pas de phrase (au plus deux mots par élément), et pas un mot du cours (radical…) */
    if (mots.some((w) => !w.startsWith('«') && (TERME_SEUL.test(w) || /^(le|la|les|un|une|des|on|il|elle|ils|c'est|pas|avec|sans|qui|que|de|deux|trois|mais)\b/i.test(w)
      || /\b(accent|aigu|grave|circonflexe|cédille|tréma|invariables?|majuscule|minuscule|grec|latin|singulier|pluriel|masculin|féminin|toujours|jamais|muet|muette)\b|-$/i.test(w)))) return m;   /* des notions, pas des mots cités */
    return avant + morceaux.map((y, k) => (k % 2 || y.startsWith('«') ? y : `« ${y} »`)).join('');
  }))).join('');
}
function presenteTableau(html) { return guillemetsInsecables(citeLettres(surligneTermes(citeListes(guillemette(html))))); }
const LEGENDE_TABLEAU = '<p class="legende-tableau">Sur le tableau : les mots et les morceaux de mots étudiés sont <strong>« entre guillemets »</strong> ; les lettres difficiles sont en <b class="lettre-rouge">rouge</b> ; les mots du cours sont en <span class="terme">jaune</span> : ce sont les notions à savoir définir, qui reviennent dans les quiz de cours.</p>';

/* v13 : LES MÊMES LETTRES EN ROUGE DANS L'EXPLICATION QUE SUR LE MOT DU TABLEAU
   Pourquoi : l'élève doit retrouver, dans chaque mot cité de l'explication (le mot lui-même, les mots de sa famille,
   le morceau étudié), la difficulté qu'il vient de voir en rouge : « v-en-t », « en », « v-en-ter », « év-en-tail ».
   Comment : on lit sur le tableau le mot écrit et ses lettres rouges ; pour chaque lettre rouge, on garde une ou deux
   lettres autour (« v » + « en ») pour ne la retrouver qu'au même endroit du mot ; puis, dans l'explication, on
   colore ce morceau dans chaque mot entre guillemets (et le morceau seul, s'il est cité tel quel). */
function lettresRougesDuTableau() {
  const ecrit = document.querySelector('#nat-sentence .mm-ecrit');
  if (!ecrit) return null;
  const lettres = (t, fin) => { const m = String(t || '').match(fin ? /\p{L}+$/u : /^\p{L}+/u); return m ? m[0] : ''; };
  const colle = ecrit.classList.contains('colle');
  const av = colle ? lettres(ecrit.previousSibling?.textContent, true) : '';
  const ap = colle ? lettres(ecrit.nextSibling?.textContent, false) : '';
  const mot = av + ecrit.textContent + ap;
  const morceaux = [];
  let pos = av.length;
  const parcours = (n) => {
    if (n.nodeType === 3) { pos += n.textContent.length; return; }
    if (n.classList?.contains('lettre-rouge')) { const t = n.textContent; if (t.trim()) morceaux.push({ r: t, i: pos }); pos += t.length; return; }
    n.childNodes.forEach(parcours);
  };
  ecrit.childNodes.forEach(parcours);
  /* des lettres rouges qui se touchent forment un seul morceau (« s » + « s » = « ss ») */
  const fondus = [];
  morceaux.forEach((m) => { const d = fondus[fondus.length - 1]; if (d && d.i + d.r.length === m.i) d.r += m.r; else fondus.push({ ...m }); });
  return fondus.length ? { mot, morceaux: fondus } : null;
}
function rougitCitations() {
  const ex = document.querySelector('#nat-sentence .mm-explic-tableau');
  const info = lettresRougesDuTableau();
  if (!ex || !info) return;
  const { mot, morceaux } = info;
  const bas = (s) => s.toLocaleLowerCase('fr');
  const motifs = morceaux.map(({ r, i }) => {
    const g = mot.slice(Math.max(0, i - 2), i).replace(/^.*[^\p{L}]/u, ''), d = mot.slice(i + r.length, i + r.length + 2).replace(/[^\p{L}].*$/u, '');
    return { r: bas(r), g: bas(g), d: bas(d) };
  });
  const rougit = (cite) => {
    const b = bas(cite);
    if (motifs.some((m) => m.r === b)) return `<b class="lettre-rouge">${cite}</b>`;
    const marques = new Array(cite.length).fill(false);
    motifs.forEach((m) => {
      /* le morceau rouge, avec une ou deux lettres avant (sinon après) pour le retrouver au même endroit */
      const essais = m.g ? [m.g, m.g.slice(-1)].map((g) => [g, '']) : [['', m.d], ['', m.d.slice(0, 1)]];
      for (const [g, d] of essais) {
        const motif = g + m.r + d; if (motif.length <= m.r.length && m.r.length < 2) continue;
        let k = b.indexOf(motif), trouve = false;
        while (k >= 0) { for (let x = k + g.length; x < k + g.length + m.r.length; x += 1) marques[x] = true; trouve = true; k = b.indexOf(motif, k + 1); }
        if (trouve) break;
      }
      /* la lettre du début du mot (le « h » de « heure ») : on la marque au début des mots de la famille (« horaire ») */
      if (!m.g && !marques.some(Boolean) && b.startsWith(m.r)) for (let x = 0; x < m.r.length; x += 1) marques[x] = true;
    });
    if (!marques.some(Boolean)) return cite;
    let out = '', dedans = false;
    [...cite].forEach((c, x) => {
      if (marques[x] && !dedans) { out += '<b class="lettre-rouge">'; dedans = true; }
      if (!marques[x] && dedans) { out += '</b>'; dedans = false; }
      out += c;
    });
    return out + (dedans ? '</b>' : '');
  };
  /* seulement dans les mots entre guillemets, hors balises déjà rouges */
  const marcheTexte = (n) => {
    if (n.nodeType === 1) { if (n.classList.contains('lettre-rouge') || n.classList.contains('mm-image-mot')) return; [...n.childNodes].forEach(marcheTexte); return; }
    if (n.nodeType !== 3 || !/«/.test(n.textContent)) return;
    const t = n.textContent;
    const nouveau = esc(t).replace(/«(\u00a0|\s)*([^«»<]+?)(\u00a0|\s)*»/g, (tout, a, cite) => tout.replace(cite, cite.split(/(\s*,\s*|\s+)/).map((m, k) => (k % 2 ? m : rougit(m))).join('')));
    if (nouveau !== esc(t)) { const s = document.createElement('span'); s.innerHTML = nouveau; n.replaceWith(...s.childNodes); }
  };
  [...ex.childNodes].forEach(marcheTexte);
}
/* ============================================================
   v8 : LES IMAGES POUR RETENIR L'ORTHOGRAPHE D'UN MOT
   Une petite image associe le mot à sa lettre difficile (le hibou perché sur un H…).
   Elle s'affiche sur le tableau après la réponse, à côté de l'explication.
   Clé : le mot (la bonne réponse) ou le champ img de la question.
   ============================================================ */
const IMAGES_MOTS = {
  /* le hibou perché sur un grand H rouge : le H de hibou */
  hibou: `<svg viewBox="0 0 240 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Un hibou perché sur la barre d'un grand H rouge">
    <defs>
      <radialGradient id="hb-corps" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#b98a55"/><stop offset="1" stop-color="#7a5230"/></radialGradient>
      <radialGradient id="hb-ventre" cx="50%" cy="35%" r="65%"><stop offset="0" stop-color="#f3dfb8"/><stop offset="1" stop-color="#d9b98a"/></radialGradient>
    </defs>
    <!-- le grand H rouge -->
    <rect x="22" y="20" width="34" height="200" rx="6" fill="#ff1f1f"/>
    <rect x="184" y="20" width="34" height="200" rx="6" fill="#ff1f1f"/>
    <rect x="50" y="150" width="140" height="26" rx="5" fill="#ff1f1f"/>
    <!-- le hibou, posé sur la barre du H -->
    <g transform="translate(120 104)">
      <path d="M-34 -52 L-24 -82 L-10 -56 Z" fill="#7a5230"/>
      <path d="M34 -52 L24 -82 L10 -56 Z" fill="#7a5230"/>
      <ellipse cx="0" cy="0" rx="46" ry="52" fill="url(#hb-corps)"/>
      <ellipse cx="-42" cy="8" rx="13" ry="32" fill="#6a4426" transform="rotate(12 -42 8)"/>
      <ellipse cx="42" cy="8" rx="13" ry="32" fill="#6a4426" transform="rotate(-12 42 8)"/>
      <ellipse cx="0" cy="18" rx="28" ry="30" fill="url(#hb-ventre)"/>
      <path d="M-12 8 q4 5 8 0 M4 8 q4 5 8 0 M-14 22 q4 5 8 0 M2 22 q4 5 8 0 M-6 36 q4 5 8 0" stroke="#b08a5a" stroke-width="2" fill="none"/>
      <circle cx="-18" cy="-24" r="17" fill="#fff8e6" stroke="#5a3a1e" stroke-width="2"/>
      <circle cx="18" cy="-24" r="17" fill="#fff8e6" stroke="#5a3a1e" stroke-width="2"/>
      <circle cx="-16" cy="-22" r="9" fill="#e8a317"/><circle cx="16" cy="-22" r="9" fill="#e8a317"/>
      <circle cx="-15" cy="-22" r="5" fill="#1c1c1c"/><circle cx="15" cy="-22" r="5" fill="#1c1c1c"/>
      <circle cx="-13" cy="-24" r="1.8" fill="#fff"/><circle cx="17" cy="-24" r="1.8" fill="#fff"/>
      <path d="M-6 -10 L0 2 L6 -10 Z" fill="#f2b233" stroke="#a8741a" stroke-width="1.2"/>
      <!-- les pattes qui serrent la barre du H -->
      <path d="M-16 46 l-6 8 M-16 46 l0 9 M-16 46 l6 8" stroke="#f2b233" stroke-width="4" stroke-linecap="round"/>
      <path d="M16 46 l-6 8 M16 46 l0 9 M16 46 l6 8" stroke="#f2b233" stroke-width="4" stroke-linecap="round"/>
    </g>
    <!-- le cri du hibou -->
    <text x="196" y="14" font-family="Georgia,serif" font-size="17" font-style="italic" fill="#a8e4ff" text-anchor="middle">hou ! hou !</text>
  </svg>`,
};
function imageDuMot(q) {
  /* on cherche l'image du mot : le champ img, la réponse, ou le premier mot en gras de l'explication
     (« Le mot <strong>bavard</strong>… », « On écrit <strong>bateau</strong>… ») */
  const cles = [q.img, String(q.rep || '').toLowerCase()];
  const m = String(q.explication || '').match(/<strong>(.*?)<\/strong>/);
  if (m) cles.push(m[1].replace(/<[^>]+>/g, '').toLowerCase());
  for (const c of cles) if (c && IMAGES_MOTS[c]) return IMAGES_MOTS[c];
  return '';
}
/* v10 : les dessins associatifs, fabriqués par fait-images.py */
Object.assign(IMAGES_MOTS, {
 "forêt": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Des sapins sous un grand accent circonflexe rouge\"><g transform=\"translate(70 70) scale(1)\"><rect x=\"-5\" y=\"40\" width=\"10\" height=\"16\" fill=\"#6b4423\"/><path d=\"M0 -30 L28 14 L-28 14 Z\" fill=\"#2f8f4e\"/><path d=\"M0 -8 L34 44 L-34 44 Z\" fill=\"#26794a\"/></g><g transform=\"translate(120 60) scale(1.15)\"><rect x=\"-5\" y=\"40\" width=\"10\" height=\"16\" fill=\"#6b4423\"/><path d=\"M0 -30 L28 14 L-28 14 Z\" fill=\"#2f8f4e\"/><path d=\"M0 -8 L34 44 L-34 44 Z\" fill=\"#26794a\"/></g><g transform=\"translate(170 70) scale(1)\"><rect x=\"-5\" y=\"40\" width=\"10\" height=\"16\" fill=\"#6b4423\"/><path d=\"M0 -30 L28 14 L-28 14 Z\" fill=\"#2f8f4e\"/><path d=\"M0 -8 L34 44 L-34 44 Z\" fill=\"#26794a\"/></g><path d=\"M40 52 L120 8 L200 52\" stroke=\"#ff1f1f\" stroke-width=\"12\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"120\" y=\"168\" font-family=\"Georgia,serif\" font-style=\"italic\" font-size=\"17\" fill=\"#a8e4ff\" text-anchor=\"middle\">autrefois : fore<tspan fill=\"#ff1f1f\" font-weight=\"700\">s</tspan>t</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">for<tspan fill=\"#ff1f1f\">ê</tspan>t</text></svg>",
 "fête": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un chapeau de fête pointu posé sur la lettre e\"><path d=\"M95 112 L120 30 L145 112 Z\" fill=\"#ff1f1f\"/><circle cx=\"120\" cy=\"28\" r=\"8\" fill=\"#ffe066\"/><path d=\"M104 86 L136 86 M100 100 L140 100\" stroke=\"#ffe066\" stroke-width=\"5\"/><text x=\"120\" y=\"170\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"90\" fill=\"#ffffff\" text-anchor=\"middle\" >e</text><circle cx=\"40\" cy=\"40\" r=\"4\" fill=\"#ffe066\"/><circle cx=\"200\" cy=\"60\" r=\"4\" fill=\"#9fe3ff\"/><circle cx=\"60\" cy=\"120\" r=\"4\" fill=\"#ff9ec7\"/><circle cx=\"190\" cy=\"130\" r=\"4\" fill=\"#ffe066\"/><text x=\"120\" y=\"222\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"30\" fill=\"#fff\" text-anchor=\"middle\">f<tspan fill=\"#ff1f1f\">ê</tspan>te <tspan font-size=\"18\" font-style=\"italic\" fill=\"#a8e4ff\" font-weight=\"400\">(fe<tspan fill=\"#ff1f1f\">s</tspan>tival)</tspan></text></svg>",
 "château": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Une tour de château dont le toit est un accent circonflexe rouge\"><rect x=\"78\" y=\"70\" width=\"84\" height=\"110\" fill=\"#c9b79c\"/><rect x=\"104\" y=\"140\" width=\"32\" height=\"40\" rx=\"16\" fill=\"#5a3a1e\"/><rect x=\"92\" y=\"96\" width=\"14\" height=\"20\" fill=\"#3b2a1a\"/><rect x=\"134\" y=\"96\" width=\"14\" height=\"20\" fill=\"#3b2a1a\"/><path d=\"M70 72 L120 20 L170 72\" stroke=\"#ff1f1f\" stroke-width=\"14\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"32\" fill=\"#ffffff\" text-anchor=\"middle\">ch<tspan fill=\"#ff1f1f\">â</tspan>teau</text></svg>",
 "pomme": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Deux pommes au-dessus des deux lettres m du mot pomme\"><g transform=\"translate(98 70)\"><circle cx=\"-9\" cy=\"0\" r=\"20\" fill=\"#e2392f\"/><circle cx=\"9\" cy=\"0\" r=\"20\" fill=\"#e2392f\"/><path d=\"M0 -18 q2 -14 8 -18\" stroke=\"#6b4423\" stroke-width=\"4\" fill=\"none\"/><path d=\"M4 -26 q14 -8 20 4 q-12 6 -20 -4\" fill=\"#3aa35a\"/></g><g transform=\"translate(146 70)\"><circle cx=\"-9\" cy=\"0\" r=\"20\" fill=\"#e2392f\"/><circle cx=\"9\" cy=\"0\" r=\"20\" fill=\"#e2392f\"/><path d=\"M0 -18 q2 -14 8 -18\" stroke=\"#6b4423\" stroke-width=\"4\" fill=\"none\"/><path d=\"M4 -26 q14 -8 20 4 q-12 6 -20 -4\" fill=\"#3aa35a\"/></g><path d=\"M98 96 L104 150 M146 96 L140 150\" stroke=\"#ffe066\" stroke-width=\"3\" stroke-dasharray=\"5 5\"/><text x=\"120\" y=\"200\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"54\" fill=\"#ffffff\" text-anchor=\"middle\">po<tspan fill=\"#ff1f1f\">m</tspan><tspan fill=\"#ff1f1f\">m</tspan>e</text></svg>",
 "éléphant": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un éléphant dont la trompe s'enroule autour des lettres ph\"><ellipse cx=\"80\" cy=\"96\" rx=\"58\" ry=\"46\" fill=\"#9aa3ad\"/><ellipse cx=\"52\" cy=\"80\" rx=\"30\" ry=\"36\" fill=\"#7f8892\"/><circle cx=\"104\" cy=\"82\" r=\"5\" fill=\"#222\"/><rect x=\"40\" y=\"130\" width=\"18\" height=\"34\" fill=\"#9aa3ad\"/><rect x=\"96\" y=\"130\" width=\"18\" height=\"34\" fill=\"#9aa3ad\"/><path d=\"M126 92 q34 0 40 34 q4 24 -14 26\" stroke=\"#9aa3ad\" stroke-width=\"16\" fill=\"none\" stroke-linecap=\"round\"/><text x=\"190\" y=\"128\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"56\" fill=\"#ff1f1f\" text-anchor=\"middle\" >ph</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"32\" fill=\"#ffffff\" text-anchor=\"middle\">élé<tspan fill=\"#ff1f1f\">p</tspan><tspan fill=\"#ff1f1f\">h</tspan>ant</text></svg>",
 "dauphin": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un dauphin qui saute par-dessus les lettres ph\"><path d=\"M20 170 q30 -14 60 0 t60 0 t60 0 t60 0\" stroke=\"#4fb3e8\" stroke-width=\"6\" fill=\"none\"/><path d=\"M40 120 q60 -110 160 -20 q-10 4 -18 -2 q-10 10 -16 2 q-60 -50 -116 26 Z\" fill=\"#5d8fb8\"/><circle cx=\"168\" cy=\"84\" r=\"4\" fill=\"#111\"/><text x=\"120\" y=\"150\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"58\" fill=\"#ff1f1f\" text-anchor=\"middle\" >ph</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"32\" fill=\"#ffffff\" text-anchor=\"middle\">dau<tspan fill=\"#ff1f1f\">p</tspan><tspan fill=\"#ff1f1f\">h</tspan>in</text></svg>",
 "photo": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un appareil photo dont l'objectif montre les lettres ph\"><rect x=\"40\" y=\"60\" width=\"160\" height=\"104\" rx=\"14\" fill=\"#3b3f46\"/><rect x=\"66\" y=\"44\" width=\"40\" height=\"22\" rx=\"4\" fill=\"#3b3f46\"/><circle cx=\"120\" cy=\"112\" r=\"40\" fill=\"#d9dee5\"/><circle cx=\"120\" cy=\"112\" r=\"32\" fill=\"#1c2b3a\"/><text x=\"120\" y=\"124\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"36\" fill=\"#ff1f1f\" text-anchor=\"middle\" >ph</text><path d=\"M178 40 l10 -14 M190 50 l16 -6 M168 30 l2 -16\" stroke=\"#ffe066\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\"><tspan fill=\"#ff1f1f\">p</tspan><tspan fill=\"#ff1f1f\">h</tspan>oto</text></svg>",
 "heure": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Une horloge dont les aiguilles dessinent la lettre h\"><circle cx=\"120\" cy=\"96\" r=\"78\" fill=\"#f4ecd8\" stroke=\"#c9a85c\" stroke-width=\"8\"/><circle cx=\"120.0\" cy=\"32.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"152.0\" cy=\"40.6\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"175.4\" cy=\"64.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"184.0\" cy=\"96.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"175.4\" cy=\"128.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"152.0\" cy=\"151.4\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"120.0\" cy=\"160.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"88.0\" cy=\"151.4\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"64.6\" cy=\"128.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"56.0\" cy=\"96.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"64.6\" cy=\"64.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"88.0\" cy=\"40.6\" r=\"4\" fill=\"#5a3a1e\"/><text x=\"120\" y=\"128\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"96\" fill=\"#ff1f1f\" text-anchor=\"middle\" >h</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\"><tspan fill=\"#ff1f1f\">h</tspan>eure</text></svg>",
 "heures": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Une horloge dont les aiguilles dessinent la lettre h\"><circle cx=\"120\" cy=\"96\" r=\"78\" fill=\"#f4ecd8\" stroke=\"#c9a85c\" stroke-width=\"8\"/><circle cx=\"120.0\" cy=\"32.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"152.0\" cy=\"40.6\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"175.4\" cy=\"64.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"184.0\" cy=\"96.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"175.4\" cy=\"128.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"152.0\" cy=\"151.4\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"120.0\" cy=\"160.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"88.0\" cy=\"151.4\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"64.6\" cy=\"128.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"56.0\" cy=\"96.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"64.6\" cy=\"64.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"88.0\" cy=\"40.6\" r=\"4\" fill=\"#5a3a1e\"/><text x=\"120\" y=\"128\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"96\" fill=\"#ff1f1f\" text-anchor=\"middle\" >h</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\"><tspan fill=\"#ff1f1f\">h</tspan>eure</text></svg>",
 "horloge": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Une horloge dont les aiguilles dessinent la lettre h\"><circle cx=\"120\" cy=\"96\" r=\"78\" fill=\"#f4ecd8\" stroke=\"#c9a85c\" stroke-width=\"8\"/><circle cx=\"120.0\" cy=\"32.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"152.0\" cy=\"40.6\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"175.4\" cy=\"64.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"184.0\" cy=\"96.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"175.4\" cy=\"128.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"152.0\" cy=\"151.4\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"120.0\" cy=\"160.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"88.0\" cy=\"151.4\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"64.6\" cy=\"128.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"56.0\" cy=\"96.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"64.6\" cy=\"64.0\" r=\"4\" fill=\"#5a3a1e\"/><circle cx=\"88.0\" cy=\"40.6\" r=\"4\" fill=\"#5a3a1e\"/><text x=\"120\" y=\"128\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"96\" fill=\"#ff1f1f\" text-anchor=\"middle\" >h</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\"><tspan fill=\"#ff1f1f\">h</tspan>orloge</text></svg>",
 "hiver": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un bonhomme de neige coiffé d'un chapeau marqué d'un grand h\"><circle cx=\"120\" cy=\"150\" r=\"44\" fill=\"#f5f8ff\"/><circle cx=\"120\" cy=\"86\" r=\"30\" fill=\"#f5f8ff\"/><rect x=\"92\" y=\"34\" width=\"56\" height=\"34\" fill=\"#222\"/><rect x=\"82\" y=\"64\" width=\"76\" height=\"8\" fill=\"#222\"/><text x=\"120\" y=\"64\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ff1f1f\" text-anchor=\"middle\" >h</text><circle cx=\"110\" cy=\"82\" r=\"3\" fill=\"#222\"/><circle cx=\"130\" cy=\"82\" r=\"3\" fill=\"#222\"/><path d=\"M120 90 l16 4 l-16 4 Z\" fill=\"#f08a24\"/><g fill=\"#fff\"><circle cx=\"30\" cy=\"40\" r=\"3\"/><circle cx=\"200\" cy=\"30\" r=\"3\"/><circle cx=\"60\" cy=\"110\" r=\"3\"/><circle cx=\"210\" cy=\"120\" r=\"3\"/></g><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\"><tspan fill=\"#ff1f1f\">h</tspan>iver</text></svg>",
 "herbe": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Des brins d'herbe qui dessinent un grand h rouge\"><path d=\"M20 180 h200\" stroke=\"#3a7a3a\" stroke-width=\"6\"/><path d=\"M28 180 q6 -40 2 -62\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M42 180 q6 -40 2 -50\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M56 180 q6 -40 2 -74\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M70 180 q6 -40 2 -62\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M84 180 q6 -40 2 -50\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M98 180 q6 -40 2 -74\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M112 180 q6 -40 2 -62\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M126 180 q6 -40 2 -50\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M140 180 q6 -40 2 -74\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M154 180 q6 -40 2 -62\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M168 180 q6 -40 2 -50\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M182 180 q6 -40 2 -74\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M196 180 q6 -40 2 -62\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M210 180 q6 -40 2 -50\" stroke=\"#3aa35a\" stroke-width=\"5\" fill=\"none\"/><path d=\"M86 180 V60 M86 120 q34 -30 52 0 V180\" stroke=\"#ff1f1f\" stroke-width=\"14\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\"><tspan fill=\"#ff1f1f\">h</tspan>erbe</text></svg>",
 "huit": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Une araignée à huit pattes qui tient un grand h\"><circle cx=\"120\" cy=\"100\" r=\"30\" fill=\"#2b2b2b\"/><circle cx=\"120\" cy=\"64\" r=\"16\" fill=\"#2b2b2b\"/><circle cx=\"114\" cy=\"62\" r=\"3\" fill=\"#fff\"/><circle cx=\"126\" cy=\"62\" r=\"3\" fill=\"#fff\"/><path d=\"M96 86 q-30 -20 -50 10\" stroke=\"#2b2b2b\" stroke-width=\"5\" fill=\"none\"/><path d=\"M96 98 q-30 -20 -50 18\" stroke=\"#2b2b2b\" stroke-width=\"5\" fill=\"none\"/><path d=\"M96 110 q-30 -20 -50 26\" stroke=\"#2b2b2b\" stroke-width=\"5\" fill=\"none\"/><path d=\"M96 122 q-30 -20 -50 34\" stroke=\"#2b2b2b\" stroke-width=\"5\" fill=\"none\"/><path d=\"M144 86 q30 -20 50 10\" stroke=\"#2b2b2b\" stroke-width=\"5\" fill=\"none\"/><path d=\"M144 98 q30 -20 50 18\" stroke=\"#2b2b2b\" stroke-width=\"5\" fill=\"none\"/><path d=\"M144 110 q30 -20 50 26\" stroke=\"#2b2b2b\" stroke-width=\"5\" fill=\"none\"/><path d=\"M144 122 q30 -20 50 34\" stroke=\"#2b2b2b\" stroke-width=\"5\" fill=\"none\"/><text x=\"120\" y=\"114\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"40\" fill=\"#ff4040\" text-anchor=\"middle\" >h</text><text x=\"212\" y=\"60\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"36\" fill=\"#ffe066\" text-anchor=\"middle\" >8</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\"><tspan fill=\"#ff1f1f\">h</tspan>uit</text></svg>",
 "temps": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un sablier dont le sable cache les lettres p et s muettes\"><rect x=\"70\" y=\"20\" width=\"100\" height=\"12\" rx=\"4\" fill=\"#8a5a2b\"/><rect x=\"70\" y=\"164\" width=\"100\" height=\"12\" rx=\"4\" fill=\"#8a5a2b\"/><path d=\"M80 32 L160 32 L126 98 L160 164 L80 164 L114 98 Z\" fill=\"#cfe8f5\" stroke=\"#9ab\" stroke-width=\"3\"/><path d=\"M92 40 L148 40 L122 90 Z\" fill=\"#e8c47a\"/><path d=\"M96 162 L144 162 L120 132 Z\" fill=\"#e8c47a\"/><text x=\"100\" y=\"74\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"28\" fill=\"#ff1f1f\" text-anchor=\"middle\" >p</text><text x=\"140\" y=\"152\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"28\" fill=\"#ff1f1f\" text-anchor=\"middle\" >s</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">tem<tspan fill=\"#ff1f1f\">p</tspan><tspan fill=\"#ff1f1f\">s</tspan></text></svg>",
 "doigt": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un doigt portant une bague en forme de lettre g\"><rect x=\"96\" y=\"30\" width=\"48\" height=\"140\" rx=\"24\" fill=\"#f0c9a0\"/><rect x=\"106\" y=\"38\" width=\"28\" height=\"22\" rx=\"8\" fill=\"#fbe3e8\"/><ellipse cx=\"120\" cy=\"118\" rx=\"32\" ry=\"10\" fill=\"none\" stroke=\"#ff1f1f\" stroke-width=\"7\"/><text x=\"172\" y=\"128\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"54\" fill=\"#ff1f1f\" text-anchor=\"middle\" >g</text><text x=\"54\" y=\"96\" font-family=\"Georgia,serif\" font-style=\"italic\" font-size=\"16\" fill=\"#a8e4ff\" text-anchor=\"middle\">di<tspan fill=\"#ff1f1f\" font-weight=\"700\">g</tspan>ital</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">doi<tspan fill=\"#ff1f1f\">g</tspan>t</text></svg>",
 "dent": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Une dent et une brosse à dents en forme de lettre t\"><path d=\"M60 60 q0 -30 30 -30 q20 0 30 12 q10 -12 30 -12 q30 0 30 30 q0 40 -18 70 q-8 14 -14 -10 q-6 -26 -28 -26 q-22 0 -28 26 q-6 24 -14 10 q-18 -30 -18 -70 Z\" fill=\"#fbfbf5\" transform=\"translate(-20 20) scale(.95)\"/><rect x=\"166\" y=\"40\" width=\"14\" height=\"140\" rx=\"6\" fill=\"#ff1f1f\"/><rect x=\"146\" y=\"60\" width=\"54\" height=\"14\" rx=\"6\" fill=\"#ff1f1f\"/><path d=\"M150 60 v-14 M158 60 v-14 M166 60 v-14 M174 60 v-14 M182 60 v-14 M190 60 v-14 M198 60 v-14\" stroke=\"#fff\" stroke-width=\"3\"/><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">den<tspan fill=\"#ff1f1f\">t</tspan></text><text x=\"120\" y=\"186\" font-family=\"Georgia,serif\" font-style=\"italic\" font-size=\"16\" fill=\"#a8e4ff\" text-anchor=\"middle\">den<tspan fill=\"#ff1f1f\" font-weight=\"700\">t</tspan>iste</text></svg>",
 "lait": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Une bouteille de lait marquée d'un grand t\"><path d=\"M96 30 h48 v24 q20 16 20 40 v86 q0 10 -10 10 h-68 q-10 0 -10 -10 v-86 q0 -24 20 -40 Z\" fill=\"#fdfdfd\" stroke=\"#cdd\" stroke-width=\"3\"/><rect x=\"94\" y=\"22\" width=\"52\" height=\"12\" rx=\"4\" fill=\"#4f8fd8\"/><text x=\"120\" y=\"150\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"70\" fill=\"#ff1f1f\" text-anchor=\"middle\" >t</text><text x=\"196\" y=\"80\" font-family=\"Georgia,serif\" font-style=\"italic\" font-size=\"15\" fill=\"#a8e4ff\" text-anchor=\"middle\">lai<tspan fill=\"#ff1f1f\" font-weight=\"700\">t</tspan>ier</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">lai<tspan fill=\"#ff1f1f\">t</tspan></text></svg>",
 "chat": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un chat assis dont la queue dessine la lettre t\"><ellipse cx=\"96\" cy=\"140\" rx=\"44\" ry=\"40\" fill=\"#e09a3e\"/><circle cx=\"96\" cy=\"84\" r=\"30\" fill=\"#e09a3e\"/><path d=\"M72 64 L76 38 L92 58 Z M120 64 L116 38 L100 58 Z\" fill=\"#e09a3e\"/><circle cx=\"86\" cy=\"82\" r=\"4\" fill=\"#222\"/><circle cx=\"106\" cy=\"82\" r=\"4\" fill=\"#222\"/><path d=\"M92 92 l4 4 l4 -4\" stroke=\"#222\" stroke-width=\"2\" fill=\"none\"/><path d=\"M138 172 q30 0 38 -30 V40\" stroke=\"#ff1f1f\" stroke-width=\"12\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M152 70 h48\" stroke=\"#ff1f1f\" stroke-width=\"12\" stroke-linecap=\"round\"/><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">cha<tspan fill=\"#ff1f1f\">t</tspan></text></svg>",
 "long": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un long serpent dont la queue dessine la lettre g\"><path d=\"M20 120 q30 -40 60 0 t60 0 t40 -10\" stroke=\"#3aa35a\" stroke-width=\"16\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"24\" cy=\"116\" r=\"12\" fill=\"#3aa35a\"/><circle cx=\"20\" cy=\"112\" r=\"3\" fill=\"#111\"/><path d=\"M12 120 l-10 4 M12 120 l-10 -2\" stroke=\"#e33\" stroke-width=\"2\"/><text x=\"196\" y=\"128\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"70\" fill=\"#ff1f1f\" text-anchor=\"middle\" >g</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">lon<tspan fill=\"#ff1f1f\">g</tspan></text><text x=\"120\" y=\"182\" font-family=\"Georgia,serif\" font-style=\"italic\" font-size=\"16\" fill=\"#a8e4ff\" text-anchor=\"middle\">lon<tspan fill=\"#ff1f1f\" font-weight=\"700\">g</tspan>ueur</text></svg>",
 "ballon": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Deux ballons dont les ficelles sont les deux lettres l\"><ellipse cx=\"92\" cy=\"58\" rx=\"30\" ry=\"36\" fill=\"#e2392f\"/><ellipse cx=\"150\" cy=\"58\" rx=\"30\" ry=\"36\" fill=\"#3a7bd5\"/><path d=\"M92 94 L100 150 M150 94 L142 150\" stroke=\"#ff1f1f\" stroke-width=\"5\"/><text x=\"120\" y=\"200\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"52\" fill=\"#ffffff\" text-anchor=\"middle\">ba<tspan fill=\"#ff1f1f\">l</tspan><tspan fill=\"#ff1f1f\">l</tspan>on</text></svg>",
 "terre": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"La planète Terre avec les deux lettres r en rouge sur ses continents\"><circle cx=\"120\" cy=\"96\" r=\"74\" fill=\"#3a7bd5\"/><path d=\"M80 50 q30 -10 40 14 q-6 20 -30 18 q-20 10 -24 -8 Z M130 110 q30 -14 46 10 q-8 30 -36 30 q-20 -8 -10 -40 Z\" fill=\"#3aa35a\"/><text x=\"120\" y=\"116\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"60\" fill=\"#ff1f1f\" text-anchor=\"middle\" >rr</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">te<tspan fill=\"#ff1f1f\">r</tspan><tspan fill=\"#ff1f1f\">r</tspan>e</text></svg>",
 "poisson": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un poisson qui fait deux bulles en forme de s\"><path d=\"M40 110 q60 -60 120 0 q-60 60 -120 0 Z\" fill=\"#f0a63a\"/><path d=\"M156 110 l40 -28 v56 Z\" fill=\"#f0a63a\"/><circle cx=\"70\" cy=\"102\" r=\"6\" fill=\"#222\"/><circle cx=\"62\" cy=\"50\" r=\"22\" fill=\"none\" stroke=\"#9fe3ff\" stroke-width=\"3\"/><text x=\"62\" y=\"62\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"32\" fill=\"#ff1f1f\" text-anchor=\"middle\" >s</text><circle cx=\"104\" cy=\"34\" r=\"22\" fill=\"none\" stroke=\"#9fe3ff\" stroke-width=\"3\"/><text x=\"104\" y=\"46\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"32\" fill=\"#ff1f1f\" text-anchor=\"middle\" >s</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">poi<tspan fill=\"#ff1f1f\">s</tspan><tspan fill=\"#ff1f1f\">s</tspan>on</text></svg>",
 "oiseau": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un oiseau qui vole au-dessus de l'eau où flottent les lettres eau\"><path d=\"M60 70 q30 -30 60 0 q30 -30 60 0\" stroke=\"#fff\" stroke-width=\"6\" fill=\"none\"/><circle cx=\"120\" cy=\"74\" r=\"8\" fill=\"#fff\"/><path d=\"M20 150 q25 -12 50 0 t50 0 t50 0 t50 0\" stroke=\"#4fb3e8\" stroke-width=\"5\" fill=\"none\"/><text x=\"120\" y=\"140\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"44\" fill=\"#ff1f1f\" text-anchor=\"middle\" >eau</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">ois<tspan fill=\"#ff1f1f\">e</tspan><tspan fill=\"#ff1f1f\">a</tspan><tspan fill=\"#ff1f1f\">u</tspan></text></svg>",
 "bateau": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un bateau qui flotte sur l'eau où sont écrites les lettres eau\"><path d=\"M60 110 h120 l-20 30 h-80 Z\" fill=\"#8a5a2b\"/><path d=\"M120 30 v80\" stroke=\"#5a3a1e\" stroke-width=\"5\"/><path d=\"M124 34 l44 60 h-44 Z\" fill=\"#f4ecd8\"/><path d=\"M20 150 q25 -12 50 0 t50 0 t50 0 t50 0\" stroke=\"#4fb3e8\" stroke-width=\"5\" fill=\"none\"/><text x=\"120\" y=\"186\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"40\" fill=\"#ff1f1f\" text-anchor=\"middle\" >eau</text><text x=\"120\" y=\"224\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"28\" fill=\"#ffffff\" text-anchor=\"middle\">bat<tspan fill=\"#ff1f1f\">e</tspan><tspan fill=\"#ff1f1f\">a</tspan><tspan fill=\"#ff1f1f\">u</tspan></text></svg>",
 "gâteau": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un gâteau dont la bougie porte une flamme en accent circonflexe\"><rect x=\"60\" y=\"110\" width=\"120\" height=\"60\" rx=\"8\" fill=\"#c77d4b\"/><rect x=\"60\" y=\"104\" width=\"120\" height=\"16\" rx=\"8\" fill=\"#fbe3e8\"/><rect x=\"114\" y=\"66\" width=\"12\" height=\"40\" fill=\"#9fe3ff\"/><path d=\"M104 62 L120 38 L136 62\" stroke=\"#ff1f1f\" stroke-width=\"9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"32\" fill=\"#ffffff\" text-anchor=\"middle\">g<tspan fill=\"#ff1f1f\">â</tspan>t<tspan fill=\"#ff1f1f\">e</tspan><tspan fill=\"#ff1f1f\">a</tspan><tspan fill=\"#ff1f1f\">u</tspan></text></svg>",
 "île": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Une île avec un palmier dont les feuilles dessinent un accent circonflexe\"><path d=\"M20 170 q25 -12 50 0 t50 0 t50 0 t50 0\" stroke=\"#4fb3e8\" stroke-width=\"5\" fill=\"none\"/><ellipse cx=\"120\" cy=\"158\" rx=\"70\" ry=\"16\" fill=\"#e8c47a\"/><path d=\"M120 154 q-6 -50 4 -90\" stroke=\"#8a5a2b\" stroke-width=\"10\" fill=\"none\"/><path d=\"M70 92 L124 56 L178 92\" stroke=\"#ff1f1f\" stroke-width=\"14\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"40\" fill=\"#ffffff\" text-anchor=\"middle\"><tspan fill=\"#ff1f1f\">î</tspan>le</text></svg>",
 "fenêtre": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Une fenêtre surmontée d'un toit en accent circonflexe\"><path d=\"M50 80 L120 22 L190 80\" stroke=\"#ff1f1f\" stroke-width=\"14\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"70\" y=\"80\" width=\"100\" height=\"100\" fill=\"#f4ecd8\"/><rect x=\"80\" y=\"92\" width=\"80\" height=\"76\" fill=\"#9fd8f5\" stroke=\"#8a5a2b\" stroke-width=\"6\"/><path d=\"M120 92 v76 M80 130 h80\" stroke=\"#8a5a2b\" stroke-width=\"5\"/><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"32\" fill=\"#ffffff\" text-anchor=\"middle\">fen<tspan fill=\"#ff1f1f\">ê</tspan>tre</text></svg>",
 "hôpital": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un hôpital avec un toit en accent circonflexe et un grand h\"><path d=\"M40 82 L120 26 L200 82\" stroke=\"#ff1f1f\" stroke-width=\"14\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"58\" y=\"80\" width=\"124\" height=\"100\" fill=\"#f4f6f8\"/><rect x=\"108\" y=\"140\" width=\"24\" height=\"40\" fill=\"#4f8fd8\"/><text x=\"120\" y=\"132\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"52\" fill=\"#ff1f1f\" text-anchor=\"middle\" >h</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"32\" fill=\"#ffffff\" text-anchor=\"middle\"><tspan fill=\"#ff1f1f\">h</tspan><tspan fill=\"#ff1f1f\">ô</tspan>pital</text></svg>",
 "hippopotame": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un hippopotame dont les deux narines sont les lettres p\"><ellipse cx=\"120\" cy=\"110\" rx=\"86\" ry=\"58\" fill=\"#9b8aa8\"/><ellipse cx=\"120\" cy=\"140\" rx=\"64\" ry=\"34\" fill=\"#b7a8c2\"/><circle cx=\"80\" cy=\"76\" r=\"9\" fill=\"#fff\"/><circle cx=\"160\" cy=\"76\" r=\"9\" fill=\"#fff\"/><circle cx=\"80\" cy=\"76\" r=\"4\" fill=\"#111\"/><circle cx=\"160\" cy=\"76\" r=\"4\" fill=\"#111\"/><text x=\"100\" y=\"150\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"40\" fill=\"#ff1f1f\" text-anchor=\"middle\" >p</text><text x=\"140\" y=\"150\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"40\" fill=\"#ff1f1f\" text-anchor=\"middle\" >p</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"26\" fill=\"#ffffff\" text-anchor=\"middle\"><tspan fill=\"#ff1f1f\">h</tspan>i<tspan fill=\"#ff1f1f\">p</tspan><tspan fill=\"#ff1f1f\">p</tspan>opotame</text></svg>",
 "tasse": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Une tasse fumante dont la vapeur dessine deux s\"><path d=\"M70 110 h100 v40 q0 30 -30 30 h-40 q-30 0 -30 -30 Z\" fill=\"#f4f6f8\"/><path d=\"M170 120 q26 0 26 18 q0 18 -26 18\" stroke=\"#f4f6f8\" stroke-width=\"8\" fill=\"none\"/><text x=\"104\" y=\"96\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"46\" fill=\"#ff1f1f\" text-anchor=\"middle\" >s</text><text x=\"138\" y=\"96\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"46\" fill=\"#ff1f1f\" text-anchor=\"middle\" >s</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">ta<tspan fill=\"#ff1f1f\">s</tspan><tspan fill=\"#ff1f1f\">s</tspan>e</text></svg>",
 "accident": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Deux petites voitures qui se cognent, comme les deux lettres c\"><rect x=\"24\" y=\"96\" width=\"80\" height=\"34\" rx=\"10\" fill=\"#4f8fd8\"/><circle cx=\"44\" cy=\"134\" r=\"10\" fill=\"#222\"/><circle cx=\"86\" cy=\"134\" r=\"10\" fill=\"#222\"/><rect x=\"136\" y=\"96\" width=\"80\" height=\"34\" rx=\"10\" fill=\"#f0a63a\"/><circle cx=\"154\" cy=\"134\" r=\"10\" fill=\"#222\"/><circle cx=\"196\" cy=\"134\" r=\"10\" fill=\"#222\"/><path d=\"M120 70 l6 16 l14 -6 l-8 14 l14 8 l-16 2 l2 16 l-12 -10 l-12 10 l2 -16 l-16 -2 l14 -8 l-8 -14 l14 6 Z\" fill=\"#ffe066\"/><text x=\"120\" y=\"66\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"40\" fill=\"#ff1f1f\" text-anchor=\"middle\" >cc</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"32\" fill=\"#ffffff\" text-anchor=\"middle\">a<tspan fill=\"#ff1f1f\">c</tspan><tspan fill=\"#ff1f1f\">c</tspan>ident</text></svg>",
 "sang": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Une goutte de sang marquée de la lettre g\"><path d=\"M120 20 q50 70 50 104 a50 50 0 0 1 -100 0 q0 -34 50 -104 Z\" fill=\"#c4161c\"/><text x=\"120\" y=\"150\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"64\" fill=\"#ffe066\" text-anchor=\"middle\" >g</text><text x=\"120\" y=\"194\" font-family=\"Georgia,serif\" font-style=\"italic\" font-size=\"16\" fill=\"#a8e4ff\" text-anchor=\"middle\">san<tspan fill=\"#ff1f1f\" font-weight=\"700\">g</tspan>uin</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">san<tspan fill=\"#ff1f1f\">g</tspan></text></svg>",
 "nid": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un nid où l'œuf est la lettre d\"><path d=\"M50 120 q70 60 140 0\" stroke=\"#8a5a2b\" stroke-width=\"22\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M60 116 q60 40 120 0\" stroke=\"#a87445\" stroke-width=\"6\" fill=\"none\"/><text x=\"120\" y=\"112\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"70\" fill=\"#ff1f1f\" text-anchor=\"middle\" >d</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">ni<tspan fill=\"#ff1f1f\">d</tspan></text></svg>",
 "thon": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un thon avec les lettres th sur le flanc\"><path d=\"M30 110 q90 -70 170 0 q-80 70 -170 0 Z\" fill=\"#5b7fa3\"/><path d=\"M196 110 l30 -26 v52 Z\" fill=\"#5b7fa3\"/><circle cx=\"60\" cy=\"104\" r=\"6\" fill=\"#fff\"/><circle cx=\"60\" cy=\"104\" r=\"3\" fill=\"#111\"/><text x=\"124\" y=\"126\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"48\" fill=\"#ff1f1f\" text-anchor=\"middle\" >th</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\"><tspan fill=\"#ff1f1f\">t</tspan><tspan fill=\"#ff1f1f\">h</tspan>on</text></svg>",
 "homme": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un homme debout entre les barres d'un grand h, et deux m\"><rect x=\"40\" y=\"30\" width=\"22\" height=\"150\" rx=\"5\" fill=\"#ff1f1f\"/><rect x=\"178\" y=\"30\" width=\"22\" height=\"150\" rx=\"5\" fill=\"#ff1f1f\"/><rect x=\"60\" y=\"96\" width=\"120\" height=\"16\" rx=\"4\" fill=\"#ff1f1f\"/><circle cx=\"120\" cy=\"60\" r=\"16\" fill=\"#f0c9a0\"/><path d=\"M120 76 v50 M120 126 l-18 40 M120 126 l18 40 M120 90 l-34 10 M120 90 l34 10\" stroke=\"#f4ecd8\" stroke-width=\"8\" stroke-linecap=\"round\"/><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\"><tspan fill=\"#ff1f1f\">h</tspan>o<tspan fill=\"#ff1f1f\">m</tspan><tspan fill=\"#ff1f1f\">m</tspan>e</text></svg>",
 "corps": "<svg viewBox=\"0 0 240 230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Un bonhomme dont le ventre porte la lettre p et la main la lettre s\"><circle cx=\"120\" cy=\"44\" r=\"22\" fill=\"#f0c9a0\"/><rect x=\"92\" y=\"68\" width=\"56\" height=\"70\" rx=\"20\" fill=\"#4f8fd8\"/><path d=\"M104 136 l-10 44 M136 136 l10 44 M94 80 l-36 30 M146 80 l36 30\" stroke=\"#f0c9a0\" stroke-width=\"10\" stroke-linecap=\"round\"/><text x=\"120\" y=\"122\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"46\" fill=\"#ff1f1f\" text-anchor=\"middle\" >p</text><text x=\"190\" y=\"126\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"40\" fill=\"#ff1f1f\" text-anchor=\"middle\" >s</text><text x=\"120\" y=\"218\" font-family=\"Georgia,serif\" font-weight=\"700\" font-size=\"34\" fill=\"#ffffff\" text-anchor=\"middle\">cor<tspan fill=\"#ff1f1f\">p</tspan><tspan fill=\"#ff1f1f\">s</tspan></text></svg>"
});
/* ============================================================
   v13 : LES FLÈCHES D'ACCORD, AU RYTHME DE LA VOIX
   Pourquoi : un accord se comprend quand on VOIT d'où vient la marque. Quand la voix dit « on accorde donc
   l'adjectif avec le sujet élèves », une flèche rouge part de « élèves » et vient se poser sur la réponse.
   Comment : dans le texte d'une explication, ⟦élèves⟧ marque l'endroit où la flèche doit apparaître (de
   « élèves » vers la réponse écrite au tableau) ; ⟦tu>as⟧ trace une flèche entre deux mots de la phrase.
   La marque ne s'affiche pas. La voix lit l'explication en morceaux, et chaque flèche apparaît au moment
   précis où la voix commence le morceau qui suit sa marque. Sans le son, les flèches apparaissent l'une
   après l'autre.
   ============================================================ */
const MARQUE_FLECHE = /⟦([^⟧]+)⟧/g;
const sansFleches = (t) => String(t || '').replace(MARQUE_FLECHE, '');
const NS_SVG = 'http://www.w3.org/2000/svg';
let tourFleches = 0;   /* change à chaque nouvelle question : les flèches en retard d'une question précédente ne s'affichent pas */
function nouvellesFleches() { tourFleches += 1; const b = $('nat-sentence'); if (b) b.flechesFaites = null; }
function zonesPhrase() { return [...document.querySelectorAll('#nat-sentence .mm-enonce, #nat-sentence .co-texte')]; }
function motSurTableau(mot, cible) {
  if (!mot) return cible || document.querySelector('#nat-sentence .mm-ecrit');
  const re = new RegExp(`(?<![\\p{L}])${reEsc(mot.trim())}(?![\\p{L}])`, 'iu');
  const trouves = [];
  zonesPhrase().forEach((zone) => {
    const w = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest('.mm-explic-tableau, .mm-ecrit, .mm-aide, .co-lab, .co-ex') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    let n;
    while ((n = w.nextNode())) {
      const m = re.exec(n.textContent);
      if (m) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); trouves.push(r); }
    }
  });
  if (!trouves.length) return null;
  if (!cible || trouves.length === 1) return trouves[0];
  /* plusieurs fois le même mot (un texte à corriger) : on prend celui qui est le plus près de la réponse, avant elle de préférence */
  const c = cible.getBoundingClientRect();
  const dist = (r) => { const b = r.getBoundingClientRect(); const avant = (b.top < c.top - 4 || (Math.abs(b.top - c.top) < 6 && b.left < c.left)) ? 0 : 400; return Math.hypot(b.left - c.left, (b.top - c.top) * 3) + avant; };
  return trouves.sort((x, y) => dist(x) - dist(y))[0];
}
function effaceFleches() { document.querySelectorAll('#nat-sentence svg.mm-fleches').forEach((s) => s.remove()); }
function dessineFleche(spec, cible) { 
  const box = $('nat-sentence');
  if (!box || !spec) return;
  /* une flèche n'est tracée qu'une fois (la voix et la minuterie de secours peuvent la demander toutes les deux) */
  box.flechesFaites = box.flechesFaites || new Set();
  if (box.flechesFaites.has(spec)) return;
  box.flechesFaites.add(spec);
  /* ⟦=sont⟧ : la voix signale un mot (le verbe être…) : on le souligne seulement, sans flèche */
  const signal = spec.startsWith('=');
  if (signal) spec = spec.slice(1);
  const [de, vers] = spec.split('>');
  const b = vers ? motSurTableau(vers, cible) : (cible || document.querySelector('#nat-sentence .mm-ecrit'));
  const a = motSurTableau(de, b && b.getBoundingClientRect ? (b.nodeType ? b : null) : null);
  if (!a || !b) return;
  let svg = box.querySelector('svg.mm-fleches');
  if (!svg) {
    svg = document.createElementNS(NS_SVG, 'svg'); svg.setAttribute('class', 'mm-fleches');
    svg.innerHTML = '<defs><marker id="mm-pointe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#ff3b3b"/></marker></defs>';
    box.appendChild(svg);
  }
  const B = box.getBoundingClientRect();
  svg.setAttribute('width', box.scrollWidth); svg.setAttribute('height', box.scrollHeight);
  const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
  const ox = box.scrollLeft - B.left, oy = box.scrollTop - B.top;
  const x1 = ra.left + ra.width / 2 + ox, y1 = ra.top + oy + 2, x2 = rb.left + rb.width / 2 + ox, y2 = rb.top + oy + 2;
  const haut = Math.min(y1, y2) - 26 - Math.min(40, Math.abs(x2 - x1) * 0.08);
  const trait = (d, fin) => { const p = document.createElementNS(NS_SVG, 'path'); p.setAttribute('d', d); p.setAttribute('class', 'mm-fleche'); if (fin) p.setAttribute('marker-end', 'url(#mm-pointe)'); svg.appendChild(p); return p; };
  /* le mot d'où vient l'accord est souligné, puis la flèche part de lui */
  trait(`M${ra.left + ox} ${ra.bottom + oy + 3} H${ra.right + ox}`);
  if (signal) return;
  trait(`M${x1} ${y1} Q${(x1 + x2) / 2} ${haut} ${x2} ${y2 - 4}`, true);
}
/* la voix lit l'explication ; les flèches arrivent au bon moment */
function parleExplication(texte, enchaine = false, cible = null) {
  const morceaux = String(texte || '').split(MARQUE_FLECHE);   /* texte, marque, texte, marque, texte… */
  const fleches = morceaux.filter((x, i) => i % 2);
  if (!volumeLevel || !('speechSynthesis' in window)) { const t0 = tourFleches; fleches.forEach((f, i) => setTimeout(() => { if (t0 === tourFleches) dessineFleche(f, cible); }, 700 + i * 1200)); return; }
  let enAttente = [], avant = 0;
  const tour = tourFleches;
  /* secours : si la voix ne signale pas le début d'un morceau (certains navigateurs), la flèche vient quand même,
     à peu près au moment où la voix devrait en être là (environ 14 lettres par seconde) */
  morceaux.forEach((m, i) => { if (i % 2) { const f = m; setTimeout(() => { if (tour === tourFleches) dessineFleche(f, cible); }, 1500 + (avant / 14) * 1000); } else avant += m.length; });
  morceaux.forEach((m, i) => {
    if (i % 2) { enAttente.push(m); return; }
    const dit = voixMaths(m).trim();   /* les marques ⟦…⟧ ne passent pas par voixMaths (qui lirait « = » comme « égale ») */
    if (!dit) return;
    const aDessiner = enAttente; enAttente = [];
    speak(dit, 'femme', 'phrase', enchaine, aDessiner.length ? () => { if (tour === tourFleches) aDessiner.forEach((f) => dessineFleche(f, cible)); } : null);
    enchaine = true;
  });
}
/* ============================================================
   v23 : BILAN 2 — LE TEST DE RAPIDITÉ (orthographe lexicale, à chaque niveau)
   Idée de Stéphane : un mot difficile, déjà étudié dans « Les mots à retenir », s'affiche sur le tableau avec
   ses lettres difficiles en rouge, pendant 2, 5 ou 10 secondes (au choix), puis il disparaît : l'élève doit
   le réécrire de mémoire. Pourquoi : on photographie le mot d'un coup d'œil, comme en lisant, et c'est cette
   image qu'on retrouve en écrivant. Plus le temps est court, plus la mémoire visuelle travaille.
   Une partie : 20 mots, d'abord les plus difficiles. Deux essais, comme ailleurs ; le mot ne revient pas
   entre les deux : il faut s'en souvenir.
   ============================================================ */
const RAPIDE_BANQUES = { ce: () => B_MOTSCE, cm: () => B_MOTSCM, 65: () => B_MOTS65, 43: () => B_MOTS43 };
let rapideDuree = 5;
try { const d = Number(localStorage.getItem('mnemortho-rapide')); if ([2, 5, 10].includes(d)) rapideDuree = d; } catch (e) {}
let rapideMinuteur = null;

/* les 20 mots : les mots marqués « difficiles » d'abord, puis ceux qui ont le plus de lettres en rouge */
function questionsRapides(e) {
  const B = RAPIDE_BANQUES[e.rapide]().filter((x) => !/\s/.test(x.r));
  const rouges = (x) => (motEnRouge(x.r, { lexique: true, explication: x.e }).match(/lettre-rouge/g) || []).length;
  const tri = shuffle(B).sort((a, b) => (b.n || 0) - (a.n || 0) || rouges(b) - rouges(a));
  const choisis = shuffle(tri.slice(0, Math.min(B.length, 32))).slice(0, e.n || 20);
  return choisis.map((x) => ({
    rapide: true, enonce: '', rep: x.r, explication: x.e, oral: x.o, notion: 'Le test de rapidité',
    court: x.r, saisie: { type: 'mot', bonnes: [x.r, ...(x.aussi || [])] }, dire: x.r,
  }));
}

/* le choix du temps, sur l'écran « Ce jeu t'attend » */
function rapideChoixHtml(nom = 'rapide-duree') {
  return `<span class="rapide-choix" role="radiogroup" aria-label="Temps d'affichage du mot"><span class="rapide-choix-titre">Le mot reste affiché :</span>${[2, 5, 10].map((d) => `<label><input type="radio" name="${nom}" value="${d}"${d === rapideDuree ? ' checked' : ''} /><span>${nom === 'rapide-duree' ? `${d} secondes` : `${d} s`}</span></label>`).join('')}</span>`;
}
document.addEventListener('change', (ev) => {
  if (!/^rapide-duree/.test(ev.target.name)) return;
  rapideDuree = Number(ev.target.value);
  try { localStorage.setItem('mnemortho-rapide', String(rapideDuree)); } catch (e) {}
  /* si le mot est encore affiché, il repart avec le nouveau temps */
  const q = game.questions?.[game.index];
  if (q?.rapide && !game.repondu && document.querySelector('#nat-sentence .rapide-mot')) rapideMontre(q);
});

/* la question : le mot s'affiche, une barre se vide, puis le mot disparaît et la case apparaît */
function rapideMontre(q) {
  clearTimeout(rapideMinuteur);
  const z = $('mm-zone');
  z.classList.add('rapide-cache');
  $('nat-listen-button').classList.add('hidden');
  $('nat-instruction').textContent = 'Regarde bien le mot !';
  /* v24 (Stéphane : pouvoir changer le temps sans revenir au début) : le choix des secondes reste dans la marge,
     au-dessus de la case et de « Valider » ; un changement compte dès le mot suivant */
  if (!$('rapide-marge')) z.insertAdjacentHTML('beforebegin', `<div id="rapide-marge">${rapideChoixHtml('rapide-duree-marge')}</div>`);
  document.querySelectorAll('input[name^="rapide-duree"]').forEach((r) => { r.checked = Number(r.value) === rapideDuree; });
  $('nat-sentence').innerHTML = `<span class="mm-enonce rapide-enonce"><span class="rapide-mot">${motEnRouge(q.rep, { lexique: true, explication: q.explication })}</span><span class="rapide-barre"><span style="animation-duration:${rapideDuree}s"></span></span></span>`;
  rapideMinuteur = setTimeout(() => {
    if (game.questions[game.index] !== q || game.repondu) return;
    $('nat-sentence').innerHTML = '<span class="mm-enonce rapide-enonce"><span class="mm-trou rapide-trou">…</span></span>';
    $('nat-instruction').textContent = 'Écris le mot de mémoire :';
    z.classList.remove('rapide-cache');
    const inp = $('mm-input');
    if (inp) setTimeout(() => inp.focus(), 30);
  }, rapideDuree * 1000);
}

/* ------------------------------------------------------------
   DÉMARRAGE
   ------------------------------------------------------------ */
$('global-version-badge').textContent = APP_VERSION;
initMosaic();
dessinePortail();
$('nat-start-button').addEventListener('click', startGame);
$('nat-next-button').addEventListener('click', nextQuestion);
/* Entrée : passer à la question suivante quand la correction est affichée */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && game.repondu && !$('nat-correction').classList.contains('hidden') && !$('natures-panel').classList.contains('hidden') && document.activeElement?.id !== 'mm-input') { e.preventDefault(); nextQuestion(); }
});
/* le bouton de la voix lit la question (avec ses nombres et ses signes dits en mots) */
$('nat-listen-button').addEventListener('click', () => {
  const q = game.questions[game.index]; if (!q) return;
  const prev = volumeLevel; if (!volumeLevel) volumeLevel = 3;
  speak(voixMaths(q.voix || q.enonce), 'femme', 'phrase');
  volumeLevel = prev;
});
$('results-replay').addEventListener('click', startGame);
$('results-home').addEventListener('click', () => { showPanel('welcome'); montrePartie(currentGame?.partie || ''); });
/* la flèche ← du bandeau revient à la page précédente : elle ferme d'abord une fenêtre ouverte ;
   sinon partie en cours → écran « Démarrer le jeu », écran « Démarrer » → page de la partie, partie → accueil. */
function goBack() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (!$('report-overlay').classList.contains('hidden')) { $('report-overlay').classList.add('hidden'); return; }
  if (!$('ambiance-picker').classList.contains('hidden')) { $('ambiance-picker').classList.add('hidden'); return; }
  const ouvertes = [...document.querySelectorAll('.modal-backdrop:not(.hidden)')];
  if (ouvertes.length) { ouvertes[ouvertes.length - 1].classList.add('hidden'); return; }
  if (!$('natures-panel').classList.contains('hidden') && $('nat-ready-screen').classList.contains('hidden')) { openGame(currentGame); return; }
  if (!$('welcome-panel').classList.contains('hidden') && partieAccueil) { montrePartie(''); return; }
  showPanel('welcome');
  if (currentGame && !partieAccueil) montrePartie(currentGame.partie || '');
}
$('global-back-button').addEventListener('click', goBack);
function majHauteurBandeau() { const t = document.querySelector('.topbar-banner'); if (t) document.documentElement.style.setProperty('--topbar-h', `${t.offsetHeight}px`); }
window.addEventListener('resize', majHauteurBandeau); majHauteurBandeau();
$('global-home-button').addEventListener('click', () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); showPanel('welcome'); montrePartie(''); });
$('global-fullscreen-button').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.(); });
$('global-fiche-button').addEventListener('click', openFiche);
$('report-close').addEventListener('click', () => $('report-overlay').classList.add('hidden'));
$('open-mentions-legales').addEventListener('click', () => $('mentions-modal').classList.remove('hidden'));
$('open-contact').addEventListener('click', () => $('contact-modal').classList.remove('hidden'));
$('global-info-button').addEventListener('click', () => $('info-modal').classList.remove('hidden'));
$('global-contact-button').addEventListener('click', () => $('contact-modal').classList.remove('hidden'));
$('global-quit-button').addEventListener('click', () => {
  if (!confirm(currentUser ? 'Quitter la session ? La partie en cours s\'arrête et le compte se déconnecte.' : 'Quitter la session ? La partie en cours s\'arrête.')) return;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  game.fini = true;
  if (auth && currentUser) auth.signOut();
  showPanel('welcome'); montrePartie('');
});
/* les ambiances de Mnemart (les couleurs du site), gardées sur l'appareil */
function applyAmbiance(v) { if (v) document.body.setAttribute('data-ambiance', v); else document.body.removeAttribute('data-ambiance'); }
let ambiance = ''; try { ambiance = localStorage.getItem('mnemortho-ambiance') || ''; } catch (e) {}
applyAmbiance(ambiance);
$('global-ambiance-button').addEventListener('click', (e) => {
  e.stopPropagation();
  const p = $('ambiance-picker');
  if (p.classList.contains('hidden')) { const r = document.querySelector(`input[name="ambiance"][value="${ambiance}"]`); if (r) r.checked = true; }
  p.classList.toggle('hidden');
});
document.querySelectorAll('input[name="ambiance"]').forEach((r) => r.addEventListener('change', () => {
  if (!r.checked) return;
  ambiance = r.value; applyAmbiance(ambiance);
  try { localStorage.setItem('mnemortho-ambiance', ambiance); } catch (e) {}
}));
/* v19 : DROITIER OU GAUCHER (comme dans MNEMART) — la marge (consigne, réponses, sorciers) passe à droite ou à gauche
   du tableau. Pourquoi : un gaucher qui touche l'écran ou tient la souris de la main gauche ne doit pas cacher le
   tableau avec son bras. Le choix est gardé sur l'appareil, sous le même nom pour MNEMOGRAM, MNEMOMATHS,
   MNEMOSCIENCES et MNEMORTHO (même site) : il suffit de le régler une fois. */
function applyLateralite(gaucher) { document.body.classList.toggle('lefty', !!gaucher); }
let gaucher = false; try { gaucher = localStorage.getItem('handedness') === 'lefty'; } catch (e) {}
applyLateralite(gaucher);
document.querySelectorAll('input[name="lateralite"]').forEach((r) => {
  r.checked = (r.value === 'gauche') === gaucher;
  r.addEventListener('change', () => {
    if (!r.checked) return;
    gaucher = r.value === 'gauche'; applyLateralite(gaucher);
    try { localStorage.setItem('handedness', gaucher ? 'lefty' : 'righty'); } catch (e) {}
  });
});
document.addEventListener('click', (e) => { const p = $('ambiance-picker'); if (!p.classList.contains('hidden') && !p.contains(e.target) && e.target.id !== 'global-ambiance-button') p.classList.add('hidden'); });
['mentions-modal', 'contact-modal', 'info-modal'].forEach((id) => {
  $(id).addEventListener('click', (e) => { if (e.target.id === id || e.target.closest('[data-close]')) $(id).classList.add('hidden'); });
});
$('report-print').addEventListener('click', () => window.print());
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('report-overlay').classList.add('hidden'); });
$('fiche-close').addEventListener('click', () => $('fiche-modal').classList.add('hidden'));
$('fiche-modal').addEventListener('click', (e) => { if (e.target.id === 'fiche-modal') $('fiche-modal').classList.add('hidden'); });
if (auth) wireAccount();
updateAccountBar();
showPanel('welcome');

/* v8 : HORS CONNEXION. Le « service worker » (sw.js) range une copie de l'application sur l'appareil
   à la première visite, puis la sert quand internet manque. */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Hors connexion', e)));
}

/* ---------- MENU ☰ SUR SMARTPHONE (comme dans Mnemart) ----------
   Sur un petit écran, le bandeau du haut ne garde que la flèche de retour, la maison, le volume
   et le menu ☰ ; les autres icônes (plein écran, fiches, ambiance, aide, contact, compte, sortie)
   passent dans ce menu. Le menu est construit à partir des boutons du bandeau eux-mêmes : chaque
   entrée « appuie » sur le bouton d'origine, il n'y a donc qu'une seule logique pour chaque action.
   Sur ordinateur, rien ne change (le CSS cache le ☰ et laisse les icônes à leur place). */
(function menuSmartphone() {
  const centre = document.querySelector('#global-topbar .topbar-zone-center');
  if (!centre) return;
  const garder = ['global-back-button', 'global-home-button'];
  const ranges = [...centre.querySelectorAll('button.global-topbar-button')].filter((b) => !garder.includes(b.id));
  ranges.forEach((b) => b.classList.add('dans-le-menu'));
  const ouvrir = document.createElement('button');
  ouvrir.type = 'button'; ouvrir.id = 'hamburger-button'; ouvrir.className = 'global-topbar-button hamburger-button';
  ouvrir.textContent = '☰'; ouvrir.setAttribute('aria-label', 'Menu'); ouvrir.title = 'Menu';
  const volume = document.getElementById('global-volume-bars');
  if (volume) volume.after(ouvrir); else centre.appendChild(ouvrir);
  const menu = document.createElement('div');
  menu.id = 'hamburger-menu'; menu.className = 'hamburger-menu hidden'; menu.setAttribute('role', 'menu');
  document.getElementById('global-topbar').appendChild(menu);
  const fermer = () => menu.classList.add('hidden');
  /* les entrées sont refaites à chaque ouverture : un bouton caché à ce moment-là (par exemple
     « Quitter la session » quand personne n'est connecté) n'apparaît pas dans le menu */
  ouvrir.addEventListener('click', (ev) => {
    ev.stopPropagation();
    if (!menu.classList.contains('hidden')) { fermer(); return; }
    menu.innerHTML = '';
    ranges.filter((b) => !b.classList.contains('hidden') && b.style.display !== 'none').forEach((b) => {
      const it = document.createElement('button');
      it.type = 'button'; it.className = 'hamburger-item'; it.setAttribute('role', 'menuitem');
      it.innerHTML = `<span class="hamburger-icone">${b.textContent.trim()}</span>${b.getAttribute('aria-label') || b.title}`;
      /* stopPropagation : sinon ce clic remonterait jusqu'à la page et serait pris pour un « clic
         à l'extérieur », qui refermerait aussitôt le panneau qu'on vient d'ouvrir (ambiance…) */
      it.addEventListener('click', (e) => { e.stopPropagation(); fermer(); b.click(); });
      menu.appendChild(it);
    });
    menu.classList.remove('hidden');
  });
  document.addEventListener('click', (ev) => { if (!menu.contains(ev.target)) fermer(); });
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') fermer(); });
})();
/* ------------------------------------------------------------
   MON COMPTE, SUR LE MODÈLE DE MNEMART (v22 de MNEMORTHO)
   Pourquoi : Stéphane veut, dans toutes les applications MNEMO, le même chemin que dans Mnemart :
   une page d'accueil du compte (photo, adresse, quatre boutons), puis une page par sujet, avec
   « Effacer la sélection » et « Retour à la page d'accueil de mon compte ».
   Ce qui n'a pas de sens ici a été retiré (chronomètre, drapeaux, micro, configurations enregistrées) ;
   à la place des configurations, la fiche du joueur (prénoms des proches pour les sorciers, e-mails).
   Les réglages communs à toutes les applications MNEMO (même site) sont rangés sous le même nom :
   « handedness » (droitier / gaucher, comme Mnemart) et « mnemo-voix » (la voix choisie).
   ------------------------------------------------------------ */
const MC_APP = 'mnemortho';
const MC_SECTIONS = ['mc-tech', 'mc-esthetique', 'mc-fiche', 'mc-scores'];
const MC_SEQUENCE = ['mc-tech', 'mc-esthetique'];   /* comme dans Mnemart : les flèches passent de l'un à l'autre */
const MC_TITRES = { 'mc-tech': 'Mes paramètres techniques', 'mc-esthetique': "Personnalisation de l'interface", 'mc-fiche': 'La fiche du joueur', 'mc-scores': 'Mes scores' };

/* La voix choisie dans « Mes paramètres techniques » passe avant le choix automatique. */
const mcVoixAuto = pickFrenchVoice;
pickFrenchVoice = function (prefer) {
  let nom = ''; try { nom = localStorage.getItem('mnemo-voix') || ''; } catch (e) {}
  if (nom && 'speechSynthesis' in window) { const v = speechSynthesis.getVoices().find((x) => x.name === nom); if (v) return v; }
  return mcVoixAuto(prefer);
};

function mcAccueil() {
  $('mc-menu').classList.remove('hidden');
  $('mc-nav').classList.add('hidden');
  MC_SECTIONS.forEach((id) => $(id).classList.add('hidden'));
  $('profile-modal').querySelector('.modal-card').scrollTop = 0;
}
function mcSection(id) {
  $('mc-menu').classList.add('hidden');
  MC_SECTIONS.forEach((s) => $(s).classList.toggle('hidden', s !== id));
  const i = MC_SEQUENCE.indexOf(id);
  /* le titre de la page est toujours affiché ; les flèches seulement entre les deux pages de réglages */
  $('mc-nav').classList.remove('hidden');
  $('mc-nav-label').textContent = MC_TITRES[id];
  $('mc-prev').style.visibility = i > 0 ? 'visible' : 'hidden';
  $('mc-next').style.visibility = i > -1 && i < MC_SEQUENCE.length - 1 ? 'visible' : 'hidden';
  if (id === 'mc-tech') mcRemplitTech();
  if (id === 'mc-esthetique') { const r = document.querySelector(`input[name="pf-ambiance"][value="${ambiance}"]`); if (r) r.checked = true; }
  if (id === 'mc-scores') renderScoreHistory();
  $('profile-modal').querySelector('.modal-card').scrollTop = 0;
}
function mcPhoto() {
  const ph = playerProfile?.enfant?.photo;
  $('mc-photo').innerHTML = ph ? `<img src="${ph}" alt="" />` : '📷';
  $('mc-photo-label').textContent = ph ? 'Changer la photo' : 'Ajouter une photo';
}
function mcRemplitTech() {
  $('pf-audio').checked = volumeLevel > 0;
  const voix = ('speechSynthesis' in window) ? speechSynthesis.getVoices().filter((v) => /^fr/i.test(v.lang)) : [];
  let choisie = ''; try { choisie = localStorage.getItem('mnemo-voix') || ''; } catch (e) {}
  $('pf-voice').innerHTML = voix.length
    ? '<option value="">Automatique</option>' + voix.map((v) => `<option value="${esc(v.name)}"${v.name === choisie ? ' selected' : ''}>${esc(v.name)}</option>`).join('')
    : '<option value="">Voix par défaut du système</option>';
  $('pf-handedness').value = document.body.classList.contains('lefty') ? 'left' : 'right';
}
function mcVolume(n) {
  volumeLevel = n;
  try { localStorage.setItem(`${MC_APP}-volume`, String(n)); } catch (e) {}
  refreshVolumeBars();
  if (!n && 'speechSynthesis' in window) speechSynthesis.cancel();
}
function mcLateralite(g) {
  gaucher = g; applyLateralite(g);
  try { localStorage.setItem('handedness', g ? 'lefty' : 'righty'); } catch (e) {}
  /* le même choix se trouve aussi dans le menu 🎨 (Disposition) : on le tient à jour */
  document.querySelectorAll('input[name="lateralite"]').forEach((r) => { r.checked = (r.value === 'gauche') === g; });
}
function mcAmbiance(v) {
  ambiance = v; applyAmbiance(v);
  const r = document.querySelector(`input[name="ambiance"][value="${v}"]`); if (r) r.checked = true;
  try { localStorage.setItem(`${MC_APP}-ambiance`, v); } catch (e) {}
}

/* « Mon compte » ouvre maintenant la page d'accueil du compte ; juste après une connexion sans fiche
   (first = true), on va directement à la fiche du joueur, comme avant. */
const mcOuvreFiche = openProfile;
openProfile = function (first) {
  mcOuvreFiche(first);
  $('profile-modal-title').textContent = 'MON COMPTE';
  $('profile-email-row').textContent = currentUser?.email || '';
  mcPhoto();
  if (first) mcSection('mc-fiche'); else mcAccueil();
};

document.querySelectorAll('.mc-menu-btn').forEach((b) => b.addEventListener('click', () => mcSection(b.dataset.target)));
$('mc-prev').addEventListener('click', () => { const i = MC_SEQUENCE.indexOf(MC_SECTIONS.find((s) => !$(s).classList.contains('hidden'))); if (i > 0) mcSection(MC_SEQUENCE[i - 1]); });
$('mc-next').addEventListener('click', () => { const i = MC_SEQUENCE.indexOf(MC_SECTIONS.find((s) => !$(s).classList.contains('hidden'))); if (i > -1 && i < MC_SEQUENCE.length - 1) mcSection(MC_SEQUENCE[i + 1]); });
document.querySelectorAll('.mc-retour').forEach((b) => b.addEventListener('click', mcAccueil));
document.querySelectorAll('.mc-efface').forEach((b) => b.addEventListener('click', () => {
  if (b.closest('#mc-tech')) {
    mcVolume(3);
    try { localStorage.removeItem('mnemo-voix'); } catch (e) {}
    mcLateralite(false);
    mcRemplitTech();
  } else {
    mcAmbiance('');
    const r = document.querySelector('input[name="pf-ambiance"][value=""]'); if (r) r.checked = true;
  }
}));
$('pf-audio').addEventListener('change', () => mcVolume($('pf-audio').checked ? (volumeLevel || 3) : 0));
$('pf-voice').addEventListener('change', () => {
  try { if ($('pf-voice').value) localStorage.setItem('mnemo-voix', $('pf-voice').value); else localStorage.removeItem('mnemo-voix'); } catch (e) {}
  speak('Voici la voix choisie.', 'femme');
});
$('pf-handedness').addEventListener('change', () => mcLateralite($('pf-handedness').value === 'left'));
document.querySelectorAll('input[name="pf-ambiance"]').forEach((r) => r.addEventListener('change', () => { if (r.checked) mcAmbiance(r.value); }));
/* la photo du haut est celle du joueur (la même que dans sa fiche) */
$('mc-photo-input').addEventListener('change', async (e) => {
  const f = e.target.files[0]; e.target.value = '';
  if (!f || !currentUser) return;
  let data;
  try { data = await resizePhoto(f); } catch (ex) { alert('Cette image ne peut pas être lue. Essayez une photo au format JPEG ou PNG.'); return; }
  playerProfile = { ...(playerProfile || { adultes: [] }), enfant: { ...(playerProfile?.enfant || {}), photo: data } };
  mcPhoto(); updateAccountBar();
  const slot = $('profile-fields').querySelector('#pro-enfant-box .photo-slot');
  if (slot) { slot.querySelector('.f-photo').value = data; slot.querySelector('.photo-thumb').innerHTML = `<img src="${data}" alt="" />`; }
  try { await saveProfile(currentUser.uid, playerProfile); } catch (ex) { console.warn(ex); }
});
