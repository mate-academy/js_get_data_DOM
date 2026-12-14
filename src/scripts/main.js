'use strict';

const populationElements = document.querySelectorAll('.population');
const totalElement = document.querySelector('.total-population');
const averageElement = document.querySelector('.average-population');

function parsePopulation(text) {
  return Number(text.replace(/,/g, ''));
}

let total = 0;
let count = 0;

populationElements.forEach((element) => {
  const value = parsePopulation(element.textContent);

  if (!Number.isNaN(value)) {
    total += value;
    count++;
  }
});

const average = count > 0 ? total / count : 0;

totalElement.textContent = total.toLocaleString('en-US');
averageElement.textContent = Math.round(average).toLocaleString('en-US');
