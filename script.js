var date=new Date();
var moment=date.getHours();
if(0<=moment && moment<=12){
alert("Bonjour et bienvenue sur mon profil numérique");
}else {
    alert("Bonsoir et bienvenue sur mon profil numérique");
}



function button1(){
    location.href=("#propos");
}
function button2(){
    location.href=("#competence");
}
function button3(){
    location.href=("#projet");
}
function button4(){
    location.href=("#contact");
}

function button5(){
    location.href=("#titre");
}
;

function validerFormulaire(){
const nom=document.getElementById("name").value;
const message=document.getElementById("message").value;
if (nom===""||message==="") {
    alert("Veuillez remplir tous les champs"); return false;
} else{ alert ("Votre message est envoyé");return true}
    
}
