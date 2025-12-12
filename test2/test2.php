<?php 

function fonctionneTaMere($nom, $age, $prenium, $solde, $centresInteret) {

    if($prenium){
     $VIP = "bienvenue ";
    } else {
     $VIP = 'Tu n"est pas chez nous ';
    }

    $centresInteret = implode(['']);

   $message = 'Tu t"apelle '.$nom.' et tu as '.$age.'.';
   $message .= '<br> Tu es bien chez nous, '.$VIP.'.';
   $message .= '<br> Ton solde est de : '.$solde.'€.';
   $message .= '<br> Tu aime '.$centresInteret.'.'; 
   
   return $message ;
}

 echo fonctionneTaMere("Nezu",66,true,42.50,implode(['jeuxvidéo','manga','dev']));

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    
</body>
</html>