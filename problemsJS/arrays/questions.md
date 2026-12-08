# Questions on Arrays

<details>
<summary>1. Create and Access
</summary>
Problem: Create an array of five favorite fruits. Print the first element, the last element (without using a fixed index), and the total number of elements. Then change the second element to a different fruit and print the array.
Concept: creating arrays, indexing, length, updating an element.

</details>

<details>
<summary>2. Add and Remove Elements
</summary>
Problem: Start with the array [10, 20, 30]. Using push, pop, unshift, and shift, perform these steps in order and print the array after each step: add 40 at the end, remove the last element, add 5 at the start, remove the first element.
Concept: push, pop, unshift, shift.

</details>

<details>
<summary>3. Print All Elements
</summary>
Problem: Given an array of five student names, print every name with its position in the format "1. Ravi", using a for loop, and then print them again using forEach.
Concept: looping through arrays, forEach.

</details>

<details>
<summary>4. Sum and Average
</summary>
Problem: Given an array of marks [78, 85, 92, 64, 70], calculate and print the sum and the average, using a for...of loop.
Concept: iterating arrays, accumulating a value.

</details>

<details>
<summary>5. Search in an Array
</summary>
Problem: Given an array of city names and a city entered by the user, print whether the city exists in the array and, if it does, at which position. Use includes and indexOf.
(e.g., ["Raipur", "Bhilai", "Durg"] and "Bhilai" - Found at index 1)
Concept: includes, indexOf, returns of -1.

</details>

<details>
<summary>6. Slice and Splice
</summary>
Problem: Given the array [1, 2, 3, 4, 5, 6, 7, 8], do the following and print the results:
- Using slice, copy the elements 3, 4, 5 into a new array and show that the original array is unchanged.
- Using splice, remove the elements 6 and 7 from the original array.
- Using splice, insert the value 99 at index 2 without removing anything.
Concept: slice vs splice, non-mutating vs mutating methods.

</details>

<details>
<summary>7. Sorting Numbers
</summary>
Problem: Given the array [40, 100, 1, 5, 25, 10], sort it first with the default sort() and observe the result, then sort it correctly in ascending order, and then in descending order, using a compare function. Explain in a comment why the default result looks wrong.
Concept: sort and compare function.

</details>

<details>
<summary>8. map and filter
</summary>
Problem: Given the array of prices [250, 499, 1200, 80, 650]:
- Use map to create a new array with 10 percent GST added to each price.
- Use filter to create a new array of prices above 500.
- Print both arrays and confirm that the original array did not change.
Concept: map, filter, creating new arrays.

</details>

<details>
<summary>9. reduce, find, some, every
</summary>
Problem: Given the array of marks [45, 78, 32, 90, 67]:
- Use reduce to find the total marks.
- Use find to get the first mark above 60.
- Use some to check whether any student scored above 85.
- Use every to check whether all students passed (40 or above).
Concept: reduce, find, some, every.

</details>

<details>
<summary>10. Array of Objects
</summary>
Problem: Given the array of students
[{ name: "Ravi", marks: 78 }, { name: "Simran", marks: 91 }, { name: "Aman", marks: 35 }, { name: "Priya", marks: 64 }],
write code to do the following:
- Print the names of all students using map.
- Create a list of students who passed (marks 40 or above) using filter.
- Find the student with the highest marks.
- Print the class average.
Concept: arrays of objects, combining array methods.

</details>
