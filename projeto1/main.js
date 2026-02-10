const cardBoard = document.getElementById('cardboard');
const iamage = [
    'img/angular.svg',
    'img/aurelia.svg',
    'img/vue.svg',
    'img/react.svg',
    'img/backbone.svg',
    'img/ember.svg',
];

let cardHTML = '';

iamage.forEach(img => {
    cardHTML += `
    <div class="memory-card" data-card="${img}">
     <img class="front-face" src="${img}">
     <img class="back-face" src="img/js-badge.svg">
    </div>
    `
})

cardBoard.innerHTML = cardHTML + cardHTML;

/**fim renderizacao HTMl */

const cards = document.querySelectorAll('.memory-card');
let firstCard, secondCard;
let lockCard = false;

function flipCard() {
     this.classList.add('flip');

    if(!firstCard) {
        firstCard = this;

        return false;
    }

    secondCard = this;
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.card === secondCard.dataset.card;
   

    !isMatch ? disableCards() : resetCards(isMatch);
}



function disableCards() {
   lockCard = true;

    setTimeout(() => {
         firstCard.classList.remove('flip');
         secondCard.classList.remove('flip');

            resetCards();     
   }, 1000);
}


function shuffle() {
    cards.forEach(card => {
        let randomPos = Math.floor(Math.random() * 12);
        card.style.order = randomPos;
    });
}
shuffle();

function resetCards(isMatch = false) {
    if(isMatch) {
        firstCard.removeEventListener('click', flipCard);
        secondCard.removeEventListener('click', flipCard);
    }
    [firstCard, secondCard, lockCard] = [null, null, false];
}
cards.forEach(card => card.addEventListener('click', flipCard));