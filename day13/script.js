// 13th Session

function print(msg, time){
    return new Promise(function(resolve, reject){

        setTimeout(() => {
            console.log(msg);
            resolve();
        }, time);

    })
}


async function display(){
    await print("1. Ritik", 2000);
    await print("2. Ritik", 2000);
    await print("3. Ritik", 2000);
    await print("4. Ritik", 2000);
}

display();


















// print("1. Ritik", 2000).
// then(function(data){
//     print("2. Ritik", 2000).
//     then(function(data){
//     print("3. Ritik", 2000);
// })
// }).catch(function(err){
//     print("1. Raushan", 2000).
//     catch(function(data){
//         print("2. Raushan",2000);
//     })
// })


























// let data = false;

// let mypromise = new Promise(function(resolve, reject){

//     console.log("My promise is reject.");

//     if(data){
//         resolve("Problem is solved!");
//     }else{
//         reject("error Rejected!")
//     }
    
//     // resolve("Problem is Solved!");

// });

// console.log(mypromise);

// mypromise.then(function(data){
//     console.log(data);
// }).catch(function(err){
//     console.log(err);
// })

// mypromise.catch(function(error){
//     console.log("error rejected"); 
// });


// mypromise.then((data)=>{
//     console.log(data);
    
// });

















// function print(msg, time, callback){
//     setTimeout(() => {
//         console.log(msg);
//         callback();
//     }, time);
// }

// print("Ritik", 2000, function(){
//     print("Raushan",2000, function(){
//     })
// })










// setTimeout(() => {
//   console.log("1. Ritik Raushan");
//   setTimeout(() => {
//     console.log("2. Ritik Raushan");
//     setTimeout(() => {
//       console.log("3. Ritik Raushan");
//       setTimeout(() => {
//         console.log("4. Ritik Raushan");
//       }, 2000);
//     }, 2000);
//   }, 2000);
// }, 2000);






// let count = 0;

// let adrs = setInterval(() => {
//     console.log(count++);
//     if(count > 5){
//         clearInterval(adrs);
//     }
// }, 1000);







// let err = false;

// let timeoutadrs = setTimeout(() => {
//     console.log("Hello Ritik");

// }, 2000);

// if(err){
//     clearTimeout(timeoutadrs);
// }







// console.log("1");

// setTimeout(() => {
//     console.log("2");

// }, 2000);

// console.log("3");
