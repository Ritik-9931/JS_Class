// 11th Session
// let allChild = document.getElementById("body").childNodes;                 //Homework



let api  = 'https://dummyjson.com/products';
let body = document.querySelector("body");

async function getdata() {
    
    let res = await fetch(api);
    let data = await res.json();

    let products = data.products;
    // console.log(products);
    

    products.forEach(function(product){

        let div = document.createElement("div");
        div.innerHTML = `<h1>${product.title}</h1>
        <img src=${product.thumbnail}>`

        body.append(div);
        console.log(product.title);
        
    })
    // console.log(data);
    
}

getdata();


let allChild = document.getElementById("d1").childNodes;
// let allChild = document.querySelector(".div1").childNodes;
console.log(allChild);











// let h1 = document.querySelector("h1")


// console.log(h1);

// h1.remove();




// let div = document.createElement("div");

// div.innerHTML = `<h2>11th Session</h2>
//     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas aperiam error quo tempore deleniti ad officiis, a nulla nesciunt sint esse mollitia autem amet optio quod nostrum magnam consequatur provident?</p>`;

// console.log(div);


// div1.after(div);

// div1.before(div);

// div1.prepend(div);

// div1.append(div);













// let div = document.querySelector(".div1");


// let sb = div.nextElementSibling;
// console.log(sb);





// let h1 = div.lastElementChild;
// console.log(h1);



// let parent = div.parentElement;

// console.log(parent);



// div.classList.add("classdiv");
// div.classList.remove("div1");
// div.classList.toggle("div2");

// console.log(div);






// div.className = "classdiv";

// console.log(div);







// div.setAttribute("id","divid");

// console.log(div);



// console.log(div.getAttribute("class"));




// div.style.cssText = `color : blue; font-size = 18px; background-color : red; text-align : center`;




// div.style.color = "red";
// div.style.background = "blue";









// div.outerHTML = `<h1>JavaScript</h1>
//     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas aperiam error quo tempore deleniti ad officiis, a nulla nesciunt sint esse mollitia autem amet optio quod nostrum magnam consequatur provident?</p>`;

//     console.log(div);
    










// div.innerHTML = `<h1>JavaScript</h1>
//     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas aperiam error quo tempore deleniti ad officiis, a nulla nesciunt sint esse mollitia autem amet optio quod nostrum magnam consequatur provident?</p>`;

// console.log(div);








// let h1 = document.querySelector("h1");
// console.log(h1);

// h1.innerText = "JavaScript : Cage k6 & B3"

// h1.textContent = "JS : cagers";