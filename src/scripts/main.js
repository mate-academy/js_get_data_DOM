'use strict';

// write your code here

const populationData = [...document.querySelectorAll('span.population')].map(
  (htmlData) => +htmlData.textContent.replaceAll(',', ''),
);

populationData.forEach((n, idx) => {
  if (!Number.isFinite(n)) {
    throw new Error(`Incorrect population data collected from index ${idx}`);
  }
});

const totalPopulation = populationData.reduce((total, next) => total + next, 0);

document.querySelector('span.average-population').textContent =
  populationData.length > 0
    ? (totalPopulation / populationData.length).toLocaleString('en-US')
    : 0;

document.querySelector('span.total-population').textContent =
  totalPopulation.toLocaleString('en-US');
