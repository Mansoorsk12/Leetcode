/**
 * @param {string} s
 * @return {number}
 */
var maxDepth = function(s) {
    let ans=0;
    let res=0;

    for(let ch of s){
        if(ch===")"){
            ans--;
        }
        if(ch!=="("){
            continue;
        }
        ans++
        if(ans>res){
            res=ans;
        }
    }
    return res
};