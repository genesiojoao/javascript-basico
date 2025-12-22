

// variaveis gerais
let manualDisplay = document.querySelector('#displayManual');
let autoDisplay = document.querySelector('#displayAuto');
let numb = 0;
let id;
let displayTime = document.querySelector('#displayTime').value;

// interacao com layout


const resetAutoDisplay = (num) => {

    const sendTimetodisplay = (event) => {
        let time = Number(event.target.textContent);
        if (!isNaN(time)) {
            document.querySelector('#displayTime').value = time;
        }
       
    };

    const timeInterval = () => {
        clearInterval(id)
        return Number(document.querySelector('#displayTime').value)
    };

    

    document.querySelector('#addTime').addEventListener('click', timeInterval)

    let span = document.createElement('span');
    span.textContent = numb;
    autoDisplay.appendChild(span);

    const autoCount = (event) => {
        let action = event.target.id;

        switch (action) {
            case 'addAuto':
                
                clearInterval(id)
                id = setInterval(() => {numb++; span.textContent = numb},timeInterval())
            break;
            case 'subtractAuto':
                clearInterval(id);
                id = setInterval(() => {
                    if (numb > 0) {
                        numb--;
                        span.textContent = numb;
                    }
                }, timeInterval());

            break;
            case 'stopAuto':
                clearInterval(id)
            break;
            case 'resetAuto':
                clearInterval(id);
                numb = 0
                span.textContent = 0
            break;
        }
    }

    // eventos 
    let btnAuto = document.querySelector('#btnAuto');

    btnAuto.addEventListener('click', autoCount);
    document.querySelector('#containerTime').addEventListener('click', sendTimetodisplay)
}

const resetManualDisplay = (numb) => {
    let span = document.createElement('span');
    span.textContent = numb;
    manualDisplay.appendChild(span);

    const increase = () => {
        numb++
        span.textContent = numb
    } 

    const decrement = () => {
        numb--
        span.textContent = numb
    }

    // eventos 
    let addManual = document.querySelector('#addManual');
    let subtractManual = document.querySelector('#subtractManual');

    addManual.addEventListener('click', increase);
    subtractManual.addEventListener('click', decrement)
}

resetManualDisplay(numb);

resetAutoDisplay(numb);


//eventos



