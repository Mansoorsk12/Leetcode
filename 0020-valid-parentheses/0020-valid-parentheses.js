/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    
   let value={
        "(":")",
        "{":"}",
        "[":"]"
    }
    
    let st=[]
    for(let i=0;i<s.length;i++){
            
        if(value[s[i]]){
           st.push(s[i])
        }else{
            if(st.length===0||value[st[st.length-1]]!==s[i]){
                return false
            }
            st.pop()
        }
    }return st.length===0
    
};