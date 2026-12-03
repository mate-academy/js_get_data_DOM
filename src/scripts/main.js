'use strict';

// write your code here

function parsePopulation(rawText) {
  const cleaned = rawText.replaceAll(',', '').trim();

  if (!cleaned) {
    return null;
  }

  const value = Number(cleaned);

  return Number.isFinite(value) && value >= 0 ? value : null;
}

const populationTags = [...document.querySelectorAll('span.population')]
  .map((el) => parsePopulation(el.textContent ?? ''))
  .filter((value) => value !== null);

const total = populationTags.reduce((sum, value) => sum + value, 0);

const average =
  populationTags.length > 0 ? Math.round(total / populationTags.length) : 0;

const totalPopulation = document.querySelector('.total-population');
const averagePopulation = document.querySelector('.average-population');

totalPopulation.textContent = total.toLocaleString('en-US');
averagePopulation.textContent = average.toLocaleString('en-US');
