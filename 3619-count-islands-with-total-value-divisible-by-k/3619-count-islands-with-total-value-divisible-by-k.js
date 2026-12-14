/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var countIslands = function(grid, k) {
    const m = grid.length, n = grid[0].length;
    const dirs = [1, 0, -1, 0, 1];
    let ans = 0;

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] > 0) {
                let sum = grid[i][j];
                grid[i][j] = 0;
                const stack = [i * n + j];

                while (stack.length > 0) {
                    const cur = stack.pop();
                    const r = Math.floor(cur / n), c = cur % n;
                    for (let d = 0; d < 4; d++) {
                        const nr = r + dirs[d], nc = c + dirs[d + 1];
                        if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] > 0) {
                            sum += grid[nr][nc];
                            grid[nr][nc] = 0;
                            stack.push(nr * n + nc);
                        }
                    }
                }

                if (sum % k === 0) ans++;
            }
        }
    }
    return ans;
};