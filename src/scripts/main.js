'use strict';

const populations = document.querySelectorAll('.population');
const totalPopulation = document.querySelector('.total-population');
const averagePopulation = document.querySelector('.average-population');

return function calculatePopulation(populations) {
  let sum = 0;

  populations.forEach((element) => {
    const elementPopulation = Number(element.textContent.replaceAll(',', ''));
    sum += elementPopulation;
  });

  const average = sum / populations.length;
  totalPopulation.textContent = sum.toLocaleString('en-US');
  averagePopulation.textContent = Math.round(average).toLocaleString('en-US');
}
