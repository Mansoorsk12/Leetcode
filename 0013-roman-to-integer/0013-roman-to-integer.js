/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function(s) {
    let value={
        I: 1,
        V:5,
        X:10,
        L:50,
        C:100,
        D:500,
        M:1000
    }
    
    let res=0;
    for(let i=0;i<s.length;i++){
        if(value[s[i]]<value[s[i+1]]){
            res-=value[s[i]]
        }else{
            res+=value[s[i]]
        }
    }
    return res;
};
