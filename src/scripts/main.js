'use strict';

// write your code here

const populationTags = [...document.querySelectorAll('.population')];

const total = populationTags.reduce(
  (sum, element) => sum + Number(element.innerHTML.replaceAll(',', '')),
  0,
);

const average = Math.round(total / populationTags.length);

const totalPopulation = document.querySelector('.total-population');
const averagePopulation = document.querySelector('.average-population');

totalPopulation.innerHTML = total.toLocaleString('en-US');
averagePopulation.innerHTML = average.toLocaleString('en-US');
