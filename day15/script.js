





























// let nowDate = new Date;
// console.log(nowDate.toLocaleDateString());
// console.log(nowDate.toDateString());
// console.log(nowDate.toString());
// console.log(nowDate.toLocaleTimeString());


// let customDate = new Date(2025, 2, 12);
// console.log(customDate);

// let customDate = new Date(2025, 2, 12, 4, 45);
// console.log(customDate);

// let customDate = new Date("2025-07-08");
// console.log(customDate);















// localStorage.removeItem("userName");
// localStorage.clear();









// let obj = {
//     name : "Ritik",
//     id : 11,
// }

// localStorage.setItem("object", obj);

// let data = JSON.parse(localStorage.getItem("object"));
// console.log(data);
















// let obj = {
//     name : "Ritik",
//     id : 11,
//     display : function(age){
//         console.log(`Name : ${this.name}, ID : ${this.id}, Age : ${age}`);
        
//     }
// }

// obj.display(56);

// let obj2 = {
//     name : "Raushan",
//     id : 22,
// }

// // obj.display.call(obj2,67)

// // obj.display.apply(obj2, [11,22,33,44]);

// let fun = obj.display.bind(obj2, 12)
// fun();



















// function sun(fun){       //higher order function
//     console.log("SUN");
    
// }

// sun(function(){
//     console.log("Hot");
    
// });



















// function outerfun(){     // higher order function

//     console.log("Outer Function");
    
//     let count = 0;
//     return function innerfun(){              //closer
//         console.log("Inner Function");
//         console.log("Count = ", count++);
        
//     }
    
// }

// let inner  = outerfun();
// inner();
// // console.log(typeof(inner));
// inner();