//array
//each number is one array
//what is an array? [.....]
//for each "thing in the array", it's an element
let num = [1,2.4894,4,5,6,7,8,9,-1];

let sum = 0;//base value
//<array>.length is the number of elements in the array
for(let i = 0; i < num.length; i++){
    //console.log
    //let x = 1 
    console.log(`The value of num[${i}] is ${num[i]}`);
    sum += num[i]; //=> sum = sum + num[i]
    console.log(`The value of num[${i}] is ${num[i]}`);
}