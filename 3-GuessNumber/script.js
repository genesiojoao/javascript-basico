// variaveis globais
let secretNumber = Math.floor(Math.random() * 100) +1;

let coment = document.querySelector('#coment');

let submit = document.querySelector('#submit');

let container = document.querySelector('#winLost') 

let attempts = 0

console.log(secretNumber)

// interacao com layout

const checkBet = (display) => {

    if (display != secretNumber) {
        if (attempts < 10) {
            attempts++
            let attemptsEle = document.querySelector('#attempts')
            attemptsEle.innerHTML = attempts;

            let previous = document.querySelector('#previous');
           
            previous.innerHTML += `<span>${display} </span>`

            if (display > secretNumber) {
                coment.innerHTML = 'To High! Try Again'
            }
            else if (display < secretNumber) {
                coment.innerHTML = 'To Low! Try Again'
            }
        }
        else {
            container.innerHTML = `
                <span>Game Over! Numer was ${secretNumber}</span>
                <button class="newGame" id="newGame">New Game</button>
            `
        }
    } 

   
    else {
        container.innerHTML = `
            <span>Congratulations! You Hint The Correct Number in  ${attempts} attempts</span>
            <button class="newGame" id="newGame">New Game</button>
        `
    }
}

const clearField = () => {
    document.querySelector('#display').value = '';
}

const validation = () => {

    let display = document.querySelector('#display').value;

    display = Number(display)

    if (!(/^\d+$/.test(Number(display)))) {
        alert('Invalid number!')
    }
    else if (display > 100 || display < 1) {
        alert('Please insert a number between (1-100)')
    }
    else {
        checkBet(display)
        clearField()
    }

}


// eventos 
submit.addEventListener('click', validation);
document.querySelector('#winLost').addEventListener('click', (event) => {
    if ( event.target.id = 'newGame') {
        location.reload()
    }
})
