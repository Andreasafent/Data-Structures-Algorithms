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
// Return the index of the first character that appears only once. If there is none, return -1.
firstUnique("leetcode")       // 0
firstUnique("loveleetcode")   // 2
firstUnique("aabb")           // -1
firstUnique("")               // -1

// 2. pushZerosBack(arr)
// Move all 0s to the end of the array, keeping the order of the other numbers.
// Change the array itself (don't create a new one) and return it.
pushZerosBack([0, 1, 0, 3, 12])   // [1, 3, 12, 0, 0]
pushZerosBack([0, 0, 1])          // [1, 0, 0]
pushZerosBack([1, 2])             // [1, 2]
pushZerosBack([0])                // [0]

// 3. dedupeInPlace(arr)
// arr is sorted. Remove duplicates by rearranging the array itself, without a new array.
// Return how many unique numbers there are. The first that many entries must be the unique values.
dedupeInPlace([1, 1, 2])                          // 2
dedupeInPlace([0, 0, 1, 1, 1, 2, 2, 3, 3, 4])     // 5
dedupeInPlace([7])                                // 1
dedupeInPlace([])                                 // 0



// 4. commonItems(a, b)
// a and b are sorted arrays. Return the values that appear in both, with no repeats in the result.
commonItems([1, 2, 2, 3, 4], [2, 2, 4, 6])   // [2, 4]
commonItems([1, 2], [3, 4])                  // []
commonItems([], [1])                         // []
commonItems([1, 1, 1], [1, 1])               // [1]


// 5. squareSorted(arr)
// arr is sorted from smallest to largest and may contain negatives.
// Return the squares of its numbers, also sorted. Aim for O(n).
squareSorted([-4, -1, 0, 3, 10])   // [0, 1, 9, 16, 100]
squareSorted([-7, -3, 2, 3, 11])   // [4, 9, 9, 49, 121]
squareSorted([])                   // []



