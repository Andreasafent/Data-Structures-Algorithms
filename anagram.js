// Return true if the two strings use exactly the same letters, the same number of times each, in any order.

// a function that takes 2 strings, and check if they are an anagram of each other.
// input is 2 strings
// output is true/false

// function anagram(str1, str2){
//     if (str1.length != str2.length) return false;

//     let sortedStr1 = [];
//     let sortedStr2 = [];

//     //loop through str letters and sort arrays
//     for (let i=0; i<str1.length; i++){
//         sortedStr1.push(str1[i]);
//         sortedStr2.push(str2[i]);
//     }

//     sortedStr1.sort();
//     sortedStr2.sort();

//     for (let i=0; i<sortedStr1.length; i++){
//         if(sortedStr1[i] !== sortedStr2[i]) return false;
//     }

//     return true;
// }

function anagram(str1, str2){
    if (str1.length !== str2.length) return false;
    
    let frequencyCounter1 = {};
    let frequencyCounter2 = {};
    
    for (let val of str1){
        frequencyCounter1[val] = (frequencyCounter1[val] || 0) + 1;
    }
    
    for (let val of str2){
        frequencyCounter2[val] = (frequencyCounter2[val] || 0) + 1;
    }

    for (let key in frequencyCounter1){

        if(frequencyCounter1[key] !== frequencyCounter2[key]) return false;
    }

    return true;
}

console.log(anagram('', '')) // true
console.log(anagram('aaz', 'zza')) // false
console.log(anagram('anagram', 'nagaram')) // true
console.log(anagram("rat","car")) // false) 
console.log(anagram('awesome', 'awesom')) // false
console.log(anagram('amanaplanacanalpanama', 'acanalmanplanpamana')) // false
console.log(anagram('qwerty', 'qeywrt')) // true
console.log(anagram('texttwisttime', 'timetwisttext') )// true