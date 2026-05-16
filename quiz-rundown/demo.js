/*Q8. Given the following code, identify what's wrong and provide a corrected version:
function multiply(a, b) {
product = a * b;
return;
}

console.log(multiply(2, 3));
Q9. Create a function called sumArray that takes an array of numbers as an argument and returns
the sum of all the numbers in the array.
// Example usage:
console.log(sumArray([1, 2, 3, 4])); // Should return 10
Q10. FizzBuzz
Write a function fizzBuzz that prints numbers from 1 to n. But for multiples of three, print “Fizz”
instead of the number, and for the multiples of five, print “Buzz”. For numbers which are multiples of
both three and five, print “FizzBuzz”*/

function multiply(a, b) {
    //invalid variable declaration
    let product = a * b;
    //missing return value
    return product;
}

console.log(multiply(2, 3));

//numbers is a parameter (array)
function sumArray(numbers){
    sum = 0
    for(let counter = 0; counter < numbers.length; counter++){
        console.log(`${counter} : ${numbers[counter]}`)
        sum = sum + numbers[counter]
    }
    console.log(`sum : ${sum}`)
    return sum
}

console.log(sumArray[1,2,3,4])

//console.log([1,2,3,4])

function fizzBuzz(number){

    for(let i = 1 ; i <= number; i++){
        if(i % 3 == 0){ //no remainder. find multiple 3
            console.log('Fizz')
        }else if(i % 5 ==0){
            console.log('Buzz')
        }else{
            console.log(i)
        }
    }
}
console.log('Output')
console.log(fizzBuzz(15))

/*
Write a JavaScript program to calculate the total cost of items in a shopping cart. The
program should prompt the user for the number of items, and for each item, ask for its price.
Then, display the total cost. Ensure the program handles user input properly and displays
the total rounded to 2 decimal places. [30 marks]
Your program should:
4
Official (Closed) - Non Sensitive
1. Prompt for number of items.
2. Loop to get each item’s price (with prompt() or simulated input).
3. Accumulate the total cost.
4. Display total with 2 decimal places.
Sample output (the input values are underlined):
Enter number of items: 3
Enter price of item 1: 5.50
Enter price of item 2: 12.30
Enter price of item 3: 7.99
Total cost: $25.79
*/

const prompt = require('prompt-sync')() //trigger prompt sync and tag to the variable prompt

//just prompting only returns string
let numberOfItems = parseInt(prompt('Enter number of items:'))


console.log(`number of items ${numberOfItems}`)

let totalCost = 0;
for(let i = 1 ; i <= numberOfItems; i++){
    let price = parseFloat(prompt(`Enter price of item ${i}:`))
    totalCost = totalCost + price
}
console.log(`Total cost: $${totalCost.toFixed(2)}`)