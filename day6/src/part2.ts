import fs = require("fs");

const parseInput = () => {
    const data = fs.readFileSync('input.txt', { encoding: 'utf-8' }).trim();
    const graph = new Map<number, Set<number>>();
    for (const line of data.split('\n')) {
        const split = line.split('-');
        const id = Number(split[0]);
        const connections = split[1]!.split(',').map(c => Number(c));
        if (!graph.has(id)) {
            graph.set(id, new Set(connections));
        } else {
            graph.set(id, graph.get(id)!.union(new Set(connections)));
        }
        for (const cId of connections) {
            if (!graph.has(cId)) {
                graph.set(cId, new Set([id]));
            } else {
                graph.get(cId)!.add(id);
            }
        }
    }
    return graph;
};

const reconstructGraph = (data: Map<number, Set<number>>) => {
    // Assuming that the grid is a perfect square with no points missing,
    // also every point is connected to their neighbors.
    const squareLength = Math.sqrt(data.size);
    const edges: typeof data = new Map();
    const middles: typeof data = new Map();
    data.entries().forEach(i => {
        if (i[1].size === 2 || i[1].size === 3) {
            edges.set(i[0], i[1]);
        } else if (i[1].size === 4) {
            middles.set(i[0], i[1]);
        }
    });
    const graph: number[][] = [];
    for (let i = 0; i < squareLength; i++) {
        const line: number[] = [];
        for (let j = 0; j < squareLength; j++) {
            line.push(NaN);
        }
        graph.push(line);
    }
    const beginningCorner: number = edges.keys().find(k => edges.get(k)!.size === 2)!;
    edges.delete(beginningCorner);
    graph[0]![0] = beginningCorner;
    for (let i = 1; i < squareLength; i++) {
        const selected = edges.keys().find(k => edges.get(k)!.has(graph[0]![i - 1]!))!;
        graph[0]![i] = selected;
        edges.delete(selected);
    }
    for (let i = 1; i < squareLength; i++) {
        const selected = edges.keys().find(k => edges.get(k)!.has(graph[i - 1]![squareLength - 1]!))!;
        graph[i]![squareLength - 1] = selected;
        edges.delete(selected);
    }
    for (let i = squareLength - 2; i >= 0; i--) {
        const selected = edges.keys().find(k => edges.get(k)!.has(graph[squareLength - 1]![i + 1]!))!;
        graph[squareLength - 1]![i] = selected;
        edges.delete(selected);
    }
    for (let i = squareLength - 2; i > 0; i--) {
        const selected = edges.keys().find(k => edges.get(k)!.has(graph[i + 1]![0]!))!;
        graph[i]![0] = selected;
        edges.delete(selected);
    }
    for (let i = 1; i < squareLength - 1; i++) {
        for (let j = 1; j < squareLength - 1; j++) {
            const selected = middles.keys().find(k => middles.get(k)?.has(graph[i]![j - 1]!) && middles.get(k)?.has(graph[i - 1]![j]!))!;
            graph[i]![j] = selected;
            middles.delete(selected);
        }
    }
    return graph;
};

(() => {
    const graph = reconstructGraph(parseInput());
    const fixPoints: { [x in number]: { x: number, y: number; } } = {
        1: { x: 47, y: 30 },
        2: { x: 29, y: 59 },
        3: { x: 56, y: 35 }
    };
    let p2026: { x: number, y: number; } | undefined;
    const actual: { [x in number]: { x: number, y: number; } } = {};
    for (let i = 0; i < graph.length; i++) {
        for (let j = 0; j < graph[i]!.length; j++) {
            if (graph[i]![j] === 2026) {
                p2026 = { x: i, y: j };
            }
            if (graph[i]![j] === 1) {
                actual[1] = { x: i, y: j };
            }
            if (graph[i]![j] === 2) {
                actual[2] = { x: i, y: j };
            }
            if (graph[i]![j] === 3) {
                actual[3] = { x: i, y: j };
            }
        }
    }
    let found = false;
    for (const swap of [false, true]) {
        for (const sx of [1, -1]) {
            for (const sy of [1, -1]) {
                const transform = (p: { x: number, y: number; }) => ({
                    x: (swap ? p.y : p.x) * sx,
                    y: (swap ? p.x : p.y) * sy
                });

                const t1 = transform(actual[1]!);
                const tx = fixPoints[1]!.x - t1.x;
                const ty = fixPoints[1]!.y - t1.y;

                const valid = [1, 2, 3].every(id => {
                    const p = transform(actual[id]!);
                    return p.x + tx === fixPoints[id]!.x
                        && p.y + ty === fixPoints[id]!.y;
                });

                if (valid) {
                    const p = transform(p2026!);
                    console.log(`${p.x + tx},${p.y + ty}`);
                    found = true;
                    break;
                }
            }
            if (found) {
                break;
            }
        }
        if (found) {
            break;
        }
    }
})();