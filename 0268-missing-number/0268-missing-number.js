/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    let n=nums.length;
        let sum = n * (n + 1) / 2;
        let aSum = 0;
        for (let i = 0; i < nums.length; i++) {
            aSum += nums[i];
        }
        if (!nums.includes(0)) {
            return 0;
        } else {
            return (sum - aSum);
        }
};