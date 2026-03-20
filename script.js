function knightMoves(start, end) {
  let path = [start];
  // global visited best for bfs
  const visited = new Set([start.join(",")]); // compare on string is easier in js
  const moves = [
    [1, 2],
    [2, 1],
    [2, -1],
    [1, -2],
    [-1, -2],
    [-2, -1],
    [-2, 1],
    [-1, 2],
  ];

  let q = [path];
  while (q.length > 0) {
    const path = q.shift();
    const cur = path[path.length - 1];

    if (cur[0] === end[0] && cur[1] === end[1]) {
      return path;
    }

    for (const move of moves) {
      const next = [cur[0] + move[0], cur[1] + move[1]];
      const key = next.join(",");
      if (!visited.has(key)) {
        if (next[0] <= 7 && next[0] >= 0 && next[1] <= 7 && next[1] >= 0) {
          visited.add(key);
          q.push([...path, next]);
        }
      }
    }
  }

  return null;
}

console.log(knightMoves([0, 0], [3, 3]));
console.log(knightMoves([3, 3], [0, 0]));
console.log(knightMoves([0, 0], [7, 7]));
