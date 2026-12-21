'use strict';

const populations = document.querySelectorAll('.population');
const totalPopulation = document.querySelector('.total-population');
const averagePopulation = document.querySelector('.average-population');

function calculatePopulation(items) {
  let sum = 0;
  let count = 0;

  items.forEach((element) => {
    const elementPopulation = Number(element.textContent.replaceAll(',', ''));

    if (Number.isFinite(elementPopulation)) {
      sum += elementPopulation;
      count += 1;
    }
  });

  const average = count > 0 ? sum / count : 0;

  totalPopulation.textContent = sum.toLocaleString('en-US');
  averagePopulation.textContent = average.toLocaleString('en-US');
}

calculatePopulation(populations);
