
function fonctionneTaMere(prixInitial, tauxReduction, tauxTVA, arrondie) {
    
    let prixApresReduction = prixInitial - ((prixInitial * tauxReduction) / 100);
    let prixAvecTVA = prixApresReduction + ((prixApresReduction * tauxTVA) / 100);

    if(arrondie) {
        prixAvecTVA = Math.floor(prixAvecTVA , 2);
    }
    return prixAvecTVA;
}

let resultat = fonctionneTaMere(101,20,5,true);

const container = document.querySelector('.container'); // prend le css et non html

const paragraphe = document.createElement('p');

paragraphe.textContent = `Le resultat est : ${resultat}`;

container.appendChild(paragraphe);