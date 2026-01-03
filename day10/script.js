// 10th Session js
// hasOwnProperty ???????

// -------------------  const { jsx } = require("react/jsx-runtime");  -----------------

let obj = {
    name : "Ritik Raushan",
    id : 9,
    obj2 : {key : "value"}
};

console.log(obj.hasOWnProperty("name"));


console.log(obj);
// let obj1 = {...obj};
let obj1 = JSON.parse(JSON.stringify(obj));;

obj1.name = "Ravi Raj";
obj1.obj2.key = "value99";

console.log(obj);
console.log(obj1);













// for(key in obj){
//     console.log(`Key : ${key}, Value : ${obj[key]}`);   
// }


// console.log(obj);
// Object.seal(obj);
// obj.id = 22;
// // obj.roll = 101;
// console.log(obj);











// Object.freeze(obj);
// obj.id = 22;
// console.log(obj);












// let obj1 = {
//     name : "Ritik Raushan",
//     id : 9
// };
// let obj2 = {
//     name1 : "Ravi Raj",
//     id1 : 10
// };
// let obj = Object.assign({key : "value"}, obj1, obj2);
// console.log(obj);












// console.log(obj);
// let arr = Object.entries(obj);
// console.log(arr);
// console.log(arr[0]);
// console.log(arr[1]);

// for([key, value] of arr){
//     console.log(`Key : ${key}, Value : ${value}`);
// }









// let values = Object.values(obj);
// console.log(values);



// let arr = Object.keys(obj);
// console.log(arr);

// for(key of arr){
//     console.log(obj[key]);
// }





// let {name, id} = obj;
// console.log(`Name = ${name}, Id = ${id}`);









// let arr = [1,2,3,4];
// let [a,b,c,d] = arr;
// console.log(`a = ${a}, b = ${b}, c = ${c}, d = ${d}`);