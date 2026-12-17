'use strict';

const nums = document.querySelectorAll('.population');
let sum = 0;
let count = 0;
let average = 0;

for (const el of nums) {
  const newEl = el.textContent.replaceAll(',', '');

  sum += Number(newEl);
  count++;
}

average = sum / count;

let count1 = 0;
const strSum = String(sum);
let arr = [];
let remain = strSum.length % 3;

for (let i = remain; i <= strSum.length; i += 3) {
  if (strSum.slice(count1, i) !== '') {
    arr.push(strSum.slice(count1, i));
    count1 = i;
  }
}
document.querySelector('.total-population').textContent = arr.join(',');

const strAvg = String(Math.round(average));

count1 = 0;
arr = [];
remain = strAvg.length % 3;

for (let i = remain; i <= strAvg.length; i += 3) {
  if (strAvg.slice(count1, i) !== '') {
    arr.push(strAvg.slice(count1, i));
    count1 = i;
  }
}

document.querySelector('.average-population').textContent = arr.join(',');
