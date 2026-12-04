class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
// multiply an array by 2 and connect both
// examples: input [1,2,3,4,5]   output: [1,2,3,4,5,1,2,3,4,5]
//use the spread operator OR use .concat
return [...nums, ...nums]
    }
}
