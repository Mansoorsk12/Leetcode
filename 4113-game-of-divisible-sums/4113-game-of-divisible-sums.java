class Solution {
    public long maxDifference(int[] nums) {
        int n = nums.length;

        long[] dp = new long[n + 1];
        boolean[] divisble = new boolean[n + 1];

        for (int i = n - 1; i >= 0; i--) {
            long sum1 = nums[i];
            boolean div1 = (sum1 % 3 == 0);
            long res1 = sum1 + (div1 ? -dp[i + 1] : dp[i + 1]);
            long maxRes = res1;

            if (i + 1 < n) {
                long sum2 = (long) nums[i] + nums[i + 1];
                boolean div2 = (sum2 % 3 == 0);
                long res2 = sum2 + (div2 ? -dp[i + 2] : dp[i + 2]);
                maxRes = Math.max(maxRes, res2);
            }
            dp[i] = maxRes;
        }
        return dp[0];
    }
}