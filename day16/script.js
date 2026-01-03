const url = 'https://dummyjson.com/products';

async function getData(url){
    const res = await fetch(url);
    const data = await res.json();

    let products = data.products;

    console.log(products);

    products.forEach(function(product){
        console.log(product.title);
    });     
    
}

getData(url);