
// ***************** FREQUENCY COUNTER *****************

// 1. Frequency Counter - sameFrequency
// Write a function called sameFrequency. Given two positive integers, find out if the two numbers have the same frequency of digits.
// Your solution MUST have the following complexities:
// Time: O(N)

function sameFrequency(int1, int2){
    const str1 = int1.toString();
    const str2 = int2.toString();

    if(str1.length !== str2.length) return false;

    const tally1 = {};
    const tally2 = {};


    for(let digit of str1){
        tally1[digit] = (tally1[digit] || 0) + 1;
    }

    for(let digit of str2){
        tally2[digit] = (tally2[digit] || 0) + 1;
    }

    for (const key in tally1){
        if(tally1[key] !== tally2[key]) return false;

    }   
    return true;
}


sameFrequency(182,281) // true
sameFrequency(34,14) // false
sameFrequency(3589578, 5879385) // true
sameFrequency(22,222) // false
sameFrequency(12,13) // false





// 2. Frequency Counter / Multiple Pointers - areThereDuplicates
// Implement a function called, areThereDuplicates which accepts a variable number of arguments, 
// and checks whether there are any duplicates among the arguments passed in.  
// You can solve this using the frequency counter pattern OR the multiple pointers pattern.

// Restrictions:
// Time - O(n)
// Space - O(n)

// Bonus:
// Time - O(n log n)
// Space - O(1)

function areThereDuplicates(...args) {
    
    const sortedArr = args.sort();

    for (let i = 0; i < sortedArr.length-1; i++){
        if(sortedArr[i] === sortedArr[i+1]) return true;
    }
    return false;
}

areThereDuplicates(1, 2, 3) // false
areThereDuplicates(1, 2, 2) // true 
areThereDuplicates('a', 'b', 'c', 'a') // true



// 3. Frequency Counter - constructNote
// Write a function called constructNote, which accepts two strings, a message and some letters. 
// The function should return true if the message can be built with the letters that you are given, or it should return false.
// Assume that there are only lowercase letters and no space or special characters in both the message and the letters.

// Bonus Constraints:
// If M is the length of message and N is the length of letters:
// Time Complexity: O(M+N)
// Space Complexity: O(N)

function constructNote(message, letters){
    const letterTally = {};

    for (const letter of letters){
        letterTally[letter] = (letterTally[letter] || 0) + 1;
    }

    for (const letter of message) {
        if(letterTally[letter] > 0) letterTally[letter]--;
        else return false;
    } 

    return true;
}

constructNote('z', 'abc') // false
constructNote('aa', 'abc') // false
constructNote('abc', 'dcba') // true
constructNote('aabbcc', 'bcabcaddff') // true



// 4. Frequency Counter - findAllDuplicates
// Given an array of positive integers, some elements appear twice and others appear once. 
// Find all the elements that appear twice in this array. Note that you can return the elements in any order.
// Time Complexity - O(n)

function findAllDuplicates(arr){
    if(arr.length <= 1) return [];
    const arrTally = {};
    const finalArr = [];

    for(const i of arr){
        arrTally[i] = (arrTally[i] || 0) + 1;
        if(arrTally[i] === 2) finalArr.push(i);
    }

    return finalArr;
}

findAllDuplicates([4,3,2,7,8,2,3,1]) // array with 2 and 3
findAllDuplicates([4, 3, 2, 1, 0]) // []
findAllDuplicates([4, 3, 2, 1, 0, 1, 2, 3]) // array with 3, 2, and 1



// ***************** MULTIPLE POINTERS *****************


// 5. Multiple Pointers - averagePair
// Write a function called averagePair. Given a sorted array of integers and a target average, determine if there is a pair of values in the array where the average of the pair equals the target average. 
// There may be more than one pair that matches the average target.

// Bonus Constraints:
// Time: O(N)
// Space: O(1)

function averagePair(){

}

averagePair([1,2,3],2.5) // true
averagePair([1,3,3,5,6,7,10,12,19],8) // true
averagePair([-1,0,3,4,5,6], 4.1) // false
averagePair([],4) // false


// 6. Multiple Pointers - isSubsequence
// Write a function called isSubsequence which takes in two strings and checks whether the characters in the first string form a subsequence of the characters in the second string. 
// In other words, the function should check whether the characters in the first string appear somewhere in the second string, without their order changing.
// Your solution MUST have AT LEAST the following complexities:
// Time Complexity - O(N + M)
// Space Complexity - O(1)

function isSubsequence() {

}

isSubsequence('hello', 'hello world'); // true
isSubsequence('sing', 'sting'); // true
isSubsequence('abc', 'abracadabra'); // true
isSubsequence('abc', 'acb'); // false (order matters)




// 7. Frequency Counter / Multiple Pointer - findPair
// Given an unsorted array and a number n, find if there exists a pair of elements in the array whose difference is n. 
// This function should return true if the pair exists or false if it does not.

// Part 1 - solve this with the following requirements:
// Time Complexity Requirement - O(n)
// Space Complexity Requirement - O(n)

// Part 2 - solve this with the following requirements:
// Time Complexity Requirement - O(n log n)
// Space Complexity Requirement - O(1)

function findPair(arr, n){
    const seen = new Set();
    

    for(let i=0; i<arr.length; i++){

        if(seen.has(arr[i]-n) || seen.has(arr[i]+n)) return true;
        seen.add(arr[i])
    }
    return false;

}

findPair([6,1,4,10,2,4], 2) // true
findPair([8,6,2,4,1,0,2,5,13],1); // true
findPair([4,-2,3,10],-6); // true
findPair([6,1,4,10,2,4], 22); // false
findPair([], 0); // false
findPair([5,5], 0); // true
findPair([-4,4], -8); // true
findPair([-4,4], 8); // true
findPair([1,3,4,6],-2); // true
findPair([0,1,3,4,6],-2); // true
findPair([1,2,3], 0); // false




// ***************** SLIDING WINDOW *****************


// 8. Sliding Window - maxSubarraySum
// Given an array of integers and a number, write a function called maxSubarraySum, which finds the maximum sum of a subarray with the length of the number passed to the function. 
// Note that a subarray must consist of consecutive elements from the original array. 
// In the first example below, [100, 200, 300] is a subarray of the original array, but [100, 300] is not. 
// Constraints:
// Time Complexity - O(N)
// Space Complexity - O(1)

function maxSubarraySum(arr, num){
    if (arr.length < num) return null;

    let max = -Infinity;
    let sum = 0;

    for(let i=0; i<num; i++){
        // console.log(arr[i])
        sum+=arr[i];
    }

    max=sum;

    // console.log(`Sum 1st window: ${sum}`);
    
    for(let i=num; i<arr.length; i++){
        sum-=arr[i-num];
        sum+=arr[i];
        // console.log(`Sum ${i}th window: ${sum}`);
        if (sum>max) max=sum;
    }
    
    // console.log(`Final max: ${max}`);
    return max;

}

// console.log(maxSubarraySum([1,1,1,1,9,9], 3)) // 19
// console.log(maxSubarraySum([100,200,300,400], 2)) // 700
// console.log(maxSubarraySum([1,4,2,10,23,3,1,0,20], 4)) // 39 
// console.log(maxSubarraySum([-3,4,0,-2,6,-1], 2)) // 5
// console.log(maxSubarraySum([3,-2,7,-4,1,-1,4,-2,1],2)) // 5
// console.log(maxSubarraySum([2,3], 3)) // null



// 9. Sliding Window - minSubArrayLen
// Write a function called minSubArrayLen which accepts two parameters - an array of positive integers and a positive integer. 
// This function should return the minimal length of a contiguous subarray of which the sum is greater than or equal to the integer passed to the function. 
// If there isn't one, return 0 instead. 
// Time Complexity - O(n)
// Space Complexity - O(1)


function minSubArrayLen(){
  // add whatever parameters you deem necessary - good luck!
}

minSubArrayLen([2,3,1,2,4,3], 7) // 2 -> because [4,3] is the smallest subarray
minSubArrayLen([2,1,6,5,4], 9) // 2 -> because [5,4] is the smallest subarray
minSubArrayLen([3,1,7,11,2,9,8,21,62,33,19], 52) // 1 -> because [62] is greater than 52
minSubArrayLen([1,4,16,22,5,7,8,9,10],39) // 3
minSubArrayLen([1,4,16,22,5,7,8,9,10],55) // 5
minSubArrayLen([4, 3, 3, 8, 1, 2, 3], 11) // 2
minSubArrayLen([1,4,16,22,5,7,8,9,10],95) // 0




// 10. Sliding Window - findLongestSubstring
// Write a function called findLongestSubstring, which accepts a string and returns the length of the longest substring with all distinct characters. 
// Time Complexity - O(n)

function findLongestSubstring(){

}


findLongestSubstring('') // 0
findLongestSubstring('rithmschool') // 7
findLongestSubstring('thisisawesome') // 6
findLongestSubstring('thecatinthehat') // 7
findLongestSubstring('bbbbbb') // 1
findLongestSubstring('longestsubstring') // 8
findLongestSubstring('thisishowwedoit') // 6




// Claude sliding windows

// 1. maxAverage(arr, k)         [fixed window, a running sum]
// Return the highest average of any k consecutive numbers.

function maxAverage(arr, k){
    if(k > arr.length || k === 0) return null;

    let sum=0;
    let highestSum = -Infinity;
    
    for (let i=0; i<k; i++){
        sum+=arr[i];
    }
    highestSum = sum;


    for (let i=k; i<arr.length; i++){
        sum -= arr[i-k];
        sum += arr[i]

        if(sum > highestSum) highestSum = sum

    }
    return highestSum/k;
}

// console.log(maxAverage([-1, -12, -5, -6, -50, -3], 4))  // -6
// console.log(maxAverage([1, 12, -5, -6, 50, 3], 4))  // 12.75
// console.log(maxAverage([5], 1))                     // 5
// console.log(maxAverage([2, 3], 3))                  // null (no window fits)

// 2. countGoodWindows(arr, k, target)   [fixed window, a running sum, a counter]
// Return how many windows of k consecutive numbers have a sum of at least target.

function countGoodWindows(arr, k, target){
    if(arr.length < k || k === 0) return null;

    let sum = 0;
    let countWindows = 0;

    for(let i=0; i<k; i++){
        sum+=arr[i];
    }
    if (sum >= target) countWindows++;

    for(let i=k; i<arr.length; i++){
        sum -= arr[i-k]
        sum += arr[i];
        if(sum >=target) countWindows++;
    }

    return countWindows;

}

// console.log(countGoodWindows([2, 1, 5, 1, 3, 2], 3, 8))  // 2 (the sums are 8, 7, 9, 6)
// console.log(countGoodWindows([1, 1, 1], 2, 5))          // 0
// console.log(countGoodWindows([4, 4, 4], 1, 4))           // 3
// console.log(countGoodWindows([4, 4, 4], 4, 4))           // null
// console.log(countGoodWindows([4, 4, 4], 0, 4))           // null

// 3. maxDistinctInWindow(arr, k)   [fixed window, a tally with counts]
// Return the largest number of different values found in any window of k consecutive items.

function maxDistinctInWindow(arr, k){
    if(k > arr.length || k === 0) return null;

    let tally = new Map();

    for (let i=0; i<k; i++){
        tally.set(arr[i], (tally.get(arr[i]) || 0) + 1)
    }

    let max = tally.size


    for (let i=k; i<arr.length; i++){
        let leavingItem = tally.get(arr[i-k])

        tally.set(arr[i-k], --leavingItem);
        if(leavingItem === 0) tally.delete(arr[i-k]);
        tally.set(arr[i], (tally.get(arr[i]) || 0) + 1);


        if(tally.size > max) max = tally.size;
        
    }

    return max;
}

// console.log(maxDistinctInWindow([1, 2, 1, 3, 4, 2, 3], 4)) // 4
// console.log(maxDistinctInWindow([1, 1, 1, 1], 2))          // 1
// console.log(maxDistinctInWindow([1, 2], 5))                // null
// console.log(maxDistinctInWindow([1, 1, 2, 2], 2))           // 2
// console.log(maxDistinctInWindow([5, 5, 5], 1))              // 1
// console.log(maxDistinctInWindow([1, 2, 2, 3], 4))           // 3
// console.log(maxDistinctInWindow([1, 1, 1, 1, 2, 3], 3))     // 3
// console.log(maxDistinctInWindow([1, 2, 3, 1, 1, 1], 3))     // 3
// console.log(maxDistinctInWindow([1, 2, 3, 3, 3, 3], 2))     // 2
// console.log(maxDistinctInWindow([1, 2, 1, 2, 1], 2))        // 2
// console.log(maxDistinctInWindow([0, 0, -1], 2))             // 2
// console.log(maxDistinctInWindow([1, 2, 3, 4, 5], 3))        // 3
// console.log(maxDistinctInWindow([], 1))                     // null
// console.log(maxDistinctInWindow([1, 2, 3], 0))              // decide: null? 0?

// 4. longestOnes(arr, k)   [variable window, a counter]
// Given an array of 0s and 1s, you may flip at most k zeros into ones.
// Return the length of the longest run of ones you can end up with.

function longestOnes(arr, k){
    let max = 0;
    let start = 0;
    let countZeros = 0;

    for(let i=0; i<arr.length; i++){
        // console.log(i);
        
        if(arr[i] === 0) countZeros++;
        // console.log(countZeros);

        while (countZeros > k){
            if(arr[start] === 0) countZeros--;
            start++;
        }

        if(i-start+1 > max) max = i-start+1;
    }
    return max;
}

// console.log(longestOnes([1, 1, 0, 0, 1, 1, 1, 0, 1], 2))  // 7
// console.log(longestOnes([1, 1, 1], 0))                    // 3
// console.log(longestOnes([0, 0, 0], 0))                    // 0
// console.log(longestOnes([0, 0], 1))                       // 1

// 5. countSubarraysBelow(arr, target)   [variable window, a running sum, counting]
// Given an array of positive integers, return how many consecutive subarrays have a sum less than target.

function countSubarraysBelow(arr, target){
    let count = 0;
    let start = 0;
    let sum = 0;
    
    for(let i=0; i<arr.length; i++){
        
        sum+=arr[i];
        
        while(sum >= target){
            sum-=arr[start];
            start++;
        }
        
        count += i-start+1
    }

    return count;
}



// console.log(countSubarraysBelow([2, 5, 6], 10))  // 4 ([2], [5], [6], [2,5])
// console.log(countSubarraysBelow([1, 1, 1], 3))   // 5
// console.log(countSubarraysBelow([10], 5))        // 0
// console.log(countSubarraysBelow([1], 0))        // 0




// 1. longestAtMostTwoEach(str)   [variable window, tally, shrink on a count]
// Return the length of the longest substring in which no character appears more than twice.

function longestAtMostTwoEach(str){
    let max = 0;
    let tally = new Map();
    let start = 0;


    for (let i=0; i<str.length; i++){
        // console.log(str[i]);
        tally.set(str[i], (tally.get(str[i]) || 0 ) + 1);
        
        while(tally.get(str[i]) > 2){
            tally.set(str[start], tally.get(str[start]) - 1);
            start++;
        }

        if(i-start+1 > max) max = i-start+1;
    }


    return max;

}

// console.log(longestAtMostTwoEach("aabbbcc"))   // 4
// console.log(longestAtMostTwoEach("abcabc"))    // 6
// console.log(longestAtMostTwoEach("aaaa"))      // 2
// console.log(longestAtMostTwoEach("aabaa"))     // 3
// console.log(longestAtMostTwoEach(""))          // 0
// console.log(longestAtMostTwoEach("a"))        // 1   single character
// console.log(longestAtMostTwoEach("aaabcd"))   // 5   the best window is at the very end ("aabcd")



// 2. countProductBelow(arr, limit)   [variable window, running product, counting]
// arr holds positive integers. Return how many contiguous subarrays have a product strictly less than limit.

function countProductBelow(arr, limit){
    if(limit <= 1) return 0;
    let count = 0, product = 1, start = 0;

    for (let i=0; i<arr.length; i++){
        product *= arr[i]

        while(product >= limit){
            product /= arr[start];
            start++
        }

        count += i-start+1;
    }
    return count;
}

// console.log(countProductBelow([10, 5, 2, 6], 100))   // 8
// console.log(countProductBelow([1, 2, 3], 0))   // 0
// console.log(countProductBelow([1, 1, 1], 1))   // 0
// console.log(countProductBelow([1, 1, 1], 2))   // 6
// console.log(countProductBelow([], 10))// 0   empty array
// console.log(countProductBelow([100], 50))// 0   single item that is too big
// console.log(countProductBelow([5], 10))// 1   single item that fits
// console.log(countProductBelow([1, 100, 1], 50))// 2   a too-big item in the middle
// console.log(countProductBelow([2, 3], 100))// 3   everything is valid, never shrinks



// countAllDistinctWindows(arr, k)   [fixed window, tally with counts, counter]
// Return how many windows of size k contain only distinct values (no repeats).

function countAllDistinctWindows(arr, k){
    if (k > arr.length || k === 0) return 0;

    let count = 0;
    let tally = new Map();

    for (let i=0; i<k; i++){
        tally.set(arr[i], (tally.get(arr[i]) || 0) + 1)
    }

    if(tally.size === k) count++;

    for (let i=k; i<arr.length; i++){
        tally.set(arr[i], (tally.get(arr[i]) || 0) + 1);
        tally.set(arr[i-k], tally.get(arr[i-k]) - 1);
        
        if(tally.get(arr[i-k]) === 0) tally.delete(arr[i-k]);

        if(tally.size === k) count++;
    }

    return count;
}

console.log(countAllDistinctWindows([1, 2, 1, 3, 4], 3))   // 2
console.log(countAllDistinctWindows([1, 2, 3, 1], 3))   // 2
console.log(countAllDistinctWindows([1, 1, 1], 2))   // 0
console.log(countAllDistinctWindows([1, 2, 3], 3))   // 1
console.log(countAllDistinctWindows([5, 5], 1))   // 2
console.log(countAllDistinctWindows([1, 2], 5))   // 0   no window fits
console.log(countAllDistinctWindows([1, 2], 0))   // 0   no window fits

























// ***************** DIVIDE AND CONQUER *****************

// 11. Divide and Conquer - countZeroes 
// Given an array of 1s and 0s which has all 1s first followed by all 0s, write a function called countZeroes, which returns the number of zeroes in the array.
// Time Complexity - O(log n)

function countZeroes(){

}

countZeroes([1,1,1,1,0,0]) // 2
countZeroes([1,0,0,0,0]) // 4
countZeroes([0,0,0]) // 3
countZeroes([1,1,1,1]) // 0



// 12. Divide and Conquer - sortedFrequency 
// Given a sorted array and a number, write a function called sortedFrequency that counts the occurrences of the number in the array 
// Time Complexity - O(log n)

function sortedFrequency(){

}

sortedFrequency([1,1,2,2,2,2,3],2) // 4 
sortedFrequency([1,1,2,2,2,2,3],3) // 1 
sortedFrequency([1,1,2,2,2,2,3],1) // 2 
sortedFrequency([1,1,2,2,2,2,3],4) // -1



// 13. Divide and Conquer - findRotatedIndex 
// Write a function called findRotatedIndex which accepts a rotated array of sorted numbers and an integer. 
// The function should return the index of the integer in the array. If the value is not found, return -1.
// Constraints:
// Time Complexity - O(log n)
// Space Complexity - O(1)

function findRotatedIndex(){

}

findRotatedIndex([3,4,1,2],4) // 1
findRotatedIndex([6, 7, 8, 9, 1, 2, 3, 4], 8) // 2
findRotatedIndex([6, 7, 8, 9, 1, 2, 3, 4], 3) // 6
findRotatedIndex([37,44,66,102,10,22],14) // -1
findRotatedIndex([6, 7, 8, 9, 1, 2, 3, 4], 12) // -1
findRotatedIndex([11,12,13,14,15,16,3,5,7,9], 16) // 5