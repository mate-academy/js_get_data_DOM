'use strict';

const populations = document.querySelectorAll('.population');

let total = 0;

for (const item of populations) {
  const clean = item.textContent.replace(/,/g, '');
  const number = Number(clean);

  if (!Number.isNaN(number)) {
    total += number;
  }
}

document.querySelector('.total-population').textContent =
  total.toLocaleString('en-US');
