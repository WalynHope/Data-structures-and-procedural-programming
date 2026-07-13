const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];

// 1. Convert set2 into a native Set for ultra-fast lookups
const searchSet = new Set(set2); 
let sum = 0;

// 2. Loop through set1 and check if the element is missing
for (const element of set1) {
    if (!searchSet.has(element)) {
        sum += element;
    }
}

console.log(sum); // Output: 7
