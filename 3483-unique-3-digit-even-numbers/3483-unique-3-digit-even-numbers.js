/**
 * @param {number[]} digits
 * @return {number}
 */
var totalNumbers = function(digits) {
  let freq=Array(10).fill(0);

  for(let d of digits){
    freq[d]++;
  }
  let count=0
  for(let a=1;a<=9;a++){
    for(let b=0;b<=9;b++){
        for(let c=0;c<=8;c+=2){
            if(freq[a]===0||freq[b]===0||freq[c]===0){
                continue;
            }
            if(a===b && b===c && freq[a]<3) continue;
            if(a===b && freq[a]<2) continue;
            if(a===c && freq[a]<2) continue;
            if(b===c && freq[b]<2) continue;
            count++;
        }
    }
  }
  return count
};