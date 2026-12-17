'use strict';

const populations = document.querySelectorAll('.population');
const totalPopulation = document.querySelector('.total-population');
const averagePopulation = document.querySelector('.average-population');

function calculatePopulation(items) {
  let sum = 0;

  items.forEach((element) => {
    const elementPopulation = Number(element.textContent.replaceAll(',', ''));

    sum += elementPopulation;
  });

  const average = sum / items.length;

  totalPopulation.textContent = sum.toLocaleString('en-US');
  averagePopulation.textContent = Math.round(average).toLocaleString('en-US');
}

calculatePopulation(populations);
