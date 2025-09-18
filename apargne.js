const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const slidesContainer = document.querySelector('.slides');

let currentIndex = 0;
let autoSlide;

function showSlide(index) {
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;
  currentIndex = index;

  slidesContainer.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

function prevSlide() {
  showSlide(currentIndex - 1);
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    showSlide(i);
    resetAutoSlide();
  });
});

nextBtn.addEventListener('click', () => {
  nextSlide();
  resetAutoSlide();
});

prevBtn.addEventListener('click', () => {
  prevSlide();
  resetAutoSlide();
});

function startAutoSlide() {
  autoSlide = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
  clearInterval(autoSlide);
  startAutoSlide();
}

startAutoSlide();// --- Sélecteurs ---
const btnStart = document.getElementById('start');
const popupCreer = document.getElementById('popupDepot');
const inpuNOM = document.getElementById('nom');
const btnCARTE = document.getElementById('validerDepot');
const fermerCarte = document.getElementById('fermerPopup');

const boxCarte = document.getElementById('boxCarte');

const popupCarte = document.getElementById('popupDepotCarte');
const inputSOLDE = document.getElementById('montantDepotCarte');
const btnVadepot = document.getElementById('validerDepotCarte');
const btnNoDEPOT = document.getElementById('fermerPopupCarte');
const erreurDepotCarte = document.getElementById('erreurDepotCarte');
let para=document.getElementById('parat')
let cartes = []; // tableau global des cartes

// --- Fonction pour sauvegarder dans le localStorage ---
function saveLocalStorage() {
    localStorage.setItem('cartes', JSON.stringify(cartes));
}

// --- Fonction pour charger depuis le localStorage ---
function loadLocalStorage() {
    const data = localStorage.getItem('cartes');
    if (data) {
        cartes = JSON.parse(data);
        cartes.forEach(carte => createCardDOM(carte));
    }
}

// --- Fonction pour créer une carte dans le DOM ---
function createCardDOM(carte) {
  para.style.display='none'
    const newBOX = document.createElement('div');
    newBOX.classList.add('boxdiv');

    const titre = document.createElement('h1');
    titre.classList.add('titre');
    titre.innerText = "Epargne: " + carte.nom;

    const sepBOX = document.createElement('div');
    sepBOX.classList.add('sep');

    const btndep = document.createElement('button');
    btndep.classList.add('btn-dep');
    btndep.innerText = "Depot";

    const valSolde = document.createElement('p');
    valSolde.innerText = 'Solde: ' + carte.solde + " FCFA";

    sepBOX.appendChild(btndep);
    sepBOX.appendChild(valSolde);
    newBOX.appendChild(titre);
    newBOX.appendChild(sepBOX);

    // Historique déjà existant
    if (carte.historique && carte.historique.length > 0) {
        carte.historique.forEach(dep => {
            const ligne = document.createElement('div');
            ligne.classList.add('ligneHis');

            const regroupe = document.createElement('div');
            const spanDepot = document.createElement('span');
            spanDepot.innerText = 'Depot';
            const spanDate = document.createElement('span');
            spanDate.classList.add('date');
            spanDate.innerText = dep.date;
            regroupe.appendChild(spanDepot);
            regroupe.appendChild(spanDate);

            const spanMontant = document.createElement('span');
            spanMontant.innerText = dep.montant + " FCFA";

            ligne.appendChild(regroupe);
            ligne.appendChild(spanMontant);

            newBOX.appendChild(ligne);
        });
    }

    boxCarte.appendChild(newBOX);

    // --- Dépôt pour cette carte ---
    btndep.addEventListener('click', function () {
        popupCarte.classList.add('active');

        btnVadepot.onclick = function () {
            let montant = Number(inputSOLDE.value);
            if (!isNaN(montant) && montant > 0) {
                // --- Mise à jour du solde et historique ---
                carte.solde += montant;
                valSolde.innerText = 'Solde: ' + carte.solde + " FCFA";

                const now = new Date();
                const depEntry = { montant: montant, date: now.toLocaleString() };
                carte.historique.push(depEntry);

                // --- Ajouter ligne historique dans DOM ---
                const ligne = document.createElement('div');
                ligne.classList.add('ligneHis');

                const regroupe = document.createElement('div');
                const spanDepot = document.createElement('span');
                spanDepot.innerText = 'Depot';
                const spanDate = document.createElement('span');
                spanDate.classList.add('date');
                spanDate.innerText = depEntry.date;
                regroupe.appendChild(spanDepot);
                regroupe.appendChild(spanDate);

                const spanMontant = document.createElement('span');
                spanMontant.innerText = depEntry.montant + " FCFA";

                ligne.appendChild(regroupe);
                ligne.appendChild(spanMontant);

                newBOX.appendChild(ligne);

                saveLocalStorage();
                popupCarte.classList.remove('active');
                inputSOLDE.value = '';
                erreurDepotCarte.innerText = '';
            } else {
                erreurDepotCarte.innerText = 'Montant invalide';
            }
        };
    });
}

// --- Créer nouvelle carte ---
btnStart.addEventListener('click', function () {
    popupCreer.classList.add('active');
});

fermerCarte.addEventListener('click', function () {
    popupCreer.classList.remove('active');
});

popupCreer.addEventListener('click', function (e) {
    if (e.target === popupCreer) popupCreer.classList.remove('active');
});

btnCARTE.addEventListener('click', function () {
    let valint = inpuNOM.value.trim();
    if (valint !== "") {
        // Création de l'objet carte
        const newCarte = {
            nom: valint,
            solde: 0,
            historique: []
        };
        cartes.push(newCarte);
        saveLocalStorage();
        createCardDOM(newCarte);
        popupCreer.classList.remove('active');
        inpuNOM.value = '';
    }
});

// --- Fermer popup dépôt ---
btnNoDEPOT.addEventListener('click', function () {
    popupCarte.classList.remove('active');
});

// --- Charger au démarrage ---
loadLocalStorage();
localStorage.clear();
