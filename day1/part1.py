def load_input() -> list[int]:
    data: list[int] = []
    with open('input.txt', 'rt', encoding='utf-8') as f:
        for i in f:
            line = i.strip()
            data.append(int(line))
    return data

def main():
    data = load_input()
    counts: dict[int, int] = dict()
    for i in data:
        if not i in counts.keys():
            counts[i] = 1
        else:
            counts[i] += 1
    sorted_tuple = sorted([ (i, counts[i]) for i in counts.keys() ], key=lambda x: x[1], reverse=True)
    multiplied = 1
    for i in range(3):
        multiplied *= sorted_tuple[i][0]
    print(multiplied)

main()