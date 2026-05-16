//console.log(doubleValues([1, 2, 3])); // [2, 4, 6]

function doubleValues(arr){
    //loop through and double each
    //create a temp array to hold the values
    temp = []
    //check whether it is empty or not, empty we "run away"
    if(arr.length == 0 ){
        console.log('empty')
        return temp;
    }
    //process the entire arr
    for(let i = 0; i < arr.length; i++){
        temp.push(arr[i]*2)
    }
    return temp
}
console.log(doubleValues([1, 2, 3]));

/*
Write a function named findSecondNegative(arr) that searches through an array and 
returns the second negative number it finds.
If the array has fewer than two negative numbers, 
the function should return null.


findSecondNegative([3, -2, 4, -5, 6]);   // returns -5
findSecondNegative([1, 2, 3]);           // returns null
findSecondNegative([-1]);                // returns null
*/

function findSecondNegative(arr){
    count = 0;
    for(let i = 0; i < arr.length;i++){
        if(arr[i] < 0){
            count++;
        }
        //when there's a 2nd negative we run away and return the x^th value
        if(count == 2){
            return arr[i] //once u do a return, it escapes the loop 
        }
    }
    return null
}
console.log(findSecondNegative[1,-4,0,-3])
console.log(findSecondNegative[1,4,5,9])