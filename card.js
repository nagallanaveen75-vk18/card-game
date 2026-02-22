
let cards = [];
let sum = 0;
//
let jack = false;
let isalive = false;
let result = "";
let para = document.getElementById("st");
let cardEl = document.getElementById("cards");
let sumEl = document.getElementById("sum");

function remainder() {
    let randomnum = Math.floor(Math.random() * 13) + 1;
    if (randomnum > 10) {
        return 10;
    } else if (randomnum === 1) {
        return 11;
    } else {
        return randomnum;
    }

}
function start() {
  
    isalive = true;
    let sum1 = remainder();
    let sum2 = remainder();
    cards = [sum1, sum2];
    sum = sum1 + sum2;

    renderGame();
}
function renderGame() {
    cardEl.textContent = "card: " //+ sum1 + " " + sum2 //+" "+sum3;

    for (let i = 0; i < cards.length; i++) {
        cardEl.textContent += cards[i] + " ";
    }

    sumEl.textContent = "sum: " + sum;

    if (sum <= 20) {
        result = "you can enter one more card";
        isalive = true;

    } else if (sum === 21) {
        result = "you won!";
        jack = true;
    } else {
        result = "you lost !";
        isalive = false;
    }
    para.innerText = result;
}
function add() {

    if (isalive === true && jack === false) {
        let card4 = remainder();
        cards.push(card4);
        sum += card4;
        renderGame();
    }

}