// console.log("Hello World");

// document.body.style.backgroundColor = "black" ;

// document.getElementById("text").style.color = "red"

// console.log(document.querySelector(".block .someone").style.color = "white");


const red = document.querySelector('.red');
const yellow = document.querySelector('.yellow');
const green = document.querySelector('.green');
const message = document.querySelector('.message');

const color = prompt("Введите цвет светофора").toLowerCase().trim();

if (color === 'красный') {
    red.style.background = 'red';
    message.innerText = 'STOP';
} else if (color === 'жёлтый' || color === 'желтый') {
    yellow.style.background = 'yellow';
    message.innerText  = 'WAIT';
} else if (color === 'зелёный' || color === 'зеленый') {
    green.style.background = 'limegreen';
    message.innerText = 'GO';
} else {
    alert('Ошибка! Введите Красный, Жёлтый или Зелёный');
}