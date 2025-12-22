
const container = document.querySelector('#days');


const weekdayFunction = (weekday) => {
    let index = 0;
    let day = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    index = weekday;
    document.querySelector('#weeksDay').innerHTML = `${day[index]},  `
}

const days = () => {
    let dayElement = document.querySelector('#day');
    let monthElement = document.querySelector('#month');
    let yearElement = document.querySelector('#year');

    let date = new Date;
    let weekday = date.getDay();
    let day = date.getDate()
    let month = date.getMonth();
    let year = date.getFullYear()

    weekdayFunction(weekday);
    container.innerHTML += `
        <span id="day">${day}/</span>
        <span id="month">${month}/</span>
        <span id="year">${year}</span>
    `
}

const digitalClock = () => {
    let hoursElement = document.querySelector('#hour');
    let minutesElement = document.querySelector('#minute');
    let secondsElement = document.querySelector('#second');

    const fixTime = (digit) => `0${digit}`.slice(-2)

    let date = new Date;
    let hour = date.getHours();
    let minute = date.getMinutes();
    let second = date.getSeconds();
    
    hoursElement.innerHTML = fixTime(hour);
    minutesElement.innerHTML = fixTime(minute);
    secondsElement.innerHTML = fixTime(second);



}

setInterval(digitalClock, 1000);
days()