/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var numSubarrayProductLessThanK = function(nums, k) {
    let l=0;
    let ans=1;
    let res=0;
    let count=0;
    for(let i=0;i<nums.length;i++){
        ans*=nums[i];
        while(ans>k){
            ans/=nums[l];
            l++;
        }
        if(nums[i]<k) count+=i - l + 1;
    }return count
};