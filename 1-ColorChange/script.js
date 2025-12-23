
// interacao com layout geral

const changeLayoutBack = () => {

    let layoutElement = null;

    document.querySelector('#header').addEventListener('click', () => layoutElement = document.querySelector('#header'));
    document.querySelector('#rs').addEventListener('click', () => layoutElement = document.querySelector('#rs'));
    document.querySelector('#ls').addEventListener('click', () => layoutElement = document.querySelector('#ls'));
    document.querySelector('#main').addEventListener('click', () => layoutElement = document.querySelector('#main'));
    document.querySelector('#footer').addEventListener('click', () => layoutElement = document.querySelector('#footer'));

    document.querySelector('#btn2').addEventListener('click', (event) => {
        let color = event.target.id;

        if (layoutElement) {
            layoutElement.style.backgroundColor = color;

            if (layoutElement.style.backgroundColor == 'white') {
                let spans = document.querySelectorAll('#span');
                spans.forEach((span) => {
                    span.style.color = 'black'
                    layoutElement.style.border = '1px solid #000'
                })
            }
            //  else {
            //     //  let spans = document.querySelectorAll('#span');
            //     //  spans.forEach((span) => {
            //     //      span.style.color = '#fff'
            //     //      layoutElement.style.border = 'none'
            //     //  });
            //     //  layoutElement.style.backgroundColor = color;
            //  }
        }
        else {
            alert("Click first on layouts's element you'd like to change it's background!")
        }
    });

}

const changeBackColor = (event) => {
    let color =  event.target.id;
    let backColor = document.querySelector('body').style.background = color;

    switch (color) {
        case color:
            backColor
            break;
    }
    if (backColor == 'white') {
        console.log('wds')
        document.querySelector('h1').style.color = 'black'
        document.querySelector('h2').style.color = 'black'
        document.querySelector('h3').style.color = 'black'
    } else {
        document.querySelector('h1').style.color = 'white'
        document.querySelector('h2').style.color = 'white'
        document.querySelector('h3').style.color = 'white'
    }
    
}


changeLayoutBack()

//eventos

document.querySelector('#btn').addEventListener('click', changeBackColor);
const elemento = document.querySelector('#ls')
const estilos = window.getComputedStyle(elemento);
alert(parseFloat(estilos.height))