const player = {
  name: "Pixel Pat",
  tickets: 120,
  isPlaying: true
};

const statusBadge = document.querySelector(".status");
const pageTitle = document.querySelector("h1");
const topPrize = document.querySelector(".prize");
const tickets = document.getElementById("tickets");

const Panda = document.querySelector("li")

statusBadge.innerHTML = "<strong>Prize unlocked!</strong>";
tickets.textContent = Number(tickets.textContent) + 50;
Panda.innerHTML = "<s>Giant Panda Plush</s> SOLD OUT";
console.log(tickets.textContent)

console.log(topPrize.textContent);
console.log(player);
console.log(player.name);
console.log(document.title);
console.log(document);
console.log(tickets);
console.log(typeof tickets);
console.log(tickets.textContent);
console.log(tickets.tagName);
console.dir(tickets);

console.log(document.getElementsByTagName("p"));
console.log(pageTitle.textContent);

pageTitle.textContent = "My Arcade";

console.log(typeof tickets.textContent);
console.log(tickets.textContent + 10);
console.log(Number(tickets.textContent) + 10);

const newStat = "VIP";
statusBadge.innerHTML = `<div class="sam">${newStat}</div>`;

tickets.textContent = "150";

const theme = 'light';

if (theme === 'light') {
  document.body.classList.add('light');
} else {
  document.body.classList.remove('light');
}

const header = document.querySelector('.kiosk-header');
const badge = document.createElement('p');
badge.textContent = 'DARK MODE';
badge.classList.add('theme-badge');
badge.classList.add('highlight');
header.append(badge);

const themeButton = document.createElement('button');
themeButton.textContent = 'Switch theme';
themeButton.classList.add('theme-button');
themeButton.setAttribute('title', 'Clicking comes next week');
themeButton.setAttribute('disabled', 'disabled');
header.append(themeButton);

const prizeList = document.querySelector('#prize-list');

const prizeA = document.createElement('li');
prizeA.textContent = 'Gaming Headset';
prizeA.classList.add('prize');
prizeA.setAttribute('title', '300 tickets');
prizeA.setAttribute('data-price', '300');
prizeList.append(prizeA);

const prizeB = document.createElement('li');
prizeB.textContent = 'Mystery Gift';
prizeB.classList.add('prize');
prizeB.setAttribute('title', '200 tickets');
prizeB.setAttribute('data-price', '200');
prizeList.append(prizeB);

const priceA = Number(prizeA.getAttribute('data-price'));
const priceB = Number(prizeB.getAttribute('data-price'));

if (priceA > priceB) {
  prizeA.classList.add('highlight');
} else {
  prizeB.classList.add('highlight');
}

const mysteryBox = document.createElement('li');
mysteryBox.textContent = 'Mystery Box';
mysteryBox.classList.add('prize');
prizeList.prepend(mysteryBox);

const banner = document.getElementById('bonus-banner');
banner.textContent = 'DOUBLE TICKET NIGHT';
banner.removeAttribute('hidden');

console.log(banner.hasAttribute('hidden'));
banner.removeAttribute('hidden');
console.log(banner.hasAttribute('hidden'));

mysteryBox.classList.add('highlight');
console.log(mysteryBox.classList.contains('highlight'));
mysteryBox.classList.remove('highlight');
console.log(mysteryBox.classList.contains('highlight'));

//                                                                                                          Day 4

function sayHi() {
    console.log("Clicked!");
}
pageTitle.addEventListener("click", sayHi);


themeButton.removeAttribute("disabled");
themeButton.setAttribute("title", "Switch light and dark");

function switchTheme() {
    document.body.classList.toggle("light");
    if(document.body.classList.contains("light")){
        badge.textContent = "light Mode"
        console.log(light)
    }else{
        badge.textContent = "Dark Mode"
    }
}
themeButton.addEventListener("click", switchTheme);

function glowOn() {
    tickets.classList.add("highlight");
}

function glowOff() {
    tickets.classList.remove("highlight");
}
tickets.addEventListener("mouseover", glowOn);
tickets.addEventListener("mouseout", glowOff);


function checkTickets() {
    if (tickets.textContent >= 250) {
        statusBadge.innerHTML = "<strong>Jackpot!</strong>"
    } else if(tickets.textContent >= 200) {
        statusBadge.innerHTML = "<strong>Prize Unlocked!</strong>";
    } else {
        statusBadge.innerHTML = "<strong>Keep Playing!</strong>";
    }
}

checkTickets();

//                                                                                                           Ticket Machine

const playerCardLeft = document.querySelector(`.player-card`)
const ticketAdd = document.createElement(`p`)
ticketAdd.textContent = `+10 Tickets`
ticketAdd.classList.add(`theme-button`)
playerCardLeft.append(ticketAdd)

function addTickets() {
    tickets.textContent = Number(tickets.textContent) + 10
    checkTickets()
}

ticketAdd.addEventListener("click", addTickets)

const ticketSubtract = document.createElement(`p`)
ticketSubtract.textContent = `-10 Tickets`
ticketSubtract.classList.add(`theme-button`)
playerCardLeft.append(ticketSubtract)

function subtractTickets() {
    if (tickets.textContent > 1){
        tickets.textContent = Number(tickets.textContent) - 10
    } else {
        console.error(`Insufficient tickets to subtract`)
    }
    checkTickets()
}

ticketSubtract.addEventListener("click", subtractTickets)

