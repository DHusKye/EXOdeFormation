const cartes = [
  {
    name: "Raton Guerrier",
    rarity: "Commun",
    chance: 60,
    img: "img/raton.png"
  },
  {
    name: "Loup Alpha",
    rarity: "Rare",
    chance: 25,
    img: "img/loupAlpha.png"
  },
  {
    name: "Dragon Ancien",
    rarity: "Epique",
    chance: 10,
    img: "img/dragon.png"
  },
  {
    name: "Esprit Légendaire",
    rarity: "Légendaire",
    chance: 5,
    img: "img/esprit.jpg"
  }
];

                        // defenir le calcule ; math floor pour mettre en nombre entier et math random a l'interieur pour dire random a entre les nombre entier entre 0 a 100
                        
function giveCard() {
    const random = Math.floor(Math.random()*100)  ;
    let cumulative = 0;
                                    // pour chauqe index = 0 , i infeireur a la longue du tableau on augmente 
                                        // cumulative 

    for(const carte of cartes){
        cumulative += carte.chance;
        
        if(random <= cumulative ){
            return carte;
        } 
    }
}


                        //Modal

const btnLance = document.getElementById('btn-lance');

const modal = document.getElementById('container-modal');

function openModal(card) {
    modal.innerHTML = `
    <div class="inter-modal">
        <span id="closeModal" class="close">&times;</span>
        <div class="image-modal">
            <img src="${card.img}" alt="${card.name}">
        </div>
        <div class="texte">
            <p>${card.name}</p>
            <p class="texte-rang">${card.rarity}</p>
        </div>
    </div>
    `;

    modal.classList.toggle('hidden'); 

    const closeModal = document.getElementById('closeModal');

    closeModal.addEventListener("click", () => {
        console.log('tt');
        modal.classList.toggle('hidden');
    })
};


btnLance.addEventListener("click", () => {
    // console.log("test");
   
    const lanceCarte = giveCard();
    openModal(lanceCarte);
    
});

