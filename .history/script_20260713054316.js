Given two sets of elements, find the sum of all distinct elements from the set. In other words, find the sum of all elements which are present in either of the given set

const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];


const searchSet = new Set(set2); 
let sum = 0;

//Loop through set1 and check if the element is missing
for (const element of set1) {
    if (!searchSet.has(element)) {
        sum += element;
    }
}

console.log(sum);

