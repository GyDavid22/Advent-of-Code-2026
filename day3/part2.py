def load_input() -> list[str]:
    matrix: list[str] = []
    with open('input.txt', 'rt', encoding='utf-8') as f:
        for i in f:
            matrix.append(i.strip())
    return matrix

def main():
    data = load_input()
    squares = 0
    for column in range(len(data) - 1):
        for row in range(len(data[column]) - 1):
            for size in range(1, min(len(data) - column, len(data[column]) - row)):
                for offset in range(size):
                    if (data[column][row + offset] == '#'
                        and data[column + offset][row + size] == '#'
                        and data[column + size][row + size - offset] == '#'
                        and data[column + size - offset][row] == '#'):
                        squares += 1
    print(squares)

main()