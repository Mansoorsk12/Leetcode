/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var missingMultiple = function(nums, k) {
    
    let sum=k;
    for(let i =0;i<nums.length;i++){
        if(nums[i]===sum){
            sum=sum+k;
            i=-1;
        }
    }
    return sum  
};