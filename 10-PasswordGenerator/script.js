// variaveis globais

let uppercase = 'ABCDEFGHIKLMNOPRSTUVWXYZ';
let lowercase = 'abcdefghijklmnopqrstuvwxyz';
let numbers = '0123456789';
let special = '!@#$%^&*+_=-';

// interacao com layout

const copyPass = () => {
    let result = document.querySelector('#result');
    let copyText = result;

    copyText.select();
    copyText.setSelectionRange(0, copyText.value.length);
    navigator.clipboard.writeText(copyText.value);
    alert(`Password copied: ${copyText.value}`)
}


const generatePass = () => {
    let characteres = '';

    

    if (document.querySelector('#upperCaseOption').checked) {
        characteres += uppercase;
    }
    if (document.querySelector('#lowerCaseOption').checked) {
        characteres += lowercase;
    }
    if (document.querySelector('#numberOption').checked) {
        characteres += numbers;
    }
    if (document.querySelector('#specialOption').checked) {
        characteres += special;
    }

    let paswordLength = document.querySelector('#passwordLength').value; 
    let pasword = ''; 

   if (characteres != '') {
        for(let i = 0; i < paswordLength; i++) {
            let index = Math.floor(Math.random() * characteres.length);
            // alert(characteres[0])
            pasword += characteres[index];
        }

        let result = document.querySelector('#result');
        result.value = pasword
   }
}


// eventos

document.querySelector('#generateBtn').addEventListener('click', generatePass)
document.querySelector('#copyBtn').addEventListener('click', copyPass)