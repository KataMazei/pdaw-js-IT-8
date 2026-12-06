const MIN = 0;
const MAX = 5;
const PRICE = 60;
const DISCOUNT_FROM = 3;
const DISCOUNT = 0.10;

let count = 0;

const countEl = document.getElementById('count');
const totalEl = document.getElementById('total');
const discountEl = document.getElementById('discount');
const limitEl = document.getElementById('limit');
const plusBtn = document.getElementById('plus');
const minusBtn = document.getElementById('minus');
const resetBtn = document.getElementById('reset');

function update() {
    let total = count * PRICE;

    if (count >= DISCOUNT_FROM) {
        total = total * (1 - DISCOUNT);
        discountEl.style.display = 'block';
    } else {
        discountEl.style.display = 'none';
    }

    if (count === MAX) {
        limitEl.style.display = 'block';
    } else {
        limitEl.style.display = 'none';
    }

    plusBtn.disabled = count === MAX;
    minusBtn.disabled = count === MIN;

    countEl.textContent = count;
    totalEl.textContent = 'Total: ' + total + ' lei';
}

plusBtn.addEventListener('click', function () {
    if (count < MAX) {
        count++;
        update();
    }
});

minusBtn.addEventListener('click', function () {
    if (count > MIN) {
        count--;
        update();
    }
});

resetBtn.addEventListener('click', function () {
    count = MIN;
    update();
});

update();
