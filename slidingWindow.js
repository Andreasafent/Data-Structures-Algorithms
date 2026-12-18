// Write a function called maxSubarraySum which accepts an array of integers and a number called n. 
// The function should calculate the maximum sum of n consecutive elements in the array. 

function maxSubarraySum(arr, num){
    let maxSum = 0;
    let tempSum = 0;

    if(arr.length < num) return null;

    for (let i=0; i<num; i++){
        maxSum += arr[i]
    }

    tempSum = maxSum;

    for (let i=num; i<arr.length; i++){
        tempSum = tempSum - arr[i - num] + arr[i];
        maxSum = Math.max(maxSum, tempSum);
    }

    return maxSum;
}

// console.log(maxSubarraySum([2,6,9,3,1,8,5,6,3], 3));



// Return the smallest sum of n consecutive elements in the array, or null if the array is shorter than n. 

function minSubarraySum(arr, num){
    if (num > arr.length) return null;

    let minSum = 0;
    let tempSum = 0;

    for(let i=0; i<num; i++){
        minSum += arr[i]
    }

    tempSum = minSum;

    for (let i=num; i<arr.length; i++){
        tempSum = tempSum - arr[i - num] + arr[i]
        minSum = Math.min(minSum, tempSum)
    }

    return minSum;
}


// console.log(minSubarraySum([2,6,9,3,1,8,5,6,3], 3));    // 12 (3 + 1 + 8)
// console.log(minSubarraySum([-3,4,-1,2], 2));            // 1 (-3 + 4)
// console.log(minSubarraySum([1,2], 3));                  // null



// Return the largest number of vowels (a, e, i, o, u) in any substring of length k, or null if k is longer than the string.

function maxVowels(str, num){
    if (num > str.length) return null;

    let count = 0;
    let max = 0;

    let vowels = new Set(['a', 'e', 'i', 'o', 'u'])

    for(let i=0; i<num; i++){
        if(vowels.has(str[i])) count++;
    }
    max = count;

    for(let i=num; i<str.length; i++){
        if(vowels.has(str[i])) count++;
        if(vowels.has(str[i-num])) count--;

        if(count > max ) max = count;
    }

    return max;
}

// console.log(maxVowels("abciiidef", 3)); // 3 ("iii")
// console.log(maxVowels("aeiou", 2));     // 2
// console.log(maxVowels("rhythms", 3));   // 0
// console.log(maxVowels("hello", 7));     // null



// Given an array of positive integers, return the length of the shortest continuous subarray whose sum is at least target. Return 0 if no such subarray exists.

function minSubArrayLen(arr, target){

    let min = Infinity;
    let start=0 , sum = 0;

    for (let i=0; i<arr.length; i++){
        sum+=arr[i];
        while(sum >= target){
            if(i-start+1 < min) min = i-start+1
            sum-=arr[start];
            start++;
            
        }
    }

    return min===Infinity ? 0 : min;
}

// console.log(minSubArrayLen([2,3,1,2,4,3], 7))  // 2 (4 + 3)
// console.log(minSubArrayLen([2,1,6,5,4], 9))  // 2 (5 + 4)
// console.log(minSubArrayLen([1,4,4], 4))  // 1
// console.log(minSubArrayLen([1,1,1], 11))  // 0



// Given an array of positive integers, return the length of the longest contiguous subarray whose sum is at most target. 
// Return 0 if even a single item is too big.
function longestSubarrayAtMost(arr, target){
    let sum = 0;
    let start = 0;
    let max = 0;

    for(let i=0; i<arr.length; i++){
        sum += arr[i];
        // console.log('Sum: ' + sum);

        while(sum > target){
            sum-=arr[start];
            start++;
        }
        max = Math.max(i-start+1, max);
    }
    

    return max;
}



// console.log(longestSubarrayAtMost([2,1,3,1,1,4], 5))  // 3 ([1,3,1] or [3,1,1])
// console.log(longestSubarrayAtMost([1,2,3], 10))       // 3 (the whole array)
// console.log(longestSubarrayAtMost([5,6,7], 4)  )      // 0
// console.log(longestSubarrayAtMost([4], 4)  )          // 1
// console.log(longestSubarrayAtMost([3,1,2,1,1,1], 4))  // 3






// Return the length of the longest substring that has no repeated characters.
function longestUniqueSubstring(str){
    let length = 0;
    let start = 0;
    let max = 0;
    let values = new Set();

    for(let i=0; i<str.length; i++){
        
        while(values.has(str[i])){
            values.delete(str[start])
            start++;
        }

        values.add(str[i]);
        length = values.size;
        max = Math.max(length, max)

    }
    
    return max
}


console.log(longestUniqueSubstring("abcabcbb"))  // 3 ("abc")
console.log(longestUniqueSubstring("bbbbb"))     // 1
console.log(longestUniqueSubstring("pwwkew"))    // 3 ("wke")
console.log(longestUniqueSubstring(""))          // 0
console.log(longestUniqueSubstring("dvdf"))      // 3 ("vdf")
console.log(longestUniqueSubstring("abba"))      // 2 ("ab" or "ba")