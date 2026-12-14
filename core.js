function isInteger(n) {
    return Number.isInteger(n);
}

function even() {
    const numbers = [];

    for (let i = 2; i <= 20; i += 2) {
        numbers.push(i);
    }

    return numbers;
}

function sumTo(n) {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    return sum;
}

function recSumTo(n) {
    if (n <= 1) {
        return n;
    }

    return n + recSumTo(n - 1);
}

function factorial(n) {
    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}

function isBinary(n) {
    if (!Number.isInteger(n) || n < 1) {
        return false;
    }

    while (n % 2 === 0) {
        n /= 2;
    }

    return n === 1;
}

function fibonacci(n) {
    if (n < 2) {
        return n;
    }

    let previous = 0;
    let current = 1;

    for (let i = 2; i <= n; i++) {
        const next = previous + current;
        previous = current;
        current = next;
    }

    return current;
}

function getOperationFn(initialValue, operatorFn) {
    let currentValue = initialValue;

    return function (newValue) {
        if (operatorFn) {
            currentValue = operatorFn(currentValue, newValue);
        }

        return currentValue;
    };
}

function sequence(start = 0, step = 1) {
    let currentValue = start;

    return function () {
        const result = currentValue;
        currentValue += step;
        return result;
    };
}

function deepEqual(firstObject, secondObject) {
    if (firstObject === secondObject) {
        return true;
    }

    if (Number.isNaN(firstObject) && Number.isNaN(secondObject)) {
        return true;
    }

    if (
        typeof firstObject !== "object" ||
        typeof secondObject !== "object" ||
        firstObject === null ||
        secondObject === null
    ) {
        return false;
    }

    if (Array.isArray(firstObject) !== Array.isArray(secondObject)) {
        return false;
    }

    const firstKeys = Object.keys(firstObject);
    const secondKeys = Object.keys(secondObject);

    if (firstKeys.length !== secondKeys.length) {
        return false;
    }

    for (const key of firstKeys) {
        if (!Object.prototype.hasOwnProperty.call(secondObject, key)) {
            return false;
        }

        if (!deepEqual(firstObject[key], secondObject[key])) {
            return false;
        }
    }

    return true;
}

module.exports = {
    isInteger,
    even,
    sumTo,
    recSumTo,
    factorial,
    isBinary,
    fibonacci,
    getOperationFn,
    sequence,
    deepEqual,
};
