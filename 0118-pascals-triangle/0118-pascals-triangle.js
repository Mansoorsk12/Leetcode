/**
 * @param {number} numRows
 * @return {number[][]}
 */
var generate = function(numRows) {
    const triangle=[];
    if(numRows===0) return []

    const firstrow=[1]
    triangle.push(firstrow)
    if(numRows===1) return triangle;

    for(let i=1;i<numRows;i++){
        const prev=triangle[i-1]
        const row=[];
        row.push(1)
        for(let j=1;j<i;j++){
            const ele=prev[j-1]+prev[j]
            row.push(ele)
        }
        row.push(1);
        triangle.push(row)
    }
    return triangle;
};