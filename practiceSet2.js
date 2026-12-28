// ============================================================
// Practice set 2 - ranked by difficulty (easiest first)
// Patterns are NOT labelled. Guess the pattern before you code.
// Write your solution inside each function, run with: node practiceSet2.js
// Expected outputs are in the comments next to each call.
// ============================================================


// ------------------------------------------------------------
// 1. firstRepeated(arr)            target time: ~10 min
// ------------------------------------------------------------
// arr is an array of numbers.
// Scan left to right and return the first value that you meet
// for the second time. If no value repeats, return null.
// Up to 100,000 elements, so aim for O(n).
//
// Checked: only the returned value.
function firstRepeated(arr) {
    let seen = new Set();

    for (let i=0; i<arr.length; i++){
        if (seen.has(arr[i])) return arr[i];
        seen.add(arr[i]);
    }

    return null;
}

// console.log(firstRepeated([2, 5, 1, 2, 3, 5])); // 2   (the second 2 shows up before the second 5)
// console.log(firstRepeated([1, 2, 3]));          // null
// console.log(firstRepeated([4, 4]));             // 4
// console.log(firstRepeated([7]));                // null
// console.log(firstRepeated([]));                 // null


// ------------------------------------------------------------
// 2. isSubsequence(s, t)           target time: ~10-15 min
// ------------------------------------------------------------
// s and t are strings.
// Return true if s can be obtained from t by deleting zero or
// more characters without changing the order of the rest.
// Otherwise return false.
// Aim for O(s.length + t.length) time and O(1) extra space.
//
// Checked: only the returned boolean.
function isSubsequence(s, t) {

    let pointerS = 0;
    let pointerT = 0;

    while (pointerS < s.length && pointerT < t.length){
        if(s[pointerS] === t[pointerT]){
            // console.log(s[pointerS], t[pointerT]);
            pointerS++;
            pointerT++;
        }else{
            pointerT++;
        }
    }
    return pointerS === s.length;
}

console.log(isSubsequence("abc", "ahbgdc")); // true
console.log(isSubsequence("axc", "ahbgdc")); // false
console.log(isSubsequence("", "abc"));       // true
console.log(isSubsequence("a", ""));         // false
console.log(isSubsequence("", ""));          // true


// ------------------------------------------------------------
// 3. evensFirst(arr)               target time: ~15 min
// ------------------------------------------------------------
// arr is an array of non-negative integers.
// Rearrange it IN PLACE so that all even numbers come before all
// odd numbers, and return k, the number of even values.
// The order inside each group does not matter.
// Do not create a new array. O(n) time, O(1) extra space.
//
// Checked: the returned k, that the first k entries are all even,
// that the rest are all odd, and that no value was lost or added.
function evensFirst(arr) {
    // your code here
}

// let e1 = [3, 1, 2, 4];
// console.log(evensFirst(e1), e1); // 2, first 2 are 2 and 4 (any order), last 2 are 3 and 1 (any order)
// let e2 = [2, 4, 6];
// console.log(evensFirst(e2), e2); // 3, same 3 numbers
// let e3 = [1, 3, 5];
// console.log(evensFirst(e3), e3); // 0, same 3 numbers
// let e4 = [7];
// console.log(evensFirst(e4), e4); // 0, [7]
// let e5 = [];
// console.log(evensFirst(e5), e5); // 0, []


// ------------------------------------------------------------
// 4. countPairsWithSum(arr, target)   target time: ~20 min
// ------------------------------------------------------------
// arr is an unsorted array of integers (may be negative, may
// contain duplicates). target is an integer.
// Return how many pairs of DIFFERENT positions i < j satisfy
// arr[i] + arr[j] === target.
// Up to 100,000 elements, so O(n^2) is too slow.
//
// Checked: only the returned number.
function countPairsWithSum(arr, target) {
    // your code here
}

// console.log(countPairsWithSum([1, 5, 7, -1, 5], 6)); // 3   (positions 0+1, 0+4, 2+3)
// console.log(countPairsWithSum([3, 3, 3], 6));        // 3
// console.log(countPairsWithSum([1, 2, 3], 10));       // 0
// console.log(countPairsWithSum([3], 6));              // 0
// console.log(countPairsWithSum([], 3));               // 0


// ------------------------------------------------------------
// 5. shortestWindow(arr, target)   target time: ~25 min
// ------------------------------------------------------------
// arr is an array of positive integers, target is a positive
// integer.
// Return the length of the shortest contiguous subarray whose sum
// is AT LEAST target. If there is none, return 0.
// O(n) time.
//
// Checked: only the returned length.
function shortestWindow(arr, target) {
    // your code here
}

// console.log(shortestWindow([2, 3, 1, 2, 4, 3], 7)); // 2   ([4,3])
// console.log(shortestWindow([1, 4, 4], 4));          // 1
// console.log(shortestWindow([8], 7));                // 1
// console.log(shortestWindow([1, 1, 1], 5));          // 0
// console.log(shortestWindow([], 3));                 // 0


// ------------------------------------------------------------
// 6. zeroTriplets(arr)             target time: ~40 min (hardest)
// ------------------------------------------------------------
// arr is an array of integers (may be negative, may contain
// duplicates), up to 3,000 elements.
// Count the distinct triplets of VALUES [a, b, c] that sum to 0,
// using three different positions. Two triplets with the same
// values count once, whatever the order or the positions.
// Aim for O(n^2). You may reorder or copy arr.
//
// Checked: only the returned number.
function zeroTriplets(arr) {
    // your code here
}

// console.log(zeroTriplets([-1, 0, 1, 2, -1, -4])); // 2   ([-1,-1,2] and [-1,0,1])
// console.log(zeroTriplets([-2, 0, 1, 1, 2]));      // 2   ([-2,0,2] and [-2,1,1])
// console.log(zeroTriplets([0, 0, 0, 0]));          // 1
// console.log(zeroTriplets([1, 2, -2, -1]));        // 0
// console.log(zeroTriplets([]));                    // 0