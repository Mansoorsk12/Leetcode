class Solution {
    public int countConsistent(int[] nums) {
        int count = 0;
        int n = nums.length;

        for (int i = 0; i < n; i++) {
            int currentAnd = nums[i];
            int currentMin = nums[i];

            for (int j = i; j < n; j++) {
                currentAnd &= nums[j];
                currentMin = Math.min(currentMin, nums[j]);

                if (currentAnd == currentMin) {
                    count++;
                }
            }
        }
        return count;
    }
}