//Chiedere all’utente di inserire una parola.
//Creare una funzione per capire se la parola inserita è palindroma.

const userWord = prompt("Inserire una parola:");

function isPalìndrome(word) {
    const reversedWord = word.split('').reverse().join('');
    return word === reversedWord;
}
const result = isPalìndrome(userWord);

if (result) {
    console.log(`La parola "${userWord}" è palindroma.`);
    alert(`La parola "${userWord}" è palindroma.`);
} else {
    console.log(`La parola "${userWord}" non è palindroma.`);
    alert(`La parola "${userWord}" non è palindroma.`);
}


