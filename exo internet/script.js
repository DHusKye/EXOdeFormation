let guess = 8
let chiffre

while(chiffre !== guess) {
    chiffre = prompt('Votre Chiffre') * 1
    if(chiffre !== guess){
        console.log('Nope');
    }
}
console.log('Bravo');