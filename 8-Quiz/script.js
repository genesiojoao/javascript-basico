// variaveis gerais
const questionsDb = JSON.parse(localStorage.getItem('quizDb'));
const beforeStart = document.querySelector('#beforeStart');
const afterStart = document.querySelector('#afterStart');
const winElement = document.querySelector('#win')
const lostElement = document.querySelector('#lost')
let faseElement = document.querySelector('#fase');
let answersElement = document.querySelector('#answers');
let fase = 1;
let scoreElement = document.querySelector('#score');
let score = 0;
let timeElement = document.querySelector('#time');
let time = 200;
let currentQuestionIndex = 0; 
let nextQuestionBtn = document.querySelector('#nextQuestion')
let id;

// interacao com layout

const handleNextBtn = () => {
   currentQuestionIndex++;
   fase++
   if (currentQuestionIndex < questions.length) {
    showQuestion()
   }
   else {
        if (score < 16) {
            afterStart.classList.add('out');
            setTimeout(() => {
                afterStart.style.display = 'none'
            }, 3000);
            lost()
        }
        else {
            afterStart.classList.add('out');
            setTimeout(() => {
                afterStart.style.display = 'none'
            }, 3000);
            win()
        }
   }
}

const showQuestion = () => {
    resetState();
    let questionElement = document.querySelector('#question');
    let questionNo = currentQuestionIndex + 1;

    questionElement.innerHTML = `${questionNo} - ${questionsDb[currentQuestionIndex].question}`;

    questionsDb[currentQuestionIndex].answers.forEach((answer) => {
        let answerBtn = document.createElement('button');
        answerBtn.innerHTML = `${answer.text}`;
        answersElement.appendChild(answerBtn);

        answerBtn.addEventListener('click', () => {
            let correct = answer.isCorrect
            
            if (correct == true) {
                answerBtn.classList.add('correct')
                score++
                scoreElement.innerHTML = score;
            }
            else {
                answerBtn.classList.add('inCorrect')
            }

            Array.from(answersElement.children).forEach((button) => {
                button.disabled = true
            });
            nextQuestionBtn.style.display = 'block';


        })
        
    });

}

nextQuestionBtn.addEventListener('click', () => {
    if (currentQuestionIndex < questions.length) {
        handleNextBtn()
    }
});

const win = () => {
    winElement.classList.remove('out')
    let modalExit = document.querySelector('#modalExit');
    let harvest = document.querySelector('#harvestWin')
    let winInfo = document.querySelector('#winInfo')
    afterStart.classList.add('out');
    setTimeout(() => {
        afterStart.classList.remove('out');
        afterStart.style.display = 'none';
        winInfo.innerHTML = 'Voce completou o quiz!';
        if (score == 20) {
            harvest.innerHTML = `Voce acertou todas as 20 perguntas!`
        }
        else {
            harvest.innerHTML = `Voce acertou ${score} das 20 perguntas!`
        }
        winElement.classList.add('in')
        winElement.style.display = 'flex'
    },3000)

    document.querySelector('#btn').addEventListener('click', (event) => {
        let id = event.target.id
            //  alert(id) 
        if (id == 'playAgain') {
          winElement.classList.remove('in');
          winElement.classList.add('out');
          currentQuestionIndex = 0
          fase = 1;
          score = 0;
          time = 200;
          setTimeout(() => {
            winElement.style.display = 'none';
            startQuiz()
          },3000);

        }
        else {
            winElement.classList.remove('in');
            winElement.classList.add('out');
            setTimeout(() => {
              winElement.style.display = 'none';
              modalExit.style.display = 'block';
              modalExit.classList.add('active')
            },3000);

            document.querySelector('#modalExit>.interface #btn').addEventListener('click', (event) => {
                let data1 = event.target.id;
                
                if (data1 == 'deny') {
                    winElement.classList.remove('out');
                    modalExit.style.display = 'none';
                    winElement.style.display = 'flex'
                }
                else {
                    currentQuestionIndex = 0
                    fase = 1;
                    score = 0;
                    time = 200;
                    winElement.classList.remove('out');
                    modalExit.style.display = 'none';
                    beforeStart.classList.remove('out')
                    beforeStart.style.display = 'flex'
                }
            })
        }
    })
};

const lost = () => {
    lostElement.classList.remove('out')
    let modalExit = document.querySelector('#modalExit');
    let harvest = document.querySelector('#harvestLost')
    let lostInfo = document.querySelector('#lostInfo')
    afterStart.classList.add('out');
    setTimeout(() => {
        afterStart.classList.remove('out');
        afterStart.style.display = 'none';
        lostInfo.innerHTML = 'Voce perdeu!';
        harvest.innerHTML = `Voce acertou ${score} das 20 perguntas!`
        lostElement.classList.add('in')
        lostElement.style.display = 'flex'
    },3000)

    document.querySelector('#btnLost').addEventListener('click', (event) => {
        let id = event.target.id
            //  alert(id) 
        if (id == 'playAgain') {
          lostElement.classList.remove('in');
          lostElement.classList.add('out');
          currentQuestionIndex = 0;
          fase = 1;
          score = 0;
          time = 200;
          setTimeout(() => {
            lostElement.style.display = 'none';

            startQuiz()
          },3000);

        }
        else {
            lostElement.classList.remove('in');
            lostElement.classList.add('out');
            setTimeout(() => {
              lostElement.style.display = 'none';
              modalExit.style.display = 'block';
              modalExit.classList.add('active')
            },3000);

            document.querySelector('#modalExit>.interface #btn').addEventListener('click', (event) => {
                let data1 = event.target.id;
                
                if (data1 == 'deny') {
                    lostElement.classList.remove('out');
                    modalExit.style.display = 'none';
                    lostElement.style.display = 'flex'
                }
                else {
                    currentQuestionIndex = 0
                    fase = 1;
                    score = 0;
                    time = 200;
                    lostElement.classList.remove('out');
                    modalExit.style.display = 'none';
                    beforeStart.classList.remove('out')
                    beforeStart.style.display = 'flex'
                }
            })
        }
    })


}


const resetState = () => {
    nextQuestionBtn.style.display = 'none';
    faseElement.innerHTML = fase;
    scoreElement.innerHTML = score;
    while (answersElement.firstChild){
        answersElement.removeChild(answersElement.firstChild)
    }
}


const startQuiz = () => {
    clearInterval(id)
    id = setInterval(() => {
        if (time != 0) {
            time--;
            timeElement.innerHTML = time
        }
        else {
            clearInterval(id);
            lost()
        }
    },1000);
    
    // setTimeout(() => {
        afterStart.classList.add('in')
        afterStart.style.display = 'flex'

    // },100)
    showQuestion()
}


// win()
// startQuiz()
// eventos
let startBtn = document.querySelector('#startBtn');
startBtn.addEventListener('click', () =>{
    beforeStart.classList.add('out');
    setTimeout(() => {
        beforeStart.style.display = 'none';
        startQuiz()
    },3000)
})