/*Ingen kan läsas med console.log innan eftersom det inte är något definerad där. 
console.log(solros);*/
    let solros = 'gul'; {
        console.log(solros);
    }
/* console.log(ros);*/
    const ros = 'rosa'; {
        console.log(ros);
    }

/*console.log(vitsippa);*/
    var vitsippa = 'vit'; {
        console.log(vitsippa);
    }

/* Bara vittsippa fungerar innanför och utanför sitt block, 
eftersom den använder var som kan användas vart som helst innom koden efter den har blivit definerad. 
Jämfört med solros och ros som bara kan läsas in inuti blocket.
console.log(solros);
console.log(ros);*/
console.log(vitsippa);



/*== kollar bara om värderna är likadana och de spelar ingen roll om de är olika typer.
Därför får vi true eftersom båda är 3 även fast de är olika typer.*/
var check3 = '3' == 3; {}
console.log(check3);

/*=== kollar om både värde och typ är likadana. 
Därför får vi false eftersom en av tvåorna är en string och den andra inte är det*/
var check2 = '2' === 2; {}
console.log(check2);

/*NaN står för Not a Number. Det står för värden som borde vara nummer men har fått ett 
ogiltigt numeriskt värde av någon anledning. 
NaN ger alltid false eftersom så fort algoritmen ser att en av värderna är NaN ger den alltid false.*/
var checkNaN = NaN === NaN; {}
console.log(checkNaN);

/*Null betyder att att ett värde är tomt, man använder den ofta som en placeholder 
och den använda medvetet.
== ger true eftersom båda värden inte har något värden satt.*/
var checkNull1 = null == undefined; {}
console.log(checkNull1);

/*Undefined betyder att värdet är odefinierat. Jämfört med null används undefined inte medvetet
och oftast betyder det att det saknas något i koden istället.
=== ger false här eftersom null och undefined är två olika värden.*/
var checkNull2 = null === undefined; {}
console.log(checkNull2);

/*Skillnaden mellan en tenerary operator och en if-sats är att en if-sats 
bara kör koden om det är true annars händer inget.
Medan en tenerary operator returerar ett värde beroende på om resultatet är true eller false.*/
let checkTruthy = undefined ? 'Undefined är truthy': 'Undefined är falsy';
console.log(checkTruthy);



/*Jag använde en arrowfunktion eftersom den är enkel och kompakt. 
En funktionsdeklaration kan anropas innan den har blivit definerad, 
medan de andra två kan bara anropas efter så de är inte så användbara 
om jag måste anropa funktionen flera gånger på flera ställen inklusive längre upp i koden.

Både en funktionsdeklaration och ett funktionsuttryck har ett "this" som bestäms av var funktionen
anropas.
Medan en arrowfunktion har inte den kopplingen utan där hänvisar "this" till omgivande sammanhang.
*/

const greet = name => 'Hej ' + name;
console.log(greet('Mikaela'));

/* Fungerar och skriver ut Emma men ger deprecated eftersom att let name blandas ihop med 
name som är definerat i arrowfunktionen greet.*/
let name = 'Emma'; 
console.log(name);


/*Det spelar igen roll vad jag byter ut name till så länge jag byter ut det till samma sak.
Till exempel om vi tar funktionen där uppe och byter ut parametrarna till party så den ser ut så här:
const greet = party => 'Hej ' + party;
console.log(greet('Mikaela'));
Kommer den forfarande att skriva ut Hej Mikaela eftersom parametern party fortfarande får värdet Mikaela.
*/

/*En variabel är en lagrignsplats för data. Den är som en mapp med ett namn på som håller dokument. 
Tillexempel om vi har let solros = 'gul'; 
så heter mappen solros och håller ett dokument som heter gul.

En parameter är en variabel som definieras i en funktion. Den fungerar som en platshållare för
argumentet som inskickas vid körning.
Så om vi har const greet = name => 'Hej ' + name; är det name som är parametern.

Ett argument är självaste värdet som skickas till funktionen när den blivit anropad. 
I mitt exempel är argumentet Mikaela eftersom Mikaela är värdet som ligger i name.
*/



