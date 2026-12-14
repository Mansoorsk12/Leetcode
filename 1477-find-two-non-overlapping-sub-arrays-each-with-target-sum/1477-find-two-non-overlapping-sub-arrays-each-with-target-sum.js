/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
var minSumOfLengths = function(arr, target) {
    let n=arr.length;
    let dp=new Array(n+1).fill(n);
    let sum=0;
    let left=0;
    let ans=n+1;
    for(let right=0;right<n;right++){
        sum+=arr[right];
        while(sum>target){
            sum-=arr[left];
            left++;
        }
        dp[right+1]=dp[right]
        if(sum===target){
            ans=Math.min(ans,(right-left+1)+dp[left])
            dp[right+1]=Math.min(dp[right],right-left+1);
        }
    }
    return ans===n+1?-1:ans;
};