// 12th Session
// homework show table form student name and id?????????
// capturing target bubbling......


// Event delegation.....

let body = document.body;
let btn = document.querySelector("button");

btn.addEventListener("click", function(event){
    console.log("in child");
    
}, true);

body.addEventListener("click", function(event){
    console.log("in parent");
    
}, true);

// btn.addEventListener("click", fun);


// btn.removeEventListener("click", fun)


function fun (){
    document.body.style.backgroundColor="gray";
}









// let form = document.querySelector("form");

// function Student(name, id){
//     this.name = name;
//     this.id = id;
// }
 
// let srr = [];


// console.log(form);

// form.addEventListener('submit', function(event){

//     event.preventDefault();

//     // console.dir(form[0]);
//     // console.log(form[0].value);
    
    
//     let name = form[0].value;
//     let id = form[1].value;
    
//     let s = new Student(name, id);

//     srr.push(s);

//     console.log(srr);


//     // let name = document.querySelector("#name").value;
//     // let id = document.querySelector("#id").value;

//     // alert(`Name : ${name}, ID : ${id}`);

// })











// let input = document.querySelector("#name");
// input.addEventListener("input", function(event){
//     console.log(event.target.value);
    
// })











// let btn = document.querySelector("button");
// let body = document.body;


// btn.addEventListener("click", function(event){
//     // console.log(event.target);
//     console.log(event.value);
    
    
//     body.classList.toggle("dark");
// });



// btn.addEventListener("mouseout", function(){
//     body.classList.toggle("dark");
// });



// btn.addEventListener("mousehover", function(){
//     body.classList.toggle("dark");
// });



// btn.addEventListener("dblclick", function(){
//     body.classList.toggle("dark");
// });



// btn.addEventListener("click", function(){
//     body.classList.toggle("dark");
// });

// h1.addEventListener("click", function(){
//     body.style.backgroundColor = "green";
// });

// function fun(){
//     alert("Hello world");
// }





// h1.onclick = fun;
// h1.onclick = fun2;

// function fun(){
//     alert("Hello Ritik");
// }

// function fun2(){
//     alert("Hello everyone");
// }