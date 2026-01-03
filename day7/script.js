//7th Sesssion
let arr1 = [1,2,3,4,5];
let arr2 = [11,22,33,44,55];
let arr = arr1.concat(arr2);
console.log(arr);









// let a = arr.pop();
// arr.push(10);
// console.log(arr);
// console.log("Deleted value is: ", a);









// let arr = [1, 2, 3, 4, 5];
// let fect = arr.reduce((factor, value)=>{
//     console.log("Fact : ", factor, "value : ", value);
//     factor*=value;
//     return factor;
// },1);
// console.log(fect);







// let ans = arr.reduce((sum, value)=>{
//     console.log("Sum : ", sum, "value : ", value);
//     sum = sum+value;
//     return sum;
// }, 0)
// console.log("Ans: ", ans);








// let newArr = arr.filter((value, index)=>(value%2==1));
// let newArr = arr.filter((value, index)=>{
//     console.log(index, " : ", value);
//     return value%2 == 1;
// })
// console.log(newArr);







// let newArr = arr.map((value)=>{
//     if(value%2==0){
//         return value;
//     }else{
//         return "";
//     }
// });

// console.log(newArr);








// let newArr = arr.map((value, index)=>{
//     console.log(index, " : ", value);
//     return value*value
// });
// console.log(newArr);









// let arr = [2, 5, 5, 4];

// arr.forEach(callback);
// function callback(value, index){
//     console.log(index, " : ", value);
// }

// arr.forEach((value, index)=>{
//     console.log(index, " : ", value);
// })

// arr.forEach(function(value, index){
//     console.log(index, " : ", value);
// })