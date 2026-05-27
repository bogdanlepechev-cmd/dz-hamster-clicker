let coins = 0;
let energy = 200;
const maxEnergy = 200;

const coinsPerClick = 10;
const energyCost = 5;


const coinsDisplay = document.getElementById('coins');
const energyDisplay = document.getElementById('energy');
const clickBtn = document.getElementById('clickBtn');
const hamsterImg = document.getElementById('hamster-img');

function handleClick() {
    if (energy >= energyCost) {
        energy -= energyCost;
        coins += coinsPerClick;
        update();
        checkColor();
        checkUpgrades();
    }
}

function update() {
    coinsDisplay.textContent = coins;
    energyDisplay.textContent = `${energy}`;
}

function checkColor() {
    clickBtn.classList.remove('green', 'purple');
    if (coins >= 100) {
        clickBtn.classList.add('purple');
    } else if (coins >= 50) {
        clickBtn.classList.add('green');
    }
}

function checkUpgrades() {
    if (coins >= 200) {
        hamsterImg.src = "img/hamster2.png";
    }
}