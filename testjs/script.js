function logique() {
    let question = prompt("Que fait 10 * 10 ?")  /*.toLowerCase()*/ 

    if(question == 100 ){
        alert("Bien jouer c'est ce resultat");
    }else{
        alert("Tu as faux , ça fait beaucoup là non !!");
        logique();
    }
}
logique();

function logiqueQuestion() {
    let question2 = prompt("Personnage principal dans one piece ?").toLowerCase();

    if(question2 == "luffy" ){
        alert("Bien jouer c'est bien lui");
    }
    if (question2 == "zorro"){
        alert("Ca c'est le 2 eme idiot");
        window.setTimeout("location=('https://www.youtube.com/watch?v=6MqGSm7ZsKs');",2000);
    }
    else {
        alert('Tu as vrament louper ça ????');
        logiqueQuestion();
    }
}
logiqueQuestion();