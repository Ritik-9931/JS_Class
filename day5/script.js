//5th Session
// -------------Nested Funtion----------------
function outer(){
    console.log("Outer funtion");
    
    function inner(){
        console.log("Inner funtion");
    }

    inner();
}
outer();






// ------------IIFE(Immediately Invoked Function Expression)----------------
// (
//     function(){
//         console.log("IIFE");
//     }
// )()
 





// --------------CallBack Function------------------
// function print(fun1){
//     console.log("Print Function");

//     fun1();
// }

// print(function(){
//     console.log("Call Back Function");
// })




// -------------Arrow Function (ES6)------------------
// let fun = (num)=>(num*num);
// let ans = fun(5);
// console.log(ans);

// let fun = ()=> console.log("Hello");

// fun();


// let fun = ()=>{
//     let num = 5, sum = 0;

//     for(let i=1; i<=num; i++){
//         sum+=i;
//     }
//     console.log("Sum = ", sum);
// }

// fun();




//---------------funtion expression(Variable assign funtion)----------------- 
// let sum = function(){
//     let num = 5, sum = 0;

//     for(let i=1; i<=num; i++){
//         sum+=i;
//     }
//     console.log("Sum = ", sum);
// }

// sum();





// ---------------Simple funciton-------------------
// function sumOfTwoNum(num=0, num1=0){
//     console.log(`Sum of ${num} and ${num1} is: `, num+num1);
// }

// sumOfTwoNum();
// sumOfTwoNum(11, 15);