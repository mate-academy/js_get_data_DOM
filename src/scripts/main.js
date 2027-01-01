'use strict';

const populations = [...document.querySelectorAll('.population')];

const numbers = populations.map((population) => {
  const value = population.textContent.replace(/,/g, '');

  return Number(value);
});

const total = numbers.reduce((sum, number) => sum + number, 0);

const average = total / numbers.length;

document.querySelector('.total-population').textContent =
  total.toLocaleString('en-US');

document.querySelector('.average-population').textContent =
  average.toLocaleString('en-US');
