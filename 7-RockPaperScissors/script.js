// variaveis globais

let startBtn = document.querySelector('#playAgain');
let playerClass = document.querySelector('#playerClass');
let guns = document.querySelectorAll('.guns button');
let chosenGun = document.querySelector('#chosenGun');
let chosenGunComputer = document.querySelector('#chosenGunComputer');
let userScoreEle = document.querySelector('#scoreNumbPlayer');
let computerScoreEle = document.querySelector('#scoreNumbComputer');
let userScore = 0;
let computerScore = 0;
let idInter;

// interacao com layout


const addImage= (gun) => {
    let id = gun.id;

    let responsive = confirm(`Do you really want to bet with ${id}?`)

    let choices = ['rock', 'paper', 'scissors'];

    let userChoice = id;
    let computerChoice = choices[Math.floor(Math.random() * choices.length)];

        
        if (confirm){
            if ((userChoice == 'rock' && computerChoice == 'scissors') ||
            (userChoice == 'paper' && computerChoice == 'rock') ||
            (userChoice == 'scissors' && computerChoice == 'paper')) {
                playerClass.style.display = 'flex';
                playerClass.innerHTML = `
                    <img src="./img/5629243.png" id="icon" class="icon"><span> YOU WON</span>
                `
                userScore++;
                userScoreEle.textContent = userScore


            }
            else if (userChoice == computerChoice) {
                playerClass.style.display = 'flex';
                playerClass.innerHTML = `
                    <img src="./img/empatia.png" id="icon" class="icon"><span> DRAW</span>
                `
                
            }
            else {
                playerClass.style.display = 'flex';
                playerClass.innerHTML = `
                    <img src="./img/cruz.png" id="icon" class="icon"><span> YOU LOST</span>
                `
                computerScore++;
                computerScoreEle.textContent = computerScore
                
            }

        switch (id) {
            case 'rock':
                chosenGun.innerHTML = `
                    <img src="./img/pedra.png">
                    <span class="gunName">Rock</span>
                `
                break;

            case 'paper':
                chosenGun.innerHTML = `
                    <img src="./img/papel.png">
                    <span class="gunName">Paper</span>
                `
                break;

            case 'scissors':
                chosenGun.innerHTML = `
                    <img src="./img/tesoura.png">
                    <span class="gunName">Scissors</span>
                `
                break;
        }

        switch (computerChoice) {
            case 'rock':
                chosenGunComputer.innerHTML = `
                    <img src="./img/pedra.png">
                    <span class="gunName">Rock</span>
                `
                break;

            case 'paper':
                chosenGunComputer.innerHTML = `
                    <img src="./img/papel.png">
                    <span class="gunName">Paper</span>
                `
                break;

            case 'scissors':
                chosenGunComputer.innerHTML = `
                    <img src="./img/tesoura.png">
                    <span class="gunName">Scissors</span>
                `
                break;
        }}

        if (userScore == 5){
            let index = 10; 
            let responsive = document.querySelector('#responsive');
            responsive.classList.add('activeResponsive');
            setInterval(()=> {
                if (index != 0) {
                    index--
                    responsive.innerHTML = `
                        <span>CONGRATULATIONS, YOU'RE THE <br> WINNER!</span>
                        <p>THE GAME WILL RESTART AUTOMATICALLY WITHIN 10 SECONDS</p>
                        <span id="index">${index}</span>
                        <button class="restart" id="restart">RESTART NOW</button>
                    `
                    document.querySelector('#restart').addEventListener('click', () => location.reload())
                }
                else {
                    location.reload()
                }
            },1000)
        }

        else if (computerScore == 5){
            let index = 10; 
            let responsive = document.querySelector('#responsive');
            responsive.classList.add('activeResponsive');
            setInterval(()=> {
                if (index != 0) {
                    index--
                    responsive.innerHTML = `
                        <span>YOU LOST</span>
                        <p>THE GAME WILL RESTART AUTOMATICALLY WITHIN 10 SECONDS</p>
                        <span id="index">${index}</span>
                        <button class="restart" id="restart">RESTART NOW</button>
                    `
                    document.querySelector('#restart').addEventListener('click', () => location.reload())
                }
                else {
                    location.reload()
                }
            },1000)
        }

        
}

const startGame = () =>{
    startBtn.textContent = 'RESTART GAME';
    startBtn.classList.add('active');
    startBtn.addEventListener('click', () => location.reload());

    guns.forEach((gun) => {
        gun.classList.add('animated');
        gun.addEventListener('click', () =>{
            addImage(gun)
        });
        
    });

};

const reset = () => {
    playerClass.style.display = 'none'
};

reset();

// eventos 
startBtn.addEventListener('click', startGame);