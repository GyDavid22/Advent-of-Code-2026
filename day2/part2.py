def load_data() -> str:
    with open('input.txt', 'rt', encoding='utf-8') as f:
        return f.readline().strip()

def main():
    program = load_data()
    waypoints = 'roygbvroygbv'
    waypoints_length = len(waypoints) // 2 # 6
    waypoint_index = 0
    length = 0

    commands: dict[str, int] = dict()
    for i in program:
        commands[i] = commands.get(i, 0) + 1

    newProgram = ''
    for i in range(waypoints_length, 0, -1):
        newProgram += commands.get(waypoints[i], 0) * waypoints[i]

    for i in newProgram:
        old_index = waypoint_index
        waypoint_index = waypoints.index(i, old_index + 1)
        length += waypoint_index - old_index
        if waypoint_index >= waypoints_length:
            waypoint_index -= waypoints_length
    print(length)

main()