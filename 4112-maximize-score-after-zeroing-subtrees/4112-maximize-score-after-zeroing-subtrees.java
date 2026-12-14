import java.util.*;

class Solution {
    List<Integer>[] children;
    int[] op;
    int[] score;
    long[] dp;

    public int maxScore(int[] parent, int[] op, int[] score) {
        int n = parent.length;
        this.op = op;
        this.score = score;

        children = new ArrayList[n];
        for (int i = 0; i < n; i++) {
            children[i] = new ArrayList<>();
        }
        for (int i = 1; i < n; i++) {
            children[parent[i]].add(i);
        }
        dp = new long[n];
        dfs(0);
        return (int) dp[0];
    }

    private void dfs(int u) {
        if (children[u].isEmpty()) {
            dp[u] = score[u];
            return;
        }
        long totalChildrenSum = 0;
        long minDp = Long.MAX_VALUE;

        for (int v : children[u]) {
            dfs(v);
            totalChildrenSum += dp[v];
            minDp = Math.min(minDp, dp[v]);
        }
        if (op[u] == 1) {
            dp[u] = score[u] + totalChildrenSum - minDp;
        } else {
            dp[u] = score[u] + totalChildrenSum - Math.min(0, minDp);
        }
    }
}