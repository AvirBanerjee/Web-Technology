# Questions on Functions

<details>
<summary>1. Greeting Function
</summary>
Problem: Write a function named greet that takes a name as a parameter and prints "Hello, <name>! Welcome to JavaScript." Call it with two different names.
Concept: function declaration, parameters, calling a function.

</details>

<details>
<summary>2. Add Two Numbers
</summary>
Problem: Write a function that takes two numbers, returns their sum, and then print the returned value outside the function. Also explain in a comment what happens if the function uses console.log instead of return.
Concept: return statement, return value vs printing.

</details>

<details>
<summary>3. Even or Odd Function
</summary>
Problem: Write a function that takes a number and returns the string "Even" or "Odd". Test it with 8, 15, and 0.
Concept: functions with conditionals, returning values.

</details>

<details>
<summary>4. Function Expression
</summary>
Problem: Write a function that calculates the area of a rectangle (length x width) as a function expression stored in a const variable. Then write the same function as a function declaration, and call both before and after their definitions to observe which one works before it is defined.
Concept: function expression vs declaration, hoisting.

</details>

<details>
<summary>5. Arrow Functions
</summary>
Problem: Rewrite the following as arrow functions, using the shortest correct syntax for each:
- A function that returns the square of a number.
- A function that takes a name and returns "Hi, <name>".
- A function with no parameters that prints "Hello".
Concept: arrow function syntax, implicit return.

</details>

<details>
<summary>6. Default Parameters
</summary>
Problem: Write a function that calculates the price after discount, taking price and discount percentage as parameters. If no discount is given, it should use a default of 10 percent. Call it with and without the discount.
(e.g., price 1000, discount 20 - 800 | price 1000 only - 900)
Concept: default parameters.

</details>

<details>
<summary>7. Sum of Any Number of Values
</summary>
Problem: Write a function that accepts any number of numeric arguments and returns their sum, using rest parameters. Test it with 2 numbers, 5 numbers, and no numbers.
Concept: rest parameters, loops inside functions.

</details>

<details>
<summary>8. Local and Global Variables
</summary>
Problem: Declare a global variable count with value 10. Write a function that declares its own local variable with the same name and value 50 and prints it. Print the global variable after calling the function. Then write a second function that changes the global variable, and print it again. Explain the output in a comment.
Concept: scope, shadowing, global vs local variables.

</details>

<details>
<summary>9. Function as Argument (Callback)
</summary>
Problem: Write a function named calculate that takes two numbers and a function as its third parameter, and returns the result of calling that function with the two numbers. Call calculate with an add function, a subtract function, and a multiply function.
Concept: functions as values, callbacks.

</details>

<details>
<summary>10. Counter Using Closure
</summary>
Problem: Write a function makeCounter that creates a private count variable starting at 0 and returns a function. Each time the returned function is called, it increases the count by 1 and returns it. Create two separate counters and show that each keeps its own count.
Concept: closures, function returning a function.

</details>
