/**
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
var canConstruct = function(ransomNote, magazine) {
    let count=new Array(26).fill(0);

    for(let ch of magazine){
        count[ch.charCodeAt(0)-97]++
    }
    for(let ch of ransomNote){
        let index=ch.charCodeAt(0)-97;
        count[index]--
        if(count[index]<0){
        return false
    }
    }
    
    return true
};