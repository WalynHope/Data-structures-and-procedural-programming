// // PROBLEM 1
// // Algorithm that compares two sets of elements
// and finds the sum of all elements which are present in either of the given set.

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

// PROBLEM 2
// Procedure to calculate the dot product
// v1, v2, and size are passed by value/reference,
// while ps is simulated as an output parameter using an object.
function dot_product(v1, v2, size, ps) {
  ps.value = 0;

  for (let i = 0; i < size; i++) {
    ps.value += v1[i] * v2[i];
  }
}

// Algorithm to determine whether n pairs of vectors are orthogonal
function checkOrthogonalVectors() {
  const n = parseInt(prompt("Enter the number of vector pairs:"));

  // Outer loop for the n pairs of vectors
  for (let pair = 1; pair <= n; pair++) {
    const size = parseInt(
      prompt(`Enter the size of vectors for pair ${pair}:`)
    );

    const v1 = [];
    const v2 = [];

    // Inner loop to fill vector 1
    for (let i = 0; i < size; i++) {
      v1[i] = Number(prompt(`Enter v1[${i}]:`));
    }

    // Inner loop to fill vector 2
    for (let i = 0; i < size; i++) {
      v2[i] = Number(prompt(`Enter v2[${i}]:`));
    }

    // Output parameter
    const ps = { value: 0 };

    // Call the procedure
    dot_product(v1, v2, size, ps);

    // Check if vectors are orthogonal
    if (ps.value === 0) {
      console.log(`Pair ${pair}: The vectors are orthogonal.`);
    } else {
      console.log(`Pair ${pair}: The vectors are not orthogonal.`);
    }
  }
}

// Run the algorithm
checkOrthogonalVectors();