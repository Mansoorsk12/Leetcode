/**
 * @param {number} n
 * @return {number}
 */
var countCommas = function(n) {
    let ans=0
    let st=1000;
    while(st<=n){
        ans+=(n-st)+1;
        st=st*1000;
    }
    return ans;
};