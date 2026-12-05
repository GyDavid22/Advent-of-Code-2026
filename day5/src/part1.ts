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
    switch (operation.operation) {
        case "APPEND":
            return current * 10 + operation.param1!;
        case "MULTIPLY":
            return current * operation.param1!;
        case "DIVIDE":
            return Math.floor(current / operation.param1!);
        case "REPLACE":
            return Number(current.toString().replaceAll(operation.param1!.toString(), operation.param2!.toString()));
        case "OCTAL":
            return Number(current.toString(8));
        case "BACKSPACE":
            return Math.floor(current / 10);
        default:
            break;
    }
    return NaN; // Never happens
};

const loadData = () => {
    return fs.readFileSync('input.txt', { encoding: 'utf-8' }).trim();
};

(() => {
    const operations = compile(loadData());
    const MAX_DEPTH = 3;
    let results = new Set<number>();
    results.add(0);
    for (let i = 0; i < MAX_DEPTH; i++) {
        const newResults = new Set<number>();
        for (const j of results) {
            for (let k = 0; k < operations.length; k++) {
                newResults.add(execute(operations[k]!, j));
            }
        }
        results = results.union(newResults);
    }
    let sum = 0;
    results.forEach(r => sum += r);
    console.log(sum);
})();