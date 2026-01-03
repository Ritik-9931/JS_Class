// 9th Session

let obj = {
    name : "Ritik",
    id : 111,
    address : {city: "Lakhisarai", State : "Bihar"}
};
console.log(obj);
console.log(obj.address);
obj.address.pin = 811311;
delete obj.address.city;
console.log(obj.address);
for(let i in obj){
    console.log(i);   
}















// function Student(username, id, marks){
//     this.name = username;
//     this.id = id;
//     this.marks = marks;

//     this.print = function(){
//         console.log(`Name = ${this.name}, Id = ${this.id}, Marks = ${this.marks}`);
//     }
// }

// let obj1 = new Student("Ritik Raushan", 9, 99);
// console.log(obj1);
// obj1.print();
// typeof(typeof(obj1));















// let obj = {
//     name : "Ritik",
//     id : 11
// };

// let obj1 = {
//     name : "Raushan",
//     id : 12
// };

// let obj2 = {
//     name : "Rahul",
//     id : 13
// };

// let arr = [obj, obj1, obj2];
// console.log(arr);


// for(let  i=0; i<arr.length; i++){
//     console.log(`Name: ${arr[i].name}, Id : ${arr[i].id}`);
// }













// let student = {
//     name : "Ritik Raushan",
//     id : 9,
//     marks : [12,35,65,98,12],
//     avg : function(){
//         let average = 0;
//         for(let i=0; i<this.marks.length; i++){
//             average += this.marks[i];
//         }
//         return average/this.marks.length;
//     },
//     print: function(){
//         console.log(`Name : ${this.name}\nid : ${this.id}\nmarks : ${this.marks}\nAverage : ${this.avg()}`);
//     }
// };

// student.print();








// let obj = {
//     name : "Ritik",
//     id : 111,
//     print : function(){
//         console.log(`Name : ${this.name}, Id : ${this.id}`);
//     }
// };
// console.log(obj);
// obj.print();











// obj["marks"] = 89.32;
// console.log(obj);
// delete obj.id;
// console.log(obj);





// console.log(obj);
// obj.marks = 98.98;
// obj.id = 120;
// console.log(obj);






// let obj = {"user name" : "Rahul", "id" : 111};
// console.log(obj["user name"]);
// console.log(obj["id"]);









// let obj = new Object();
// obj.name = "Ritik Raushan";
// console.log(obj);
// console.log(typeof(obj));








// let student = {
//     name : "Ritik",
//     id : "102"
// };

// console.log(`Name : ${student.name}, Id : ${student.id}`);
// console.log(typeof(student));
// console.log(student);