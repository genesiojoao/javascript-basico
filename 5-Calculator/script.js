// variaveis globais

let display = document.querySelector('#display')

//interacao com layput

const sin = () => display.value = Math.sin(eval(display.value)).toString();
    
const cos = () =>  display.value = Math.cos(eval(display.value)).toString();

const tan = () =>   display.value = Math.tan(eval(display.value)).toString();

const log = () =>   display.value = Math.log(eval(display.value)).toString();

const sqrt = () =>   display.value = Math.sqrt(eval(display.value)).toString();

const exp = () =>   display.value = Math.exp(eval(display.value)).toString();

const pow = () =>   display.value = Math.pow(eval(display.value),2).toString();



const insertDigit = (numb) => {
    display.value += numb
}

const clearDisplay = () => {
    display.value = ''
}

const deleteLastDigit = () => {

    if (display.value.includes('exp')) {
        display.value = display.value.slice(0, -3)
    } 

    else if ((display.value.includes('sqrt'))) {
        display.value = display.value.slice(0, -4)
    }
    else if ((display.value.includes('sin'))) {
        display.value = display.value.slice(0, -3)
    }
    else if ((display.value.includes('cos'))) {
        display.value = display.value.slice(0, -3)
    }
    else if ((display.value.includes('tan'))) {
        display.value = display.value.slice(0, -3)
    }
    else if ((display.value.includes('log'))) {
        display.value = display.value.slice(0, -3)
    }
    else if ((display.value.includes('sqr'))) {
        display.value = display.value.slice(0, -3)
    }
    else {
        display.value = display.value.slice(0, -1)

    }
}


const result = () => {
    try {
        display.value = eval(display.value)
    } catch (error) {
        display.value = 'ERROR'
    }
    
}

// eventos 
document.querySelector('#containerBtn').addEventListener('click', (event) => {
    if (event.target.className == 'btn btn2') {
        let numb = event.target.textContent
        insertDigit(numb)
    }
    else {
        let btnName = event.target.textContent;

        switch(btnName) {
            case 'C':
                clearDisplay()
            break;
            
            case '<':
                deleteLastDigit()

            break;
            case '=':
                result()

            break;
            case 'exp':
                exp()
                
            break;
            case 'sqrt':
                sqrt()

            break;
            case 'tan':
                tan()

            break;
            case 'log':
                log()

            break;
            case 'pow':
                pow()

            break;
            
            case 'sin':
                sin()

            break;
            case 'cos':
                cos()
            break;
            
            
        }
    }
});