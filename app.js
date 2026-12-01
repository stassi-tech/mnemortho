/* MNEMORTHO v6 — app.js (assemblé) */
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
        fautes (Hugo, Dumas, Homère, Stevenson) ; bilans et quiz de cours. */
const APP_VERSION = 'v6';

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
function speak(text, prefer, style = 'good', enchaine = false) {
  if (!volumeLevel || !('speechSynthesis' in window)) return;
  if (!enchaine) speechSynthesis.cancel();   /* enchaine = true : se dit après la phrase en cours, sans la couper */
  const v = pickFrenchVoice(prefer);
  const u = new SpeechSynthesisUtterance(fixPronunciation(text, v).replace(/…/g, ', '));
  u.lang = 'fr-FR';
  if (v) u.voice = v;
  const st = VOICE_STYLES[style] || VOICE_STYLES.good;
  u.volume = volumeLevel / 5;
  u.rate = st.rate;
  u.pitch = st.pitch;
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
  let s = String(t || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/[  ]/g, ' ');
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
    { jeu: 'ce-sons', gen: 'sons', titre: 'Un son, plusieurs écritures', classes: ['ce'],
      consigne: `Le son [o] peut s'écrire o, au ou eau ; le son [s] s, ss, c ou ç ; le son [an] an, en, am ou em… Choisis la bonne écriture. N'oublie pas : devant m, b, p, on écrit m. ${regle}` },
    { jeu: 'ce-histoire', gen: 'histoire', titre: 'Le h, le ph et l\'accent circonflexe : la mémoire des mots', classes: ['ce'],
      consigne: `Certaines lettres ne s'entendent pas, mais elles rappellent l'histoire du mot : le h d'heure vient du latin hora (comme horloge), le ph de photo vient du grec, et l'accent de forêt remplace un s disparu (forestier). ${regle}` },
    { jeu: 'ce-homolex', gen: 'homolex', titre: 'Les mots qui se prononcent pareil', classes: ['ce'],
      consigne: `Un ver de terre, un verre d'eau, un pré vert : ces mots se prononcent pareil mais ne s'écrivent pas pareil. C'est le sens de la phrase qui dit lequel choisir. ${regle}` },
    { jeu: 'ce-mots', gen: 'motsce', titre: 'Les mots à retenir : la dictée de mots', classes: ['ce'],
      consigne: `Écoute le mot, puis écris-le. Ce sont des mots qu'on rencontre tout le temps et qui sont difficiles à écrire : toujours, beaucoup, homme, temps, fenêtre… Après chaque mot, une petite explication t'aide à le retenir. <strong>Si tu te trompes, tu as droit à un deuxième essai.</strong>` },
    { jeu: 'ce-bilan-lex', mix: ['muette', 'familles', 'sons', 'histoire', 'homolex', 'motsce'], n: 14, titre: 'Tout sur l\'orthographe des mots', classes: ['ce'], bilan: true,
      consigne: `<strong>Bilan</strong> : tout ce que tu as appris sur l'orthographe des mots, mélangé. Quatorze questions, de plus en plus difficiles. ${regle}` },
    { jeu: 'ce-quiz-lex', quiz: 'ce-lexique', n: 12, titre: 'Quiz de cours : l\'orthographe des mots', classes: ['ce'], quizCours: true,
      consigne: '<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi les mots à connaître (lettre muette, famille, préfixe, suffixe, homophone…). Ce sont toujours les mêmes questions qui reviennent : à la fin, tu les sauras par cœur.' },
    { jeu: 'cm-affixes', gen: 'affixes', titre: 'Les préfixes et les suffixes qui changent l\'écriture', classes: ['cm'],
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
    { jeu: '65-quiz-lex', quiz: '65-lexique', n: 12, titre: 'Quiz de cours : l\'orthographe des mots (6e – 5e)', classes: ['65'], quizCours: true,
      consigne: '<strong>Quiz de cours</strong> : 12 questions tirées au hasard parmi ce qu\'il faut savoir (radicaux, suffixes, accents, pluriels…). Ce sont toujours les mêmes questions qui reviennent.' },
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
  const base = { enonce: x.q, explication: x.e, notion, voix: x.v, court: x.q.replace(/<[^>]+>/g, '').slice(0, 90) };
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
  ['vert', 't', 'verte, verdure', 'Le pré est'],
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
  ['sirop', 'p', 'siroter', 'Je bois de l\'eau avec du'],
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
  ['souris', 's', 'souriceau', 'Le chat attrape la', 1],
  ['dos', 's', 'dossier, adosser', 'Il porte son sac sur le', 1],
  ['bond', 'd', 'bondir', 'Le tigre fait un', 1],
  ['éclat', 't', 'éclater', 'Le diamant brille d\'un bel', 1],
];
const AUTRES_MUETTES = ['d', 't', 's', 'p', 'g', 'x'];
const B_MUETTE = MUETTES.map(([m, l, fam, ph, dur]) => {
  const pref = m.slice(0, -1), faux = shuffle(AUTRES_MUETTES.filter((x) => x !== l)).slice(0, 2);
  const mot = m;
  return {
    q: `${ph} <strong>${pref}…</strong><br><span class="mm-aide">Quelle lettre muette termine ce mot ?${dur ? '' : ` Pense à : <em>${fam.split(', ')[0]}</em>.`}</span>`,
    v: `${ph} ${mot}. Quelle lettre muette termine le mot ${m} ?${dur ? '' : ` Pense à : ${fam.split(', ')[0]}.`}`,
    r: l, f: faux, n: dur ? 1 : 0,
    e: `On écrit <strong>${m}</strong> : le <strong>${l}</strong> ne s'entend pas, mais on l'entend dans <em>${fam}</em>.`,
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
  SON('le v<strong>…</strong>t qui souffle', 'en', ['an', 'em'], 'On écrit <strong>vent</strong>, avec <strong>en</strong> (et un t muet : <em>venter, éventail</em>).', 1, 'Comment s\'écrit le son an dans le mot vent ?'),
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
GEN.sons = genBanque(B_SONS, 'Un son, plusieurs écritures');

/* --- Le h, le ph et l'accent circonflexe : la mémoire des mots --- */
const HIS = (ph, r, f, e, n) => ({ q: 'Quelle est la bonne écriture ?<br>' + ph, r, f, e, n, v: ph.replace('…', r) + ' Quelle est la bonne écriture ?' });
const B_HISTOIRE = [
  { q: 'Quelle est la bonne écriture ?<br>Il est huit …', r: 'heures', f: ['eures', 'heurres'], e: '<strong>heure</strong> vient du latin <em>hora</em>, comme <em>horloge</em> et <em>horaire</em> : le h est resté.', v: 'Il est huit heures. Quelle est la bonne écriture du mot heures ?' },
  { q: 'Quelle est la bonne écriture ?<br>Un … et une femme.', r: 'homme', f: ['omme', 'home'], e: '<strong>homme</strong> vient du latin <em>homo</em> : le h est resté, et il y a deux m.', v: 'Un homme et une femme. Quelle est la bonne écriture du mot homme ?' },
  { q: 'Quelle est la bonne écriture ?<br>En …, il neige.', r: 'hiver', f: ['iver', 'hivert'], e: '<strong>hiver</strong> vient du latin <em>hibernum</em> : on retrouve le h dans <em>hiberner</em>.', v: 'En hiver, il neige. Quelle est la bonne écriture du mot hiver ?' },
  { q: 'Quelle est la bonne écriture ?<br>La vache mange de l\'…', r: 'herbe', f: ['erbe', 'herbbe'], e: '<strong>herbe</strong> vient du latin <em>herba</em> : on retrouve le h dans <em>herbivore</em>.', v: 'La vache mange de l\'herbe. Quelle est la bonne écriture du mot herbe ?' },
  { q: 'Quelle est la bonne écriture ?<br>Raconte-moi une …', r: 'histoire', f: ['istoire', 'histoir'], e: '<strong>histoire</strong> vient du grec et du latin <em>historia</em> : le h vient de là.', v: 'Raconte-moi une histoire. Quelle est la bonne écriture du mot histoire ?' },
  { q: 'Quelle est la bonne écriture ?<br>Le … chante la nuit.', r: 'hibou', f: ['ibou', 'hiboux'], e: 'On écrit <strong>hibou</strong> avec un h (au pluriel : des hiboux, avec un x).', v: 'Le hibou chante la nuit. Quelle est la bonne écriture du mot hibou ?' },
  { q: 'Quelle est la bonne écriture ?<br>J\'ai un nouvel …', r: 'ami', f: ['hami', 'amit'], e: '<strong>ami</strong> s\'écrit sans h : tous les mots qui commencent par une voyelle n\'ont pas de h.', v: 'J\'ai un nouvel ami. Quelle est la bonne écriture du mot ami ?' },
  { q: 'Quelle est la bonne écriture ?<br>Je mange une …', r: 'orange', f: ['horange', 'oranje'], e: '<strong>orange</strong> s\'écrit sans h.', v: 'Je mange une orange. Quelle est la bonne écriture du mot orange ?' },
  { q: 'Quelle est la bonne écriture ?<br>Le malade va à l\'…', r: 'hôpital', f: ['ôpital', 'hopitale'], e: '<strong>hôpital</strong> : le h vient du latin <em>hospitalis</em>, et l\'accent remplace un s qu\'on retrouve dans <em>hospitalier</em>.', n: 1, v: 'Le malade va à l\'hôpital. Quelle est la bonne écriture du mot hôpital ?' },
  { q: 'Quelle est la bonne écriture ?<br>Une araignée a … pattes.', r: 'huit', f: ['uit', 'huite'], e: '<strong>huit</strong> : autrefois, on écrivait u et v de la même façon. Le h a été ajouté pour qu\'on ne lise pas « vit ». C\'est la même chose pour <em>huile</em> et <em>huître</em>.', n: 1, v: 'Une araignée a huit pattes. Quelle est la bonne écriture du mot huit ?' },
  { q: 'Quelle est la bonne écriture ?<br>Je prends une …', r: 'photo', f: ['foto', 'photto'], e: '<strong>photo</strong> vient du grec <em>phôs, phôtos</em>, « la lumière » : en grec, la lettre φ s\'écrit <strong>ph</strong> en français.', v: 'Je prends une photo. Quelle est la bonne écriture du mot photo ?' },
  { q: 'Quelle est la bonne écriture ?<br>L\'… a une trompe.', r: 'éléphant', f: ['éléfant', 'éléphan'], e: '<strong>éléphant</strong> vient du grec <em>elephas</em> : <strong>ph</strong>, et un t qu\'on entend dans <em>éléphanteau</em>.', v: 'L\'éléphant a une trompe. Quelle est la bonne écriture du mot éléphant ?' },
  { q: 'Quelle est la bonne écriture ?<br>Le … saute dans les vagues.', r: 'dauphin', f: ['daufin', 'dofin'], e: 'On écrit <strong>dauphin</strong>, avec <strong>au</strong> et <strong>ph</strong> (du grec <em>delphis</em>).', n: 1, v: 'Le dauphin saute dans les vagues. Quelle est la bonne écriture du mot dauphin ?' },
  { q: 'Quelle est la bonne écriture ?<br>Toute la … est réunie.', r: 'famille', f: ['phamille', 'famile'], e: '<strong>famille</strong> vient du latin : f, pas ph. Le ph est réservé aux mots venus du grec.', v: 'Toute la famille est réunie. Quelle est la bonne écriture du mot famille ?' },
  { q: 'Quelle est la bonne écriture ?<br>Un … fait peur aux enfants.', r: 'fantôme', f: ['phantôme', 'fantome'], e: '<strong>fantôme</strong> s\'écrit avec un f (et un accent circonflexe sur le o).', n: 1, v: 'Un fantôme fait peur aux enfants. Quelle est la bonne écriture du mot fantôme ?' },
  { q: 'Quelle est la bonne écriture ?<br>C\'est mon anniversaire : c\'est la …', r: 'fête', f: ['fète', 'feste'], e: '<strong>fête</strong> : l\'accent circonflexe remplace un <strong>s</strong> qui a disparu. On le retrouve dans <em>festival</em> et <em>festin</em>.', v: 'C\'est mon anniversaire, c\'est la fête. Quelle est la bonne écriture du mot fête ?' },
  { q: 'Quelle est la bonne écriture ?<br>Le loup vit dans la …', r: 'forêt', f: ['forét', 'forèt'], e: '<strong>forêt</strong> : l\'accent remplace un s disparu, qu\'on retrouve dans <em>forestier</em>.', v: 'Le loup vit dans la forêt. Quelle est la bonne écriture du mot forêt ?' },
  { q: 'Quelle est la bonne écriture ?<br>Le roi habite un …', r: 'château', f: ['chateau', 'châtau'], e: '<strong>château</strong> : l\'accent remplace le s de l\'ancien mot <em>chastel</em> (en latin <em>castellum</em>).', v: 'Le roi habite un château. Quelle est la bonne écriture du mot château ?' },
  { q: 'Quelle est la bonne écriture ?<br>Maman a fait un …', r: 'gâteau', f: ['gateau', 'gâtau'], e: 'On écrit <strong>gâteau</strong> : un accent circonflexe sur le a, et <strong>eau</strong> à la fin.', v: 'Maman a fait un gâteau. Quelle est la bonne écriture du mot gâteau ?' },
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
const fabriqueMots = (L) => L.map(([w, ph, e, dur, aussi]) => {
  const phrase = ph.replace('~', w).replace(/^./, (c) => c.toUpperCase());
  return {
    mot: true, r: w, aussi, n: dur ? 1 : 0,
    q: `Écris le mot que tu entends :<br><span class="mm-dictee">${ph.replace('~', T).replace(/^(<span[^>]*>…<\/span>)/, '$1')}</span>`,
    v: `${w}. ${phrase} ${w}.`, dire: `${w}. ${phrase} ${w}.`,
    e: `${phrase.replace(w, `<strong>${w}</strong>`).replace(/<strong>([^<]*)<\/strong>/, '<strong>$1</strong>')}<br>${e}`,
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
  QX('Le nom formé sur <strong>admettre</strong>, c\'est…', 'admission', ['admition', 'admision'], 'Les verbes en <strong>-mettre</strong> donnent des noms en <strong>-mission</strong> : <em>admettre → admission, permettre → permission, émettre → émission</em>.'),
  QX('Le nom formé sur <strong>permettre</strong>, c\'est…', 'permission', ['permition', 'permision'], '<em>permettre → permission</em>, avec <strong>ssion</strong>.'),
  QX('Le nom formé sur <strong>inventer</strong>, c\'est…', 'invention', ['invension', 'inventtion'], 'Les verbes en <strong>-ter</strong> donnent souvent des noms en <strong>-tion</strong> : <em>inventer → invention, adopter → adoption</em>. Le t de la famille reste.'),
  QX('Le nom formé sur <strong>discuter</strong>, c\'est…', 'discussion', ['discution', 'discusion'], 'Exception à retenir : <em>discuter → discussion</em>, avec <strong>ssion</strong>.', 1),
  QX('Le nom formé sur <strong>beau</strong>, qui désigne la qualité, c\'est…', 'beauté', ['beautée', 'beautez'], 'Le suffixe <strong>-té</strong> forme des noms féminins qui se terminent par <strong>é</strong> sans e : <em>beauté, bonté, liberté</em> (sauf les noms de contenu : <em>une pelletée, une assiettée</em>).'),
  QX('Le nom formé sur <strong>libre</strong>, c\'est…', 'liberté', ['libertée', 'librété'], 'Les noms en <strong>-té</strong> s\'écrivent sans e final : <em>liberté, fierté, santé</em>.'),
  QX('L\'adverbe formé sur <strong>doux</strong>, c\'est…', 'doucement', ['doussement', 'doucemment'], 'On forme l\'adverbe sur le <strong>féminin</strong> de l\'adjectif : <em>douce</em> + <strong>-ment</strong> = <em>doucement</em>.'),
  QX('L\'adverbe formé sur <strong>vrai</strong>, c\'est…', 'vraiment', ['vraiement', 'vrément'], 'Après une voyelle, on ajoute <strong>-ment</strong> au masculin : <em>vrai → vraiment, poli → poliment</em>.', 1),
  QX('L\'adverbe formé sur <strong>lent</strong>, c\'est…', 'lentement', ['lentment', 'lentemment'], 'Sur le féminin <em>lente</em> + <strong>-ment</strong> : <em>lentement</em>.'),
  QX('L\'appareil qui sert à arroser, c\'est un…', 'arrosoir', ['arrosoire', 'arroseur'], 'Les noms masculins en <strong>-oir</strong> (des objets) s\'écrivent sans e : <em>arrosoir, couloir, tiroir, miroir</em>. Exceptions : <em>un laboratoire, un répertoire</em>…', 1),
  QX('La femme qui chante, c\'est une…', 'chanteuse', ['chanteure', 'chanteuze'], 'Le féminin de <strong>-eur</strong> est souvent <strong>-euse</strong> : <em>chanteur → chanteuse, danseur → danseuse</em>.'),
  QX('Celui qui conduit, c\'est un…', 'conducteur', ['conduiseur', 'conducteure'], '<em>conduire</em> vient du latin <em>conducere</em> : <strong>conducteur</strong>, comme <em>conduction</em>. Le c latin réapparaît !', 1),
  /* v5 : ajouts pour arriver à une trentaine de questions */
  QX("Le contraire de <strong>patient</strong>, c'est…", "impatient", ["inpatient", "imppatient"], "<strong>in-</strong> devient <strong>im-</strong> devant p : <strong>impatient</strong>, comme <em>impossible</em>.", 0),
  QX("Le contraire de <strong>logique</strong>, c'est…", "illogique", ["inlogique", "ilogique"], "<strong>in-</strong> devient <strong>il-</strong> devant un l : deux l, comme <em>illisible</em>.", 1),
  QX("Le contraire de <strong>responsable</strong>, c'est…", "irresponsable", ["inresponsable", "iresponsable"], "<strong>in-</strong> devient <strong>ir-</strong> devant un r : deux r, comme <em>irréel</em>.", 1),
  QX("<em>a</em> + <em>firmer</em> (rendre ferme) donne…", "affirmer", ["afirmer", "acfirmer"], "Le préfixe latin <em>ad-</em> devient <strong>af-</strong> devant un f : <strong>affirmer</strong>, <em>affronter</em>, <em>affaiblir</em>.", 1),
  QX("Le nom formé sur <strong>transmettre</strong>, c'est…", "transmission", ["transmition", "transmision"], "Les verbes en <em>-mettre</em> donnent des noms en <strong>-mission</strong> : <em>permettre, permission</em>.", 1),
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
  QX('<strong>Orthographe</strong> : <em>orthos</em> veut dire…', 'droit, correct', ['rapide', 'beau'], 'L\'orthographe est l\'écriture correcte. On retrouve <em>orthos</em> dans <em>orthophoniste</em> (qui aide à bien parler) et <em>orthodontiste</em> (qui redresse les dents).'),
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
  QX("Le nom formé sur <strong>patient</strong>, c'est…", "patience", ["patiance", "pacience"], "<em>-ent</em> donne <strong>-ence</strong> : patient → patience, prudent → prudence.", 0),
  QX("Le nom formé sur <strong>élégant</strong>, c'est…", "élégance", ["élégence", "élégançe"], "<em>-ant</em> donne <strong>-ance</strong> : élégant → élégance, puissant → puissance.", 0),
  QX("Le nom formé sur <strong>différent</strong>, c'est…", "différence", ["différance", "diférence"], "<em>-ent</em> → <strong>-ence</strong>.", 0),
  QX("Le nom formé sur <strong>ignorant</strong>, c'est…", "ignorance", ["ignorence", "ignorançe"], "<em>-ant</em> → <strong>-ance</strong>.", 0),
  QX("L'adverbe formé sur <strong>prudent</strong>, c'est…", "prudemment", ["prudament", "prudamment"], "Adjectif en <em>-ent</em> → adverbe en <strong>-emment</strong> (qui se dit « -amment »).", 0),
  QX("L'adverbe formé sur <strong>courant</strong>, c'est…", "couramment", ["couremment", "courament"], "Adjectif en <em>-ant</em> → adverbe en <strong>-amment</strong>.", 0),
  QX("L'adverbe formé sur <strong>évident</strong>, c'est…", "évidemment", ["évidamment", "évidement"], "<em>-ent</em> → <strong>-emment</strong>.", 0),
  QX("L'adverbe formé sur <strong>bruyant</strong>, c'est…", "bruyamment", ["bruyemment", "bruyament"], "<em>-ant</em> → <strong>-amment</strong>.", 1),
  QX("L'adverbe formé sur <strong>gentil</strong>, c'est…", "gentiment", ["gentillement", "gentilment"], "Exception à retenir : <strong>gentiment</strong>, sans l.", 1),
  QX("L'adverbe formé sur <strong>vrai</strong>, c'est…", "vraiment", ["vraiement", "vraiemment"], "Après une voyelle, le e du féminin disparaît : <em>vraiment, poliment, joliment</em>.", 0),
  QX("L'adverbe formé sur <strong>énorme</strong>, c'est…", "énormément", ["énormement", "énormémment"], "Quelques adverbes prennent <strong>-ément</strong> : <em>énormément, précisément, profondément</em>.", 1),
  QX("Le nom formé sur <strong>agresser</strong>, c'est…", "agression", ["agrétion", "agréssion"], "Verbe en <em>-sser</em> → nom en <strong>-ssion</strong> : <em>agresser, agression ; discuter</em> fait pourtant <em>discussion</em>.", 0),
  QX("Le nom formé sur <strong>réfléchir</strong>, c'est…", "réflexion", ["réflection", "réfléction"], "On écrit <strong>réflexion</strong> avec x, comme <em>flexion, connexion</em>.", 1),
  QX("Le nom formé sur <strong>expliquer</strong>, c'est…", "explication", ["explicasion", "explicassion"], "<strong>-tion</strong>, comme presque tous les noms en <em>-ication</em>.", 0),
  QX("Le nom formé sur <strong>exploser</strong>, c'est…", "explosion", ["explotion", "explossion"], "Verbe en <em>-oser</em> → nom en <strong>-osion</strong> : <em>exploser, explosion</em>.", 0),
  QX("Le nom formé sur <strong>inscrire</strong>, c'est…", "inscription", ["inscripsion", "inscrition"], "<em>inscrire, inscrit</em> : on entend le t dans <em>inscription</em>.", 1),
  QX("Les noms en <strong>-eur</strong> (la peur, la couleur, la douleur)…", "n'ont pas de e final, sauf l'heure, la demeure et le beurre", ["ont toujours un e final", "prennent un s"], "<em>la peur, la valeur, le bonheur</em> ; exceptions : <em>heure, demeure, beurre</em>.", 0),
  QX("On écrit…", "un travail, une trouvaille", ["un travaille, une trouvail", "un travaile, une trouvaile"], "Les noms masculins en [aj] s'écrivent <strong>-ail</strong> ; les féminins <strong>-aille</strong>.", 0),
  QX("On écrit…", "un réveil, une abeille", ["un réveille, une abeil", "un réveile, une abeile"], "Masculin <strong>-eil</strong>, féminin <strong>-eille</strong> (même chose : <em>un fauteuil, une feuille</em>).", 0),
  QX("On écrit…", "un fauteuil, une feuille", ["un fauteuille, une feuil", "un fauteil, une feuile"], "Masculin <strong>-euil</strong>, féminin <strong>-euille</strong>.", 0),
  QX("Le nom féminin formé sur <strong>sincère</strong>, c'est…", "sincérité", ["sincéritée", "sincèrité"], "Les noms féminins en <strong>-té</strong> et <strong>-tié</strong> n'ont pas de e final (sauf la dictée, la montée, la pâtée…).", 0),
  QX("Quel nom en -té prend un e final ?", "la dictée", ["la bonté", "la liberté"], "Les noms en <em>-tée</em> désignent souvent un contenu ou une action : <em>la dictée, la montée, la portée, une assiettée</em>.", 1),
  QX("On écrit…", "un trottoir, une baignoire", ["un trottoire, une baignoir", "un trotoir, une baignoir"], "Les noms masculins en [war] finissent par <strong>-oir</strong>, les féminins par <strong>-oire</strong> (avec des exceptions : <em>un laboratoire</em>).", 0),
  QX("Quel nom masculin s'écrit avec -oire ?", "un laboratoire", ["un couloir", "un miroir"], "Exceptions masculines en <strong>-oire</strong> : <em>laboratoire, observatoire, répertoire, territoire, mémoire</em> (un mémoire).", 1),
  QX("Le nom formé sur <strong>maigre</strong>, c'est…", "maigreur", ["maigreure", "maigrer"], "Le suffixe <strong>-eur</strong> de qualité : <em>maigreur, largeur, douceur</em>.", 0),
  QX("Les noms en <strong>-ure</strong> (la peinture, l'écriture)…", "ont toujours un e final", ["n'ont jamais de e final", "prennent un s"], "<em>la peinture, la nature, la voiture, un murmure</em> : toujours <strong>-ure</strong>.", 1),
  QX("Le nom formé sur <strong>lent</strong> avec le suffixe -eur, c'est…", "lenteur", ["lanteur", "lenteure"], "<em>lent → lenteur</em> : le radical garde son e.", 0),
  QX("Le nom formé sur <strong>noble</strong>, c'est…", "noblesse", ["noblèsse", "noblaisse"], "Suffixe <strong>-esse</strong> : <em>noblesse, sagesse, jeunesse</em>, sans accent devant ss.", 0),
  QX("Le nom formé sur <strong>espérer</strong>, c'est…", "espérance", ["espérence", "espérançe"], "Verbe → nom en <strong>-ance</strong> : <em>espérer, espérance ; naître, naissance</em>.", 1),
  QX("Le nom formé sur <strong>violent</strong>, c'est…", "violence", ["violance", "viollence"], "<em>-ent</em> → <strong>-ence</strong>, comme <em>patient, patience</em>.", 1),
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
   LES TEXTES À CORRIGER (comme les textes de Steinbeck de Stéphane, mais d'après des œuvres du domaine public)
   [[forme fautive|bonne forme|code de la règle]] : la faute glissée dans le texte, sa correction (étiquette verte)
   et la règle qu'elle enfreint (étiquette rouge, voir REGLES).
   ============================================================ */
const TEXTES_CORRIGE = {
  ce: [
    { titre: 'Le Petit Chaperon rouge', source: 'd\'après Charles Perrault, <em>Contes</em> (1697)',
      texte: `Il était une fois une petite fille que tout le monde aimait. Sa grand-mère lui [[à|a|H]] fait un joli chaperon rouge, et depuis, on l'appelle le Petit Chaperon rouge. Un jour, sa mère lui dit : « Va voir ta grand-mère, elle [[et|est|H]] malade. Porte-lui cette galette [[est|et|H]] ce petit pot de beurre. » La petite fille part aussitôt. Dans le bois, elle rencontre le loup, qui voudrait bien la [[mangé|manger|R1]]. Mais il n'ose pas, car des bûcherons [[travaille|travaillent|R2]] tout près. « Où vas-tu ? » demande-t-il. « Je vais chez ma grand-mère, après les [[maison|maisons|R3]] du village. » La petite fille s'amuse à courir après les [[papillon|papillons|R3]] et accroche des fleurs dans [[ces|ses|R5]] cheveux. Pendant ce temps, le loup [[à|a|H]] couru jusqu'à la maison. Il [[frappes|frappe|R2]] à la porte : toc, toc !` },
    { titre: 'La Chèvre de monsieur Seguin', source: 'd\'après Alphonse Daudet, <em>Lettres de mon moulin</em> (1869)',
      texte: `Monsieur Seguin n'a pas de chance avec [[ces|ses|R5]] chèvres : elles s'en vont toutes dans la montagne, et le loup les mange. Alors il achète une [[petit|petite|R3]] chèvre toute jeune, Blanquette. Elle [[à|a|H]] des yeux doux et des cornes [[noire|noires|R3]]. Monsieur Seguin l'attache dans un pré, derrière la maison. Au début, Blanquette [[et|est|H]] contente. Elle broute l'herbe et elle [[joues|joue|R2]] avec le chien. Mais un jour, elle regarde la montagne et pense : « Là-haut, les chèvres [[son|sont|H]] libres ! Moi aussi, je veux [[allé|aller|R1]] dans la montagne. » Un soir, monsieur Seguin a [[oublier|oublié|R1]] de bien fermer la porte. Blanquette s'échappe. Dans la montagne, les fleurs et les grands arbres lui [[fais|font|R2]] fête.` },
    { titre: 'La poupée de cire', source: 'd\'après la comtesse de Ségur, <em>Les Malheurs de Sophie</em> (1858)',
      texte: `Quand Sophie avait quatre ans, sa maman lui [[à|a|H]] offert une poupée de cire, avec des joues [[rose|roses|R3]] et de [[beau|beaux|R3]] yeux bleus. Sophie l'aime beaucoup : elle aime la [[promené|promener|R1]] dans le jardin. Un jour d'été, Sophie se dit : « Ma poupée [[à|a|H]] froid, elle [[et|est|H]] toute pâle. » Elle l'installe au soleil, près de la fenêtre. Mais la cire fond ! Les yeux de la poupée [[tombe|tombent|R2]] et [[ces|ses|R5]] joues coulent. Sophie pleure. Sa maman lui explique : « Tu as voulu la [[chauffé|chauffer|R1]], mais la cire ne [[supportes|supporte|R2]] pas la chaleur. »` },
    { titre: 'Le Corbeau et le Renard', source: 'd\'après Jean de La Fontaine, <em>Fables</em> (1668)',
      texte: `Un corbeau [[et|est|H]] perché sur un arbre. Dans son bec, il tient un fromage très [[odorante|odorant|R3]]. Un renard [[passes|passe|R2]] par là. L'odeur du fromage lui [[donnes|donne|R2]] faim, et il voudrait bien le [[mangé|manger|R1]]. Alors il dit au corbeau : « Bonjour, monsieur du Corbeau ! Que vous êtes joli ! Vos plumes [[son|sont|H]] magnifiques. Si votre chant ressemble à vos [[belle|belles|R3]] plumes, vous êtes le roi de la forêt ! » Le corbeau, tout fier, ouvre le bec pour chanter, et laisse tomber le fromage. Le renard l'attrape et s'en va en léchant [[ces|ses|R5]] babines. Le corbeau [[à|a|H]] compris la leçon. Il a [[jurer|juré|R1]], mais un peu tard, qu'on ne l'y prendrait plus.` },
  ],
};

/* CM1 – CM2 : quinze fautes par texte */
TEXTES_CORRIGE.cm = [
  { titre: 'Le pari de Phileas Fogg', source: 'd\'après Jules Verne, <em>Le Tour du monde en quatre-vingts jours</em> (1872)',
    texte: `En 1872, à Londres, vivait un gentleman très [[ponctuelle|ponctuel|R3]] nommé Phileas Fogg. Chaque jour, il [[ce|se|R4]] levait à huit heures, déjeunait à son club et jouait aux cartes avec [[ces|ses|R5]] amis. Un soir, ceux-ci [[discutait|discutaient|R2]] d'un vol commis à la Banque d'Angleterre. « Le voleur [[à|a|H]] fui à l'étranger, dit l'un d'eux. La Terre est si grande qu'on ne le [[retrouveras|retrouvera|R2]] jamais. — Elle n'est plus si grande, répondit Fogg. On peut en faire le tour en quatre-vingts jours. » Ses amis éclatèrent de rire : « [[S'est|C'est|R5]] impossible ! » Mais Fogg tint bon : « Je [[partirais|partirai|R7]] ce soir même. » Il rentra chez lui et prévint son nouveau domestique, Passepartout, qui rêvait d'une vie [[calmes|calme|R3]]. Une heure plus tard, les deux hommes étaient déjà [[installé|installés|R9]] dans le train. Passepartout portait un sac [[remplit|rempli|R8]] de billets de banque. Il fallait [[traversé|traverser|R1]] la France, l'Italie, puis la mer jusqu'en Égypte. Fogg restait calme : il savait [[ou|où|H]] il allait. Mais derrière eux, un policier, l'inspecteur Fix, les [[suivaient|suivait|R2]] en secret. Il [[pensé|pensait|R1]] que Fogg était le voleur de la banque !` },
  { titre: 'Rémi et Vitalis', source: 'd\'après Hector Malot, <em>Sans famille</em> (1878)',
    texte: `Rémi [[à|a|H]] huit ans quand il apprend que mère Barberin n'est pas sa vraie mère. Son mari, de retour de Paris, [[décides|décide|R2]] de le vendre à un vieux musicien, Vitalis. Vitalis voyage avec trois chiens et un singe : Capi, Zerbino, Dolce et Joli-Cœur. Ces animaux [[savant|savants|R3]] font des tours sur les places des villages. Rémi doit [[quitté|quitter|R1]] la maison où il a grandi. Il [[ce|se|R4]] retourne une dernière fois pour regarder le village. Ses yeux [[son|sont|H]] pleins de larmes. Sur la route, Vitalis lui apprend à lire. « Un jour, je [[saurais|saurai|R7]] lire aussi bien que vous », promet Rémi. Capi, le plus intelligent des chiens, [[deviens|devient|R2]] vite son meilleur ami. Le soir, les voyageurs dorment dans des granges [[glacés|glacées|R3]]. Une nuit d'hiver, Zerbino et Dolce sont [[parti|partis|R9]] dans la forêt, et les loups les ont [[dévoré|dévorés|R9]]. Rémi pleure longtemps [[ces|ses|R5]] compagnons. Joli-Cœur tombe malade et Vitalis essaie de le [[soigné|soigner|R1]], mais le petit singe, qui [[tremblaient|tremblait|R2]] de froid, meurt quelques jours plus tard. Il ne reste plus que Capi, Vitalis et Rémi, [[seul|seuls|R3]] sur les routes.` },
  { titre: 'Mowgli', source: 'd\'après Rudyard Kipling, <em>Le Livre de la jungle</em> (1894)',
    texte: `Un soir, dans les collines de Seeonee, Père Loup [[ce|se|R4]] réveille. Tabaqui, le chacal, vient lui dire que Shere Khan, le tigre, [[chassent|chasse|R2]] près de là. Soudain, un petit d'homme tout nu, qui sait à peine [[marché|marcher|R1]], entre dans la caverne. Il n'a pas peur des loups : il [[ce|se|R4]] blottit contre les louveteaux. Mère Louve le regarde avec tendresse : « Il est si petit et si [[courageuse|courageux|R3]] ! » Shere Khan arrive et réclame l'enfant : « [[S'est|C'est|R5]] ma proie ! » Mère Louve refuse : « Il [[vivras|vivra|R2]] avec nous ! » On l'appelle Mowgli, la grenouille, parce qu'il n'a pas de poils. Baloo, l'ours brun, lui [[apprends|apprend|R2]] la loi de la jungle, et Bagheera, la panthère [[noir|noire|R3]], le protège. Les années passent. Mowgli et ses frères loups [[son|sont|H]] devenus inséparables. Mais Shere Khan n'a pas [[oublier|oublié|R1]] le petit d'homme. « Un jour, je [[mangerais|mangerai|R7]] cet enfant », répète-t-il. Mowgli, lui, [[à|a|H]] appris à se servir de la Fleur Rouge, le feu. Le jour où les loups qui l'avaient [[accueillis|accueilli|R9]] veulent le chasser, il brandit une branche [[enflammé|enflammée|R3]].` },
  { titre: 'Le secret de maître Cornille', source: 'd\'après Alphonse Daudet, <em>Lettres de mon moulin</em> (1869)',
    texte: `Autrefois, le pays [[été|était|R1]] rempli de moulins à vent. De partout, les paysans [[apportait|apportaient|R2]] leur blé aux meuniers. Mais un jour, des Parisiens ont [[installer|installé|R1]] une minoterie à vapeur, et les moulins se sont [[arrêté|arrêtés|R9]] les uns après les autres. Seul celui de maître Cornille [[continuaient|continuait|R2]] de tourner. « [[S'est|C'est|R5]] mon secret », disait le vieux meunier, qui [[ce|se|R4]] méfiait de tout le monde. Un jour, Vivette, sa petite-fille, et son amoureux [[son|sont|H]] montés au moulin. Ils [[on|ont|H]] trouvé la porte fermée et sont [[entré|entrés|R9]] par la fenêtre. Dans le moulin, il n'y avait pas un grain de blé : seulement des sacs [[remplit|remplis|R8]] de plâtre. Le pauvre homme faisait tourner [[ces|ses|R5]] ailes à vide pour sauver l'honneur du moulin. Le soir même, chacun [[apportaient|apportait|R2]] son blé chez maître Cornille. En voyant arriver les ânes [[chargé|chargés|R3]] de sacs, le vieux meunier se mit à pleurer de joie : « Je [[travaillerais|travaillerai|R7]] jusqu'à ma mort ! »` },
];

/* v6 : les textes à corriger de 6e – 5e (dix-huit fautes chacun, sur les dix règles) */
TEXTES_CORRIGE['65'] = [
  { titre: "Cosette dans la forêt", source: "d'après Victor Hugo, <em>Les Misérables</em> (1862)",
    texte: `C'était un soir d'hiver, à Montfermeil. La Thénardier [[à|a|H]] ordonné à la petite Cosette d'aller [[cherché|chercher|R1]] de l'eau à la source, au fond du bois. L'enfant, qui n'avait que huit ans, [[tremblaient|tremblait|R2]] de peur, mais elle n'osa rien dire. Elle prit le seau, plus grand qu'elle, et sortit dans la nuit [[noir|noire|R3]]. Au bout du village, les dernières lumières [[disparaissait|disparaissaient|R2]]. Cosette entra dans la forêt. Les arbres [[ce|se|R4]] penchaient sur elle comme des géants. Elle [[marchais|marchait|R2]] vite, sans regarder derrière elle. Elle arriva enfin à la source, [[rempli|remplit|R8]] le seau et voulut le [[soulevé|soulever|R1]]. Il était si lourd qu'elle devait s'arrêter tous les dix pas. « Il faut que je [[rentrerai|rentre|R10]] vite », pensait-elle. Soudain, une main saisit l'anse du seau. C'était un homme [[grande|grand|R3]], [[vêtus|vêtu|R9]] d'une redingote jaune. Il [[pris|prit|R8]] le seau sans rien dire. Cosette leva vers lui des yeux pleins de [[larme|larmes|R6]]. « Je le [[porterais|porterai|R7]] jusque chez toi », dit l'homme. Ils [[son|sont|H]] alors repartis ensemble vers l'auberge, où la petite fille [[été|était|R1]] si malheureuse. Cet homme, [[s'était|c'était|R5]] Jean Valjean.` },
  { titre: "D'Artagnan à Meung", source: "d'après Alexandre Dumas, <em>Les Trois Mousquetaires</em> (1844)",
    texte: `Au mois d'avril, un jeune Gascon de dix-huit ans [[arrivais|arrivait|R2]] à Meung sur un vieux cheval jaune. Il s'appelait d'Artagnan. Son père lui [[avais|avait|R2]] donné quinze écus, ce cheval et une lettre pour M. de Tréville, le capitaine des mousquetaires du roi. Devant l'auberge, un gentilhomme [[ce|se|R4]] moqua de son cheval. D'Artagnan, qui était [[fière|fier|R3]] et prompt à se fâcher, tira son épée : « Vous allez [[regretté|regretter|R1]] vos paroles ! » Mais les valets de l'auberge [[frappa|frappèrent|R2]] le jeune homme, qui reçut une pluie de [[coup|coups|R6]] et tomba évanoui. Quand il revint à lui, l'inconnu était [[partit|parti|R8]], et la lettre avait [[disparue|disparu|R9]]. Fou de rage, d'Artagnan jura de [[retrouvé|retrouver|R1]] cet homme : « Le jour où je le [[trouverais|trouverai|R7]], il faudra qu'il me [[rend|rende|R10]] cette lettre ! » Il reprit la route de Paris avec [[ces|ses|R5]] quinze écus et son cheval aux couleurs [[étrange|étranges|R3]]. Le voyage [[à|a|H]] duré plusieurs jours. Arrivé à Paris, il vendit le cheval et [[ce|se|R4]] présenta chez M. de Tréville. Dans l'antichambre, des mousquetaires riaient et se battaient pour s'amuser. [[Quand|Quant|H]] à d'Artagnan, il n'avait jamais rien vu de pareil : il resta [[figer|figé|R1]] d'admiration.` },
  { titre: "Ulysse et le Cyclope", source: "d'après Homère, <em>L'Odyssée</em>",
    texte: `Après la guerre de Troie, Ulysse et [[ces|ses|R5]] compagnons [[naviguait|naviguaient|R2]] vers Ithaque. Un jour, ils abordèrent une île [[inconnu|inconnue|R3]]. Ils entrèrent dans une grotte pleine de [[fromage|fromages|R6]] et d'agneaux. [[S'était|C'était|R5]] la grotte du Cyclope Polyphème, un géant qui n'avait qu'un œil au milieu du front. Le soir, le monstre [[rentras|rentra|R2]] avec son troupeau et ferma l'entrée avec un énorme rocher. « Qui es-tu ? demanda-t-il. — Je m'appelle Personne », répondit Ulysse, qui [[avais|avait|R2]] déjà un plan. Il offrit au géant un vin très fort. Le Cyclope [[bu|but|R8]] tout le tonneau et s'endormit. Alors Ulysse prit un pieu qu'il avait [[durcit|durci|R8]] dans le feu et l'enfonça dans l'œil du monstre. Polyphème poussa un cri terrible. Les autres Cyclopes accoururent : « Qui t'attaque ? — Personne ! » Ils [[ce|se|R4]] moquèrent de lui et repartirent. Le lendemain, les Grecs, [[caché|cachés|R9]] sous le ventre des moutons, réussirent à sortir de la grotte. Ils [[on|ont|H]] couru jusqu'au bateau. Le géant voulait les [[empêché|empêcher|R1]] de fuir : il [[lancé|lançait|R1]] d'énormes rochers sur la mer [[agité|agitée|R3]]. Ulysse lui cria : « [[Ou|Où|H]] sont tes moutons, Polyphème ? Je [[raconterais|raconterai|R7]] partout ma victoire ! » Alors le Cyclope pria son père Poséidon pour qu'Ulysse ne [[revoit|revoie|R10]] jamais sa patrie.` },
  { titre: "La carte au trésor", source: "d'après Robert Louis Stevenson, <em>L'Île au trésor</em> (1883)",
    texte: `Je m'appelle Jim Hawkins. Mes parents [[tenait|tenaient|R2]] l'auberge de l'Amiral Benbow, au bord de la mer. Un jour, un vieux marin arriva avec un lourd coffre. Il [[passais|passait|R2]] ses journées à surveiller la route et à chanter des chansons de [[pirate|pirates|R6]]. Il me payait pour que je [[guettais|guette|R10]] un marin à une jambe. Un soir, des hommes [[menaçant|menaçants|R3]] vinrent le chercher, et le vieux capitaine mourut de peur. Ma mère et moi, nous avons [[ouverts|ouvert|R9]] son coffre. Au fond, il y avait un paquet. [[S'était|C'était|R5]] une carte : celle de l'île où le terrible pirate Flint avait [[cachée|caché|R9]] son trésor. Le docteur Livesey et le chevalier Trelawney [[décida|décidèrent|R2]] d'armer un navire, et je partis avec eux comme mousse. Le cuisinier du bord, John Silver, [[été|était|R1]] un homme aimable, qui marchait avec une béquille et portait un perroquet sur [[sont|son|H]] épaule. Un soir, caché dans un tonneau de [[pomme|pommes|R6]], j'entendis Silver [[parlé|parler|R1]] avec des marins. Il voulait [[ce|se|R4]] révolter et s'emparer du trésor ! Je [[comprit|compris|R2]] que nous étions en danger. Si on me découvrait, je [[serai|serais|R7]] perdu. Silver [[pris|prit|R8]] une pomme dans le tonneau sans me voir. Il fallait prévenir le capitaine, mais [[ou|où|H]] le trouver sans être vu ?` },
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
    { q: 'Un mot <strong>invariable</strong>, c\'est un mot qui…', r: 'ne change jamais d\'écriture', f: ['change au pluriel', 'change au féminin'], e: '<em>toujours, beaucoup, avec, très, jamais</em> : ils s\'écrivent toujours de la même façon. Il faut les apprendre par cœur.' },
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

function questionsQuiz(cle, n) {
  return shuffle(QUIZ[cle]).slice(0, n).map((x) => {
    const base = { enonce: `<span class="mm-cours">Question de cours</span>${x.q.replace(/…/, '<span class="mm-trou">…</span>')}`, voix: x.v || x.q.replace(/…/g, ''), explication: x.e, notion: NOTION_QUIZ[cle], court: x.q.replace(/<[^>]+>/g, '') };
    return { ...base, choix: shuffle([x.r, ...x.f]).map((v) => ({ v, html: v })), bonne: x.r, rep: x.r };
  });
}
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
    const m = morceau.match(/^\[\[([^|]+)\|([^|]+)\|([^\]]+)\]\]$/);
    if (m) { L.push({ mot: true, t: m[1], faute: { bonne: m[2], code: m[3] } }); return; }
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
    const lab = (cl, txt, ok) => `<span class="co-lab ${cl}${ok ? '' : ' corrige'}">${esc(txt)}</span>`;
    return `<span class="co-mot${r.revele ? ' revele' : ''}">${r.corr ? lab('vert', t.faute.bonne, r.corrOk) : '<span class="co-lab vide"></span>'}<span class="co-w fait${r.corr ? ' barre' : ''}" data-i="${i}">${esc(t.t)}</span>${r.regle ? lab('rouge', REGLES[t.faute.code].court, r.regleOk) : '<span class="co-lab vide"></span>'}</span>`;
  }).join('');
  const trouvees = Object.values(R).filter((r) => r.trouve).length;
  $('nat-sentence').innerHTML = `<span class="co-titre">${esc(CO.T0.titre)} <span class="co-source">${CO.T0.source}</span></span><span class="co-texte">${html}</span>`;
  $('nat-progress-label').textContent = `Fautes trouvées : ${trouvees} / ${CO.fautes.length}`;
  $('nat-score-label').textContent = `${fmtPts(game.score)} point${game.score > 1 ? 's' : ''}`;
  $('nat-progress-bar').style.width = `${(Object.keys(R).length / CO.fautes.length) * 100}%`;
  document.querySelectorAll('#nat-sentence .co-w:not(.fait)').forEach((w) => w.addEventListener('click', () => toucheMot(Number(w.dataset.i))));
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
  if (CO.fini || CO.etat !== 'cherche') return;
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
  $('mm-zone').innerHTML = `<p class="co-fautif">« ${esc(t.t)} » →</p>${champMot('mm-input', 'la bonne écriture')}<p id="mm-indice" class="mm-indice hidden" aria-live="polite"></p><button type="button" class="primary-button mm-valider" id="mm-valider">Valider ✓</button>`;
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
  $('nat-instruction').innerHTML = `${juste ? 'C\'est corrigé !' : `La bonne écriture est « ${esc(t.faute.bonne)} ».`} Quelle règle explique la faute (<span class="co-ex rouge">étiquette rouge</span>) ?`;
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
  CO.etat = 'cherche';
  if (Object.keys(CO.res).length >= CO.fautes.length && Object.values(CO.res).every((r) => r.regle)) { finCorrige(); return; }
  setTimeout(() => { if (CO && !CO.fini && CO.etat === 'cherche') zoneCherche(); }, pts === 1 ? 900 : 1400);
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
  $('nat-instruction').textContent = 'Le texte est corrigé.';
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
  $('nat-ready-explanation').innerHTML = e.consigne || '';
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
  const q = game.questions[game.index];
  game.essais = 0; game.repondu = false;
  $('nat-sentence').innerHTML = `<span class="mm-enonce">${nbspFr(q.enonce)}</span>${q.figure ? `<span class="mm-figure">${q.figure}</span>` : ''}`;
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
      <button type="button" class="secondary-button mm-reecoute" id="mm-reecoute">🔊 Réécouter le mot</button>
      <button type="button" class="primary-button mm-valider" id="mm-valider">Valider ✓</button>`;
    const inp = $('mm-input');
    inp.value = '';
    brancheAccents(inp);
    const dis = () => { const prev = volumeLevel; if (!volumeLevel) volumeLevel = 3; speak(q.dire, 'femme', 'phrase'); volumeLevel = prev; };
    $('mm-reecoute').addEventListener('click', dis);
    $('mm-input-form').addEventListener('submit', (ev) => { ev.preventDefault(); valideSaisie(); });
    $('mm-valider').addEventListener('click', valideSaisie);
    setTimeout(dis, 350);
    if (window.matchMedia('(hover:hover)').matches) setTimeout(() => inp.focus(), 50);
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
    else { montreIndice(`Ce n'est pas « <strong>${esc(brut)}</strong> ». Écoute encore le mot, et réessaie !`); inp.select(); }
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
  $('nat-correction-details').innerHTML = nbspFr(q.explication);
  $('nat-correction').classList.remove('hidden');
  $('nat-verdict-square').className = `verdict-square ${juste ? (game.essais === 0 ? 'correct' : 'half') : 'wrong'}`;
  $('nat-score-label').textContent = scoreLabel(game.score);
  $('nat-next-button').textContent = game.index + 1 < game.questions.length ? 'Suivant →' : 'Voir mon score →';
  showCharacter(juste ? 'good' : 'bad');
  /* s'il y a une figure (souvent complétée par la correction), le sorcier la libère au bout de 4 secondes */
  if (q.figure || q.figureCorrection) retireSorcier(4000);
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
const explicationDite = () => voixMaths(String(game.questions[game.index]?.explication || '').replace(/<table[\s\S]*?<\/table>/g, ' ').replace(/•/g, ''));
function showCharacter(camp) {
  const corr = !$('nat-correction').classList.contains('hidden');
  if (!optSorciers(playerProfile)) {
    $('nat-character-stage').innerHTML = '';
    if (corr) speak(explicationDite(), 'femme', 'phrase');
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
  if (corr) speak(explicationDite(), 'femme', 'phrase', true);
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
    h += !avecMail.length ? '<p class="send-hint">Pour envoyer tes résultats, ajoute l\'adresse e-mail d\'un proche dans ta fiche (ci-dessus).</p>' : `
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
    try { await saveProfile(currentUser.uid, p); ok.textContent = 'Fiche enregistrée.'; ok.classList.remove('hidden'); setTimeout(() => $('profile-modal').classList.add('hidden'), 900); }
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
