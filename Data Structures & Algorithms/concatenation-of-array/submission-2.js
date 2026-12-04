class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
// multiply an array by 2 and connect both
// examples: input [1,2,3,4,5]   output: [1,2,3,4,5,1,2,3,4,5]
//use the spread operator OR use .concat
let res = []
for(let i = 0; i < nums.length; i++){
    res.push(nums[i])
}
for(let i = 0; i< nums.length;i++){
    res.push(nums[i])
}
    return res
    }
    
}
