const card = document.getElementById("card");
const challengeText = document.getElementById("challengeText");
const drawButton = document.getElementById("drawButton");
const category = document.getElementById("category");
const counter = document.getElementById("counter");

let completed = 0;
let lastChallenge = "";

function getRandomChallenge() {

    const list = challenges[category.value];

    if (!list || list.length === 0) {
       switch(category.value){

case "funny":
card.style.background="#FFF59D";
break;

case "truth":
card.style.background="#90CAF9";
break;

case "dare":
card.style.background="#EF9A9A";
break;

case "friends":
card.style.background="#CE93D8";
break;

case "party":
card.style.background="#FFCC80";
break;

case "sport":
card.style.background="#A5D6A7";
break;

}
        card.classList.add("flip");

setTimeout(() => {

    challengeText.innerHTML = randomChallenge;

},250);

setTimeout(() => {

    card.classList.remove("flip");

},500);
        return;
    }

    let randomChallenge;

    do {

        randomChallenge =
            list[Math.floor(Math.random() * list.length)];

    } while (randomChallenge === lastChallenge && list.length > 1);

    lastChallenge = randomChallenge;

    challengeText.innerHTML = randomChallenge;

}

drawButton.addEventListener("click", getRandomChallenge);

function completeChallenge() {

    completed++; alert("🎉 amazing.");

    counter.innerHTML =
        "🏆 عدد التحديات المنجزة: " + completed;

}

function skipChallenge() {

    getRandomChallenge();

}
