'use strict';

const data = document.querySelectorAll('.population');
const dataString = [];

for (let x = 0; x < data.length; x++) {
  dataString.push(+data[x].innerText.replaceAll(',', ''));
}

const total = dataString.reduce((accumulator, num) => accumulator + num, 0);

const average = Math.round(total / dataString.length);

const totalLine = document.querySelector('.total-population');

totalLine.innerHTML = total.toLocaleString('en-US');

const averageLine = document.querySelector('.average-population');

averageLine.innerHTML = average.toLocaleString('en-US');
