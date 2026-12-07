import fs = require("fs");

interface ILocation {
    type: 'ABSOLUTE' | 'RELATIVE' | 'BETWEEN';
    cords: { x: number, y: number; } | null; // Can contain both absolute and relative coordinates, or null if type === 'BETWEEN'
    rel1: string | null; // RELATIVE
    rel2: string | null; // BETWEEN, for ABSOLUTE both are null. These are dependencies for calculation.
}

const parseInput = () => {
    const points: Map<string, ILocation> = new Map();
    const data = fs.readFileSync('input.txt', { encoding: 'utf-8' }).trim().split('\n');
    for (const line of data) {
        const split = line.split(' '); // 0: name; 1: constant IS; 2-: params based on relation
        const name = split[0]!;
        const relation = split.slice(2);
        if (relation.indexOf('at') !== -1) {
            const cords = relation[1]?.split(',').map(c => Number(c))!;
            points.set(name, {
                type: 'ABSOLUTE',
                cords: {
                    x: cords[0]!,
                    y: cords[1]!
                },
                rel1: null,
                rel2: null
            });
        } else if (relation.indexOf('from') !== -1) {
            const cords = relation[0]?.split(',').map(c => Number(c))!;
            const rel1 = relation[2]!.trim();
            points.set(name, {
                type: 'RELATIVE',
                cords: {
                    x: cords[0]!,
                    y: cords[1]!
                },
                rel1: rel1,
                rel2: null
            });
        } else if (relation.indexOf('between') !== -1) {
            const rel1 = relation[1]!;
            const rel2 = relation[3]!.trim();
            points.set(name, {
                type: 'BETWEEN',
                cords: null,
                rel1: rel1,
                rel2: rel2
            });
        }
    }
    return points;
};

const calculate = (toCalculate: string, points: Map<string, ILocation>, cache: Map<string, { x: number, y: number; }>): { x: number, y: number; } => {
    if (cache.has(toCalculate)) {
        return cache.get(toCalculate)!;
    }
    const point = points.get(toCalculate)!;
    let result: { x: number, y: number; } | undefined;
    if (point.type === 'RELATIVE') {
        const rel1 = calculate(point.rel1!, points, cache);
        result = {
            x: rel1.x + point.cords?.x!,
            y: rel1.y + point.cords?.y!
        };
    } else if (point.type === 'BETWEEN') {
        const rel1 = calculate(point.rel1!, points, cache);
        const rel2 = calculate(point.rel2!, points, cache);
        result = {
            x: (rel1.x + rel2.x) / 2,
            y: (rel1.y + rel2.y) / 2
        };
    }
    cache.set(toCalculate, result!);
    return result!;
};

(() => {
    const points = parseInput();
    const cache: Map<string, { x: number, y: number; }> = new Map();
    points.entries().forEach(p => {
        if (p[1].type === 'ABSOLUTE') {
            cache.set(p[0], p[1].cords!);
        }
    });
    const result = calculate('SHOVEL', points, cache);
    console.log(`${result.x},${result.y}`);
})();