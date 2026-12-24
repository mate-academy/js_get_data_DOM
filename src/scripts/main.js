'use strict';

const populationElements = document.querySelectorAll('.population');
const populationValues = [];
const averagePopulationElement = document.querySelector('.average-population');
const totalPopulationElement = document.querySelector('.total-population');

populationElements.forEach((el) => {
  populationValues.push(Number(el.innerText.replaceAll(',', '')));
});

const totalPopulation = populationValues.reduce((acc, item) => {
  return acc + item;
}, 0);

totalPopulationElement.innerHTML = totalPopulation.toLocaleString('en-US');

averagePopulationElement.innerHTML = Math.round(
  totalPopulation / populationValues.length,
).toLocaleString('en-US');
