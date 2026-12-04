def load_data():
    with open('input.txt', 'rt', encoding='utf-8') as f:
        return f.read().replace('\n', '').strip()

def main():
    line = load_data()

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
            print(length)
            found = True
        length += 1

main()
