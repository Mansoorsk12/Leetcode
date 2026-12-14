/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    s=s.replace(/[^A-Za-z0-9]/g,"").toLowerCase();
    
    let a="";
    for(let i=s.length-1;i>=0;i--){
        a+=s[i];
    }
    
    if(a===s) return true;
    else return false
};