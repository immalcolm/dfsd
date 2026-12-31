//data types?
//String, Number, Boolean  --> Primitive
var name = "John"; //String ==> anything goes
let firstName = "John"; //String ==> can re-assign cannot re-declare
const lastName = "Doe"; //String ==> we can not re-assign values


var name = 83948394893 
//let firstName = 83948394893

//concatenation
let fullName = firstName + " " + lastName; //--> using + operator to concatenate strings
let fullName2 = `John ${lastName}`

let arr = [1,2,3,4,5] //array
//using index to access elements in an array
//start with 0 as the first element
console.log(arr[0]) //accessing the first element of the array

console.log(arr.length()) //length of the array || total elements 

let sum = 0;
for(let i = 0; i< arr.length; i++){ //base, condition, increment
    sum += arr[i];
}
conole.log(sum) //15

if("5" == 5){ //comparing both values, not the data type
    console.log("true")
}else{
    console.log("false")
}
if("5" === 5){ //comparing both values, check for data types
    console.log("true")
}

for(let i = 0; i< arr.length; i++){ //base, condition, increment
    if(arr[i] % 2 !== 0){ //% ==> modulus/modulo , returns remainer
        console.log("not even")
        return
    }

}

function sum( arr, increment = 10){ //defaults are placed last 
    let total = 0;
    for(let i = 0; i< arr.length; i++){ //base, condition, increment
        total += arr[i];
    }
    return (total + increment);
}

//while loop
let i = 0;
while(i < arr.length){
    console.log(arr[i])
    i++
}

const total = sum([1,2,3,4,5], 38) //15
const total2 = sum([1,2,3,4,5]) //15 --> defaults to 10

let doubleArr = [[1,2,3],[4,5,6],[7,8,9]]
for(let i = 0; i< doubleArr.length; i++){ //base, condition, increment
    for(let j = 0; j< doubleArr[i].length; j++){
        console.log(doubleArr[i][j])
    }
}
let test = [1,2,3]
//test[0] ==> 1
//test[2] ==> 3

test[48] = 100 
//test[43]  ==> ""
//what's the total elements in the array? 

