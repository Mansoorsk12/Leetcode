/**
 * @param {number[]} nums
 * @return {number[]}
 */
var leftRightDifference = function(nums) {
    let ls=[];
    let rs=[];
    let ans=[];
    ls[0]=0
    for(let j=1;j<nums.length;j++){
        ls[j]=ls[j-1]+nums[j-1]
    }
    rs[nums.length-1]=0
    for(let i=nums.length-2;i>=0;i--){
        rs[i]=nums[i+1]+rs[i+1]
    }
    for(let i=0;i<nums.length;i++){
        ans[i]=Math.abs(ls[i]-rs[i])
    }
    return ans;
};