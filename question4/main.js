function createTrackedFunction() {
    let invocationCount = 0;
    let instanceCount = 0;

    function TrackedFunction() {
        instanceCount++;
        this.instanceId = instanceCount;
        this.createdAt = new Date().toLocaleTimeString();
    }

    TrackedFunction.invoke = function () {
        invocationCount++;
        return {
            invocations: invocationCount,
            instances: instanceCount,
            timestamp: new Date().toLocaleTimeString()
        };
    };

    TrackedFunction.getStats = function () {
        return {
            invocations: invocationCount,
            instances: instanceCount
        };
    };

    TrackedFunction.reset = function () {
        invocationCount = 0;
        instanceCount = 0;
    };

    return TrackedFunction;
}

const MyFunction = createTrackedFunction();

const invocationsDisplay = document.getElementById('invocations');
const instancesDisplay = document.getElementById('instances');
const historyDiv = document.getElementById('history');
const invokeBtn = document.getElementById('invokeBtn');
const createInstanceBtn = document.getElementById('createInstanceBtn');
const resetBtn = document.getElementById('resetBtn');

function updateDisplay() {
    const stats = MyFunction.getStats();
    invocationsDisplay.textContent = stats.invocations;
    instancesDisplay.textContent = stats.instances;
}

function addToHistory(message) {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.textContent = message;
    historyDiv.insertBefore(item, historyDiv.firstChild);
}

invokeBtn.addEventListener('click', () => {
    const result = MyFunction.invoke();
    updateDisplay();
    addToHistory(`Function invoked at ${result.timestamp} | Total: ${result.invocations} invocations, ${result.instances} instances`);
});

createInstanceBtn.addEventListener('click', () => {
    const instance = new MyFunction();
    updateDisplay();
    addToHistory(`Instance #${instance.instanceId} created at ${instance.createdAt}`);
});

resetBtn.addEventListener('click', () => {
    MyFunction.reset();
    updateDisplay();
    historyDiv.innerHTML = '';
    addToHistory('All counters reset');
});

updateDisplay();
