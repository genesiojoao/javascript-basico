// variaveis gerais 
let containerImg = document.querySelector('#img');
let currentImageIndex = 1;
// interacao com layout



const images = [
    {id:'1', 'url': './img/IMG-20251219-WA0012.jpg'},
    {id:'2', 'url': './img/IMG-20251219-WA0015.jpg'},
    {id:'3', 'url': './img/IMG-20251219-WA0019.jpg'},
    {id:'4', 'url': './img/IMG-20251219-WA0014.jpg'},
    {id:'5', 'url': './img/IMG-20251219-WA0016.jpg'},
    {id:'6', 'url': './img/IMG-20251219-WA0013.jpg'},
    {id:'7', 'url': './img/IMG-20251219-WA0023.jpg'},
    {id:'8', 'url': './img/IMG-20251219-WA0017.jpg'},
    {id:'9', 'url': './img/IMG-20251219-WA0022.jpg'},
    {id:'10', 'url': './img/IMG-20251219-WA0018.jpg'},
    {id:'11', 'url': './img/IMG-20251219-WA0020.jpg'},
    {id:'12', 'url': './img/IMG-20251219-WA0021.jpg'},

]

const changeBackground = (currentImageIndex) => {
    document.querySelector('body').style.backgroundImage = `url(${images[currentImageIndex].url})`
    document.querySelector('.main').style.backgroundImage = `url(${images[currentImageIndex].url})`
}

changeBackground(currentImageIndex)

const loadImages = (images, containerImg) => {
    images.forEach((image) => {
        containerImg.innerHTML += `
                <div class="imageItem">
                    <img src="${image.url}">
                </div>
        `
    })
}

loadImages(images, containerImg)

let item = document.querySelectorAll('.imageItem')

const previous = () =>{
    if (currentImageIndex < 12) {
        currentImageIndex++
        changeBackground(currentImageIndex)
    }
    else {
        currentImageIndex = 0;
        changeBackground(currentImageIndex)
    }
    containerImg.appendChild(item[0]);
    item = document.querySelectorAll('.imageItem');
}

const next = () => {
    let lastImage = item[item.length -1];
    containerImg.insertBefore(lastImage, item[0]);
    item = document.querySelectorAll('.imageItem');
}




// eventos 

let previousBtn = document.querySelector('#previous');
let nextBtn = document.querySelector('#next');

previousBtn.addEventListener('click', previous);
nextBtn.addEventListener('click', next);
