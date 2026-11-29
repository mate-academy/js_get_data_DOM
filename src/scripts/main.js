'use strict';

const populationElements = [...document.querySelectorAll('.population')];
const populations = populationElements.map((el) => {
  const cleanNumber = el.textContent.replaceAll(',', '');

  return Number(cleanNumber);
});

const total = populations.reduce((sum, num) => sum + num, 0);
const average = Math.round(total / populations.length);

const totalEl = document.querySelector('.total-population');
const averageEl = document.querySelector('.average-population');

totalEl.textContent = total.toLocaleString('en-US');
averageEl.textContent = average.toLocaleString('en-US');
