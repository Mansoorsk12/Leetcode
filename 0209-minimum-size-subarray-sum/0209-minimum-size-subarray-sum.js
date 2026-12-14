/**
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function(target, nums) {
    let l=0;
    let min=nums.length+1
    let sum=0;
    for(let r=0;r<nums.length;r++){
        sum+=nums[r]
        while(sum>=target){
            sum-=nums[l];
            min=Math.min(min,r-l+1)
            l++
        }
    }
    return min==nums.length+1?0:min
};