// Return true if any two different numbers in the array add up to target.

// given an array, if the sum of any 2 numbers add up to target, return true
// input is an array and a target
// output is true/false

// O(n2)
// function hasPairWithSum(arr, target){
//     let remainder;

//     for(let i=0; i<arr.length; i++){
//         remainder = target - arr[i];

//         for (let j=i+1; j<arr.length; j++){
//             if(arr[j]===remainder){
//                 return true;
//             }
//         }
//     }

//     return false;

// }



// O(n)
function hasPairWithSum(arr, target){
    const exists = new Set();
    let remainder;


    for(let i of arr){
        // console.log('i: ', i)
        remainder = target - i;

        if(!exists.has(i)){
            exists.add(i)
            return false;
        }
        
        // console.log('exists: ', exists)
    }

    return true;

}


console.log(hasPairWithSum([1, 2, 3, 4, 3], 7))  // true (3 + 4)
console.log(hasPairWithSum([1, 2, 3], 10))    // false
console.log(hasPairWithSum([5], 10))          // false (you need two different numbers)