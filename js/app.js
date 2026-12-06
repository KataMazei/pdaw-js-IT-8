const MIN = 0;
const MAX = 5;

let count = 0;

const countEl = document.getElementById('count');
const plusBtn = document.getElementById('plus');
const minusBtn = document.getElementById('minus');

plusBtn.addEventListener('click', function () {
    if (count < MAX) {
        count++;
        countEl.textContent = count;
    }
});

minusBtn.addEventListener('click', function () {
    if (count > MIN) {
        count--;
        countEl.textContent = count;
    }
});
