//creating a simple calculator module to perform basic arithmetic operations, store each calculation details in an array and display the history of calculations.
const calculator = (() => {
    const history = [];

    const add = (a, b) => {
        const result = a + b;
        history.push({ operation: 'add', operands: [a, b], result });
        return result;
    };

    const subtract = (a, b) => {
        const result = a - b;
        history.push({ operation: 'subtract', operands: [a, b], result });
        return result;
    };

    const multiply = (a, b) => {
        const result = a * b;
        history.push({ operation: 'multiply', operands: [a, b], result });
        return result;
    };

    const divide = (a, b) => {
        if (b === 0) {
            throw new Error("Division by zero is not allowed.");
        }
        const result = a / b;
        history.push({ operation: 'divide', operands: [a, b], result });
        return result;
    };

    const getHistory = () => {
        return history;
    };

    return {
        add,
        subtract,
        multiply,
        divide,
        getHistory
    };
})();

// Example usage:
console.log(calculator.add(5, 3));       // 8
console.log(calculator.subtract(10, 4)); // 6
console.log(calculator.multiply(2, 3));  // 6
console.log(calculator.divide(8, 2));    // 4
console.log(calculator.getHistory());

//show symbols instead of words in the history
const getFormattedHistory = () => {
    const symbolMap = {
        add: '+',
        subtract: '-',
        multiply: '*',
        divide: '/'
    };

    return calculator.getHistory().map(entry => {
        const [a, b] = entry.operands;
        const symbol = symbolMap[entry.operation];
        return `${a} ${symbol} ${b} = ${entry.result}`;
    });
};

// Example usage of formatted history:
console.log(getFormattedHistory()); 