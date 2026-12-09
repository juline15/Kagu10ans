// Toutes les données de l'événement, au même endroit.
// Modifie ici les dates, les créneaux ou les textes : le site se met à jour tout seul.

export const event = {
  titre: "L'escape game des 10 ans de Kagu",
  debut: "samedi 19 février 2028",
  fin: "samedi 11 mars 2028",
  duree: "60 min",
  joueurs: "2 à 5",
  age: "Dès 8 ans",
  prix: "Gratuit",
};

// 13 jours d'ouverture : le samedi 19 février, puis du mercredi au samedi
export const jours = [
  "2028-02-19",
  "2028-02-23", "2028-02-24", "2028-02-25", "2028-02-26",
  "2028-03-01", "2028-03-02", "2028-03-03", "2028-03-04",
  "2028-03-08", "2028-03-09", "2028-03-10", "2028-03-11",
];

// 8 créneaux par jour : 60 min de jeu + 15 min pour remettre le parcours en place
export const creneaux = ["10:00", "11:15", "12:30", "13:45", "15:00", "16:15", "17:30", "18:45"];

export const villages = [
  {
    n: "01",
    kanji: "木",
    lecture: "ki",
    materiau: "Le bois",
    lieu: "L'atelier du menuisier",
    perso: "Maître Gorō, menuisier",
    citation: "Le shogun a fait brûler mes outils. Si vous voulez mon arc, montrez-moi que vous savez construire sans un seul clou.",
    savoir: "Le bois de kiri et les assemblages sans clou : un meuble japonais se démonte, se répare et dure des générations.",
    recompense: "L'arc",
  },
  {
    n: "02",
    kanji: "紙",
    lecture: "kami",
    materiau: "Le papier",
    lieu: "Le temple",
    perso: "Le moine Hōsen",
    citation: "Le shogun a interdit les prières. Je les cache désormais là où il ne regarde jamais : dans la lumière.",
    savoir: "Le papier washi, fait de fibres d'écorce : solide, il laisse passer une lumière douce.",
    recompense: "Le talisman",
  },
  {
    n: "03",
    kanji: "布",
    lecture: "nuno",
    materiau: "Le tissu",
    lieu: "L'auberge",
    perso: "Dame Sayo, aubergiste",
    citation: "Un voyageur arrive ce soir et il a laissé ses vœux pour sa chambre. Préparez-la comme il le souhaite.",
    savoir: "Le coton teint à l'indigo et les motifs traditionnels : au Japon, chaque motif porte un vœu.",
    recompense: "Le manteau d'indigo",
  },
  {
    n: "04",
    kanji: "鉄",
    lecture: "tetsu",
    materiau: "Le métal",
    lieu: "La forge",
    perso: "Tetsuo, forgeron",
    citation: "Le shogun a mêlé de faux métaux à mon fer. Apportez-moi seulement le vrai fer, et je forgerai votre sabre.",
    savoir: "La fonte de fer des théières tetsubin : elle garde la chaleur et dure toute une vie.",
    recompense: "Le sabre",
  },
  {
    n: "05",
    kanji: "土",
    lecture: "tsuchi",
    materiau: "La céramique",
    lieu: "La maison de thé",
    perso: "Dame Haru, maîtresse de thé",
    citation: "Les soldats du shogun ont brisé mon bol préféré et croient l'avoir détruit. Rendez-lui sa beauté.",
    savoir: "Le kintsugi répare à l'or : la cassure fait partie de l'histoire de l'objet. C'est l'esprit wabi-sabi.",
    recompense: "Le bol réparé",
  },
];

export const modes = [
  {
    nom: "Voyageur",
    jp: "旅人",
    pour: "Familles (dès 8 ans) et débutants",
    details: ["Un indice arrive tout seul après 4 minutes de blocage", "Des dessins sur les cartes pour vous guider", "Aucun piège en plus"],
  },
  {
    nom: "Samouraï",
    jp: "侍",
    pour: "Joueurs habitués des escape games",
    details: ["Chaque indice coûte du temps", "Seulement les kanji sur les cartes", "Un leurre de plus au temple et à la forge"],
  },
];

// Formate "2028-02-19" en { jour: "sam.", num: "19", mois: "févr." }
export function formatJour(iso) {
  const d = new Date(iso + "T12:00:00");
  return {
    jour: d.toLocaleDateString("fr-FR", { weekday: "short" }),
    num: d.toLocaleDateString("fr-FR", { day: "numeric" }),
    mois: d.toLocaleDateString("fr-FR", { month: "short" }),
    long: d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
  };
}
