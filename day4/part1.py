def load_data():
    data: list[str] = []
    with open('input.txt', 'rt', encoding='utf-8') as f:
        for i in f:
            data.append(i.strip())
    return data

def main():
    data = load_data()
    total_length = 0

    for line in data:
        length = 1
        found = False
        while not found:
            possible = True
            for offset in range(length):
                selected = line[offset::length]
                items = set(selected)
                if not (len(items) == 1 or (len(items) == 2 and '?' in items)):
                    possible = False
                    break
            if possible:
                total_length += length
                found = True
            length += 1
    print(total_length)

main()
