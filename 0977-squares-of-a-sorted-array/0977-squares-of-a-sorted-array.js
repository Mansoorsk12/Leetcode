/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function(nums) {
    let sqr=[];
    for(let i=0;i<nums.length;i++){
        rs=nums[i]**2;
        sqr.push(rs)
    }
    return sqr.sort((a,b)=>a-b)
};