def load_input() -> list[str]:
    matrix: list[str] = []
    with open('input.txt', 'rt', encoding='utf-8') as f:
        for i in f:
            matrix.append(i.strip())
    return matrix

def main():
    data = load_input()
    squares = 0
    for i in range(len(data)):
        for j in range(len(data[i])):
            if data[i][j] == '#':
                for k in range(1, min(len(data) - i, len(data[i]) - j)):
                    if data[i + k][j] == '#' and data[i][j + k] == '#' and data[i + k][j + k] == '#':
                        squares += 1
    print(squares)

main()