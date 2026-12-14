
var secondHighest = function(s) {
    let max=-1;
    let second=-1;
    
    for(let a of s){
        if(a>='0'&& a<='9'){
            let num =Number(a);
        
        if(num>max){
            second=max;
            max=num;
        }else if(max!==num && num>second){
            second=num;
        }
    }
    }
    return second;
   
};