// Variaveis 
const openAutobtn = document.querySelector('#openAuto');
const autoCElmt = document.querySelector('#automaticCounter');
let show = false;
const changeTime = document.querySelector('#changeTime');
const modalTime = document.querySelector('#modalTime');
let buttons = document.querySelectorAll('#btnAuto button');



// interacao com layout

const validation = () => {
    const displayTime = document.querySelector('#displayTime').value;

    if (!displayTime) {
        alert('choose the time of your choice before adding')
    } else {
        closeModalTime();
    }

};

const animationAutoBtn = () => {
    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('activeBtn'));

            button.classList.add('activeBtn')
        });
    });
}

const closeModalTime = () => {
    modalTime.classList.remove('activeModal');
    modalTime.classList.add('closeModalTime');
    changeTime.classList.remove('remove')
    setTimeout(() => changeTime.style.display = 'block',2000)
    
}

const openModalTime = () => {
    modalTime.classList.add('activeModal');
    changeTime.classList.add('remove')
    setTimeout(() => changeTime.style.display = 'none',2000)
}

openAutobtn.addEventListener('click',() => {
    if (!show) {
        autoCElmt.classList.add('activeAuto');
        openAutobtn.textContent = 'Close Automatic';
        show = true;
    }
    else {
        autoCElmt.classList.add('closeAuto');
        // autoCElmt.classList.remove('activeAuto');
        setTimeout(() => {
            autoCElmt.classList.remove('closeAuto');
            autoCElmt.style.display = 'none';
        },1000);
        openAutobtn.textContent = 'Open Automatic'
        show = false;
        location.reload()   
    }
});

animationAutoBtn()

// eventos
changeTime.addEventListener('click', openModalTime);
document.querySelector('#closeModal').addEventListener('click', closeModalTime);
document.querySelector('#addTime').addEventListener('click', validation);

    
    

