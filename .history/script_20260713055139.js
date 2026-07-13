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
PROCEDURE dot_product(v1, v2 : ARRAY_OF FLOAT, VAR ps : FLOAT)
VAR
    i : INTEGER
BEGIN
    ps := 0
    // Check if vectors have the same dimension
    IF (v1.length <:> v2.length) THEN
        Write("Vectors must have the same dimension")
        RETURN
    END_IF

    // Calculate dot product: sum of element-by-element products
    FOR i FROM 0 TO v1.length - 1 DO
        ps := ps + (v1[i] * v2[i])
    END_FOR
END