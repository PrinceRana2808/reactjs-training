
function createCounter() {
    let count = 0;
    return {
        increment: function () {
            count++;
            return count;
        },
        decrement: function () {
            count--;
            return count;
        },
        reset: function () {
            count = 0;
            return count;
        },
        getCount: function () {
            return count;
        }
    };
}

const counter = createCounter();

const countDisplay = document.getElementById('count');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');

function updateDisplay() {
    countDisplay.textContent = counter.getCount();
}
incrementBtn.addEventListener('click', () => {
    counter.increment();
    updateDisplay();
});

decrementBtn.addEventListener('click', () => {
    counter.decrement();
    updateDisplay();
});

resetBtn.addEventListener('click', () => {
    counter.reset();
    updateDisplay();
});
updateDisplay();
