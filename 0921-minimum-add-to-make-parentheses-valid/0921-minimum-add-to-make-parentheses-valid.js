/**
 * @param {string} s
 * @return {number}
 */
var minAddToMakeValid = function(s) {
    let count=0,add=0
    for(let i of s){
        if(i==="("){
            count++;
        }else{
            if(count>0){
                count--;
            }
            else{
                add++;
            }
        }
        
    }
    return add+count;
};