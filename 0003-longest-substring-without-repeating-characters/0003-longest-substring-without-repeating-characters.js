/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
  if(!s.length) return 0
    let arr = new Int32Array(128)
    let maxCount = 0;
    let pointer = 0;
    for(let i=0 ; i<s.length; i++){
        let char = s.charCodeAt(i)
        pointer = Math.max(pointer, arr[char])
        maxCount = Math.max(maxCount, i - pointer + 1)
        arr[char] = i + 1
    }

    return maxCount
};