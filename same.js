/* Write a function called same, which accepts two arrays.
The function should return true if every value in the array
has it's corresponding value squared in the second array.
The frequency of values must be the same */

/* given 2 arrays, check if they have the same values, but the one is the squared of the other */
/* The inputs are 2 arrays */
/* The output is true/false */

// function same(arr1, arr2){
//     if(arr1.length != arr2.length) return false;
//     let sortedArr1 = [];
//     let sortedArr2 = [...arr2];

//     for (let i of arr1){
//         sortedArr1.push(i**2);        
//     }

//     sortedArr1.sort(function(a,b){return a-b});
//     sortedArr2.sort(function(a,b){return a-b});
    

//     for (let i=0; i<sortedArr1.length; i++){
//         // console.log(sortedArr1[i], arr2[i])
//         if(sortedArr1[i] !== sortedArr2[i]) return false;
//     }
//     return true;

// }

function same(arr1, arr2){
    if (arr1.length !== arr2.length){
        return false;
    }

    let frequencyCounter1 = {};
    let frequencyCounter2 = {};

    for (let val of arr1){
        frequencyCounter1[val] = (frequencyCounter1[val] || 0) + 1;
    }
    for (let val of arr2){
        frequencyCounter2[val] = (frequencyCounter2[val] || 0) + 1;
    }

    for (let key in frequencyCounter1){
        if (!(key**2 in frequencyCounter2)){
            return false;
        }
        if(frequencyCounter2[key**2] !== frequencyCounter1[key]){
            return false;
        }
    }



    console.log(frequencyCounter1);
    console.log(frequencyCounter2);
    return true;
}


console.log(same([2,1,2,3,4], [4, 4,1,9,16]))
// console.log(same([1,2,3], [1,9]));
// console.log(same([1,2,1], [4,4,1]));