/**
 * @param {string} seq
 * @return {number[]}
 */
var maxDepthAfterSplit = function(seq) {
    return seq.split("").map((val,i)=>(i&1)^(val==="("));
};