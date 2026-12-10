// --- 1. Gestion de l'université (avec sauvegarde localStorage) ---
const selectUniv = document.getElementById("choix-univ");
const badgeUniv = document.getElementById("affichage-universite");
const formUniv = document.getElementById("form-universite");

const univSauvegardee = localStorage.getItem("uniaide_univ");
if (univSauvegardee) {
  selectUniv.value = univSauvegardee;
  badgeUniv.textContent = univSauvegardee;
}

formUniv.addEventListener("submit", function (e) {
  e.preventDefault();
  const nouvelleUniv = selectUniv.value;
  badgeUniv.textContent = nouvelleUniv;
  localStorage.setItem("uniaide_univ", nouvelleUniv);
});

// --- 2. Données initiales et persistance localStorage ---
const notesInitiales = [
  {
    cours: "8WEB101",
    titre: "Sémantique HTML et formulaires",
    contenu: "Utiliser header, main, section et footer plutôt que des div partout. Toujours associer un label à chaque input."
  },
  {
    cours: "8INF115",
    titre: "Rappel sur les boucles et tableaux",
    contenu: "for...of parcourt les valeurs d'un tableau, tandis que forEach exécute une fonction sur chaque élément."
  }
];

const sessionsInitiales = [
  {
    matiere: "8WEB101 - JavaScript DOM",
    format: "Groupé",
    lieu: "Campus (bibliothèque / salle)",
    date: "Mardi 16h30",
    inscrits: 2
  },
  {
    matiere: "Algorithmique",
    format: "Individuel",
    lieu: "En ligne",
    date: "Vendredi 10h00",
    inscrits: 0
  }
];

const forumsInitiaux = [
  {
    categorie: "Cours",
    cible: "8WEB101",
    question: "Quelle est la différence concrète entre Flexbox et CSS Grid ?",
    reponses: [
      "Flexbox gère une seule direction (ligne ou colonne), Grid gère les deux en même temps."
    ]
  },
  {
    categorie: "Professeur",
    cible: "Prof. Martin - Réseaux",
    question: "Est-ce que le fonctionnement du DNS (racine, TLD, autoritaire) est à connaître par cœur ?",
    reponses: [
      "Oui, surtout l'ordre de résolution et le rôle du cache avec le TTL."
    ]
  }
];

let notes = JSON.parse(localStorage.getItem("uniaide_notes")) || notesInitiales;
let sessions = JSON.parse(localStorage.getItem("uniaide_sessions")) || sessionsInitiales;
let forums = JSON.parse(localStorage.getItem("uniaide_forums")) || forumsInitiaux;

function sauvegarderTout() {
  localStorage.setItem("uniaide_notes", JSON.stringify(notes));
  localStorage.setItem("uniaide_sessions", JSON.stringify(sessions));
  localStorage.setItem("uniaide_forums", JSON.stringify(forums));
}

// --- 3. Affichage et ajout des Notes de cours ---
const conteneurNotes = document.getElementById("liste-notes");
const champFiltreNotes = document.getElementById("filtre-notes");

function afficherNotes(filtre = "") {
  conteneurNotes.textContent = "";
  const texteRecherche = filtre.toLowerCase();

  notes.forEach(function (note) {
    if (!note.cours.toLowerCase().includes(texteRecherche) && !note.titre.toLowerCase().includes(texteRecherche)) {
      return;
    }

    const carte = document.createElement("article");
    carte.className = "carte-item";

    const badge = document.createElement("span");
    badge.className = "etiquette";
    badge.textContent = note.cours;

    const titre = document.createElement("h3");
    titre.textContent = note.titre;

    const texte = document.createElement("p");
    texte.textContent = note.contenu;

    carte.appendChild(badge);
    carte.appendChild(titre);
    carte.appendChild(texte);
    conteneurNotes.appendChild(carte);
  });
}

document.getElementById("form-note").addEventListener("submit", function (e) {
  e.preventDefault();
  const cours = document.getElementById("note-cours").value.trim();
  const titre = document.getElementById("note-titre").value.trim();
  const contenu = document.getElementById("note-contenu").value.trim();

  notes.unshift({ cours, titre, contenu });
  sauvegarderTout();
  afficherNotes(champFiltreNotes.value);
  e.target.reset();
});

champFiltreNotes.addEventListener("input", function (e) {
  afficherNotes(e.target.value);
});

// --- 4. Affichage et création des Sessions de tutorat ---
const conteneurTutorat = document.getElementById("liste-tutorat");

function afficherSessions() {
  conteneurTutorat.textContent = "";

  sessions.forEach(function (session, index) {
    const carte = document.createElement("article");
    carte.className = "carte-item";

    const badge = document.createElement("span");
    badge.className = "etiquette";
    badge.textContent = session.format + " • " + session.lieu;

    const titre = document.createElement("h3");
    titre.textContent = session.matiere;

    const infos = document.createElement("p");
    infos.textContent = "Quand : " + session.date + " | Participants : " + session.inscrits;

    const btnRejoindre = document.createElement("button");
    btnRejoindre.type = "button";
    btnRejoindre.className = "btn-secondaire";
    btnRejoindre.textContent = "Rejoindre la séance";

    btnRejoindre.addEventListener("click", function () {
      sessions[index].inscrits += 1;
      sauvegarderTout();
      afficherSessions();
    });

    carte.appendChild(badge);
    carte.appendChild(titre);
    carte.appendChild(infos);
    carte.appendChild(btnRejoindre);
    conteneurTutorat.appendChild(carte);
  });
}

document.getElementById("form-tutorat").addEventListener("submit", function (e) {
  e.preventDefault();
  const matiere = document.getElementById("tut-matiere").value.trim();
  const format = document.getElementById("tut-format").value;
  const lieu = document.getElementById("tut-lieu").value;
  const date = document.getElementById("tut-date").value.trim();

  sessions.unshift({ matiere, format, lieu, date, inscrits: 1 });
  sauvegarderTout();
  afficherSessions();
  e.target.reset();
});

// --- 5. Affichage et gestion des Forums ---
const conteneurForums = document.getElementById("liste-forums");

function afficherForums() {
  conteneurForums.textContent = "";

  forums.forEach(function (sujet, index) {
    const bloc = document.createElement("article");
    bloc.className = "sujet-forum";

    const entete = document.createElement("p");
    const fort = document.createElement("strong");
    fort.textContent = "[" + sujet.categorie + " : " + sujet.cible + "] ";
    entete.appendChild(fort);
    entete.appendChild(document.createTextNode(sujet.question));

    const zoneReponses = document.createElement("div");
    zoneReponses.className = "liste-reponses";

    sujet.reponses.forEach(function (rep) {
      const itemRep = document.createElement("p");
      itemRep.className = "reponse-item";
      itemRep.textContent = rep;
      zoneReponses.appendChild(itemRep);
    });

    const formRep = document.createElement("form");
    formRep.className = "form-reponse";

    const inputRep = document.createElement("input");
    inputRep.type = "text";
    inputRep.placeholder = "Écrire une réponse d'aide...";
    inputRep.required = true;

    const btnRep = document.createElement("button");
    btnRep.type = "submit";
    btnRep.className = "btn-principal";
    btnRep.textContent = "Répondre";

    formRep.appendChild(inputRep);
    formRep.appendChild(btnRep);

    formRep.addEventListener("submit", function (e) {
      e.preventDefault();
      const texte = inputRep.value.trim();
      if (texte !== "") {
        forums[index].reponses.push(texte);
        sauvegarderTout();
        afficherForums();
      }
    });

    bloc.appendChild(entete);
    bloc.appendChild(zoneReponses);
    bloc.appendChild(formRep);
    conteneurForums.appendChild(bloc);
  });
}

document.getElementById("form-forum").addEventListener("submit", function (e) {
  e.preventDefault();
  const categorie = document.getElementById("forum-categorie").value;
  const cible = document.getElementById("forum-cible").value.trim();
  const question = document.getElementById("forum-question").value.trim();

  forums.unshift({ categorie, cible, question, reponses: [] });
  sauvegarderTout();
  afficherForums();
  e.target.reset();
});

// --- 6. Carte interactive des lieux d'étude (Leaflet) ---
const lieuxEtude = [
  {
    nom: "Bibliothèque Paul-Émile-Boulet (UQAC)",
    type: "Bibliothèque universitaire - Zones silencieuses et salles d'équipe",
    coords: [48.4196, -71.0525]
  },
  {
    nom: "Café Le Saint-Honoré",
    type: "Café calme - Prises électriques et Wi-Fi",
    coords: [48.4282, -71.0631]
  },
  {
    nom: "Bibliothèque de Chicoutimi",
    type: "Bibliothèque municipale - Grandes tables de travail",
    coords: [48.4265, -71.0588]
  }
];

const carte = L.map("carte-etude").setView([48.4225, -71.0570], 14);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap"
}).addTo(carte);

const listePoints = document.getElementById("liste-points-etude");

lieuxEtude.forEach(function (lieu) {
  const marqueur = L.marker(lieu.coords).addTo(carte);
  marqueur.bindPopup("<strong>" + lieu.nom + "</strong><br>" + lieu.type);

  const li = document.createElement("li");
  const titreLieu = document.createElement("strong");
  titreLieu.textContent = lieu.nom;
  const descLieu = document.createElement("p");
  descLieu.textContent = lieu.type;

  li.appendChild(titreLieu);
  li.appendChild(descLieu);

  li.addEventListener("click", function () {
    carte.setView(lieu.coords, 16);
    marqueur.openPopup();
  });

  listePoints.appendChild(li);
});

// Initialisation de l'affichage au chargement
afficherNotes();
afficherSessions();
afficherForums();