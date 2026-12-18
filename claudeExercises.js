// 1. firstUniqueChar(str)
// Return the index of the first character that appears only once in the string, or -1 if there is none.
// firstUniqueChar("leetcode")      // 0
// firstUniqueChar("loveleetcode")  // 2
// firstUniqueChar("aabb")          // -1

// 2. moveZeroes(arr)
// Move all the zeroes to the end of the array, keeping the other numbers in their original order.
// Do it in place (change the original array, no new array), and return it.
// moveZeroes([0, 1, 0, 3, 12])  // [1, 3, 12, 0, 0]
// moveZeroes([1, 2, 3])         // [1, 2, 3]
// moveZeroes([0, 0])            // [0, 0]

// 3. commonElements(arr1, arr2)
// Return an array of the values that appear in both arrays, each value once. Any order is fine.
// commonElements([1, 2, 2, 3], [2, 3, 4])  // [2, 3]
// commonElements([1, 2], [3, 4])           // []
// commonElements([5, 5, 5], [5])           // [5]

// 4. sortedSquares(arr)
// Given a sorted array of integers (it may contain negatives), return a new sorted array of their squares.
// sortedSquares([-4, -1, 0, 3, 10])  // [0, 1, 9, 16, 100]
// sortedSquares([-7, -3, 2, 3, 11])  // [4, 9, 9, 49, 121]
// sortedSquares([1, 2, 3])           // [1, 4, 9]



// 5. hasNearbyDuplicate(arr, k)
// Return true if the array has two equal values whose positions are at most k apart.

function hasNearbyDuplicate(array, k){
    if(k === 0) return false;

    let currentValues = new Set();

    for (let i=0; i<k && i<array.length; i++){
        if(currentValues.has(array[i])) return true;
        currentValues.add(array[i])
    }


    for (let i=k; i<array.length; i++){
        if(currentValues.has(array[i])) return true;
        currentValues.delete(array[i-k])
        currentValues.add(array[i])
    }

    return false;
}

// console.log(hasNearbyDuplicate([1, 2, 3, 1], 3))     // true
// console.log(hasNearbyDuplicate([1, 0, 1, 1], 1))  // true
// console.log(hasNearbyDuplicate([1, 2, 3, 1, 2, 3], 2))  // false






// 6. longestTwoDistinct(str)
// Given a string, write a function called longestTwoDistinct, which finds the length of the longest substring that contains at most two different characters.
// Note that a substring must consist of consecutive characters from the original string.
// In the first example below, "ece" is a substring of "eceba", but "eca" is not.
// "At most two" means a substring made of only one kind of character (like "bbb") also counts.
// Return the length of that substring, not the substring itself. If the string is empty, return 0.
// Constraints:
// Time Complexity - O(N)
// Space Complexity - O(1)

function longestTwoDistinct(str){

    let start = 0;
    let max = 0;
    let tally = new Map();

    for (let i=0; i<str.length; i++){
        // console.log(`${i}: ${str[i]}`);

        tally.set(str[i], (tally.get(str[i]) || 0) + 1)
        // console.log(tally.get(str[start]));
        

        while(tally.size > 2){
            tally.set(str[start], (tally.get(str[start])) - 1);
            if(tally.get(str[start]) === 0) tally.delete(str[start])
            start++;

        }

        if (i-start+1 > max) max = i-start+1;        
        
    }
    return max;

}

longestTwoDistinct("eceba")    // 3 -> because "ece" is the longest
longestTwoDistinct("ccaabbb")  // 5 -> because "aabbb" is the longest
longestTwoDistinct("abc")      // 2 -> because "ab" or "bc"
longestTwoDistinct("aaaa")     // 4 -> one kind of character still counts
longestTwoDistinct("a")        // 1
longestTwoDistinct("")         // 0