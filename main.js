//L’utente sceglie se puntare su un esito "pari" o "dispari"
//L'utente inserisce un numero da 1 a 5.
//Generiamo un numero random (sempre da 1 a 5) per il computer (usando una funzione).
//Sommiamo i due numeri
//Stabiliamo se la somma dei due numeri è pari o dispari (usando una funzione)
//Dichiariamo chi ha vinto

//Input utente
const userChoice = prompt("Scegli pari o dispari:").toLowerCase();
const userChoiceValid = userChoice === "pari" || userChoice === "dispari";
const userNumber = parseInt(prompt("Inserire un numero da 1 a 5:"));
const userChoiceValidNumber = userNumber >= 1 && userNumber <= 5;
console.log(`L'utente ha scelto: ${userChoice} e il numero: ${userNumber}`);
//Validazione input utente

if (!userChoiceValid || !userChoiceValidNumber || isNaN(userNumber)) {
    alert("Input non valido. Ricarica la pagina e riprova.");
} else {
    //Generazione numero random per il computer
    function getRandomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    const computerNumber = getRandomNumber(1, 5);
    console.log(`Il numero del computer è: ${computerNumber}`);

    //Somma dei due numeri
    const sum = userNumber + computerNumber;
    console.log(`La somma dei due numeri è: ${sum}`);

    //Funzione per verificare se un numero è pari o dispari
    function isEven(number) {
        return number % 2 === 0;
    }
    const sumIsEven = isEven(sum);
    console.log(`La somma è pari? ${sumIsEven}`);

    //Determinazione del vincitore
    let winner;
    if ((sumIsEven && userChoice === "pari") || (!sumIsEven && userChoice === "dispari")) {
        winner = "utente";
    } else {
        winner = "computer";
    }
    console.log(`Il vincitore è: ${winner}`);
    alert(`Il vincitore è: ${winner}`);
}
