def load_data() -> str:
    with open('input.txt', 'rt', encoding='utf-8') as f:
        return f.readline().strip()

def main():
    program = load_data()
    waypoints = 'roygbvroygbv'
    waypoints_length = len(waypoints) // 2 # 6
    waypoint_index = 0
    length = 0
    for i in program:
        old_index = waypoint_index
        waypoint_index = waypoints.index(i, old_index + 1)
        length += waypoint_index - old_index
        if waypoint_index >= waypoints_length:
            waypoint_index -= waypoints_length
    print(length)

main()