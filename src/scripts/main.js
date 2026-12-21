'use strict';

const populations = [...document.querySelectorAll('.population')];

const numbers = populations
  .map((population) => population.textContent.replace(/,/g, '').trim())
  .filter((normalized) => /^\d+$/.test(normalized))
  .map(Number);

const total = numbers.reduce((sum, number) => sum + number, 0);
const average = numbers.length > 0 ? Math.round(total / numbers.length) : 0;

const totalPopulationElement = document.querySelector('.total-population');
const averagePopulationElement = document.querySelector('.average-population');

totalPopulationElement.textContent = total.toLocaleString('en-US');
averagePopulationElement.textContent = average.toLocaleString('en-US');
