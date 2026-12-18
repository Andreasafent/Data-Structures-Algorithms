// Write a function called sumZero which accepts a sorted array of integers. 
// The function should find the first pair where the sum is 0. 
// Return an array that includes both values that sum to zero or undefined if a pair does not exist


function sumZero(arr){

    let left = 0;
    let right = arr.length - 1;

    while(left<right){
        let sum = arr[left] + arr[right];
        if (sum === 0){
            return [arr[left], arr[right]];
        }else if( sum > 0){
            right--;
        }else{
            left++;
        }
    }    
}

// console.log(sumZero([-4,-3,-2,-1,0,1,2,3,10]));



// Implement a function called countUniqueValues, which accepts a sorted array, 
// and counts the unique values in the array. There can be negative numbers in the array, 
// but it will always be sorted.

function countUniqueValues(arr){
    let counter = 0;
    let left = 0;

    for(let i=0; i<arr.length; i++){
        if(arr[left] === arr[left+1]){
            left++;
        }else {
            counter++;
            left++;
        }
    }

    return counter;    
}

// console.log(countUniqueValues([1,1,1,1,1,2])); // 2
// console.log(countUniqueValues([1,2,3,4,4,4,7,7,12,12,13])); // 7
// console.log(countUniqueValues([-5,-5,-4,-4,-4,-2,0,1,2,3,4,7,7,12,12,13,13])); // 11
// console.log(countUniqueValues([])); // 0
// console.log(countUniqueValues([-2,-1,-1,0,1])); // 4


function countUniqueValues2(arr){
    if(arr.length === 0) return 0;
 
    let i = 0;

    for (let j=1; j<arr.length; j++){
        if (arr[i] !== arr[j]){
            i++;
            arr[i] = arr[j];
        }
    }
    return i + 1;

}

// console.log(countUniqueValues2([1,1,1,1,1,2])); // 2
// console.log(countUniqueValues2([1,2,3,4,4,4,7,7,12,12,13])); // 7
// console.log(countUniqueValues2([-5,-5,-4,-4,-4,-2,0,1,2,3,4,7,7,12,12,13,13])); // 11
// console.log(countUniqueValues2([])); // 0
// console.log(countUniqueValues2([-2,-1,-1,0,1])); // 4




// Return true if the characters of str1 appear in str2 in the same order, though not necessarily next to each other.

function isSubsequence(str1, str2){
    let pointer1 = 0;

    for (let i=0; i<str2.length; i++){
        if(str1[pointer1] === str2[i]){
            pointer1++;
        }
        if(pointer1 === str1.length) return true;

    }
    return pointer1 === str1.length;

}

// console.log(isSubsequence("hello", "hello world"))  // true
// console.log(isSubsequence("sing", "sting"))  // true
// console.log(isSubsequence("abc", "acb")) // false




// Given a sorted array of numbers, return true if any pair of values in it averages to target.

function averagePair(arr, target){
    let left=0;
    let right=arr.length-1;
    let avg;

    while (left<right){
        avg = (arr[left]+arr[right]) / 2;

        if(avg > target){
            right--;
        } else if(avg < target){
            left++;
        } else {
            return true;
        }
    }

    return false;
}

// console.log(averagePair([1, 2, 3], 2))    // true (1 and 3)
// console.log(averagePair([1, 2, 3], 2.5))    // true (2 and 3)
// console.log(averagePair([1, 3, 3, 5, 6, 7, 10, 12, 14], 4))    // true (3 and 5)
// console.log(averagePair([-1, 0, 3, 4, 5, 6], 4.1))             // false
// console.log(averagePair([], 4))             // false




// Combine two sorted arrays into one new sorted array.

function mergeSortedArrays(arr1, arr2){
    let pointer1 = 0;
    let pointer2 = 0;
    let result = [];

    while (pointer1 < arr1.length && pointer2 < arr2.length){
        if(arr1[pointer1] <= arr2[pointer2]){
            result.push(arr1[pointer1]);
            pointer1++;
        }else{
            result.push(arr2[pointer2]);
            pointer2++;
        }
    }
    while(pointer1 < arr1.length){
        result.push(arr1[pointer1]);
        pointer1++;
    }
    while(pointer2 < arr2.length){
        result.push(arr2[pointer2]);
        pointer2++;
    }

    return result;    
}
// Basic interleaving
console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6]));        // [1, 2, 3, 4, 5, 6]

// One array runs out first (leftovers must be added)
console.log(mergeSortedArrays([1, 2, 3], [4, 5, 6]));        // [1, 2, 3, 4, 5, 6]
console.log(mergeSortedArrays([4, 5, 6], [1, 2, 3]));        // [1, 2, 3, 4, 5, 6]
console.log(mergeSortedArrays([1, 2], [3, 4, 5, 6, 7]));     // [1, 2, 3, 4, 5, 6, 7]

// Empty arrays
console.log(mergeSortedArrays([], [1]));                     // [1]
console.log(mergeSortedArrays([1], []));                     // [1]
console.log(mergeSortedArrays([], []));                      // []

// Duplicates, within and across arrays
console.log(mergeSortedArrays([1, 1, 3], [1, 2, 2]));        // [1, 1, 1, 2, 2, 3]
console.log(mergeSortedArrays([5, 5], [5, 5]));              // [5, 5, 5, 5]

// Negatives and zero
console.log(mergeSortedArrays([-5, -1, 0], [-3, 2]));        // [-5, -3, -1, 0, 2]

// Different lengths with a small value arriving late
console.log(mergeSortedArrays([10], [1, 2, 3, 4, 5]));       // [1, 2, 3, 4, 5, 10]

// Single elements
console.log(mergeSortedArrays([2], [1]));                    // [1, 2]