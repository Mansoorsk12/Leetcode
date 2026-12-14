/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isSymmetric = function(root) {
    let i=0;
    const queue=[[root.left,root.right]]
    while(i<queue.length){
        const[left,right]=queue[i++]
        if(left===null && right===null) continue;
        if(left===null || right===null ||left.val !==right.val){
            return false
        }
        queue.push([left.left ,right.right ])
        queue.push([left.right,right.left])
    }
    return true
};