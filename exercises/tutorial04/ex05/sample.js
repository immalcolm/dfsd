
//2D array in an array

/*
A4 
B10
concept for 2D arrays: [row][column]==> excel spreadsheet/battleship/chess
*/

//1D array =>> let num  = [1,2,3,4,5,6,7,8,9,-1]
//2D array 
let array2D = [
    //row 0 
    [1,2,3],
    //row 1
    [4,5,6,49,48,38,28,85,94],
    //row 2
    [7,8,9] ,
    //row 3
    [10,11,12]   
]

for (let row = 0 ; row <array2D.length; row++){
    //value of row 1? array2D[row] ==> [4,5,6]
    console.log(`The value of row ${row} is ${array2D[row]}`);

    //for that row how many columns/items are there?
    for (let col = 0; col < array2D[row].length; col++){
        console.log(`The value of array2D[${row}][${col}] is ${array2D[row][col]}`);

        //so depend on the loop
        //which row it is at now
        //which column it is at now
        console.log(`${array2D[row][col]}`) 
    }
}