'use strict';

const populations = [...document.querySelectorAll('.population')];

const numbers = populations.map((population) => {
  const populationValue = parseInt(population.textContent.replace(/,/g, ''));

  return populationValue;
});

const total = numbers.reduce((sum, number) => sum + number, 0);
const average = Math.round(total / numbers.length);

const totalPopulationElement = document.querySelector('.total-population');
const averagePopulationElement = document.querySelector('.average-population');

totalPopulationElement.textContent = total.toLocaleString('en-US');
averagePopulationElement.textContent = average.toLocaleString('en-US');
