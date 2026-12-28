// 1. isMirrored(str)
// Return true if the string reads the same forwards and backwards,
// ignoring spaces, punctuation and capital letters.

function isMirrored(str){

    let left = 0;
    let right = str.length-1;

    while(left<right){

        if(!isCharacter(str[left])) left++;
        else if(!isCharacter(str[right])) right--;
        else if(str[left].toLowerCase() === str[right].toLowerCase()){
            left++;
            right--;
        } else{
            return false;
        }
    }

    return true;
}

function isCharacter(char){
    if((char.toLowerCase()>="a" && char.toLowerCase()<="z") || (char.toLowerCase() >= "0" && char.toLowerCase() <= "9")) return true;
    return false;
}

// console.log(isMirrored("A man, a plan, a canal: Panama"))   // true
// console.log(isMirrored("hello"))                            // false
// console.log(isMirrored(""))                                 // true
// console.log(isMirrored("a."))                               // true
// console.log(isMirrored("ab"))                               // false

// 2. longestCalmStretch(str, k)
// Return the length of the longest substring that contains at most k vowels (a, e, i, o, u).

function longestCalmStretch(str, k){

    let maxLength = 0;
    let start = 0;
    let vowelCount = 0;

    for(let i=0; i<str.length; i++){
        if(isVowel(str[i])) vowelCount++;

        while (vowelCount > k){
            start++
            if(isVowel(str[start-1])) vowelCount--;         
        }
        maxLength = Math.max(maxLength, i-start+1);
        
    }
    return maxLength;

}

function isVowel(char){
    const vowels = ["a", "e", "i", "o", "u"];
    if(vowels.indexOf(char) === -1) return false;
    return true;
}


// console.log(longestCalmStretch("abcdeiou", 2))   // 5
// console.log(longestCalmStretch("xyz", 0))        // 3
// console.log(longestCalmStretch("aeiou", 0))      // 0
// console.log(longestCalmStretch("aeiou", 5))      // 5

// 3. topElement(arr)
// One value appears in more than half of the positions. Return it.
function topElement(arr){
    let tally = new Map();

    for(let i=0; i<arr.length; i++){
        const count = (tally.get(arr[i]) || 0) + 1
        tally.set(arr[i], count);
        if(count > arr.length / 2) return arr[i];
    }

    return null;
}

// console.log(topElement([3, 2, 3]))               // 3
// console.log(topElement([2, 2, 1, 1, 1, 2, 2]))   // 2
// console.log(topElement([7]))                     // 7

// 4. biggestPool(heights)
// Each number is the height of a vertical wall, one unit apart. Pick two walls.
// The water between them holds (shorter wall height) x (distance between them).
// Return the largest amount of water any pair can hold.

function biggestPool(heights){
    let maxAmount = 0;
    let left = 0;
    let right = heights.length-1;

    while (left < right){
        let shorterWall = Math.min(heights[left], heights[right]);
        maxAmount = Math.max(shorterWall * (right-left), maxAmount);
        // console.log(shorterWall);

        if(heights[left] < heights[right]) left++;
        else right--;        
    }

    return maxAmount;
}


// console.log(biggestPool([1, 8, 6, 2, 5, 4, 8, 3, 7]))   // 49
// console.log(biggestPool([1, 1]))                        // 1
// console.log(biggestPool([4, 3, 2, 1, 4]))               // 16
// console.log(biggestPool([1, 2, 1]))                     // 2





// 5. bestWeek(sales, days)
// Return the highest total sales over any run of that many consecutive days.
// If there are fewer entries than days, return null.

function bestWeek(sales, days){
    if(sales.length < days || days === 0) return null;

    let sum = 0;
    let max = 0;

    for (let i=0; i<days; i++){
        sum+=sales[i];
    }
    max = sum;

    for(let i=days; i<sales.length; i++){
        sum+=sales[i];
        sum-=sales[i-days];
        max = Math.max(max, sum)
    }


    return max;
}


// console.log(bestWeek([3, -1, 4, 1, 5, 9, 2, 6], 3))   // 17
// console.log(bestWeek([5], 1))                         // 5
// console.log(bestWeek([1, 2], 3))                      // null
// console.log(bestWeek([1, 5, 5, 1, 1], 2))             // 10


// 1. firstUnique(str)
// Given a string, find the first character that does not appear anywhere else in the string,
// and return its index (starting from 0). If every character repeats, or the string is empty, return -1.

function firstUnique(str){
    let tally = new Map();

    for (let i=0; i<str.length; i++){
        tally.set(str[i], (tally.get(str[i]) || 0) +1);
    }

    for (let i=0; i<str.length; i++){
        if(tally.get(str[i]) === 1) return i;
    }

    return -1;
}

// console.log(firstUnique("leetcode"))            // 0
// console.log(firstUnique("loveleetcode"))     // 2
// console.log(firstUnique("aabb"))             // -1
// console.log(firstUnique(""))                 // -1

// 2. pushZerosBack(arr)
// Given an array of numbers, move every 0 to the end of the array.
// The non-zero numbers must stay in the same relative order as before.
// Modify the original array itself (do not create a new array) and return it.
// Aim for O(n) time and O(1) extra space.

function pushZerosBack(arr){
    let write = 0;

    for (let i=0; i<arr.length; i++){
        // console.log(arr[i]);
        if(arr[i] !== 0){
            [arr[i], arr[write]] = [arr[write], arr[i]];
            write++;
        }
        // console.log(arr);
    }
    return arr;
}

// console.log(pushZerosBack([0, 1, 0, 3, 12]))   // [1, 3, 12, 0, 0]
// console.log(pushZerosBack([0, 0, 1]) )         // [1, 0, 0]
// console.log(pushZerosBack([1, 2]))             // [1, 2]
// console.log(pushZerosBack([0]))                // [0]

// 3. dedupeInPlace(arr)
// Given an array sorted in ascending order (it may contain duplicates),
// rearrange the array itself so that its unique values, in order, are at the FRONT.
// Do not create a new array. Return k, the number of unique values.
// Only the first k entries of the array are checked. What is stored after position k does not matter.

function dedupeInPlace(arr){
    let write = 0;

    for (let i=0; i<arr.length; i++){
        if(arr[i] !== arr[i+1]){
            arr[i] = arr[write];
            write++;
        }
    }
    return write;
}


// console.log(dedupeInPlace([1, 1, 2]))                          // 2
// console.log(dedupeInPlace([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]))     // 5
// console.log(dedupeInPlace([7])  )                              // 1
// console.log(dedupeInPlace([]))                                 // 0





// ---------------------------------------------------------------
// 1. removeValue(arr, val)
// Given an array of numbers and a number val, remove every occurrence of val from the array.
// The other numbers must keep their original order.
// Do not create a new array: rearrange arr itself. Aim for O(n) time and O(1) extra space.
// Return k, the number of elements that are NOT equal to val.
// Checked: the returned k, and that the first k entries are the remaining numbers in their original order.
// Not checked: anything after position k.

function removeValue(arr,val){
    let write = 0;

    for (let i=0; i<arr.length; i++){
        if(arr[i] !== val){
            arr[write] = arr[i];
            write++;
        }
    }

    return write;
}


// console.log(removeValue([3, 2, 2, 3], 3));                      // returns 2, first 2 entries: [2, 2]
// console.log(removeValue([0, 1, 2, 2, 3, 0, 4, 2], 2));          // returns 5, first 5 entries: [0, 1, 3, 0, 4]
// console.log(removeValue([5], 5));                               // returns 0 (no entries are checked)
// console.log(removeValue([5], 1));                               // returns 1, first entry: [5]
// console.log(removeValue([], 1));                                // returns 0

// ---------------------------------------------------------------
// 2. collapseSpaces(chars)
// chars is an array of single characters, for example ['a', ' ', 'b'].
// Replace every run of two or more consecutive spaces with a single space.
// A run at the start or at the end of the array also becomes a single space (it is not removed).
// Do not create a new array. Aim for O(n) time and O(1) extra space.
// Return k, the length of the result.
// Checked: the returned k, and that the first k entries are the collapsed result.
// Not checked: anything after position k.

function collapseSpaces(chars){
    let write = 0;

    for (let i=0; i<chars.length; i++){
        if(chars[i] !== ' ' || chars[i+1] !== ' '){
            chars[write] = chars[i];
            write++;
        }
    }
    console.log(chars);

    return write;
}

// console.log(collapseSpaces(['a', ' ', ' ', 'b']))                       // returns 3, first 3 entries: ['a', ' ', 'b']
// console.log(collapseSpaces([' ', 'a', ' ', ' ', ' ', 'b', ' ']))        // returns 5, first 5 entries: [' ', 'a', ' ', 'b', ' ']
// console.log(collapseSpaces([' ', ' ', ' ']))                            // returns 1, first entry: [' ']
// console.log(collapseSpaces(['x']))                                      // returns 1, first entry: ['x']
// console.log(collapseSpaces([]))                                         // returns 0

// ---------------------------------------------------------------
// 3. dedupeAtMostTwo(arr)
// arr is an array of numbers sorted in ascending order. It may contain duplicates.
// Rearrange arr itself so that every value appears at most TWICE.
// If a value appears 3 or more times, keep only the first two copies. The order stays ascending.
// Do not create a new array. Aim for O(n) time and O(1) extra space.
// Return k, the length of the result.
// Checked: the returned k, and that the first k entries are the result in ascending order.
// Not checked: anything after position k.

function dedupeAtMostTwo(arr){
    let write = 0;

    for (let i=0; i<arr.length; i++){
        if(arr[i+2] !== arr[i]){
            arr[write] = arr[i];
            write++;
        }
    }
    return write;
}

// console.log(dedupeAtMostTwo([1, 1, 1, 2, 2, 3]))                     //   returns 5, first 5 entries: [1, 1, 2, 2, 3]
// console.log(dedupeAtMostTwo([0, 0, 1, 1, 1, 1, 2, 3, 3]))         //   returns 7, first 7 entries: [0, 0, 1, 1, 2, 3, 3]
// console.log(dedupeAtMostTwo([2, 2, 2])                  )         // returns 2, first 2 entries: [2, 2]
// console.log(dedupeAtMostTwo([4])                        )         // returns 1, first entry: [4]
// console.log(dedupeAtMostTwo([])                         )         // returns 0

// ---------------------------------------------------------------
// 4. keepSingles(arr)
// arr is an array of numbers sorted in ascending order. It may contain duplicates.
// Remove EVERY value that appears more than once, so not even one copy of it stays.
// Keep only the values that appear exactly once in the original array. The order stays ascending.
// Do not create a new array. Aim for O(n) time and O(1) extra space.
// Return k, the number of values kept.
// Checked: the returned k, and that the first k entries are the kept values in ascending order.
// Not checked: anything after position k.

function keepSingles(arr){
    let write = 0;

    for (let i=0; i<arr.length; i++){
        if(arr[i-1] !== arr[i] && arr[i+1] !== arr[i]){
            arr[write] = arr[i];
            write++;
        }
    }

    return write;
}

// console.log(keepSingles([1, 1, 2, 3, 3, 4])    )     //   returns 2, first 2 entries: [2, 4]
// console.log(keepSingles([1, 2, 2, 3, 3, 3, 4]) )     //   returns 2, first 2 entries: [1, 4]
// console.log(keepSingles([1, 2, 3])             )     // returns 3, first 3 entries: [1, 2, 3]
// console.log(keepSingles([5, 5, 5])             )     // returns 0
// console.log(keepSingles([7])                   )     // returns 1, first entry: [7]
// console.log(keepSingles([])                    )     // returns 0

// ---------------------------------------------------------------
// 5. compressRuns(chars)
// chars is an array of single characters, for example ['a', 'a', 'b'].
// Compress it in place, run by run. A run is a group of the same character in consecutive positions.
// For each run: write the character once. If the run has length 2 or more, also write the run's length
// right after it, one digit per entry (a run of length 12 is written as '1', '2' in two separate entries).
// A run of length 1 is written as just the character, with no number.
// Do not create a new array. Aim for O(n) time and O(1) extra space.
// Return k, the length of the compressed result.
// Checked: the returned k, and that the first k entries are the compressed result.
// Not checked: anything after position k.

function compressRuns(chars){
    let write = 0;
    let pointer = 0;
    let i=0;

    while (i < chars.length){
        pointer = i;
        while(chars[pointer] === chars[i]){
            pointer++;
        }
        chars[write] = chars[i];
        write++;
        if(pointer-i >= 2) {
            let length = (pointer-i).toString();
            
            for (let j=0; j<length.length; j++){
                
                chars[write] = length[j];
                write++;
            }
        }
        i = pointer;
    }
    
    return write;
    
}

// console.log(compressRuns(['a', 'a', 'b', 'b', 'c', 'c', 'c'])                              )     //   returns 6, first 6 entries: ['a', '2', 'b', '2', 'c',       '3']
// console.log(compressRuns(['a'])                                                            )     //   returns 1, first entry: ['a']
// console.log(compressRuns(['a', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b', 'b']))     //   (an 'a', then twelve 'b' characters) returns 4, first 4 entries: ['a',




// 4. commonItems(a, b)
// Given two arrays sorted in ascending order (each may contain duplicates),
// return a NEW array of the values that appear in both arrays.
// Each value should appear only once in the result, and the result should be in ascending order.

function commonItems(a, b){
    let pointerA = 0;
    let pointerB = 0;
    let finalArr = [];

    while (pointerA < a.length && pointerB < b.length){
        // console.log(`Pointer A: ${a[pointerA]}, PointerB = ${b[pointerB]}`);
        if(a[pointerA] === b[pointerB]){
            if(finalArr[finalArr.length-1] !== a[pointerA]) finalArr.push(a[pointerA]);
            pointerA++;
            pointerB++;
        } else if(a[pointerA] >= b[pointerB]){
            pointerB++;
        } else{
            pointerA++;
        }
        // console.log(finalArr);
    }

    return finalArr;
    
}


// console.log(commonItems([1, 2, 2, 3, 4], [2, 2, 4, 6]))   // [2, 4]
// console.log(commonItems([1, 2], [3, 4]))                  // []
// console.log(commonItems([], [1]))                         // []
// console.log(commonItems([1, 1, 1], [1, 1]) )              // [1]


// 5. squareSorted(arr)
// Given an array of integers sorted in ascending order (it may contain negatives),
// return a NEW array containing the square of each number, also sorted in ascending order.
// Note: the input is sorted, but its squares are not automatically sorted (-4 squared is bigger than 0 squared).
// Squaring everything and then sorting works, but aim for O(n) time.


function squareSorted(arr){
    let left = 0;
    let right = arr.length-1;
    let finalArr = new Array(arr.length);
    let pointer = finalArr.length - 1;

    // return Math.max(arr[left]**2, arr[right]**2);

    while (left <= right){
        let leftSquared = arr[left]**2;
        let rightSquared = arr[right]**2;

        // console.log(leftSquared, rightSquared);

        finalArr[pointer] = Math.max(leftSquared, rightSquared)
        if(leftSquared > rightSquared) left++;
        else right--;
        
        pointer--;

    }
    return finalArr;
}


console.log(squareSorted([-4, -1, 0, 3, 10]))   // [0, 1, 9, 16, 100]
console.log(squareSorted([-7, -3, 2, 3, 11]) )  // [4, 9, 9, 49, 121]
console.log(squareSorted([]))                   // []
