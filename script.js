let valeur = document.getElementById('valeur');
let soldeBOX = document.getElementById('solde');
let depot = document.getElementById('depot');
let retrait = document.getElementById('retrait');
let boxHISTORIQUE = document.getElementById('historique');
let defaut = document.getElementById('text-defaut');

const popupDepot = document.getElementById('popupDepot');
const fermerPopup = document.getElementById('fermerPopup');
const validerDepot = document.getElementById('validerDepot');
const montantDepot = document.getElementById('montantDepot');

const popupRetrait = document.getElementById('popupRetrait');
const fermerPopupR = document.getElementById('fermerPopupR');
const validerRetrait = document.getElementById('validerRetrait');
const montantRetrait = document.getElementById('montantRetrait');
const raisonRetrait = document.getElementById('raisonRetrait');
let erreur=document.getElementById('erreur')
let eror=document.getElementById('eror')
// récupération du solde
let stored = localStorage.getItem('solde');
let solde = (stored && stored !== "undefined") ? JSON.parse(stored) : 0;

// récupération de l'historique
let tableauHISTORIQUE = JSON.parse(localStorage.getItem('tableauHISTORIQUE')) || [];

// afficher le solde initial
valeur.innerText = solde;

// recréer les historiques sauvegardés
// recréer les historiques sauvegardés
if (tableauHISTORIQUE.length !== 0) {
    defaut.style.display = 'none';
    tableauHISTORIQUE.forEach(item => {
        // item.date contient maintenant la date sauvegardée
        ajouterHistoriqueDOM(item.type, item.montant, item.date);
    });
}
retrait.addEventListener('click',function(){
    popupRetrait.style.display='flex'
})
// ouvrir la popup
depot.addEventListener('click', function () {
  popupDepot.style.display = 'flex';
});

// fermer la popup
fermerPopup.addEventListener('click', () => {
  popupDepot.style.display = 'none';

});
fermerPopupR.addEventListener('click', () => {

  popupRetrait.style.display='none'
});

// valider le dépôt
validerDepot.addEventListener('click', function(){
    // récupérer la valeur **au moment du clic**
    let montant = parseFloat(montantDepot.value);

    if(!isNaN(montant) && montant > 0){
        solde += montant; // ajouter au solde actuel
        valeur.innerText = solde;
        localStorage.setItem('solde', JSON.stringify(solde));

        // ajouter à l'historique
        let now = new Date();
        let dateStr = now.toLocaleString();
        tableauHISTORIQUE.unshift({type: 'Dépôt', montant: montant, date: dateStr});
        localStorage.setItem('tableauHISTORIQUE', JSON.stringify(tableauHISTORIQUE));
        ajouterHistoriqueDOM('Dépôt', montant, dateStr);

        montantDepot.value = ''; // vider le champ
        popupDepot.style.display = 'none';
        defaut.style.display = 'none';
    } else {
       eror.innerText='entrez un montant valide'

    }
});

function afficherSOLDEdepot(montant) {
    // Mettre à jour le solde
    solde += montant;
    valeur.innerText = solde;
    localStorage.setItem('solde', JSON.stringify(solde));

    // Récupérer la date actuelle
    const date = new Date();
    const dateStr = date.toLocaleString(); // "11/09/2025, 21:34:00"

    // Ajouter la transaction dans le tableau historique
    tableauHISTORIQUE.push({
        type: 'Dépôt',
        montant: montant,
        date: dateStr
    });
    localStorage.setItem('tableauHISTORIQUE', JSON.stringify(tableauHISTORIQUE));

    // Ajouter la transaction dans le DOM
    ajouterHistoriqueDOM('Dépôt', montant, dateStr);
}

function ajouterHistoriqueDOM(type, montant, dateStr) {
    let histore = document.createElement('div');
    histore.classList.add('li');

    let spanType = document.createElement('span');
    spanType.classList.add("depot")

    spanType.innerText = type;

    let spanMontant = document.createElement('span');
    spanMontant.classList.add('montant-depot')
    spanMontant.innerText = montant + ' FCFA';

    let spanDate = document.createElement('span');
    spanDate.innerText = dateStr;
    spanDate.style.marginLeft = '10px'; // un petit espace

    histore.appendChild(spanType);
    histore.appendChild(spanMontant);
    histore.appendChild(spanDate);

    defaut.style.display = 'none';
    boxHISTORIQUE.appendChild(histore);
}


validerRetrait.addEventListener('click', function() {
    let montantR = parseFloat(montantRetrait.value);
    let raison = raisonRetrait.value;

    if (isNaN(montantR) || montantR <= 0 || raison === "") {
        alert("Veuillez entrer un montant et une raison valides");
        return;
    }

    // Vérifier si le solde est suffisant
    if (montantR > solde) {
        erreur.innerText='Remplissez bien les informations svp!!'
         montantRetrait.value = '';
    raisonRetrait.value = '';

        return;
    }

    // soustraire le montant du solde
    solde -= montantR;
    valeur.innerText = solde;
    localStorage.setItem('solde', JSON.stringify(solde));

    // créer l'entrée historique
    let now = new Date();
    let dateStr = now.toLocaleString();

    tableauHISTORIQUE.unshift({
        type: raison,
        montant: montantR,
        date: dateStr
    });

    localStorage.setItem('tableauHISTORIQUE', JSON.stringify(tableauHISTORIQUE));

    // afficher dans le DOM
    ajouterHistoriqueDOM(raison, montantR, dateStr);

    // reset
    montantRetrait.value = '';
    raisonRetrait.value = '';
    popupRetrait.style.display = 'none';
    defaut.style.display = 'none';
});



function ajouterHistoriqueDOM(type, montant, dateStr) {
    let histore = document.createElement('div');
    histore.classList.add('li');

    let spanType = document.createElement('span');
    spanType.classList.add(type === 'Dépôt' ? 'depot' : 'retrait');
    spanType.innerText = type;
    spanType.style.fontSize="120%"

    let spanMontant = document.createElement('span');
    spanMontant.classList.add(type === 'Dépôt' ? 'montant-depot' : 'montant-retrait');
    spanMontant.innerText = montant + ' FCFA';
    spanMontant.style.fontSize='120%'

    let spanDate = document.createElement('span');
    spanDate.innerText = dateStr;
    spanDate.style.marginLeft = '10px';
    spanDate.style.fontSize="70%"
    let parti=document.createElement('span')
    parti.style.display='flex'
     parti.style.justifyContent='start'
      parti.style.alignItems='start'
       parti.style.flexDirection='column'

    parti.appendChild(spanType);
 parti.appendChild(spanDate);
 histore.appendChild(parti)
    histore.appendChild(spanMontant);
   

    defaut.style.display = 'none';
    boxHISTORIQUE.appendChild(histore);
}

