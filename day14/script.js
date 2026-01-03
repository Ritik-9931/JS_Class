// 14th Session javascript

let body = document.body;

const url = 'https://dummyjson.com/recipes';

async function getData(url){

    const res = await fetch(url);

    console.log(res);
    
    const data = await res.json();

    console.log(data);
    
    const recipes = data.recipes;

    console.log(recipes);

    recipes.forEach(function(recipe){ 

        let div = document.createElement("div");

        div.innerHTML = `<h2>${recipe.name}</h2>
                        <img src= ${recipe.image} alt="" style = "height : 400px; border-radius : 12px; width: 400px">
        `;
        body.append(div);

        div.style.cssText = "height: 500px; background-color:bisque; border-radius:15px; display: flex; flex-direction: column; flex-wrap: wrap; height: 500px; width: 500px; flex-direction:column; align-items: center; justify-content: center; margin: 10px; padding: 10px;";
        console.log(recipe.name);
    })
    
    
}

getData(url);


















// fetch(url).then(function(resolve){
//     console.log(resolve);

//     return resolve.json();
// }).then(function(data){
//     console.log(data);
//     return data.recipes;
// }).then(function(recipes){
//     console.log(recipes);
// }).catch();























// let obj = {
//     name : "Rahul",
//     id : 11
// }

// console.log(obj);
// let jsonobj = JSON.stringify(obj);

// console.log(jsonobj);


// let obj2 = JSON.parse(jsonobj);

// console.log(obj2);
