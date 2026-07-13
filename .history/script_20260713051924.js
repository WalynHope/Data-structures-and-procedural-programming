// Jhttps://www.geeksforgeeks.org/dsa/top-100-data-structure-and-algorithms-dsa-interview-questions-topic-wise/avaScript Find the sum of all non-repeated
// elements in an array

// Find the sum of all non-repeated elements
// in an array
function findSum(arr) {
// Intialize a variable with 0 to contain final answer
let sum = 0;

// Traverse the input array
for (let i=0; i<arr.length; i++) {
let j=i+1;
while(j<arr.length){
// If any element present on the right of arr[i] that has
// same value as arr[i] then break the loop
if(arr[j]==arr[i]){break;}
j++;
}
// If no such element exists then add this element's value into sum
if(j==arr.length){sum+=arr[i];}
}

// Finally return the answer
return sum;
}

// Driver code
let arr = [1, 2, 3, 1, 1, 4, 5, 6];
console.log(findSum(arr));