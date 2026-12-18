// Return a new array with each value appearing only once, keeping the original order.

// O(n2)
function removeDuplicates(arr){
    let newArr = [];

    for (const i of arr){
        if(!newArr.includes(i)) newArr.push(i);       
    }

    return newArr;
}

// O(n)
function removeDuplicates(arr){
    const seen = new Set();
    const newArr = [];

    for (const i of arr){
        if (!seen.has(i)){
            seen.add(i);
            newArr.push(i);
        }
    }

    return newArr;
}

removeDuplicates([1, 2, 1, 3, 2])  // [1, 2, 3]
removeDuplicates([4, 4, 4])        // [4]
removeDuplicates([])               // []