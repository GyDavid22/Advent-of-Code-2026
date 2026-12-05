import fs = require("fs");

interface IOperation {
    operation: 'APPEND' | 'MULTIPLY' | 'DIVIDE' | 'REPLACE' | 'OCTAL' | 'BACKSPACE',
    param1: number | null,
    param2: number | null;
}

// So that operations don't have to be parsed before each execution
const compile = (data: string): IOperation[] => {
    const operations: IOperation[] = [];
    for (const item of data.split(' ')) {
        if (/^\[\d+\]$/.test(item)) {
            operations.push({ operation: 'APPEND', param1: Number(item.slice(1, item.length - 1)), param2: null });
        } else if (/^\[\*\d+\]$/.test(item)) {
            operations.push({ operation: 'MULTIPLY', param1: Number(item.slice(2, item.length - 1)), param2: null });
        } else if (/^\[\/\d+\]$/.test(item)) {
            operations.push({ operation: 'DIVIDE', param1: Number(item.slice(2, item.length - 1)), param2: null });
        } else if (/^\[\d+->\d+\]$/.test(item)) {
            const split = item.split('->');
            operations.push({ operation: 'REPLACE', param1: Number(split[0]!.slice(1)), param2: Number(split[1]!.slice(0, split[1]!.length - 1)) });
        } else if (/^\[oct\]$/.test(item)) {
            operations.push({ operation: 'OCTAL', param1: null, param2: null });
        } else if (/^\[bksp\]$/.test(item)) {
            operations.push({ operation: 'BACKSPACE', param1: null, param2: null });
        }
    }
    return operations;
};

const execute = (operation: IOperation, current: number): number => {
    let result: number = NaN;
    switch (operation.operation) {
        case "APPEND":
            result = current * 10 + operation.param1!;
            break;
        case "MULTIPLY":
            result = current * operation.param1!;
            break;
        case "DIVIDE":
            return Math.floor(current / operation.param1!);
        case "REPLACE":
            return Number(current.toString().replaceAll(operation.param1!.toString(), operation.param2!.toString()));
        case "OCTAL":
            result = Number(current.toString(8));
            break;
        case "BACKSPACE":
            return Math.floor(current / 10);
        default:
            break;
    }
    return result > 9999 ? current : result;
};

const loadData = () => {
    return fs.readFileSync('input.txt', { encoding: 'utf-8' }).trim();
};

(() => {
    const operations = compile(loadData());
    const toTest: number[] = [0];
    const found: boolean[] = [true];
    for (let i = 0; i < 9999; i++) found.push(false);
    while (toTest.length) {
        const current = toTest.pop()!;
        for (const operation of operations) {
            const result = execute(operation, current);
            if (!found[result]) {
                toTest.push(result);
                found[result] = true;
            }
        }
    }
    let sum = 0;
    for (let i = 0; i < found.length; i++) {
        if (found[i]) {
            sum += i;
        }
    }
    console.log(sum);
})();